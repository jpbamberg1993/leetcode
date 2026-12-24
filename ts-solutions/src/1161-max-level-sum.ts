import { TreeNode } from '../utils/tree-node'

export function maxLevelSum(root: TreeNode | null): number {
	if (root == null) return 0

	let result = 0
	let level = 0
	let maxSum = Number.MIN_SAFE_INTEGER
	const queue = [root]

	while (queue.length > 0) {
		level++
		let levelSum = 0
		const lockedQueueSize = queue.length
		for (let i = 0; i < lockedQueueSize; i++) {
			const currentNode = queue.shift()
			if (currentNode == null) continue
			levelSum += currentNode.val
			if (currentNode.left) queue.push(currentNode.left)
			if (currentNode.right) queue.push(currentNode.right)
		}
		if (levelSum > maxSum) {
			result = level
			maxSum = levelSum
		}
	}

	return result
}
