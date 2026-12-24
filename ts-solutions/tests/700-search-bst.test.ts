import { searchBST } from '../src/700-search-bst'
import { buildTree, LevelOrder } from '../utils/build-tree'

describe(`searchBST`, () => {
	test.each<[string, LevelOrder, number, LevelOrder]>([
		[`subtree with children`, [4, 2, 7, 1, 3], 2, [2, 1, 3]],
		[`missing key`, [4, 2, 7, 1, 3], 5, []],
		[`empty tree`, [], 1, []],
		[`root match`, [4, 2, 7, 1, 3], 4, [4, 2, 7, 1, 3]],
		[`left leaf`, [4, 2, 7, 1, 3], 1, [1]],
		[`right leaf`, [4, 2, 7, 1, 3], 7, [7]],
		[`left then right`, [4, 2, 7, 1, 3], 3, [3]],
		[`right then left`, [10, 5, 20, null, null, 15, 30], 15, [15]],
		[`only node, missing key`, [1], 2, []],
		[`right-skewed tree`, [1, null, 2, null, 3, null, 4], 3, [3, null, 4]],
	])(`%s`, (_, values, val, expected) => {
		expect(searchBST(buildTree(values), val)).toEqual(buildTree(expected))
	})

	test(`returns the original node, not a copy`, () => {
		const root = buildTree([4, 2, 7, 1, 3])
		expect(searchBST(root, 2)).toBe(root?.left)
	})
})
