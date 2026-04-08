/**
 * 犀燃闯关 - 题目数据
 * 按照LeetCode/ACM风格组织的编程题目
 */

const PROBLEMS_DATA = {
    // 第1章：编程入门
    chapter1: {
        id: 1,
        title: "编程入门",
        description: "掌握基础的编程概念和语法",
        unlockLevel: 1,
        problems: [
            {
                id: "p1_1",
                title: "Hello World",
                description: `编写一个程序，输出 "Hello, World!"。\n\n这是你的第一个编程任务，让我们从最简单的开始。`,
                difficulty: "easy",
                xp: 10,
                tags: ["基础"],
                examples: [
                    {
                        input: "",
                        output: "Hello, World!",
                        explanation: "直接输出字符串"
                    }
                ],
                testCases: [
                    { input: "[]", expected: "Hello, World!" }
                ],
                starterCode: {
                    javascript: `function helloWorld() {\n    // 在此修行，写下你的代码\n    \n}`,
                    python: `def hello_world():\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `string helloWorld() {\n    // 在此修行，写下你的代码\n    \n}`,
                    java: `public String helloWorld() {\n    // 在此修行，写下你的代码\n    \n}`
                }
            },
            {
                id: "p1_2",
                title: "两数之和",
                description: `给定一个整数数组 nums 和一个整数目标值 target，请你在该数组中找出和为目标值 target 的那两个整数，并返回它们的数组下标。\n\n你可以假设每种输入只会对应一个答案。但是，数组中同一个元素在答案里不能重复出现。`,
                difficulty: "easy",
                xp: 15,
                tags: ["数组", "哈希表"],
                examples: [
                    {
                        input: "nums = [2,7,11,15], target = 9",
                        output: "[0,1]",
                        explanation: "因为 nums[0] + nums[1] == 9 ，返回 [0, 1]"
                    },
                    {
                        input: "nums = [3,2,4], target = 6",
                        output: "[1,2]"
                    }
                ],
                testCases: [
                    { input: "[[2,7,11,15], 9]", expected: "[0,1]" },
                    { input: "[[3,2,4], 6]", expected: "[1,2]" },
                    { input: "[[3,3], 6]", expected: "[0,1]" }
                ],
                starterCode: {
                    javascript: `function twoSum(nums, target) {\n    // 在此修行，写下你的代码\n    \n}`,
                    python: `def twoSum(nums, target):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `vector<int> twoSum(vector<int>& nums, int target) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public int[] twoSum(int[] nums, int target) {\n    // 在此修行，写下你的代码\n}`
                }
            },
            {
                id: "p1_3",
                title: "反转字符串",
                description: `编写一个函数，其作用是将输入的字符串反转过来。输入字符串以字符数组 s 的形式给出。\n\n不要给另外的数组分配额外的空间，你必须原地修改输入数组。`,
                difficulty: "easy",
                xp: 15,
                tags: ["字符串", "双指针"],
                examples: [
                    {
                        input: 's = ["h","e","l","l","o"]',
                        output: '["o","l","l","e","h"]'
                    }
                ],
                testCases: [
                    { input: '["h","e","l","l","o"]', expected: '["o","l","l","e","h"]' },
                    { input: '["H","a","n","n","a","h"]', expected: '["h","a","n","n","a","H"]' }
                ],
                starterCode: {
                    javascript: `function reverseString(s) {\n    // 在此修行，写下你的代码\n}`,
                    python: `def reverseString(s):\n    # 在此修行，写下你的代码\n    return s[::-1]`,
                    cpp: `void reverseString(vector<char>& s) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public void reverseString(char[] s) {\n    // 在此修行，写下你的代码\n}`
                }
            },
            {
                id: "p1_4",
                title: "判断回文数",
                description: `给你一个整数 x ，如果 x 是一个回文整数，返回 true ；否则，返回 false 。\n\n回文数是指正序（从左向右）和倒序（从右向左）读都是一样的整数。`,
                difficulty: "easy",
                xp: 15,
                tags: ["数学"],
                examples: [
                    {
                        input: "x = 121",
                        output: "true",
                        explanation: "121 从左向右读与从右向左读相同"
                    },
                    {
                        input: "x = -121",
                        output: "false",
                        explanation: "从左向右读为 -121，从右向左读为 121-，不相同"
                    }
                ],
                testCases: [
                    { input: "[121]", expected: "true" },
                    { input: "[-121]", expected: "false" },
                    { input: "[10]", expected: "false" },
                    { input: "[12321]", expected: "true" }
                ],
                starterCode: {
                    javascript: `function isPalindrome(x) {\n    // 在此修行，写下你的代码\n    \n}`,
                    python: `def isPalindrome(x):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `bool isPalindrome(int x) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public boolean isPalindrome(int x) {\n    // 在此修行，写下你的代码\n}`
                }
            },
            {
                id: "p1_5",
                title: "斐波那契数",
                description: `斐波那契数，通常用 F(n) 表示，形成的序列称为斐波那契数列。该数列由 0 和 1 开始，后面的每一项数字都是前面两项数字的和。\n\nF(0) = 0, F(1) = 1\nF(n) = F(n - 1) + F(n - 2)，其中 n > 1\n\n给定 n ，请计算 F(n) 。`,
                difficulty: "easy",
                xp: 20,
                tags: ["递归", "动态规划"],
                examples: [
                    {
                        input: "n = 2",
                        output: "1",
                        explanation: "F(2) = F(1) + F(0) = 1 + 0 = 1"
                    },
                    {
                        input: "n = 4",
                        output: "3",
                        explanation: "F(4) = F(3) + F(2) = 2 + 1 = 3"
                    }
                ],
                testCases: [
                    { input: "[2]", expected: "1" },
                    { input: "[3]", expected: "2" },
                    { input: "[4]", expected: "3" },
                    { input: "[10]", expected: "55" }
                ],
                starterCode: {
                    javascript: `function fib(n) {\n    // 在此修行，写下你的代码\n    \n}`,
                    python: `def fib(n):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `int fib(int n) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public int fib(int n) {\n    // 在此修行，写下你的代码\n}`
                }
            }
        ]
    },

    // 第2章：数组与字符串
    chapter2: {
        id: 2,
        title: "数组与字符串",
        description: "掌握数组和字符串的常见操作",
        unlockLevel: 3,
        problems: [
            {
                id: "p2_1",
                title: "最大子数组和",
                description: `给你一个整数数组 nums ，请你找出一个具有最大和的连续子数组（子数组最少包含一个元素），返回其最大和。\n\n子数组是数组中的一个连续部分。`,
                difficulty: "medium",
                xp: 30,
                tags: ["数组", "动态规划", "分治"],
                examples: [
                    {
                        input: "nums = [-2,1,-3,4,-1,2,1,-5,4]",
                        output: "6",
                        explanation: "连续子数组 [4,-1,2,1] 的和最大，为 6"
                    }
                ],
                testCases: [
                    { input: "[[-2,1,-3,4,-1,2,1,-5,4]]", expected: "6" },
                    { input: "[[1]]", expected: "1" },
                    { input: "[[5,4,-1,7,8]]", expected: "23" }
                ],
                starterCode: {
                    javascript: `function maxSubArray(nums) {\n    // 在此修行，写下你的代码\n    \n}`,
                    python: `def maxSubArray(nums):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `int maxSubArray(vector<int>& nums) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public int maxSubArray(int[] nums) {\n    // 在此修行，写下你的代码\n}`
                }
            },
            {
                id: "p2_2",
                title: "合并两个有序数组",
                description: `给你两个按非递减顺序排列的整数数组 nums1 和 nums2，另有两个整数 m 和 n ，分别表示 nums1 和 nums2 中的元素数目。\n\n请你合并 nums2 到 nums1 中，使合并后的数组同样按非递减顺序排列。\n\n注意：nums1 的大小等于 m + n，它有足够的空间容纳 nums2。`,
                difficulty: "easy",
                xp: 15,
                tags: ["数组", "双指针", "排序"],
                examples: [
                    {
                        input: "nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3",
                        output: "[1,2,2,3,5,6]"
                    }
                ],
                testCases: [
                    { input: "[[1,2,3,0,0,0], 3, [2,5,6], 3]", expected: "[1,2,2,3,5,6]" },
                    { input: "[[1], 1, [], 0]", expected: "[1]" }
                ],
                starterCode: {
                    javascript: `function merge(nums1, m, nums2, n) {\n    // 在此修行，写下你的代码\n    \n}`,
                    python: `def merge(nums1, m, nums2, n):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `void merge(vector<int>& nums1, int m, vector<int>& nums2, int n) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public void merge(int[] nums1, int m, int[] nums2, int n) {\n    // 在此修行，写下你的代码\n}`
                }
            },
            {
                id: "p2_3",
                title: "最长无重复子串",
                description: `给定一个字符串 s ，请你找出其中不含有重复字符的最长子串的长度。`,
                difficulty: "medium",
                xp: 30,
                tags: ["字符串", "滑动窗口", "哈希表"],
                examples: [
                    {
                        input: 's = "abcabcbb"',
                        output: "3",
                        explanation: '答案是 "abc"，长度为 3'
                    },
                    {
                        input: 's = "bbbbb"',
                        output: "1",
                        explanation: '答案是 "b"，长度为 1'
                    }
                ],
                testCases: [
                    { input: '["abcabcbb"]', expected: "3" },
                    { input: '["bbbbb"]', expected: "1" },
                    { input: '["pwwkew"]', expected: "3" },
                    { input: '[""]', expected: "0" }
                ],
                starterCode: {
                    javascript: `function lengthOfLongestSubstring(s) {\n    // 在此修行，写下你的代码\n    \n}`,
                    python: `def lengthOfLongestSubstring(s):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `int lengthOfLongestSubstring(string s) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public int lengthOfLongestSubstring(String s) {\n    // 在此修行，写下你的代码\n}`
                }
            },
            {
                id: "p2_4",
                title: "三数之和",
                description: `给你一个整数数组 nums ，判断是否存在三元组 [nums[i], nums[j], nums[k]] 满足 i != j、i != k 且 j != k ，同时还满足 nums[i] + nums[j] + nums[k] == 0 。\n\n请你返回所有和为 0 且不重复的三元组。`,
                difficulty: "medium",
                xp: 35,
                tags: ["数组", "双指针", "排序"],
                examples: [
                    {
                        input: "nums = [-1,0,1,2,-1,-4]",
                        output: "[[-1,-1,2],[-1,0,1]]"
                    }
                ],
                testCases: [
                    { input: "[[-1,0,1,2,-1,-4]]", expected: "[[-1,-1,2],[-1,0,1]]" },
                    { input: "[[0,1,1]]", expected: "[]" },
                    { input: "[[0,0,0]]", expected: "[[0,0,0]]" }
                ],
                starterCode: {
                    javascript: `function threeSum(nums) {\n    // 在此修行，写下你的代码\n    \n}`,
                    python: `def threeSum(nums):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `vector<vector<int>> threeSum(vector<int>& nums) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public List<List<Integer>> threeSum(int[] nums) {\n    // 在此修行，写下你的代码\n}`
                }
            }
        ]
    },

    // 第3章：链表与栈队列
    chapter3: {
        id: 3,
        title: "链表与栈队列",
        description: "掌握线性数据结构的经典应用",
        unlockLevel: 5,
        problems: [
            {
                id: "p3_1",
                title: "反转链表",
                description: `给你单链表的头节点 head ，请你反转链表，并返回反转后的链表。`,
                difficulty: "easy",
                xp: 20,
                tags: ["链表", "递归"],
                examples: [
                    {
                        input: "head = [1,2,3,4,5]",
                        output: "[5,4,3,2,1]"
                    }
                ],
                testCases: [
                    { input: "[[1,2,3,4,5]]", expected: "[5,4,3,2,1]" },
                    { input: "[[1,2]]", expected: "[2,1]" },
                    { input: "[[]]", expected: "[]" }
                ],
                starterCode: {
                    javascript: `function reverseList(head) {\n    // 在此修行，写下你的代码\n    \n}`,
                    python: `def reverseList(head):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `ListNode* reverseList(ListNode* head) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public ListNode reverseList(ListNode head) {\n    // 在此修行，写下你的代码\n}`
                }
            },
            {
                id: "p3_2",
                title: "有效的括号",
                description: `给定一个只包括 '('，')'，'{'，'}'，'['，']' 的字符串 s ，判断字符串是否有效。\n\n有效字符串需满足：\n1. 左括号必须用相同类型的右括号闭合。\n2. 左括号必须以正确的顺序闭合。`,
                difficulty: "easy",
                xp: 20,
                tags: ["栈", "字符串"],
                examples: [
                    {
                        input: 's = "()"',
                        output: "true"
                    },
                    {
                        input: 's = "()[]{}"',
                        output: "true"
                    },
                    {
                        input: 's = "(]"',
                        output: "false"
                    }
                ],
                testCases: [
                    { input: '["()"]', expected: "true" },
                    { input: '["()[]{}"]', expected: "true" },
                    { input: '["(]"]', expected: "false" },
                    { input: '["([)]"]', expected: "false" },
                    { input: '["{[]}"]', expected: "true" }
                ],
                starterCode: {
                    javascript: `function isValid(s) {\n    // 在此修行，写下你的代码\n    \n}`,
                    python: `def isValid(s):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `bool isValid(string s) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public boolean isValid(String s) {\n    // 在此修行，写下你的代码\n}`
                }
            },
            {
                id: "p3_3",
                title: "最小栈",
                description: `设计一个支持 push ，pop ，top 操作，并能在常数时间内检索到最小元素的栈。\n\n实现 MinStack 类：\n- MinStack() 初始化堆栈对象。\n- void push(int val) 将元素val推入堆栈。\n- void pop() 删除堆栈顶部的元素。\n- int top() 获取堆栈顶部的元素。\n- int getMin() 获取堆栈中的最小元素。`,
                difficulty: "medium",
                xp: 30,
                tags: ["栈", "设计"],
                examples: [
                    {
                        input: '["MinStack","push","push","push","getMin","pop","top","getMin"]\n[[],[-2],[0],[-3],[],[],[],[]]',
                        output: '[null,null,null,null,-3,null,0,-2]'
                    }
                ],
                testCases: [
                    { input: "[[-2,0,-3]]", expected: "-3" },
                    { input: "[[0,1,0]]", expected: "0" }
                ],
                starterCode: {
                    javascript: `class MinStack {\n    constructor() {\n        // 初始化\n    }\n    push(val) {\n        // 入栈\n    }\n    pop() {\n        // 出栈\n    }\n    top() {\n        // 获取栈顶\n    }\n    getMin() {\n        // 获取最小值\n    }\n}`,
                    python: `class MinStack:\n    def __init__(self):\n        # 初始化\n        pass\n    def push(self, val):\n        # 入栈\n        pass\n    def pop(self):\n        # 出栈\n        pass\n    def top(self):\n        # 获取栈顶\n        pass\n    def getMin(self):\n        # 获取最小值\n        pass`,
                    cpp: `class MinStack {\npublic:\n    MinStack() {\n        // 初始化\n    }\n    void push(int val) {\n        // 入栈\n    }\n    void pop() {\n        // 出栈\n    }\n    int top() {\n        // 获取栈顶\n    }\n    int getMin() {\n        // 获取最小值\n    }\n};`,
                    java: `class MinStack {\n    public MinStack() {\n        // 初始化\n    }\n    public void push(int val) {\n        // 入栈\n    }\n    public void pop() {\n        // 出栈\n    }\n    public int top() {\n        // 获取栈顶\n    }\n    public int getMin() {\n        // 获取最小值\n    }\n}`
                }
            }
        ]
    },

    // 第4章：树与图
    chapter4: {
        id: 4,
        title: "树与图",
        description: "掌握非线性数据结构的遍历与应用",
        unlockLevel: 7,
        problems: [
            {
                id: "p4_1",
                title: "二叉树的中序遍历",
                description: `给定一个二叉树的根节点 root ，返回它的中序遍历。`,
                difficulty: "easy",
                xp: 20,
                tags: ["树", "DFS", "递归"],
                examples: [
                    {
                        input: "root = [1,null,2,3]",
                        output: "[1,3,2]"
                    }
                ],
                testCases: [
                    { input: "[[1,null,2,3]]", expected: "[1,3,2]" },
                    { input: "[[]]", expected: "[]" },
                    { input: "[[1]]", expected: "[1]" }
                ],
                starterCode: {
                    javascript: `function inorderTraversal(root) {\n    // 在此修行，写下你的代码\n    \n}`,
                    python: `def inorderTraversal(root):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `vector<int> inorderTraversal(TreeNode* root) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public List<Integer> inorderTraversal(TreeNode root) {\n    // 在此修行，写下你的代码\n}`
                }
            },
            {
                id: "p4_2",
                title: "二叉树的层序遍历",
                description: `给你二叉树的根节点 root ，返回其节点值的层序遍历。（即逐层地，从左到右访问所有节点）。`,
                difficulty: "medium",
                xp: 30,
                tags: ["树", "BFS"],
                examples: [
                    {
                        input: "root = [3,9,20,null,null,15,7]",
                        output: "[[3],[9,20],[15,7]]"
                    }
                ],
                testCases: [
                    { input: "[[3,9,20,null,null,15,7]]", expected: "[[3],[9,20],[15,7]]" },
                    { input: "[[1]]", expected: "[[1]]" },
                    { input: "[[]]", expected: "[]" }
                ],
                starterCode: {
                    javascript: `function levelOrder(root) {\n    // 在此修行，写下你的代码\n    \n}`,
                    python: `def levelOrder(root):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `vector<vector<int>> levelOrder(TreeNode* root) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public List<List<Integer>> levelOrder(TreeNode root) {\n    // 在此修行，写下你的代码\n}`
                }
            }
        ]
    },

    // BOSS关卡
    bossChapter: {
        id: 9,
        title: "终极挑战",
        description: "综合所有知识点的极难题目",
        unlockLevel: 10,
        problems: [
            {
                id: "boss_1",
                title: "N皇后问题",
                description: `按照国际象棋的规则，皇后可以攻击与之处在同一行或同一列或同一斜线上的棋子。\n\nn 皇后问题研究的是如何将 n 个皇后放置在 n×n 的棋盘上，并且使皇后彼此之间不能相互攻击。\n\n给你一个整数 n ，返回所有不同的 n 皇后问题的解决方案。`,
                difficulty: "expert",
                xp: 100,
                tags: ["回溯", "递归", "困难"],
                examples: [
                    {
                        input: "n = 4",
                        output: '[[".Q..","...Q","Q...","..Q."],["..Q.","Q...","...Q",".Q.."]]',
                        explanation: "4皇后问题存在两个不同的解法"
                    }
                ],
                testCases: [
                    { input: "[4]", expected: "2" },
                    { input: "[1]", expected: "1" },
                    { input: "[8]", expected: "92" }
                ],
                starterCode: {
                    javascript: `function solveNQueens(n) {\n    // 在此修行，写下你的代码\n    \n}`,
                    python: `def solveNQueens(n):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `vector<vector<string>> solveNQueens(int n) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public List<List<String>> solveNQueens(int n) {\n    // 在此修行，写下你的代码\n}`
                },
                hints: [
                    "使用回溯算法",
                    "需要检查行、列、对角线",
                    "可以使用位运算优化"
                ]
            }
        ]
    }
};

// 获取所有题目
function getAllProblems() {
    const all = [];
    Object.values(PROBLEMS_DATA).forEach(chapter => {
        chapter.problems.forEach(p => {
            all.push({
                ...p,
                chapterId: chapter.id,
                chapterTitle: chapter.title,
                unlockLevel: chapter.unlockLevel
            });
        });
    });
    return all;
}

// 根据ID获取题目
function getProblemById(id) {
    return getAllProblems().find(p => p.id === id);
}

// 获取章节题目
function getChapterProblems(chapterId) {
    const chapter = Object.values(PROBLEMS_DATA).find(c => c.id === chapterId);
    return chapter ? chapter.problems.map(p => ({...p, chapterId, chapterTitle: chapter.title})) : [];
}

// 导出
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PROBLEMS_DATA, getAllProblems, getProblemById, getChapterProblems };
}
