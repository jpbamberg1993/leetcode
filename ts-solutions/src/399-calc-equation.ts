export function calcEquation(
	equations: string[][],
	values: number[],
	queries: string[][]
) {
	const graph: Map<string, Map<string, number>> = new Map()
	for (let i = 0; i < equations.length; i++) {
		const [dividend, divisor] = equations[i]
		const quotient = values[i]
		if (!graph.has(dividend)) {
			graph.set(dividend, new Map())
		}
		if (!graph.has(divisor)) {
			graph.set(divisor, new Map())
		}
		graph.get(dividend)?.set(divisor, quotient)
		graph.get(divisor)?.set(dividend, 1 / quotient)
	}

	const n = queries.length
	const answer = new Array<number>(n)
	for (let i = 0; i < n; i++) {
		const [dividend, divisor] = queries[i]
		if (!graph.has(dividend) || !graph.has(divisor)) {
			answer[i] = -1
		} else {
			answer[i] = searchGraph(graph, dividend, divisor, new Set(), 1)
		}
	}
	return answer
}

function searchGraph(
	graph: Map<string, Map<string, number>>,
	currentNode: string,
	targetNode: string,
	visited: Set<string>,
	accProduct: number
) {
	visited.add(currentNode)
	if (currentNode === targetNode) return 1
	const neighbors = graph.get(currentNode) ?? new Map()
	const weight = neighbors.get(targetNode)
	let answer = -1
	if (weight != undefined) {
		answer = weight * accProduct
	} else {
		for (const [n, nw] of neighbors) {
			if (visited.has(n)) continue
			const result = searchGraph(graph, n, targetNode, visited, accProduct * nw)
			if (result !== -1) {
				answer = result
				break
			}
		}
	}
	visited.delete(currentNode)
	return answer
}
