import { TreeNode } from '../utils/tree-node'

export function lowestCommonAncestor(
	root: TreeNode | null,
	p: TreeNode | null,
	q: TreeNode | null
): TreeNode | null {
	let answer: TreeNode | null = null
	const dps = (node: TreeNode | null) => {
		let found = 0
		if (node == null) return found
		if (node.val === p?.val || node.val === q?.val) found++
		found += dps(node.left)
		found += dps(node.right)
		if (answer == null && found >= 2) answer = node
		return found
	}
	dps(root)
	return answer
}
