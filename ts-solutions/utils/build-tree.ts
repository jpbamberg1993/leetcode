import { TreeNode } from './tree-node'

export type LevelOrder = (number | null)[]

export function buildTree(values: LevelOrder): TreeNode | null {
	if (values[0] == null) return null
	const root = new TreeNode(values[0])
	const queue = [root]
	let i = 1
	for (const node of queue) {
		if (i >= values.length) break
		const left = values[i++]
		const right = values[i++]
		if (left != null) {
			node.left = new TreeNode(left)
			queue.push(node.left)
		}
		if (right != null) {
			node.right = new TreeNode(right)
			queue.push(node.right)
		}
	}
	return root
}
