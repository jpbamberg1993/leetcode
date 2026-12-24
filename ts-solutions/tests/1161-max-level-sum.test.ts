import { maxLevelSum } from '../src/1161-max-level-sum'
import { buildTree, LevelOrder } from '../utils/build-tree'

describe(`maxLevelSum`, () => {
	test.each<[string, LevelOrder, number]>([
		[`middle level`, [1, 7, 0, 7, -8, null, null], 2],
		[
			`sparse tree`,
			[989, null, 10250, 98693, -89388, null, null, null, -32127],
			2,
		],
		[`only node`, [5], 1],
		[`only node, negative`, [-5], 1],
		[`deepest level`, [1, 2, 3, 4, 5, 6, 7], 3],
		[`tie with root returns smallest level`, [3, 1, 2], 1],
		[`tie below root returns smallest level`, [1, 2, 3, 5], 2],
		[`all negative, root is max`, [-1, -2, -3], 1],
		[`all negative, deepest is max`, [-100, -200, -300, -20, -5, -10], 3],
		[`sum beats largest single node`, [1, 10, null, 6, 6], 3],
		[`level split across subtrees`, [1, 6, 1, 4, null, null, 5], 3],
		[`right-skewed tree`, [1, null, 2, null, 3], 3],
	])(`%s`, (_, values, expected) => {
		expect(maxLevelSum(buildTree(values))).toBe(expected)
	})
})
