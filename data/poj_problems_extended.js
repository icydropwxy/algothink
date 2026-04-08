/**
 * 北京大学 POJ 扩展题目集 - 更多经典ACM题目
 * 包含数据结构、计算几何、网络流等高级主题
 */

const POJ_PROBLEMS_EXTENDED = {
    // 第17章：POJ数据结构进阶
    chapter17: {
        id: 17,
        title: "POJ数据结构进阶",
        description: "高级数据结构：并查集、线段树、树状数组、Trie",
        unlockLevel: 25,
        problems: [
            {
                id: "poj_1611",
                title: "The Suspects",
                description: `找出与0号嫌疑人同组的所有嫌疑人数量。\n\n严重急性呼吸系统综合症(SARS)是一种以非典型肺炎为特征的疾病。 suspect0可能感染了SARS，所有与他直接或间接接触的人都可能是 suspect。\n\n输入: 多组测试用例。每组第一行是学生数n和组数m，接下来m行每行第一个数是组的大小，后面是组员编号。\n输出: 与0号嫌疑人同组的总人数`,
                difficulty: "easy",
                xp: 25,
                tags: ["并查集", "集合"],
                pojId: "1611",
                examples: [
                    {
                        input: "100 4\n2 1 2\n5 10 13 11 12 14\n2 0 1\n2 99 2",
                        output: "4",
                        explanation: "0、1、2、99在同一组，共4人"
                    }
                ],
                testCases: [
                    { input: "[[[2, 1, 2], [5, 10, 13, 11, 12, 14], [2, 0, 1], [2, 99, 2]], 100]", expected: "4" }
                ],
                starterCode: {
                    javascript: `function countSuspects(groups, n) {\n    // 在此修行，写下你的代码\n    // 使用并查集合并同组人员\n}`,
                    python: `def count_suspects(groups, n):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `int countSuspects(vector<vector<int>>& groups, int n) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public int countSuspects(int[][] groups, int n) {\n    // 在此修行，写下你的代码\n}`
                }
            },
            {
                id: "poj_2352",
                title: "Stars",
                description: `计算每个级别的星星数量。\n\n天空中有n颗星星，每颗星星有坐标(x,y)。一颗星星的级别等于在它左下方（x坐标小于等于且y坐标小于等于）的星星数量。\n\n输入: 第一行是星星数量n，接下来n行每行是两个整数表示星星坐标\n输出: 每个级别(0到n-1)的星星数量`,
                difficulty: "medium",
                xp: 40,
                tags: ["树状数组", "BIT", "坐标压缩"],
                pojId: "2352",
                examples: [
                    {
                        input: "5\n1 1\n5 1\n7 1\n3 3\n5 5",
                        output: "1\n2\n1\n1\n0",
                        explanation: "级别0:1颗，级别1:2颗，级别2:1颗..."
                    }
                ],
                testCases: [
                    { input: "[[[1, 1], [5, 1], [7, 1], [3, 3], [5, 5]]]", expected: "1,2,1,1,0" }
                ],
                starterCode: {
                    javascript: `function countStars(stars) {\n    // 在此修行，写下你的代码\n    // 按y坐标排序，用树状数组维护x坐标\n}`,
                    python: `def count_stars(stars):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `vector<int> countStars(vector<pair<int,int>>& stars) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public int[] countStars(int[][] stars) {\n    // 在此修行，写下你的代码\n}`
                }
            },
            {
                id: "poj_2828",
                title: "Buy Tickets",
                description: `模拟插队买票的过程。\n\n有n个人排队买票，第i个人来的时候，如果pos[i]位置空着，他就站在那里；否则他会把pos[i]位置上的人以及后面所有人都向后推一个位置。\n\n输入: 第一行是人数n，接下来n行每行是位置和值\n输出: 最终的队伍顺序`,
                difficulty: "hard",
                xp: 50,
                tags: ["线段树", "逆序处理"],
                pojId: "2828",
                examples: [
                    {
                        input: "5\n0 1\n1 2\n0 3\n2 4\n1 5",
                        output: "3 1 5 2 4",
                        explanation: "逆序插入，使用线段树维护空位"
                    }
                ],
                testCases: [
                    { input: "[[[0, 1], [1, 2], [0, 3], [2, 4], [1, 5]]]", expected: "3 1 5 2 4" }
                ],
                starterCode: {
                    javascript: `function buyTickets(people) {\n    // 在此修行，写下你的代码\n    // 逆序处理，用线段树找第k个空位\n}`,
                    python: `def buy_tickets(people):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `vector<int> buyTickets(vector<pair<int,int>>& people) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public int[] buyTickets(int[][] people) {\n    // 在此修行，写下你的代码\n}`
                }
            },
            {
                id: "poj_2001",
                title: "Shortest Prefixes",
                description: `为每个单词找最短的唯一前缀。\n\n给定一组单词，为每个单词找出能唯一标识它的最短前缀。如果没有这样的前缀（即该单词是另一个单词的前缀），则输出整个单词。\n\n输入: 一组单词\n输出: 每个单词及其最短唯一前缀`,
                difficulty: "medium",
                xp: 35,
                tags: ["Trie树", "前缀树"],
                pojId: "2001",
                examples: [
                    {
                        input: "car\ncat\ncut\ncute",
                        output: "car car\ncat cat\ncut cut\ncute cut",
                        explanation: "cut和cute的前缀cut重复，所以cut输出整个单词"
                    }
                ],
                testCases: [
                    { input: "[[\"car\", \"cat\", \"cut\", \"cute\"]]", expected: "car,cat,cut,cut" }
                ],
                starterCode: {
                    javascript: `function shortestPrefix(words) {\n    // 在此修行，写下你的代码\n    // 构建Trie树，记录每个节点访问次数\n}`,
                    python: `def shortest_prefix(words):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `vector<string> shortestPrefix(vector<string>& words) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public String[] shortestPrefix(String[] words) {\n    // 在此修行，写下你的代码\n}`
                }
            }
        ]
    },

    // 第18章：POJ计算几何
    chapter18: {
        id: 18,
        title: "POJ计算几何",
        description: "ACM竞赛必备：凸包、线段相交、面积计算",
        unlockLevel: 28,
        problems: [
            {
                id: "poj_1113",
                title: "Wall",
                description: `计算包围所有点的最小围墙长度。\n\n需要建造一堵墙包围所有房子，墙距离每个房子至少L距离。求墙的最小长度。\n\n输入: 第一行是房子数量n和距离L，接下来n行是房子坐标\n输出: 墙的最小长度（向上取整）`,
                difficulty: "medium",
                xp: 45,
                tags: ["计算几何", "凸包"],
                pojId: "1113",
                examples: [
                    {
                        input: "9 100\n200 400\n300 400\n300 300\n400 300\n400 400\n500 400\n500 200\n350 200\n200 200",
                        output: "1628",
                        explanation: "凸包周长 + 2πL"
                    }
                ],
                testCases: [
                    { input: "[[[200, 400], [300, 400], [300, 300], [400, 300]], 100]", expected: "528" }
                ],
                starterCode: {
                    javascript: `function wallLength(houses, L) {\n    // 在此修行，写下你的代码\n    // 求凸包，计算周长，加上圆周长\n}`,
                    python: `def wall_length(houses, L):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `int wallLength(vector<pair<int,int>>& houses, int L) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public int wallLength(int[][] houses, int L) {\n    // 在此修行，写下你的代码\n}`
                }
            },
            {
                id: "poj_1654",
                title: "Area",
                description: `计算多边形面积。\n\n从原点出发，按照给定的移动指令行走，最后回到原点形成一个多边形。计算这个多边形的面积。\n\n输入: 多组测试用例，每个用例是一串移动指令（1-8表示8个方向）\n输出: 多边形面积的两倍（保证是整数）`,
                difficulty: "medium",
                xp: 40,
                tags: ["计算几何", "多边形面积", "叉积"],
                pojId: "1654",
                examples: [
                    {
                        input: "1\n5\n55\n555\n5555\n55555\n555555\n444444\n44444\n4444\n444\n44\n4\n0",
                        output: "250",
                        explanation: "使用叉积公式计算多边形面积"
                    }
                ],
                testCases: [
                    { input: "[[1, 5, 55, 555]]", expected: "8" }
                ],
                starterCode: {
                    javascript: `function polygonArea(moves) {\n    // 在此修行，写下你的代码\n    // 使用叉积公式：S = 0.5 * |Σ(xi*yi+1 - xi+1*yi)|\n}`,
                    python: `def polygon_area(moves):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `int polygonArea(vector<int>& moves) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public int polygonArea(int[] moves) {\n    // 在此修行，写下你的代码\n}`
                }
            },
            {
                id: "poj_1269",
                title: "Intersecting Lines",
                description: `判断两条直线的关系并求交点。\n\n输入: 多组测试用例，每组给出两条直线的两个端点\n输出: 判断两直线是平行、重合还是相交，如果相交输出交点`,
                difficulty: "medium",
                xp: 40,
                tags: ["计算几何", "直线相交"],
                pojId: "1269",
                examples: [
                    {
                        input: "5\n0 0 4 4\n0 4 4 0\n0 0 2 2\n4 4 6 6\n0 0 2 2\n2 2 4 4",
                        output: "POINT 2.00 2.00\nNONE\nLINE",
                        explanation: "第一组相交于(2,2)，第二组平行，第三组重合"
                    }
                ],
                testCases: [
                    { input: "[[[0, 0, 4, 4], [0, 4, 4, 0]]]", expected: "POINT 2.00 2.00" }
                ],
                starterCode: {
                    javascript: `function lineIntersect(line1, line2) {\n    // 在此修行，写下你的代码\n    // 判断平行、重合、相交\n}`,
                    python: `def line_intersect(line1, line2):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `string lineIntersect(vector<int>& line1, vector<int>& line2) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public String lineIntersect(int[] line1, int[] line2) {\n    // 在此修行，写下你的代码\n}`
                }
            }
        ]
    },

    // 第19章：POJ网络流与匹配
    chapter19: {
        id: 19,
        title: "POJ网络流与匹配",
        description: "高级算法：最大流、二分图匹配、最小费用流",
        unlockLevel: 32,
        problems: [
            {
                id: "poj_1273",
                title: "Drainage Ditches",
                description: `计算从池塘到溪流的最大水流量。\n\nFarmer John有n条排水沟连接池塘和溪流，每条沟有最大流量限制。计算从池塘到溪流的最大流量。\n\n输入: 多组测试用例。每组第一行是沟数n和节点数m，接下来n行每行是起点终点和容量\n输出: 最大流量`,
                difficulty: "medium",
                xp: 50,
                tags: ["网络流", "最大流", "Edmonds-Karp"],
                pojId: "1273",
                examples: [
                    {
                        input: "5 4\n1 2 40\n1 4 20\n2 4 20\n2 3 30\n3 4 10",
                        output: "50",
                        explanation: "使用Edmonds-Karp或Dinic算法求最大流"
                    }
                ],
                testCases: [
                    { input: "[[[1, 2, 40], [1, 4, 20], [2, 4, 20], [2, 3, 30], [3, 4, 10]], 4]", expected: "50" }
                ],
                starterCode: {
                    javascript: `function maxFlow(edges, n) {\n    // 在此修行，写下你的代码\n    // Edmonds-Karp算法或Dinic算法\n}`,
                    python: `def max_flow(edges, n):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `int maxFlow(vector<vector<int>>& edges, int n) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public int maxFlow(int[][] edges, int n) {\n    // 在此修行，写下你的代码\n}`
                }
            },
            {
                id: "poj_2239",
                title: "Selecting Courses",
                description: `为每个学生选择课程，使得课程数量最大化。\n\n有n个学生，每个学生可以选择在某个时间段上的某些课程。每个学生同一时间只能上一门课，每门课同一时间只能被一个学生选。求最多能选多少门课。\n\n输入: 多个测试用例，每个用例给出学生的可选课程\n输出: 最多可选课程数`,
                difficulty: "medium",
                xp: 45,
                tags: ["二分图匹配", "匈牙利算法"],
                pojId: "2239",
                examples: [
                    {
                        input: "3\n3 1 2 3\n3 1 2 3\n3 1 2 3",
                        output: "3",
                        explanation: "每个学生选一门不同的课，匈牙利算法求解"
                    }
                ],
                testCases: [
                    { input: "[[[1, 2, 3], [1, 2, 3], [1, 2, 3]]]", expected: "3" }
                ],
                starterCode: {
                    javascript: `function maxCourses(students) {\n    // 在此修行，写下你的代码\n    // 匈牙利算法求二分图最大匹配\n}`,
                    python: `def max_courses(students):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `int maxCourses(vector<vector<int>>& students) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public int maxCourses(int[][] students) {\n    // 在此修行，写下你的代码\n}`
                }
            },
            {
                id: "poj_2195",
                title: "Going Home",
                description: `最小费用将所有人送回家。\n\n网格上有m个人和m个房子，每个人需要回到一个不同的家。移动一步的代价是1，求最小总代价。\n\n输入: 多组测试用例，给出网格大小和布局\n输出: 最小总代价`,
                difficulty: "hard",
                xp: 60,
                tags: ["最小费用流", "网络流", "KM算法"],
                pojId: "2195",
                examples: [
                    {
                        input: "2 2\n.m\nH.\n5 5\nHH..m\n.....\n.....\n.....\nmm..H",
                        output: "2\n10",
                        explanation: "最小费用流或KM算法求解二分图最优匹配"
                    }
                ],
                testCases: [
                    { input: "[[['.', 'm'], ['H', '.']]]", expected: "2" }
                ],
                starterCode: {
                    javascript: `function minCost(grid) {\n    // 在此修行，写下你的代码\n    // 最小费用最大流或KM算法\n}`,
                    python: `def min_cost(grid):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `int minCost(vector<string>& grid) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public int minCost(String[] grid) {\n    // 在此修行，写下你的代码\n}`
                }
            }
        ]
    },

    // 第20章：POJ数论与组合
    chapter20: {
        id: 20,
        title: "POJ数论与组合",
        description: "数学算法：素数、GCD、快速幂、组合数学",
        unlockLevel: 26,
        problems: [
            {
                id: "poj_2262",
                title: "Goldbach's Conjecture",
                description: `验证哥德巴赫猜想。\n\n哥德巴赫猜想：任何大于2的偶数都可以表示为两个素数之和。对于给定的偶数n，找出两个素数p和q使得p+q=n。\n\n输入: 多个偶数(6到1000000)，0表示结束\n输出: 形如n = p + q的形式`,
                difficulty: "easy",
                xp: 30,
                tags: ["素数", "筛法", "数论"],
                pojId: "2262",
                examples: [
                    {
                        input: "8\n20\n0",
                        output: "8 = 3 + 5\n20 = 3 + 17",
                        explanation: "8=3+5，20=3+17或7+13"
                    }
                ],
                testCases: [
                    { input: "[8]", expected: "3 5" },
                    { input: "[20]", expected: "3 17" }
                ],
                starterCode: {
                    javascript: `function goldbach(n) {\n    // 在此修行，写下你的代码\n    // 筛法预处理素数，然后遍历找p和n-p都是素数\n}`,
                    python: `def goldbach(n):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `pair<int,int> goldbach(int n) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public int[] goldbach(int n) {\n    // 在此修行，写下你的代码\n}`
                }
            },
            {
                id: "poj_1995",
                title: "Raising Modulo Numbers",
                description: `计算模幂的和。\n\n给定n个形如a^b的项，计算它们的和对M取模的结果。\n\n输入: 第一行是测试用例数，每个用例给出M、n和n对(a,b)\n输出: 模幂的和`,
                difficulty: "easy",
                xp: 25,
                tags: ["快速幂", "模运算"],
                pojId: "1995",
                examples: [
                    {
                        input: "1\n13 3\n2 3\n3 3\n6 2",
                        output: "8",
                        explanation: "2^3 + 3^3 + 6^2 = 8 + 27 + 36 = 71 ≡ 8 (mod 13)"
                    }
                ],
                testCases: [
                    { input: "[[[2, 3], [3, 3], [6, 2]], 13]", expected: "8" }
                ],
                starterCode: {
                    javascript: `function modPowSum(terms, M) {\n    // 在此修行，写下你的代码\n    // 快速幂算法\n}`,
                    python: `def mod_pow_sum(terms, M):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `int modPowSum(vector<pair<int,int>>& terms, int M) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public int modPowSum(int[][] terms, int M) {\n    // 在此修行，写下你的代码\n}`
                }
            },
            {
                id: "poj_2409",
                title: "Let it Bead",
                description: `计算不同项链的数量（Burnside引理/Polya定理）。\n\n用c种颜色的n颗珠子制作项链，考虑旋转和翻转同构，计算不同的项链数量。\n\n输入: 多组c和n，0 0结束\n输出: 不同项链数量`,
                difficulty: "hard",
                xp: 60,
                tags: ["Polya定理", "Burnside引理", "群论"],
                pojId: "2409",
                examples: [
                    {
                        input: "3 4\n2 2\n0 0",
                        output: "21\n3",
                        explanation: "使用Polya定理计算项链数量"
                    }
                ],
                testCases: [
                    { input: "[3, 4]", expected: "21" },
                    { input: "[2, 2]", expected: "3" }
                ],
                starterCode: {
                    javascript: `function necklace(c, n) {\n    // 在此修行，写下你的代码\n    // Polya定理：枚举所有置换，计算不动点数平均值\n}`,
                    python: `def necklace(c, n):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `long long necklace(int c, int n) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public long necklace(int c, int n) {\n    // 在此修行，写下你的代码\n}`
                }
            }
        ]
    },

    // 第21章：POJ高级搜索
    chapter21: {
        id: 21,
        title: "POJ高级搜索",
        description: "搜索优化：双向BFS、A*、迭代加深、 Dancing Links",
        unlockLevel: 30,
        problems: [
            {
                id: "poj_1077",
                title: "Eight",
                description: `八数码问题的最短解法。\n\n给定3x3的方格，其中有1-8的数字和一个空格。每次可以将空格相邻的数字移入空格。求到达目标状态(1 2 3 4 5 6 7 8 x)的最少步数和解法。\n\n输入: 初始状态的九宫格\n输出: 最少步数和解法路径`,
                difficulty: "hard",
                xp: 60,
                tags: ["A*算法", "启发式搜索", "康托展开"],
                pojId: "1077",
                examples: [
                    {
                        input: "2 3 4 1 5 x 7 6 8",
                        output: "ullddrurdllurdruldr",
                        explanation: "使用A*算法，曼哈顿距离作为启发函数"
                    }
                ],
                testCases: [
                    { input: "[[2, 3, 4, 1, 5, 0, 7, 6, 8]]", expected: "ullddrurdllurdruldr" }
                ],
                starterCode: {
                    javascript: `function eightPuzzle(start) {\n    // 在此修行，写下你的代码\n    // A*算法，使用康托展开进行状态压缩\n}`,
                    python: `def eight_puzzle(start):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `string eightPuzzle(vector<int>& start) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public String eightPuzzle(int[] start) {\n    // 在此修行，写下你的代码\n}`
                }
            },
            {
                id: "poj_1084",
                title: "Square Destroyer",
                description: `破坏正方形的最少火柴数。\n\n给定由n×n根火柴组成的正方形网格，移除一些火柴使得所有正方形都被破坏。求最少移除的火柴数。\n\n输入: 多组测试用例，给出正方形大小和被破坏的火柴\n输出: 最少移除的火柴数`,
                difficulty: "expert",
                xp: 80,
                tags: ["DLX", "舞蹈链", "精确覆盖"],
                pojId: "1084",
                examples: [
                    {
                        input: "1\n0\n2\n0\n3\n0",
                        output: "4\n12\n24",
                        explanation: "使用Dancing Links(X算法)求解精确覆盖问题"
                    }
                ],
                testCases: [
                    { input: "[1, []]", expected: "4" },
                    { input: "[2, []]", expected: "12" }
                ],
                starterCode: {
                    javascript: `function squareDestroyer(n, broken) {\n    // 在此修行，写下你的代码\n    // 转化为精确覆盖问题，使用DLX算法\n}`,
                    python: `def square_destroyer(n, broken):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `int squareDestroyer(int n, vector<int>& broken) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public int squareDestroyer(int n, int[] broken) {\n    // 在此修行，写下你的代码\n}`
                }
            }
        ]
    }
};

// 导出
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { POJ_PROBLEMS_EXTENDED };
}
