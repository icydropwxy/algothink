/**
 * 北京大学 POJ (Peking University Online Judge) 经典题目集
 * 来源: http://poj.org/
 * 说明: 精选ACM竞赛经典题目，按算法分类
 */

const POJ_PROBLEMS = {
    // 第10章：POJ经典入门题
    chapter10: {
        id: 10,
        title: "POJ经典入门",
        description: "北京大学ACM在线评测系统经典入门题目",
        unlockLevel: 1,
        problems: [
            {
                id: "poj_1000",
                title: "A+B Problem",
                description: `计算两个整数的和。\n\n这是POJ最简单的题目，用于熟悉OJ系统的输入输出格式。\n\n输入: 两个整数 a 和 b\n输出: a+b的和`,
                difficulty: "easy",
                xp: 10,
                tags: ["入门", "基础"],
                pojId: "1000",
                examples: [
                    {
                        input: "1 2",
                        output: "3",
                        explanation: "1+2=3"
                    }
                ],
                testCases: [
                    { input: "[1, 2]", expected: "3" },
                    { input: "[100, 200]", expected: "300" },
                    { input: "[-50, 50]", expected: "0" }
                ],
                starterCode: {
                    javascript: `function main(a, b) {\n    // 在此修行，写下你的代码\n    return a + b;\n}`,
                    python: `def main(a, b):\n    # 在此修行，写下你的代码\n    return a + b`,
                    cpp: `int main() {\n    int a, b;\n    cin >> a >> b;\n    cout << a + b << endl;\n    return 0;\n}`,
                    java: `public class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int a = sc.nextInt();\n        int b = sc.nextInt();\n        System.out.println(a + b);\n    }\n}`
                }
            },
            {
                id: "poj_1003",
                title: "Hangover",
                description: `计算需要多少张卡片才能使悬垂长度至少达到给定的长度。\n\n假设有n张卡片，每张卡片长度为1单位。将卡片叠放使顶部卡片悬垂于第二张卡片之上，第二张悬垂于第三张之上，以此类推。\n\n第k张卡片相对于第k+1张卡片的最大悬垂长度为 1/(k+1)。\n\n输入: 多个测试用例，每个用例是一个浮点数(0.01到5.20)，表示目标悬垂长度。0.00表示输入结束。\n输出: 对每个用例，输出需要的最小卡片数量。`,
                difficulty: "easy",
                xp: 15,
                tags: ["数学", "模拟"],
                pojId: "1003",
                examples: [
                    {
                        input: "1.00\n3.71\n0.04\n5.19\n0.00",
                        output: "3\n61\n2\n273",
                        explanation: "1.00需要3张卡片，3.71需要61张..."
                    }
                ],
                testCases: [
                    { input: "[1.00]", expected: "3" },
                    { input: "[3.71]", expected: "61" },
                    { input: "[0.04]", expected: "2" }
                ],
                starterCode: {
                    javascript: `function hangover(length) {\n    // 在此修行，写下你的代码\n    // 模拟累加 1/2 + 1/3 + 1/4 + ...\n}`,
                    python: `def hangover(length):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `int hangover(double length) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public int hangover(double length) {\n    // 在此修行，写下你的代码\n}`
                }
            },
            {
                id: "poj_1004",
                title: "Financial Management",
                description: `计算12个月的平均账户余额。\n\nLarry毕业并找到了工作，但他从未记录自己的银行账户余额。银行会发送12个月的账单。请帮助Larry计算他的平均账户余额。\n\n输入: 12行，每行是一个月的余额（正数，最多两位小数）\n输出: 平均值，前面加上$符号，保留两位小数`,
                difficulty: "easy",
                xp: 15,
                tags: ["数学", "平均值"],
                pojId: "1004",
                examples: [
                    {
                        input: "100.00\n489.12\n12454.12\n1234.10\n823.05\n109.20\n5.27\n1542.25\n839.18\n83.99\n1295.01\n1.75",
                        output: "$1581.42",
                        explanation: "12个月总和除以12"
                    }
                ],
                testCases: [
                    { input: "[[100.00, 200.00, 300.00, 400.00, 500.00, 600.00, 700.00, 800.00, 900.00, 1000.00, 1100.00, 1200.00]]", expected: "$650.00" }
                ],
                starterCode: {
                    javascript: `function averageBalance(months) {\n    // 在此修行，写下你的代码\n}`,
                    python: `def average_balance(months):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `double averageBalance(vector<double>& months) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public double averageBalance(double[] months) {\n    // 在此修行，写下你的代码\n}`
                }
            }
        ]
    },

    // 第11章：POJ贪心算法
    chapter11: {
        id: 11,
        title: "POJ贪心算法",
        description: "北京大学OJ经典贪心算法题目",
        unlockLevel: 8,
        problems: [
            {
                id: "poj_1328",
                title: "Radar Installation",
                description: `在海岸线上安装最少数量的雷达覆盖所有岛屿。\n\n假设海岸线是x轴，海洋在x轴上方，陆地在下方。每个岛屿可以看作海中的一个点。雷达只能安装在海岸线上，覆盖半径为d。\n\n输入: 多组测试用例。每组第一行是岛屿数量n和雷达覆盖半径d，接下来n行每行是岛屿坐标(x,y)。\n输出: 最少雷达数量，如果无法覆盖则输出-1。`,
                difficulty: "medium",
                xp: 35,
                tags: ["贪心", "区间覆盖", "几何"],
                pojId: "1328",
                examples: [
                    {
                        input: "3 2\n1 2\n-3 1\n2 1",
                        output: "2",
                        explanation: "需要在海岸线x=-1和x=2处安装雷达"
                    }
                ],
                testCases: [
                    { input: "[[[1, 2], [-3, 1], [2, 1]], 2]", expected: "2" },
                    { input: "[[[0, 2]], 1]", expected: "-1" }
                ],
                starterCode: {
                    javascript: `function minRadar(islands, d) {\n    // 在此修行，写下你的代码\n    // 将每个岛屿转换为雷达可以安装的区间\n    // 然后贪心选择最少的点覆盖所有区间\n}`,
                    python: `def min_radar(islands, d):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `int minRadar(vector<pair<int,int>>& islands, int d) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public int minRadar(int[][] islands, int d) {\n    // 在此修行，写下你的代码\n}`
                }
            },
            {
                id: "poj_1065",
                title: "Wooden Sticks",
                description: `最小化机器加工所有木棍所需的时间。\n\n机器处理木棍需要两个步骤：先准备机器（设为l和w），然后处理木棍。\n\n如果当前木棍的l和w都大于等于前一个木棍的l和w，则不需要准备时间；\n否则需要1单位的准备时间。\n\n输入: 多组测试用例。每组第一行是木棍数量，接下来每行是木棍的长度和重量。\n输出: 最小准备时间`,
                difficulty: "medium",
                xp: 35,
                tags: ["贪心", "动态规划", "LIS"],
                pojId: "1065",
                examples: [
                    {
                        input: "3\n4 9\n5 2\n2 1\n3\n2 2\n1 1\n2 2",
                        output: "2\n1",
                        explanation: "按长度排序后，找重量序列的最长递增子序列"
                    }
                ],
                testCases: [
                    { input: "[[[4, 9], [5, 2], [2, 1]]]", expected: "2" }
                ],
                starterCode: {
                    javascript: `function minSetupTime(sticks) {\n    // 在此修行，写下你的代码\n    // 按长度排序，然后找重量的最少递减序列数\n}`,
                    python: `def min_setup_time(sticks):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `int minSetupTime(vector<pair<int,int>>& sticks) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public int minSetupTime(int[][] sticks) {\n    // 在此修行，写下你的代码\n}`
                }
            },
            {
                id: "poj_2376",
                title: "Cleaning Shifts",
                description: `选择最少数量的奶牛覆盖整个时间段[T, E]。\n\n农夫John有N头奶牛，每头奶牛可以在一个连续的时间段内工作。请选出最少数量的奶牛，使得它们的工作时间覆盖[T, E]。\n\n输入: 第一行是N、T、E。接下来N行每行是奶牛的工作起始和结束时间。\n输出: 最少奶牛数量，如果无法覆盖则输出-1。`,
                difficulty: "medium",
                xp: 35,
                tags: ["贪心", "区间覆盖"],
                pojId: "2376",
                examples: [
                    {
                        input: "3 1 10\n1 4\n3 6\n8 10",
                        output: "3",
                        explanation: "需要选择所有3头奶牛才能覆盖[1,10]"
                    }
                ],
                testCases: [
                    { input: "[[[1, 4], [3, 6], [8, 10]], 1, 10]", expected: "3" }
                ],
                starterCode: {
                    javascript: `function minCows(cows, T, E) {\n    // 在此修行，写下你的代码\n    // 贪心策略：每次选择能覆盖当前起点且延伸最远的区间\n}`,
                    python: `def min_cows(cows, T, E):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `int minCows(vector<pair<int,int>>& cows, int T, int E) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public int minCows(int[][] cows, int T, int E) {\n    // 在此修行，写下你的代码\n}`
                }
            }
        ]
    },

    // 第12章：POJ动态规划
    chapter12: {
        id: 12,
        title: "POJ动态规划",
        description: "北京大学OJ经典动态规划题目",
        unlockLevel: 12,
        problems: [
            {
                id: "poj_1163",
                title: "The Triangle",
                description: `从数字三角形顶端到底端的最大路径和。\n\n给定一个数字三角形，从顶部出发，每次可以走到下一行相邻的数字上，求到达底部的最大路径和。\n\n输入: 第一行是行数n，接下来n行每行有相应数量的数字。\n输出: 最大路径和`,
                difficulty: "easy",
                xp: 25,
                tags: ["动态规划", "基础DP"],
                pojId: "1163",
                examples: [
                    {
                        input: "5\n7\n3 8\n8 1 0\n2 7 4 4\n4 5 2 6 5",
                        output: "30",
                        explanation: "路径: 7->3->8->7->5 = 30"
                    }
                ],
                testCases: [
                    { input: "[[[7], [3, 8], [8, 1, 0], [2, 7, 4, 4], [4, 5, 2, 6, 5]]]", expected: "30" }
                ],
                starterCode: {
                    javascript: `function maxPathSum(triangle) {\n    // 在此修行，写下你的代码\n    // 从下往上或从上往下DP都可以\n}`,
                    python: `def max_path_sum(triangle):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `int maxPathSum(vector<vector<int>>& triangle) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public int maxPathSum(int[][] triangle) {\n    // 在此修行，写下你的代码\n}`
                }
            },
            {
                id: "poj_1458",
                title: "Common Subsequence",
                description: `求两个字符串的最长公共子序列(LCS)长度。\n\n子序列不要求连续，但要求相对顺序不变。\n\n输入: 两个字符串\n输出: LCS的长度`,
                difficulty: "medium",
                xp: 30,
                tags: ["动态规划", "LCS", "字符串"],
                pojId: "1458",
                examples: [
                    {
                        input: "abcfbc abfcab",
                        output: "4",
                        explanation: "LCS是abcb或abfc，长度为4"
                    }
                ],
                testCases: [
                    { input: "[\"abcfbc\", \"abfcab\"]", expected: "4" },
                    { input: "[\"programming\", \"contest\"]", expected: "2" }
                ],
                starterCode: {
                    javascript: `function lcs(s1, s2) {\n    // 在此修行，写下你的代码\n    // dp[i][j] = s1[0..i-1]和s2[0..j-1]的LCS长度\n}`,
                    python: `def lcs(s1, s2):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `int lcs(string& s1, string& s2) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public int lcs(String s1, String s2) {\n    // 在此修行，写下你的代码\n}`
                }
            },
            {
                id: "poj_2533",
                title: "Longest Ordered Subsequence",
                description: `求整数序列的最长递增子序列(LIS)长度。\n\n输入: 序列长度和序列\n输出: LIS长度`,
                difficulty: "medium",
                xp: 30,
                tags: ["动态规划", "LIS", "二分优化"],
                pojId: "2533",
                examples: [
                    {
                        input: "7\n1 7 3 5 9 4 8",
                        output: "4",
                        explanation: "LIS是1,3,5,9或1,3,5,8，长度为4"
                    }
                ],
                testCases: [
                    { input: "[[1, 7, 3, 5, 9, 4, 8]]", expected: "4" },
                    { input: "[[1, 2, 3, 4, 5]]", expected: "5" }
                ],
                starterCode: {
                    javascript: `function lis(nums) {\n    // 在此修行，写下你的代码\n    // O(n^2) DP或O(nlogn)二分优化都可以\n}`,
                    python: `def lis(nums):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `int lis(vector<int>& nums) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public int lis(int[] nums) {\n    // 在此修行，写下你的代码\n}`
                }
            },
            {
                id: "poj_1837",
                title: "Balance",
                description: `用挂钩在天平上平衡。\n\n有一个天平，C个挂钩位置（位置是负数在左，正数在右）。有G个砝码，每个重量已知。求有多少种方法将所有砝码挂上天平使其平衡。\n\n输入: C个挂钩位置，G个砝码重量\n输出: 平衡的方法数`,
                difficulty: "hard",
                xp: 50,
                tags: ["动态规划", "背包", "组合"],
                pojId: "1837",
                examples: [
                    {
                        input: "2 3\n-2 3\n3 4 5",
                        output: "2",
                        explanation: "两种平衡方式"
                    }
                ],
                testCases: [
                    { input: "[[-2, 3], [3, 4, 5]]", expected: "2" }
                ],
                starterCode: {
                    javascript: `function balance(hooks, weights) {\n    // 在此修行，写下你的代码\n    // dp[i][sum] = 使用i个砝码达到力矩和sum的方法数\n}`,
                    python: `def balance(hooks, weights):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `int balance(vector<int>& hooks, vector<int>& weights) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public int balance(int[] hooks, int[] weights) {\n    // 在此修行，写下你的代码\n}`
                }
            }
        ]
    },

    // 第13章：POJ搜索算法
    chapter13: {
        id: 13,
        title: "POJ搜索算法",
        description: "北京大学OJ经典搜索算法题目",
        unlockLevel: 15,
        problems: [
            {
                id: "poj_1753",
                title: "Flip Game",
                description: `翻转棋子游戏的最小步数。\n\n4x4棋盘，每个格子有黑白两面。每次选择一个格子，它和上下左右相邻格子的颜色都会翻转。求将所有格子变成全黑或全白的最小步数，如果不可能则输出"Impossible"。\n\n输入: 4x4的棋盘状态（b=黑，w=白）\n输出: 最小步数或Impossible`,
                difficulty: "medium",
                xp: 40,
                tags: ["搜索", "BFS", "状态压缩"],
                pojId: "1753",
                examples: [
                    {
                        input: "bwwb\nbbwb\nbwwb\nbwww",
                        output: "4",
                        explanation: "最少需要4步翻转"
                    }
                ],
                testCases: [
                    { input: "[[\"bwwb\", \"bbwb\", \"bwwb\", \"bwww\"]]", expected: "4" }
                ],
                starterCode: {
                    javascript: `function flipGame(board) {\n    // 在此修行，写下你的代码\n    // BFS搜索，每个状态是一个16位二进制数\n}`,
                    python: `def flip_game(board):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `int flipGame(vector<string>& board) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public int flipGame(String[] board) {\n    // 在此修行，写下你的代码\n}`
                }
            },
            {
                id: "poj_2965",
                title: "The Pilots Brothers' refrigerator",
                description: `打开冰箱的最少步数。\n\n4x4的冰箱，每个格子有一把锁（+表示锁上，-表示打开）。每次选择一个格子，该格子所在行和列的所有锁状态都会翻转。求打开所有锁的最少步数和具体方案。\n\n输入: 4x4的锁状态\n输出: 最小步数，以及每步选择的坐标`,
                difficulty: "hard",
                xp: 50,
                tags: ["搜索", "高斯消元", "BFS"],
                pojId: "2965",
                examples: [
                    {
                        input: "-+--\n----\n----\n-+--",
                        output: "6",
                        explanation: "需要6步才能打开所有锁"
                    }
                ],
                testCases: [
                    { input: "[[\"-+--\", \"----\", \"----\", \"-+--\"]]", expected: "6" }
                ],
                starterCode: {
                    javascript: `function openRefrigerator(locks) {\n    // 在此修行，写下你的代码\n    // 类似熄灯问题，可以用高斯消元或BFS\n}`,
                    python: `def open_refrigerator(locks):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `int openRefrigerator(vector<string>& locks) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public int openRefrigerator(String[] locks) {\n    // 在此修行，写下你的代码\n}`
                }
            }
        ]
    },

    // 第14章：POJ图论
    chapter14: {
        id: 14,
        title: "POJ图论算法",
        description: "北京大学OJ经典图论算法题目",
        unlockLevel: 18,
        problems: [
            {
                id: "poj_1125",
                title: "Stockbroker Grapevine",
                description: `选择消息传播最快的股票经纪人。\n\n有N个股票经纪人，每个经纪人可以联系一些其他经纪人，每次联系需要一定时间。选择一个经纪人，使得他将消息传播给所有人的时间最短。\n\n输入: 多个测试用例，每个用例包括每个经纪人的联系列表和时间\n输出: 选择的经纪人编号和最短传播时间`,
                difficulty: "medium",
                xp: 35,
                tags: ["图论", "最短路", "Floyd"],
                pojId: "1125",
                examples: [
                    {
                        input: "3\n2 2 4 3 5\n2 1 2 3 6\n2 1 2 2 2",
                        output: "3 2",
                        explanation: "选择第3个经纪人，最短时间为2"
                    }
                ],
                testCases: [
                    { input: "[[[2, 4], [1, 2]], [[1, 2], [3, 6]], [[1, 2], [2, 2]]]", expected: "3" }
                ],
                starterCode: {
                    javascript: `function bestBroker(connections) {\n    // 在此修行，写下你的代码\n    // Floyd-Warshall求全源最短路\n}`,
                    python: `def best_broker(connections):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `pair<int,int> bestBroker(vector<vector<pair<int,int>>>& connections) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public int[] bestBroker(int[][][] connections) {\n    // 在此修行，写下你的代码\n}`
                }
            },
            {
                id: "poj_2387",
                title: "Til the Cows Come Home",
                description: `求从牧场1到牧场N的最短路径。\n\n农夫John的农场有T条双向道路连接N个牧场。求从牧场1到牧场N的最短距离。\n\n输入: T和N，接下来T行每行是道路的两个端点和长度\n输出: 最短距离`,
                difficulty: "medium",
                xp: 35,
                tags: ["图论", "最短路", "Dijkstra"],
                pojId: "2387",
                examples: [
                    {
                        input: "5 5\n1 2 3\n1 3 2\n2 4 2\n3 4 1\n4 5 3",
                        output: "6",
                        explanation: "最短路径: 1->3->4->5 = 2+1+3 = 6"
                    }
                ],
                testCases: [
                    { input: "[[[1, 2, 3], [1, 3, 2], [2, 4, 2], [3, 4, 1], [4, 5, 3]], 5]", expected: "6" }
                ],
                starterCode: {
                    javascript: `function shortestPath(edges, n) {\n    // 在此修行，写下你的代码\n    // Dijkstra算法求最短路\n}`,
                    python: `def shortest_path(edges, n):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `int shortestPath(vector<vector<int>>& edges, int n) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public int shortestPath(int[][] edges, int n) {\n    // 在此修行，写下你的代码\n}`
                }
            }
        ]
    },

    // 第15章：POJ数学问题
    chapter15: {
        id: 15,
        title: "POJ数学问题",
        description: "北京大学OJ经典数学算法题目",
        unlockLevel: 20,
        problems: [
            {
                id: "poj_1006",
                title: "Biorhythms",
                description: `计算下一个三个生物节律高峰期的日期。\n\n人的体力、情绪、智力周期分别为23、28、33天。给定某人在某年某月某日的三个节律状态（距离高峰期的天数），计算下一个三个节律同时处于高峰期的日期。\n\n输入: 多个测试用例，每个用例包括当天的三个节律状态和日期\n输出: 距离目标日期的天数`,
                difficulty: "medium",
                xp: 40,
                tags: ["数学", "中国剩余定理"],
                pojId: "1006",
                examples: [
                    {
                        input: "0 0 0 0\n0 0 0 100\n5 20 34 325",
                        output: "Case 1: the next triple peak occurs in 21252 days.\nCase 2: the next triple peak occurs in 21152 days.\nCase 3: the next triple peak occurs in 19575 days.",
                        explanation: "使用中国剩余定理求解"
                    }
                ],
                testCases: [
                    { input: "[0, 0, 0, 0]", expected: "21252" }
                ],
                starterCode: {
                    javascript: `function biorhythms(physical, emotional, intellectual, days) {\n    // 在此修行，写下你的代码\n    // 中国剩余定理求解\n}`,
                    python: `def biorhythms(physical, emotional, intellectual, days):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `int biorhythms(int p, int e, int i, int d) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public int biorhythms(int p, int e, int i, int d) {\n    // 在此修行，写下你的代码\n}`
                }
            },
            {
                id: "poj_1019",
                title: "Number Sequence",
                description: `求数字序列的第N位。\n\n序列S由所有正整数拼接而成：S = 123456789101112131415...\n给定N，求S的第N位数字。\n\n输入: 多个测试用例，每个是一个正整数N\n输出: 第N位数字`,
                difficulty: "medium",
                xp: 40,
                tags: ["数学", "找规律", "模拟"],
                pojId: "1019",
                examples: [
                    {
                        input: "8\n3\n21",
                        output: "2\n3\n1",
                        explanation: "S的第8位是2(12345678的第8位)，第3位是3，第21位是1"
                    }
                ],
                testCases: [
                    { input: "[8]", expected: "2" },
                    { input: "[3]", expected: "3" },
                    { input: "[21]", expected: "1" }
                ],
                starterCode: {
                    javascript: `function findDigit(n) {\n    // 在此修行，写下你的代码\n    // 先确定N在哪个数字范围内，再确定是哪一位\n}`,
                    python: `def find_digit(n):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `int findDigit(int n) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public int findDigit(int n) {\n    // 在此修行，写下你的代码\n}`
                }
            }
        ]
    },

    // 第16章：POJ字符串处理
    chapter16: {
        id: 16,
        title: "POJ字符串处理",
        description: "北京大学OJ经典字符串算法题目",
        unlockLevel: 22,
        problems: [
            {
                id: "poj_1035",
                title: "Spell checker",
                description: `拼写检查器。\n\n给定一个字典，检查每个查询单词：\n1. 如果在字典中，输出"is correct"\n2. 如果可以通过一次操作（删除、插入、替换一个字符）变成字典中的单词，输出所有可能的正确单词\n3. 否则输出为空\n\n输入: 字典单词列表，查询单词列表\n输出: 每个查询的处理结果`,
                difficulty: "medium",
                xp: 40,
                tags: ["字符串", "模拟", "编辑距离"],
                pojId: "1035",
                examples: [
                    {
                        input: "this\nis\na\ntest\ntset\n#
this\ntihs\ntest\ntset\n#",
                        output: "this is correct\ntihs is a variant of this\ntest is correct\ntset is a variant of test",
                        explanation: "编辑距离为1的匹配"
                    }
                ],
                testCases: [
                    { input: "[[\"this\", \"is\", \"a\", \"test\"], \"tihs\"]", expected: "this" }
                ],
                starterCode: {
                    javascript: `function spellChecker(dictionary, queries) {\n    // 在此修行，写下你的代码\n    // 检查编辑距离是否为0或1\n}`,
                    python: `def spell_checker(dictionary, queries):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `vector<string> spellChecker(vector<string>& dict, vector<string>& queries) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public String[] spellChecker(String[] dict, String[] queries) {\n    // 在此修行，写下你的代码\n}`
                }
            },
            {
                id: "poj_1936",
                title: "All in All",
                description: `判断s2是否是s1的子序列。\n\n输入: 多组测试用例，每行两个字符串s1和s2\n输出: 如果s2是s1的子序列则输出"Yes"，否则输出"No"`,
                difficulty: "easy",
                xp: 20,
                tags: ["字符串", "子序列", "双指针"],
                pojId: "1936",
                examples: [
                    {
                        input: "sequence subsequence\nperson compression\nVERDI vivaVittorioEmanueleReDiItalia",
                        output: "Yes\nNo\nYes",
                        explanation: "subsequence是sequence的子序列"
                    }
                ],
                testCases: [
                    { input: "[\"sequence\", \"subsequence\"]", expected: "Yes" },
                    { input: "[\"person\", \"compression\"]", expected: "No" }
                ],
                starterCode: {
                    javascript: `function isSubsequence(s1, s2) {\n    // 在此修行，写下你的代码\n    // 双指针判断子序列\n}`,
                    python: `def is_subsequence(s1, s2):\n    # 在此修行，写下你的代码\n    pass`,
                    cpp: `bool isSubsequence(string& s1, string& s2) {\n    // 在此修行，写下你的代码\n}`,
                    java: `public boolean isSubsequence(String s1, String s2) {\n    // 在此修行，写下你的代码\n}`
                }
            }
        ]
    }
};

// 合并POJ题目到主题库
function mergePOJProblems() {
    if (typeof PROBLEMS_DATA !== 'undefined') {
        Object.assign(PROBLEMS_DATA, POJ_PROBLEMS);
        console.log('POJ经典题目已导入犀燃闯关系统！');
        console.log(`新增 ${Object.keys(POJ_PROBLEMS).length} 个章节，共 ${Object.values(POJ_PROBLEMS).reduce((sum, ch) => sum + ch.problems.length, 0)} 道题目`);
    }
}

// 导出
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { POJ_PROBLEMS, mergePOJProblems };
}
