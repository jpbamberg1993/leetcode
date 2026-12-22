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
		suffix = suffix?.left
	}
	return suffix
}

export function deleteNode(
	root: TreeNode | null,
	key: number
): TreeNode | null {
	if (root === null) return null

	if (key < root.val) {
		root.left = deleteNode(root.left, key)
	} else if (key > root.val) {
		root.right = deleteNode(root.right, key)
	} else {
		if (root.right === null) return root.left
		if (root.left === null) return root.right

		const suffix = getSuffix(root)
		root.val = suffix!.val
		root.right = deleteNode(root.right, root.val)
	}

	return root
}
