export class TreeNode {
	constructor(
		public val = 0,
		public left: TreeNode | null = null,
		public right: TreeNode | null = null
	) {}
}

function getSuffix(root: TreeNode) {
	let suffix = root.right
	while (suffix?.left != null) {
		suffix = suffix.left
	}
	return suffix
}

export function deleteNode(
	root: TreeNode | null,
	key: number
): TreeNode | null {
	if (root == null) return null

	if (key < root.val) {
		root.left = deleteNode(root.left, key)
	} else if (key > root.val) {
		root.right = deleteNode(root.right, key)
	} else {
		if (root.left == null) return root.right
		if (root.right == null) return root.left

		const suffix = getSuffix(root)
		if (suffix == null) throw new Error(`could not get suffix`)
		root.val = suffix?.val
		root.right = deleteNode(root.right, root.val)
	}

	return root
}
