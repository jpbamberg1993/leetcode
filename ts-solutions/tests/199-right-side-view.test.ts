import { rightSideView } from '../src/199-right-side-view'
import { buildTree, LevelOrder } from '../utils/build-tree'

describe(`rightSideView`, () => {
	test.each<[string, LevelOrder, number[]]>([
		[`right child at every level`, [1, 2, 3, null, 5, null, 4], [1, 3, 4]],
		[
			`left subtree deeper than right`,
			[1, 2, 3, 4, null, null, null, 5],
			[1, 3, 4, 5],
		],
		[`empty tree`, [], []],
		[`only node`, [5], [5]],
		[`right-skewed tree`, [1, null, 2, null, 3], [1, 2, 3]],
		[`left-skewed tree`, [1, 2, null, 3], [1, 2, 3]],
		[`zigzag tree`, [1, 2, null, null, 3, 4], [1, 2, 3, 4]],
		[`perfect tree`, [1, 2, 3, 4, 5, 6, 7], [1, 3, 7]],
		[`rightmost is a left child`, [1, 2, 3, 4, 5, 6], [1, 3, 6]],
		[`rightmost is in left subtree`, [1, 2, 3, 4, 5], [1, 3, 5]],
		[`duplicate values`, [1, 1, 1, 1], [1, 1, 1]],
		[`zero and negative values`, [0, -1, 0, -2], [0, 0, -2]],
	])(`%s`, (_, values, expected) => {
		expect(rightSideView(buildTree(values))).toEqual(expected)
	})
})
