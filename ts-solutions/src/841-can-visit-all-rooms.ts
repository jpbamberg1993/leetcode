export function canVisitAllRooms(rooms: number[][]) {
	const n = rooms.length
	const visitedRooms = new Array(n).fill(false)
	visitedRooms[0] = true
	const dps = (room: number) => {
		const keys = rooms[room]
		for (const key of keys) {
			if (visitedRooms[key]) continue
			visitedRooms[key] = true
			dps(key)
		}
	}

	dps(0)
	return visitedRooms.every((r) => r)
}
