export function calcEquation(
	equations: string[][],
	values: number[],
	queries: string[][]
) {
	const graph: Map<string, Map<string, number>> = new Map()
	for (let i = 0; i < equations.length; i++) {
		const [dividend, divisor] = equations[i]
		const quotient = values[i]
		if (graph.get(dividend) === undefined) {
			graph.set(dividend, new Map())
		}
		if (graph.get(divisor) === undefined) {
			graph.set(divisor, new Map())
		}
		graph.get(dividend)?.set(divisor, quotient)
		graph.get(divisor)?.set(dividend, 1 / quotient)
	}

	const n = queries.length
	const answer = Array(n).fill(-1)
	for (let i = 0; i < n; i++) {
		const [dividend, divisor] = queries[i]
		if (!graph.has(dividend) || !graph.has(divisor)) {
			continue
		}
		answer[i] = searchGraph(graph, new Set(), dividend, divisor, 1)
	}
	return answer
}

function searchGraph(
	graph: Map<string, Map<string, number>>,
	visited: Set<string>,
	currentNode: string,
	targetNode: string,
	accProduct: number
) {
	visited.add(currentNode)
	if (currentNode === targetNode) return 1
	const neighbors = graph.get(currentNode) ?? new Map()
	const weight = neighbors.get(targetNode)
	let answer = -1
	if (weight !== undefined) {
		answer = accProduct * weight
	} else {
		for (const [neighbor, wght] of neighbors.entries()) {
			if (visited.has(neighbor)) continue
			const result = searchGraph(
				graph,
				visited,
				neighbor,
				targetNode,
				accProduct * wght
			)
			if (result !== -1) {
				answer = result
				break
			}
		}
	}
	visited.delete(currentNode)
	return answer
}
