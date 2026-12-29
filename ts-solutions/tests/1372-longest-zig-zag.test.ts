import { longestZigZag } from '../src/1372-longest-zig-zag'
import { buildTree, LevelOrder } from '../utils/build-tree'

describe(`longestZigZag`, () => {
	test.each<[string, LevelOrder, number]>([
		[
			`example 1: longest path starts below the root`,
			[1, null, 1, 1, 1, null, null, 1, 1, null, 1, null, null, null, 1],
			3,
		],
		[
			`example 2: starts left`,
			[1, 1, 1, null, 1, null, null, 1, 1, null, 1],
			4,
		],
		[`example 3: single node`, [1], 0],
		[`two leaves cannot form a path through the root`, [1, 2, 3], 1],
		[`left-skewed tree`, [1, 2, null, 3, null, 4], 1],
		[`right-skewed tree`, [1, null, 2, null, 3, null, 4], 1],
		[`alternating chain starting right`, [1, null, 2, 3, null, null, 4, 5], 4],
		[`restart after two left turns`, [1, 2, null, 3, null, null, 4, 5], 3],
		[`equal paths in both directions`, [1, 2, 3, 4, 5, 6, 7], 2],
	])(`%s`, (_, values, expected) => {
		expect(longestZigZag(buildTree(values))).toBe(expected)
	})
})
