type Edge = {
	isOriginal: boolean
	to: number
}

export function minReorder(n: number, connections: number[][]): number {
	const graph: Edge[][] = Array.from({ length: n }, () => [])
	for (const [a, b] of connections) {
		graph[a].push({ to: b, isOriginal: true })
		graph[b].push({ to: a, isOriginal: false })
	}

	let count = 0
	const dps = (parentNode: number, currentNode: number) => {
		const edges = graph[currentNode]
		for (const { isOriginal, to } of edges) {
			if (to === parentNode) continue
			if (isOriginal) count++
			dps(currentNode, to)
		}
	}

	dps(-1, 0)
	return count
}
