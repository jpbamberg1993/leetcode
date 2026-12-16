type Edge = {
	to: number
	isOriginal: boolean
}

export function minReorder(n: number, connections: number[][]): number {
	const graph: Edge[][] = Array.from({ length: n }, () => [])
	for (const [a, b] of connections) {
		graph[a].push({ to: b, isOriginal: true })
		graph[b].push({ to: a, isOriginal: false })
	}

	let count = 0
	const dps = (parentNode: number, node: number) => {
		const edges = graph[node]
		for (const { to, isOriginal } of edges) {
			if (to === parentNode) continue
			if (isOriginal) count++
			dps(node, to)
		}
	}

	dps(-1, 0)
	return count
}
