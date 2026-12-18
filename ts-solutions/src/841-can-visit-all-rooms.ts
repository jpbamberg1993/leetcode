export function canVisitAllRooms(rooms: number[][]) {
	const visited = new Array(rooms.length).fill(false)
	const dps = (room: number) => {
		visited[room] = true
		const keys = rooms[room]
		for (const key of keys) {
			if (visited[key]) continue
			dps(key)
		}
	}
	dps(0)
	return visited.every((r) => r)
}
