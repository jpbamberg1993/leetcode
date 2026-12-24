import { TreeNode } from '../utils/tree-node'

export function rightSideView(root: TreeNode | null): number[] {
	if (root == null) return []

	const result: number[] = []
	let queue: TreeNode[] = [root]

	while (queue.length > 0) {
		result.push(queue[queue.length - 1].val)
		const level: TreeNode[] = []
		for (const item of queue) {
			if (item.left) level.push(item.left)
			if (item.right) level.push(item.right)
		}
		queue = level
	}

	return result
}
