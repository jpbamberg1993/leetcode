import { deleteNode, TreeNode } from '../src/450-delete-node'

type LevelOrder = (number | null)[]

function buildTree(values: LevelOrder): TreeNode | null {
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

describe(`deleteNode`, () => {
	test.each<[string, LevelOrder, number, LevelOrder]>([
		[`two children`, [5, 3, 6, 2, 4, null, 7], 3, [5, 4, 6, 2, null, null, 7]],
		[`missing key`, [5, 3, 6, 2, 4, null, 7], 0, [5, 3, 6, 2, 4, null, 7]],
		[`empty tree`, [], 0, []],
		[`only node`, [0], 0, []],
		[`leaf`, [0, -2, 3], -2, [0, null, 3]],
		[
			`left child only`,
			[5, 3, 9, null, null, 7, null, 6, 8],
			9,
			[5, 3, 7, null, null, 6, 8],
		],
		[`right child only`, [5, 3, 6, 2, 4, null, 7], 6, [5, 3, 7, 2, 4]],
		[
			`root with deep successor`,
			[5, 3, 9, 2, 4, 7, 10, null, null, null, null, null, 8],
			5,
			[7, 3, 9, 2, 4, 8, 10],
		],
	])(`%s`, (_, values, key, expected) => {
		expect(deleteNode(buildTree(values), key)).toEqual(buildTree(expected))
	})
})
