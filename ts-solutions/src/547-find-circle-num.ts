export function findCircleNum(isConnected: number[][]): number {
	const n = isConnected.length
	const isVisited = new Array(n).fill(false)
	const dps = (city: number) => {
		for (const [neighbor, connected] of isConnected[city].entries()) {
			if (!isVisited[neighbor] && connected) {
				isVisited[neighbor] = true
				dps(neighbor)
			}
		}
	}

	let provinces = 0
	for (let i = 0; i < n; i++) {
		if (!isVisited[i]) {
			provinces++
			dps(i)
		}
	}
	return provinces
}
