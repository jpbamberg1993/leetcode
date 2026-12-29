import { lowestCommonAncestor } from '../src/236-lowest-common-ancestor'
import { buildTree, LevelOrder } from '../utils/build-tree'
import { TreeNode } from '../utils/tree-node'

function findNode(root: TreeNode, value: number): TreeNode {
	const queue = [root]
	for (const node of queue) {
		if (node.val === value) return node
		if (node.left) queue.push(node.left)
		if (node.right) queue.push(node.right)
	}
	throw new Error(`Missing node: ${value}`)
}

const example = [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4]

describe(`lowestCommonAncestor`, () => {
	test.each<[string, LevelOrder, number, number, number]>([
		[`example 1: opposite subtrees`, example, 5, 1, 3],
		[`example 2: p is an ancestor of q`, example, 5, 4, 5],
		[`example 3: two nodes`, [1, 2], 1, 2, 1],
		[`q is an ancestor of p`, example, 7, 5, 5],
		[`siblings deep in the tree`, example, 7, 4, 2],
		[`different depths in the left subtree`, example, 6, 4, 5],
		[`siblings in the right subtree`, example, 0, 8, 1],
		[`distant leaves across the root`, example, 7, 8, 3],
		[`right-skewed tree`, [4, null, 0, null, -2, null, 9], 9, 0, 0],
	])(`%s`, (_, values, p, q, expected) => {
		const root = buildTree(values)
		if (!root) throw new Error(`Expected a nonempty tree`)
		const ancestor = findNode(root, expected)
		const got = lowestCommonAncestor(root, findNode(root, p), findNode(root, q))
		expect(got).toBe(ancestor)
	})
})
