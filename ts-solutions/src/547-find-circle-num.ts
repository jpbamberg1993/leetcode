export function findCircleNum(isConnected: number[][]): number {
	const seen = new Array<boolean>(isConnected.length).fill(false)
	const dps = (city: number) => {
		seen[city] = true
		const edges = isConnected[city]
		for (let j = 0; j < edges.length; j++) {
			const connected = isConnected[city][j] === 1
			if (!seen[j] && connected) dps(j)
		}
	}
	let provinces = 0
	for (let i = 0; i < isConnected.length; i++) {
		if (seen[i]) continue
		provinces++
		dps(i)
	}
	return provinces
}
