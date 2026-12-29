import { TreeNode } from '../utils/tree-node'

export function longestZigZag(root: TreeNode | null): number {
	let runningLenMax = 0
	const dps = (
		node: TreeNode | null,
		goingRight: boolean,
		runningLen: number
	) => {
		if (node == null) return
		runningLenMax = Math.max(runningLenMax, runningLen)
		if (goingRight) {
			dps(node.right, false, runningLen + 1)
			dps(node.left, true, 1)
		} else {
			dps(node.left, true, runningLen + 1)
			dps(node.right, false, 1)
		}
	}
	dps(root, true, 0)
	return runningLenMax
}
