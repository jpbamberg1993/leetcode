import { TreeNode } from '../utils/tree-node'

export function longestZigZag(root: TreeNode | null): number {
	let longestZigZag = 0
	const dps = (
		node: TreeNode | null,
		goingRight: boolean,
		runningLen: number
	) => {
		if (node == null) return
		longestZigZag = Math.max(longestZigZag, runningLen)
		if (goingRight) {
			dps(node.right, false, runningLen + 1)
			dps(node.left, true, 1)
		} else {
			dps(node.right, false, 1)
			dps(node.left, true, runningLen + 1)
		}
	}
	dps(root ?? null, true, 0)
	return longestZigZag
}
