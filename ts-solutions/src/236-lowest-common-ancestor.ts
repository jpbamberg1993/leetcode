import { TreeNode } from '../utils/tree-node'

export function lowestCommonAncestor(
	root: TreeNode | null,
	p: TreeNode | null,
	q: TreeNode | null
) {
	let lcaNode: TreeNode | null = null
	const searchTree = (node: TreeNode | null): number => {
		let found = 0
		if (node == null) return found
		if (node.val === p?.val || node.val === q?.val) found++
		found += searchTree(node.left)
		found += searchTree(node.right)
		if (lcaNode == null && found >= 2) {
			lcaNode = node
		}
		return found
	}
	searchTree(root)
	return lcaNode
}
