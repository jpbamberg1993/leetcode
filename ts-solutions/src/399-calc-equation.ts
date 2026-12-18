export function calcEquation(
	equations: string[][],
	values: number[],
	queries: string[][]
) {
	const graph: Map<string, Map<string, number>> = new Map()
	for (let i = 0; i < equations.length; i++) {
		const [a, b] = equations[i]
		const quotient = values[i]
		if (!graph.has(a)) {
			graph.set(a, new Map())
		}
		if (!graph.has(b)) {
			graph.set(b, new Map())
		}
		graph.get(a)?.set(b, quotient)
		graph.get(b)?.set(a, 1 / quotient)
	}

	const answers = new Array(queries.length)
	for (let i = 0; i < answers.length; i++) {
		const [dividend, divisor] = queries[i]
		const seen = new Set<string>()
		answers[i] = searchGraph(graph, seen, dividend, divisor, 1)
	}
	return answers
}

function searchGraph(
	graph: Map<string, Map<string, number>>,
	seen: Set<string>,
	currentNode: string,
	targetNode: string,
	accProduct: number
) {
	seen.add(currentNode)
	const neighbors = graph.get(currentNode) ?? new Map<string, number>()
	const weight = neighbors.get(targetNode)
	let answer = -1
	if (weight !== undefined) {
		answer = weight * accProduct
	} else {
		for (const [neighbor, neighborWeight] of neighbors) {
			if (seen.has(neighbor)) continue
			const result = searchGraph(
				graph,
				seen,
				neighbor,
				targetNode,
				accProduct * neighborWeight
			)
			if (result !== -1) {
				answer = result
				break
			}
		}
	}
	seen.delete(currentNode)
	return answer
}
