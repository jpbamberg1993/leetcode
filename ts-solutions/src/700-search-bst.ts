import { TreeNode } from '../utils/tree-node'

export function searchBST(root: TreeNode | null, val: number): TreeNode | null {
	if (root == null) return root

	if (val < root.val) {
		return searchBST(root.left, val)
	} else if (val > root.val) {
		return searchBST(root.right, val)
	} else {
		return root
	}
}
