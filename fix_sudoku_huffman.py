#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import codecs

def write_with_bom(filepath, content):
    with open(filepath, 'wb') as f:
        f.write(codecs.BOM_UTF8 + content.encode('utf-8'))
    print(f"Generated: {filepath}")

# ========== SUDOKU ==========
sudoku_content = '''<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>数独求解 - 回溯算法 | 犀燃</title>
<link rel="stylesheet" href="../css/common.css">
<style>
.sudoku-container { background: var(--gray-900); border-radius: 12px; padding: 30px; min-height: 500px; }
.difficulty-selector { display: flex; gap: 8px; margin-bottom: 20px; justify-content: center; }
.difficulty-btn { padding: 8px 20px; border: 1px solid var(--gray-300); background: white; border-radius: 8px; cursor: pointer; font-size: 14px; transition: all 0.2s; }
.difficulty-btn.active { background: #3b82f6; color: white; border-color: #3b82f6; }
.sudoku-board { display: grid; grid-template-columns: repeat(9, 50px); gap: 1px; background: #1f2937; padding: 8px; border-radius: 8px; margin: 0 auto; width: fit-content; }
.cell { width: 50px; height: 50px; background: white; display: flex; align-items: center; justify-content: center; font-size: 20px; font-weight: 600; color: #1f2937; cursor: pointer; transition: all 0.2s; position: relative; }
.cell:nth-child(3n):not(:nth-child(9n)) { border-right: 2px solid #374151; }
.cell:nth-child(n+19):nth-child(-n+27), .cell:nth-child(n+46):nth-child(-n+54) { border-bottom: 2px solid #374151; }
.cell.fixed { background: #e5e7eb; color: #1f2937; font-weight: bold; }
.cell.trying { background: #f59e0b; color: white; animation: pulse 0.5s infinite; }
.cell.success { background: #22c55e; color: white; }
.cell.backtrack { background: #ef4444; color: white; }
@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.7; } }
.stats-panel { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 24px; }
.stat-item { background: rgba(255,255,255,0.05); padding: 16px; border-radius: 8px; text-align: center; }
.stat-label { font-size: 12px; color: #9ca3af; margin-bottom: 4px; }
.stat-value { font-size: 24px; font-weight: bold; color: #22c55e; }
.legend { display: flex; gap: 16px; font-size: 12px; flex-wrap: wrap; margin-bottom: 16px; justify-content: center; }
.legend-item { display: flex; align-items: center; gap: 6px; }
.legend-color { width: 20px; height: 20px; border-radius: 4px; }
.controls { display: flex; gap: 16px; align-items: center; margin-top: 16px; flex-wrap: wrap; }
.control-group { display: flex; gap: 8px; }
.control-btn { padding: 10px 16px; background: var(--gray-100); border: none; border-radius: 8px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.2s; }
.control-btn:hover { background: var(--gray-200); }
.control-btn.primary { background: #3b82f6; color: white; }
.control-btn.primary:hover { background: #2563eb; }
.speed-control { display: flex; align-items: center; gap: 8px; }
.speed-slider { width: 100px; }
.step-counter { margin-left: auto; font-size: 14px; color: var(--gray-600); }
.input-section { margin-top: 16px; padding: 16px; background: var(--gray-50); border-radius: 8px; }
</style>
</head>
<body>
<nav class="navbar">
<div class="nav-container">
<a href="../index.html" class="logo"><span>犀燃</span></a>
<ul class="nav-links">
<li><a href="../index.html">首页</a></li>
<li><a href="../index.html#algorithms" class="active">经典算法讲解</a></li>
</ul>
</div>
</nav>
<div class="breadcrumb">
<a href="../index.html">首页</a><span>/</span>
<a href="paradigm.html">设计范式</a><span>/</span>
<a href="paradigm.html#backtrack">回溯法</a><span>/</span>
<span>数独求解</span>
</div>
<div class="main-container">
<aside class="sidebar">
<div class="sidebar-title">算法目录</div>
<ul class="algo-list">
<li class="algo-category">
<div class="category-name">动态规划</div>
<a href="fibonacci.html" class="algo-item">斐波那契数列</a>
<a href="knapsack.html" class="algo-item">0/1背包问题</a>
<a href="lcs.html" class="algo-item">最长公共子序列</a>
<a href="edit-distance.html" class="algo-item">编辑距离</a>
<a href="matrix-chain.html" class="algo-item">矩阵链乘法</a>
</li>
<li class="algo-category">
<div class="category-name">贪心算法</div>
<a href="activity-selection.html" class="algo-item">活动选择问题</a>
<a href="huffman.html" class="algo-item">哈夫曼编码</a>
</li>
<li class="algo-category">
<div class="category-name">回溯法</div>
<a href="n-queens.html" class="algo-item">N皇后问题</a>
<a href="sudoku.html" class="algo-item active">数独求解</a>
</li>
</ul>
</aside>
<main class="content">
<div class="card">
<div class="algo-header">
<div>
<h1 class="algo-title">数独求解 (Sudoku Solver)</h1>
<p class="algo-subtitle">使用回溯算法解决数独问题</p>
</div>
<div class="complexity-badges">
<span class="badge badge-time">时间: O(9^m)</span>
<span class="badge badge-space">空间: O(1)</span>
</div>
</div>
<p class="algo-description">
数独是一种经典的逻辑填数游戏，要求玩家在9×9的网格中填入数字1-9，使得每行、每列和每个3×3的宫格内都不重复。
数独求解是约束满足问题(CSP)的经典例子，使用回溯算法可以系统地搜索解空间。
</p>
</div>

<div class="card">
<div class="card-header">
<h2 class="card-title">回溯算法求解过程</h2>
<div class="legend">
<div class="legend-item"><div class="legend-color" style="background: #f59e0b;"></div><span>尝试中</span></div>
<div class="legend-item"><div class="legend-color" style="background: #22c55e;"></div><span>成功</span></div>
<div class="legend-item"><div class="legend-color" style="background: #ef4444;"></div><span>回溯</span></div>
</div>
</div>

<div class="sudoku-container">
<div class="difficulty-selector">
<button class="difficulty-btn active" data-level="easy">简单</button>
<button class="difficulty-btn" data-level="medium">中等</button>
<button class="difficulty-btn" data-level="hard">困难</button>
</div>
<div class="sudoku-board" id="sudokuBoard"></div>
<div class="stats-panel">
<div class="stat-item">
<div class="stat-label">尝试次数</div>
<div class="stat-value" id="tryCount">0</div>
</div>
<div class="stat-item">
<div class="stat-label">回溯次数</div>
<div class="stat-value" id="backtrackCount">0</div>
</div>
<div class="stat-item">
<div class="stat-label">求解进度</div>
<div class="stat-value" id="progress">0%</div>
</div>
</div>
</div>

<div class="step-info" id="stepInfo">点击"播放"开始回溯算法求解数独</div>

<div class="controls">
<div class="control-group">
<button class="control-btn" id="btnReset" title="重置">
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10"></polyline><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path></svg>
</button>
<button class="control-btn" id="btnPrev" title="上一步">
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="19 20 9 12 19 4 19 20"></polygon><line x1="5" y1="19" x2="5" y2="5"></line></svg>
</button>
<button class="control-btn primary" id="btnPlay" title="播放/暂停">
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" id="playIcon"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
</button>
<button class="control-btn" id="btnNext" title="下一步">
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 4 15 12 5 20 5 4"></polygon><line x1="19" y1="5" x2="19" y2="19"></line></svg>
</button>
</div>
<div class="control-group">
<button class="btn btn-secondary" id="btnNewGame">新游戏</button>
<button class="btn btn-primary" id="btnSolve">自动求解</button>
</div>
<div class="step-counter" id="stepCounter">步骤: 0 / 0</div>
</div>
</div>

<div class="card">
<h2 class="card-title">数独规则</h2>
<div class="explanation-content">
<div class="rules-title">数独的约束条件：</div>
<ul class="step-list">
<li>每行必须包含数字1-9，且不重复</li>
<li>每列必须包含数字1-9，且不重复</li>
<li>每个3×3的宫格必须包含数字1-9，且不重复</li>
<li>已给定的数字不能修改</li>
</ul>
</div>
</div>

<div class="card">
<h2 class="card-title">代码实现 (回溯算法)</h2>
<div class="code-tabs">
<button class="code-tab active" data-lang="python">Python</button>
<button class="code-tab" data-lang="javascript">JavaScript</button>
</div>
<pre class="code-block" id="codeBlock">
def solve_sudoku(board):
    empty = find_empty(board)
    if not empty:
        return True  # 已解决
    row, col = empty
    
    for num in range(1, 10):
        if is_valid(board, num, (row, col)):
            board[row][col] = num
            if solve_sudoku(board):
                return True
            board[row][col] = 0  # 回溯
    
    return False  # 无解
</pre>
</div>

<div class="card">
<h2 class="card-title">算法详解</h2>
<div class="explanation-content">
<h3>回溯算法步骤</h3>
<ol class="step-list">
<li><strong>寻找空格</strong>：找到一个未填入数字的格子(值为0)</li>
<li><strong>尝试数字</strong>：依次尝试数字1-9，检查是否满足约束</li>
<li><strong>递归求解</strong>：如果数字有效，填入并递归求解剩余格子</li>
<li><strong>回溯</strong>：如果递归失败，撤销选择，尝试另一个数字</li>
<li><strong>终止判断</strong>：如果没有空格，说明求解成功</li>
</ol>
<h3>优化策略</h3>
<p><strong>1. 最少剩余值(MRV)</strong>：优先选择可选数字少的格子，以减少分支</p>
<p><strong>2. 前向检查</strong>：填入数字后，立即更新相关格子的可选值</p>
<p><strong>3. 约束传播</strong>：如果某格子只有一个可选值，立即填入</p>
</div>
</div>
</main>
</div>

<script>
// 数独题目库
const puzzles = {
    easy: [
        [5,3,0,0,7,0,0,0,0],
        [6,0,0,1,9,5,0,0,0],
        [0,9,8,0,0,0,0,6,0],
        [8,0,0,0,6,0,0,0,3],
        [4,0,0,8,0,3,0,0,1],
        [7,0,0,0,2,0,0,0,6],
        [0,6,0,0,0,0,2,8,0],
        [0,0,0,4,1,9,0,0,5],
        [0,0,0,0,8,0,0,7,9]
    ],
    medium: [
        [0,0,0,6,0,0,4,0,0],
        [7,0,0,0,0,3,6,0,0],
        [0,0,0,0,9,1,0,8,0],
        [0,0,0,0,0,0,0,0,0],
        [0,5,0,1,8,0,0,0,3],
        [0,0,0,3,0,6,0,4,5],
        [0,4,0,2,0,0,0,6,0],
        [9,0,3,0,0,0,0,0,0],
        [0,2,0,0,0,0,1,0,0]
    ],
    hard: [
        [0,0,0,0,0,0,0,0,0],
        [0,0,0,0,0,3,0,8,5],
        [0,0,1,0,2,0,0,0,0],
        [0,0,0,5,0,7,0,0,0],
        [0,0,4,0,0,0,1,0,0],
        [0,9,0,0,0,0,0,0,0],
        [5,0,0,0,0,0,0,7,3],
        [0,0,2,0,1,0,0,0,0],
        [0,0,0,0,4,0,0,0,9]
    ]
};

document.querySelectorAll('.code-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.code-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const block = document.getElementById('codeBlock');
        if (tab.dataset.lang === 'python') {
            block.textContent = `def solve_sudoku(board):
    empty = find_empty(board)
    if not empty:
        return True  # 已解决
    row, col = empty
    
    for num in range(1, 10):
        if is_valid(board, num, (row, col)):
            board[row][col] = num
            if solve_sudoku(board):
                return True
            board[row][col] = 0  # 回溯
    
    return False  # 无解`;
        } else {
            block.textContent = `function solveSudoku(board) {
    const empty = findEmpty(board);
    if (!empty) return true;  // 已解决
    const [row, col] = empty;
    
    for (let num = 1; num <= 9; num++) {
        if (isValid(board, num, row, col)) {
            board[row][col] = num;
            if (solveSudoku(board)) return true;
            board[row][col] = 0;  // 回溯
        }
    }
    return false;  // 无解
}`;
        }
    });
});

class SudokuVisualizer {
    constructor() {
        this.board = [];
        this.original = [];
        this.steps = [];
        this.currentStep = 0;
        this.isPlaying = false;
        this.speed = 100;
        this.timer = null;
        this.tryCount = 0;
        this.backtrackCount = 0;
        this.difficulty = 'easy';
        this.initElements();
        this.bindEvents();
        setTimeout(() => this.initialize(), 0);
    }

    initElements() {
        this.boardEl = document.getElementById('sudokuBoard');
        this.stepInfo = document.getElementById('stepInfo');
        this.stepCounter = document.getElementById('stepCounter');
        this.playIcon = document.getElementById('playIcon');
        this.tryCountEl = document.getElementById('tryCount');
        this.backtrackCountEl = document.getElementById('backtrackCount');
        this.progressEl = document.getElementById('progress');
    }

    bindEvents() {
        document.getElementById('btnPlay').addEventListener('click', () => this.togglePlay());
        document.getElementById('btnReset').addEventListener('click', () => this.reset());
        document.getElementById('btnPrev').addEventListener('click', () => this.prevStep());
        document.getElementById('btnNext').addEventListener('click', () => this.nextStep());
        document.getElementById('btnNewGame').addEventListener('click', () => this.newGame());
        document.getElementById('btnSolve').addEventListener('click', () => this.solve());
        
        document.querySelectorAll('.difficulty-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.difficulty-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.difficulty = e.target.dataset.level;
                this.newGame();
            });
        });
    }

    initialize() {
        this.newGame();
    }

    newGame() {
        this.stop();
        this.board = puzzles[this.difficulty].map(row => [...row]);
        this.original = puzzles[this.difficulty].map(row => [...row]);
        this.steps = [];
        this.currentStep = 0;
        this.tryCount = 0;
        this.backtrackCount = 0;
        this.renderBoard();
        this.updateStats();
    }

    renderBoard() {
        this.boardEl.innerHTML = '';
        for (let row = 0; row < 9; row++) {
            for (let col = 0; col < 9; col++) {
                const cell = document.createElement('div');
                cell.className = 'cell';
                cell.dataset.row = row;
                cell.dataset.col = col;
                if (this.original[row][col] !== 0) {
                    cell.classList.add('fixed');
                    cell.textContent = this.original[row][col];
                }
                this.boardEl.appendChild(cell);
            }
        }
    }

    solve() {
        this.stop();
        this.steps = [];
        this.tryCount = 0;
        this.backtrackCount = 0;
        this.board = this.original.map(row => [...row]);
        
        this.steps.push({
            board: this.board.map(row => [...row]),
            action: 'start',
            description: '开始求解数独'
        });
        
        if (this.solveRecursive()) {
            this.steps.push({
                board: this.board.map(row => [...row]),
                action: 'complete',
                description: '数独求解成功！'
            });
        }
        
        this.currentStep = 0;
        this.play();
    }

    solveRecursive() {
        const empty = this.findEmpty();
        if (!empty) return true;
        
        const [row, col] = empty;
        
        for (let num = 1; num <= 9; num++) {
            this.tryCount++;
            
            this.steps.push({
                board: this.board.map(row => [...row]),
                row, col, num,
                action: 'try',
                tryCount: this.tryCount,
                backtrackCount: this.backtrackCount,
                description: `尝试在(${row+1},${col+1})填入${num}`
            });
            
            if (this.isValid(num, row, col)) {
                this.board[row][col] = num;
                
                this.steps.push({
                    board: this.board.map(row => [...row]),
                    row, col, num,
                    action: 'place',
                    tryCount: this.tryCount,
                    backtrackCount: this.backtrackCount,
                    description: `(${row+1},${col+1})=${num} 有效`
                });
                
                if (this.solveRecursive()) return true;
                
                this.backtrackCount++;
                this.board[row][col] = 0;
                
                this.steps.push({
                    board: this.board.map(row => [...row]),
                    row, col,
                    action: 'backtrack',
                    tryCount: this.tryCount,
                    backtrackCount: this.backtrackCount,
                    description: `回溯：(${row+1},${col+1})重置`
                });
            }
        }
        return false;
    }

    findEmpty() {
        for (let row = 0; row < 9; row++) {
            for (let col = 0; col < 9; col++) {
                if (this.board[row][col] === 0) return [row, col];
            }
        }
        return null;
    }

    isValid(num, row, col) {
        // 检查行
        for (let c = 0; c < 9; c++) {
            if (this.board[row][c] === num) return false;
        }
        // 检查列
        for (let r = 0; r < 9; r++) {
            if (this.board[r][col] === num) return false;
        }
        // 检查3x3宫格
        const boxRow = Math.floor(row / 3) * 3;
        const boxCol = Math.floor(col / 3) * 3;
        for (let r = boxRow; r < boxRow + 3; r++) {
            for (let c = boxCol; c < boxCol + 3; c++) {
                if (this.board[r][c] === num) return false;
            }
        }
        return true;
    }

    render() {
        if (!this.steps.length) return;
        const step = this.steps[this.currentStep];
        
        // 更新棋盘
        const cells = this.boardEl.querySelectorAll('.cell');
        for (let row = 0; row < 9; row++) {
            for (let col = 0; col < 9; col++) {
                const cell = cells[row * 9 + col];
                const value = step.board[row][col];
                
                cell.classList.remove('trying', 'success', 'backtrack');
                
                if (this.original[row][col] === 0) {
                    cell.textContent = value || '';
                    
                    if (step.action === 'try' && step.row === row && step.col === col) {
                        cell.classList.add('trying');
                    } else if (step.action === 'place' && step.row === row && step.col === col) {
                        cell.classList.add('success');
                    } else if (step.action === 'backtrack' && step.row === row && step.col === col) {
                        cell.classList.add('backtrack');
                    }
                }
            }
        }
        
        this.updateStats();
        
        if (this.stepInfo) {
            this.stepInfo.textContent = step.description;
        }
        if (this.stepCounter) {
            this.stepCounter.textContent = '步骤: ' + this.currentStep + ' / ' + (this.steps.length - 1);
        }
    }

    updateStats() {
        if (this.steps.length > 0) {
            const step = this.steps[this.currentStep];
            if (this.tryCountEl) this.tryCountEl.textContent = step.tryCount || this.tryCount;
            if (this.backtrackCountEl) this.backtrackCountEl.textContent = step.backtrackCount || this.backtrackCount;
            
            // 计算进度
            let filled = 0;
            for (let row = 0; row < 9; row++) {
                for (let col = 0; col < 9; col++) {
                    if (step.board[row][col] !== 0) filled++;
                }
            }
            const progress = Math.round((filled / 81) * 100);
            if (this.progressEl) this.progressEl.textContent = progress + '%';
        }
    }

    togglePlay() {
        if (this.isPlaying) {
            this.stop();
        } else {
            this.play();
        }
    }

    play() {
        this.isPlaying = true;
        if (this.playIcon) {
            this.playIcon.innerHTML = '<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>';
        }
        if (this.currentStep >= this.steps.length - 1) {
            this.currentStep = 0;
        }
        const self = this;
        this.timer = setInterval(function() {
            if (self.currentStep < self.steps.length - 1) {
                self.currentStep++;
                self.render();
            } else {
                self.stop();
            }
        }, this.speed);
    }

    stop() {
        this.isPlaying = false;
        if (this.playIcon) {
            this.playIcon.innerHTML = '<polygon points="5 3 19 12 5 21 5 3"></polygon>';
        }
        clearInterval(this.timer);
    }

    reset() {
        this.stop();
        this.currentStep = 0;
        this.renderBoard();
        if (this.stepInfo) this.stepInfo.textContent = '点击"播放"开始回溯算法求解数独';
    }

    prevStep() {
        this.stop();
        if (this.currentStep > 0) {
            this.currentStep--;
            this.render();
        }
    }

    nextStep() {
        this.stop();
        if (this.currentStep < this.steps.length - 1) {
            this.currentStep++;
            this.render();
        }
    }
}

const visualizer = new SudokuVisualizer();
</script>
</body>
</html>
'''

# ========== HUFFMAN ==========
huffman_content = '''<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>哈夫曼编码 - 最优前缀码 | 犀燃</title>
<link rel="stylesheet" href="../css/common.css">
<style>
.huffman-container { background: var(--gray-900); border-radius: 12px; padding: 30px; min-height: 450px; }
.freq-input-panel { background: rgba(255,255,255,0.05); border-radius: 12px; padding: 20px; margin-bottom: 24px; }
.freq-title { color: var(--gray-400); font-size: 14px; margin-bottom: 16px; }
.freq-grid { display: flex; flex-wrap: wrap; gap: 12px; }
.freq-item { display: flex; align-items: center; gap: 8px; background: rgba(255,255,255,0.05); padding: 8px 12px; border-radius: 8px; }
.freq-char { width: 36px; height: 36px; background: #3b82f6; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 18px; font-weight: bold; color: white; }
.freq-value { font-size: 14px; color: var(--gray-300); min-width: 30px; text-align: center; }
.tree-container { background: rgba(255,255,255,0.05); border-radius: 12px; padding: 20px; min-height: 300px; margin: 20px 0; overflow-x: auto; }
.tree-canvas { width: 100%; height: 300px; }
.code-table { background: rgba(255,255,255,0.05); border-radius: 12px; padding: 20px; margin-top: 24px; }
.code-table-title { color: var(--gray-400); font-size: 14px; margin-bottom: 16px; }
.code-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(100px, 1fr)); gap: 12px; }
.code-item { background: rgba(255,255,255,0.05); padding: 12px; border-radius: 8px; text-align: center; transition: all 0.3s; }
.code-item.highlight { background: rgba(34, 197, 94, 0.2); border: 1px solid #22c55e; }
.code-char { font-size: 20px; font-weight: bold; color: white; margin-bottom: 4px; }
.code-binary { font-family: monospace; font-size: 14px; color: #22c55e; letter-spacing: 2px; }
.stats-panel { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 24px; }
.stat-box { background: rgba(255,255,255,0.05); padding: 16px; border-radius: 8px; text-align: center; }
.stat-value { font-size: 24px; font-weight: bold; color: #22c55e; }
.stat-label { font-size: 12px; color: var(--gray-400); margin-top: 4px; }
.legend { display: flex; gap: 16px; font-size: 12px; flex-wrap: wrap; margin-bottom: 16px; justify-content: center; }
.legend-item { display: flex; align-items: center; gap: 6px; }
.legend-color { width: 20px; height: 20px; border-radius: 4px; }
.controls { display: flex; gap: 16px; align-items: center; margin-top: 16px; flex-wrap: wrap; }
.control-group { display: flex; gap: 8px; }
.control-btn { padding: 10px 16px; background: var(--gray-100); border: none; border-radius: 8px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.2s; }
.control-btn:hover { background: var(--gray-200); }
.control-btn.primary { background: #3b82f6; color: white; }
.control-btn.primary:hover { background: #2563eb; }
.speed-control { display: flex; align-items: center; gap: 8px; }
.speed-slider { width: 100px; }
.step-counter { margin-left: auto; font-size: 14px; color: var(--gray-600); }
.input-section { margin-top: 16px; padding: 16px; background: var(--gray-50); border-radius: 8px; }
.input-text { width: 100%; padding: 12px; border: 1px solid var(--gray-300); border-radius: 8px; font-size: 14px; margin-bottom: 12px; }
.merge-info { background: rgba(255,255,255,0.05); padding: 16px; border-radius: 8px; margin-top: 16px; text-align: center; }
.merge-text { font-size: 14px; color: #d1d5db; }
</style>
</head>
<body>
<nav class="navbar">
<div class="nav-container">
<a href="../index.html" class="logo"><span>犀燃</span></a>
<ul class="nav-links">
<li><a href="../index.html">首页</a></li>
<li><a href="../index.html#algorithms" class="active">经典算法讲解</a></li>
</ul>
</div>
</nav>
<div class="breadcrumb">
<a href="../index.html">首页</a><span>/</span>
<a href="paradigm.html">设计范式</a><span>/</span>
<a href="paradigm.html#greedy">贪心算法</a><span>/</span>
<span>哈夫曼编码</span>
</div>
<div class="main-container">
<aside class="sidebar">
<div class="sidebar-title">算法目录</div>
<ul class="algo-list">
<li class="algo-category">
<div class="category-name">动态规划</div>
<a href="fibonacci.html" class="algo-item">斐波那契数列</a>
<a href="knapsack.html" class="algo-item">0/1背包问题</a>
<a href="lcs.html" class="algo-item">最长公共子序列</a>
<a href="edit-distance.html" class="algo-item">编辑距离</a>
<a href="matrix-chain.html" class="algo-item">矩阵链乘法</a>
</li>
<li class="algo-category">
<div class="category-name">贪心算法</div>
<a href="activity-selection.html" class="algo-item">活动选择问题</a>
<a href="huffman.html" class="algo-item active">哈夫曼编码</a>
</li>
<li class="algo-category">
<div class="category-name">回溯法</div>
<a href="n-queens.html" class="algo-item">N皇后问题</a>
<a href="sudoku.html" class="algo-item">数独求解</a>
</li>
</ul>
</aside>
<main class="content">
<div class="card">
<div class="algo-header">
<div>
<h1 class="algo-title">哈夫曼编码 (Huffman Coding)</h1>
<p class="algo-subtitle">构建最优前缀编码树，广泛应用于数据压缩</p>
</div>
<div class="complexity-badges">
<span class="badge badge-time">时间: O(n log n)</span>
<span class="badge badge-space">空间: O(n)</span>
</div>
</div>
<p class="algo-description">
哈夫曼编码是一种贪心算法，用于构建最优前缀编码树。通过给出现频率高的字符分配较短的编码，
给出现频率低的字符分配较长的编码，从而实现数据压缩。编码满足前缀性质，即任何字符的编码都不是其他字符编码的前缀。
</p>
</div>

<div class="card">
<div class="card-header">
<h2 class="card-title">哈夫曼树构建过程</h2>
<div class="legend">
<div class="legend-item"><div class="legend-color" style="background: #22c55e;"></div><span>叶子节点</span></div>
<div class="legend-item"><div class="legend-color" style="background: #f59e0b;"></div><span>合并节点</span></div>
<div class="legend-item"><div class="legend-color" style="background: #3b82f6;"></div><span>当前操作</span></div>
</div>
</div>

<div class="huffman-container">
<div class="freq-input-panel">
<div class="freq-title">字符频率</div>
<div class="freq-grid" id="freqGrid"></div>
</div>

<div class="tree-container">
<canvas class="tree-canvas" id="treeCanvas"></canvas>
</div>

<div class="merge-info" id="mergeInfo">
<div class="merge-text">点击"播放"开始构建哈夫曼树</div>
</div>

<div class="code-table">
<div class="code-table-title">哈夫曼编码表</div>
<div class="code-list" id="codeList"></div>
</div>

<div class="stats-panel">
<div class="stat-box">
<div class="stat-value" id="totalBits">0</div>
<div class="stat-label">编码总位数</div>
</div>
<div class="stat-box">
<div class="stat-value" id="avgLength">0</div>
<div class="stat-label">平均编码长度</div>
</div>
<div class="stat-box">
<div class="stat-value" id="compressionRatio">0%</div>
<div class="stat-label">压缩率</div>
</div>
</div>
</div>

<div class="step-info" id="stepInfo">点击"播放"开始构建哈夫曼树</div>

<div class="controls">
<div class="control-group">
<button class="control-btn" id="btnReset" title="重置">
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10"></polyline><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path></svg>
</button>
<button class="control-btn" id="btnPrev" title="上一步">
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="19 20 9 12 19 4 19 20"></polygon><line x1="5" y1="19" x2="5" y2="5"></line></svg>
</button>
<button class="control-btn primary" id="btnPlay" title="播放/暂停">
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" id="playIcon"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
</button>
<button class="control-btn" id="btnNext" title="下一步">
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 4 15 12 5 20 5 4"></polygon><line x1="19" y1="5" x2="19" y2="19"></line></svg>
</button>
</div>
<div class="control-group">
<div class="speed-control">
<span>慢</span>
<input type="range" class="speed-slider" id="speedSlider" min="1" max="10" value="5">
<span>快</span>
</div>
</div>
<div class="step-counter" id="stepCounter">步骤: 0 / 0</div>
</div>

<div class="input-section">
<label class="input-label">输入文本（用于统计字符频率）</label>
<input type="text" class="input-text" id="inputText" value="hello world" maxlength="50">
<button class="btn btn-primary" id="btnGenerate" style="margin-top: 8px;">生成哈夫曼树</button>
</div>
</div>

<div class="card">
<h2 class="card-title">代码实现</h2>
<div class="code-tabs">
<button class="code-tab active" data-lang="python">Python</button>
<button class="code-tab" data-lang="javascript">JavaScript</button>
</div>
<pre class="code-block" id="codeBlock">
import heapq

def huffman_coding(freq):
    # 构建最小堆
    heap = [[weight, [char, ""]] for char, weight in freq.items()]
    heapq.heapify(heap)
    
    while len(heap) > 1:
        # 取出两个最小频率的节点
        lo = heapq.heappop(heap)
        hi = heapq.heappop(heap)
        
        # 合并节点
        for pair in lo[1:]:
            pair[1] = '0' + pair[1]
        for pair in hi[1:]:
            pair[1] = '1' + pair[1]
        
        heapq.heappush(heap, [lo[0] + hi[0]] + lo[1:] + hi[1:])
    
    return sorted(heap[0][1:], key=lambda p: (len(p[-1]), p))
</pre>
</div>

<div class="card">
<h2 class="card-title">算法详解</h2>
<div class="explanation-content">
<h3>贪心选择性质</h3>
<p>每次选择频率最小的两个节点合并，可以确保高频字符离根节点更近，从而获得更短的编码。</p>
<h3>算法步骤</h3>
<ol class="step-list">
<li>统计每个字符的出现频率</li>
<li>将每个字符作为叶子节点，频率作为权重，构建最小堆</li>
<li>重复以下步骤直到堆中只剩一个节点：<br>
   a. 取出两个频率最小的节点<br>
   b. 创建一个新节点作为它们的父节点，频率为两者之和<br>
   c. 将新节点放回堆中</li>
<li>从根节点遍历树，左分支标记0，右分支标记1，得到编码</li>
</ol>
<h3>应用场景</h3>
<p>ZIP文件压缩、JPEG图像压缩、MP3音频压缩、HTTP/2 HPACK头部压缩等。</p>
</div>
</div>
</main>
</div>

<script>
document.querySelectorAll('.code-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.code-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const block = document.getElementById('codeBlock');
        if (tab.dataset.lang === 'python') {
            block.textContent = `import heapq

def huffman_coding(freq):
    heap = [[weight, [char, ""]] for char, weight in freq.items()]
    heapq.heapify(heap)
    
    while len(heap) > 1:
        lo = heapq.heappop(heap)
        hi = heapq.heappop(heap)
        
        for pair in lo[1:]:
            pair[1] = '0' + pair[1]
        for pair in hi[1:]:
            pair[1] = '1' + pair[1]
        
        heapq.heappush(heap, [lo[0] + hi[0]] + lo[1:] + hi[1:])
    
    return sorted(heap[0][1:], key=lambda p: (len(p[-1]), p))`;
        } else {
            block.textContent = `function huffmanCoding(freq) {
    const heap = Object.entries(freq)
        .map(([char, weight]) => ({ weight, chars: [{ char, code: '' }] }));
    
    while (heap.length > 1) {
        heap.sort((a, b) => a.weight - b.weight);
        const lo = heap.shift();
        const hi = heap.shift();
        
        lo.chars.forEach(c => c.code = '0' + c.code);
        hi.chars.forEach(c => c.code = '1' + c.code);
        
        heap.push({
            weight: lo.weight + hi.weight,
            chars: [...lo.chars, ...hi.chars]
        });
    }
    
    return heap[0].chars.sort((a, b) => 
        a.code.length - b.code.length || a.char.localeCompare(b.char)
    );
}`;
        }
    });
});

class HuffmanVisualizer {
    constructor() {
        this.text = 'hello world';
        this.freq = {};
        this.steps = [];
        this.currentStep = 0;
        this.isPlaying = false;
        this.speed = 800;
        this.timer = null;
        this.codes = {};
        this.nodes = [];
        this.initElements();
        this.bindEvents();
        setTimeout(() => this.initialize(), 0);
    }

    initElements() {
        this.freqGrid = document.getElementById('freqGrid');
        this.canvas = document.getElementById('treeCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.codeList = document.getElementById('codeList');
        this.stepInfo = document.getElementById('stepInfo');
        this.stepCounter = document.getElementById('stepCounter');
        this.playIcon = document.getElementById('playIcon');
        this.inputText = document.getElementById('inputText');
        this.mergeInfo = document.getElementById('mergeInfo');
        this.totalBits = document.getElementById('totalBits');
        this.avgLength = document.getElementById('avgLength');
        this.compressionRatio = document.getElementById('compressionRatio');
        
        // 设置canvas大小
        this.canvas.width = this.canvas.offsetWidth;
        this.canvas.height = 300;
    }

    bindEvents() {
        document.getElementById('btnPlay').addEventListener('click', () => this.togglePlay());
        document.getElementById('btnReset').addEventListener('click', () => this.reset());
        document.getElementById('btnPrev').addEventListener('click', () => this.prevStep());
        document.getElementById('btnNext').addEventListener('click', () => this.nextStep());
        document.getElementById('btnGenerate').addEventListener('click', () => this.generate());
        
        document.getElementById('speedSlider').addEventListener('input', (e) => {
            this.speed = 1050 - parseInt(e.target.value) * 100;
            if (this.isPlaying) {
                this.stop();
                this.play();
            }
        });
        
        window.addEventListener('resize', () => {
            this.canvas.width = this.canvas.offsetWidth;
            this.canvas.height = 300;
            this.render();
        });
    }

    initialize() {
        this.calculateFreq();
        this.generateSteps();
        this.renderFreq();
        this.renderCodes();
        this.render();
    }

    calculateFreq() {
        this.freq = {};
        for (let char of this.text) {
            if (char !== ' ') {
                this.freq[char] = (this.freq[char] || 0) + 1;
            }
        }
    }

    generate() {
        this.text = this.inputText.value || 'hello';
        this.stop();
        this.currentStep = 0;
        this.codes = {};
        this.calculateFreq();
        this.generateSteps();
        this.renderFreq();
        this.renderCodes();
        this.render();
    }

    generateSteps() {
        this.steps = [];
        const chars = Object.entries(this.freq).map(([char, weight]) => ({
            char, weight, left: null, right: null, id: char, code: ''
        }));
        
        this.steps.push({
            nodes: JSON.parse(JSON.stringify(chars)),
            action: 'init',
            description: '初始化：为每个字符创建叶子节点',
            merged: null
        });
        
        let nodeIdCounter = 0;
        let nodes = [...chars];
        
        while (nodes.length > 1) {
            nodes.sort((a, b) => a.weight - b.weight);
            
            const left = nodes[0];
            const right = nodes[1];
            
            this.steps.push({
                nodes: JSON.parse(JSON.stringify(nodes)),
                action: 'select',
                description: `选择频率最小的两个节点：'${left.char}'(${left.weight}) 和 '${right.char}'(${right.weight})`,
                merged: null,
                left: left.id,
                right: right.id
            });
            
            const parent = {
                weight: left.weight + right.weight,
                left: {...left},
                right: {...right},
                id: `node${nodeIdCounter++}`,
                char: left.char + right.char
            };
            
            nodes = nodes.slice(2);
            nodes.push(parent);
            
            this.steps.push({
                nodes: JSON.parse(JSON.stringify(nodes)),
                action: 'merge',
                description: `合并为新节点 '${parent.char}'，频率 = ${parent.weight}`,
                merged: parent,
                left: left.id,
                right: right.id
            });
        }
        
        if (nodes.length === 1) {
            this.root = nodes[0];
            this.generateCodes(this.root, '');
            
            this.steps.push({
                nodes: [],
                action: 'complete',
                description: '哈夫曼树构建完成！',
                merged: this.root,
                tree: this.root
            });
        }
    }

    generateCodes(node, code) {
        if (!node) return;
        if (!node.left && !node.right) {
            this.codes[node.char] = code || '0';
            node.code = code || '0';
            return;
        }
        if (node.left) this.generateCodes(node.left, code + '0');
        if (node.right) this.generateCodes(node.right, code + '1');
    }

    renderFreq() {
        this.freqGrid.innerHTML = '';
        Object.entries(this.freq).forEach(([char, count]) => {
            const item = document.createElement('div');
            item.className = 'freq-item';
            item.innerHTML = `
                <div class="freq-char">${char}</div>
                <div class="freq-value">${count}</div>
            `;
            this.freqGrid.appendChild(item);
        });
    }

    renderCodes() {
        this.codeList.innerHTML = '';
        let totalBits = 0;
        let totalChars = 0;
        
        Object.entries(this.codes).forEach(([char, code]) => {
            const count = this.freq[char];
            totalBits += count * code.length;
            totalChars += count;
            
            const item = document.createElement('div');
            item.className = 'code-item';
            item.id = `code-${char}`;
            item.innerHTML = `
                <div class="code-char">${char}</div>
                <div class="code-binary">${code}</div>
            `;
            this.codeList.appendChild(item);
        });
        
        const avgLen = totalChars > 0 ? (totalBits / totalChars).toFixed(2) : 0;
        const originalBits = totalChars * 8;
        const ratio = originalBits > 0 ? ((1 - totalBits / originalBits) * 100).toFixed(1) : 0;
        
        this.totalBits.textContent = totalBits;
        this.avgLength.textContent = avgLen;
        this.compressionRatio.textContent = ratio + '%';
    }

    render() {
        if (!this.steps.length) return;
        const step = this.steps[this.currentStep];
        
        if (this.stepInfo) {
            this.stepInfo.textContent = step.description;
        }
        if (this.stepCounter) {
            this.stepCounter.textContent = '步骤: ' + this.currentStep + ' / ' + (this.steps.length - 1);
        }
        if (this.mergeInfo) {
            this.mergeInfo.querySelector('.merge-text').textContent = step.description;
        }
        
        // 高亮当前编码
        document.querySelectorAll('.code-item').forEach(item => item.classList.remove('highlight'));
        if (step.action === 'complete' && step.tree) {
            this.drawTree(step.tree);
        } else if (step.merged) {
            this.drawTree(step.merged);
        } else if (step.nodes && step.nodes.length > 0) {
            // 找到最深的树来绘制
            const trees = step.nodes.filter(n => n.left || n.right);
            if (trees.length > 0) {
                this.drawTree(trees[0]);
            } else {
                this.clearCanvas();
            }
        } else {
            this.clearCanvas();
        }
    }

    clearCanvas() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }

    drawTree(node) {
        this.clearCanvas();
        if (!node) return;
        this.drawNode(node, this.canvas.width / 2, 40, this.canvas.width / 4, 0);
    }

    drawNode(node, x, y, offset, level) {
        if (!node) return;
        
        const radius = 20;
        
        // 绘制节点
        this.ctx.beginPath();
        this.ctx.arc(x, y, radius, 0, Math.PI * 2);
        
        if (!node.left && !node.right) {
            this.ctx.fillStyle = '#22c55e';  // 叶子节点-绿色
        } else if (level === 0 && this.currentStep === this.steps.length - 1) {
            this.ctx.fillStyle = '#f59e0b';  // 根节点-橙色
        } else {
            this.ctx.fillStyle = '#3b82f6';  // 内部节点-蓝色
        }
        
        this.ctx.fill();
        this.ctx.strokeStyle = '#1f2937';
        this.ctx.lineWidth = 2;
        this.ctx.stroke();
        
        // 绘制文字
        this.ctx.fillStyle = 'white';
        this.ctx.font = 'bold 12px sans-serif';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        
        const displayChar = node.char.length > 3 ? node.char.substring(0, 3) + '...' : node.char;
        this.ctx.fillText(displayChar, x, y - 5);
        this.ctx.font = '10px sans-serif';
        this.ctx.fillText(node.weight, x, y + 8);
        
        // 绘制子节点和连线
        const nextY = y + 60;
        if (node.left) {
            const nextX = x - offset;
            this.drawLine(x, y + radius, nextX, nextY - radius, '0');
            this.drawNode(node.left, nextX, nextY, offset / 2, level + 1);
        }
        if (node.right) {
            const nextX = x + offset;
            this.drawLine(x, y + radius, nextX, nextY - radius, '1');
            this.drawNode(node.right, nextX, nextY, offset / 2, level + 1);
        }
    }

    drawLine(x1, y1, x2, y2, label) {
        this.ctx.beginPath();
        this.ctx.moveTo(x1, y1);
        this.ctx.lineTo(x2, y2);
        this.ctx.strokeStyle = '#6b7280';
        this.ctx.lineWidth = 2;
        this.ctx.stroke();
        
        // 绘制标签
        const midX = (x1 + x2) / 2;
        const midY = (y1 + y2) / 2;
        this.ctx.fillStyle = '#f59e0b';
        this.ctx.font = 'bold 12px sans-serif';
        this.ctx.fillText(label, midX - 10, midY);
    }

    togglePlay() {
        if (this.isPlaying) {
            this.stop();
        } else {
            this.play();
        }
    }

    play() {
        this.isPlaying = true;
        if (this.playIcon) {
            this.playIcon.innerHTML = '<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>';
        }
        if (this.currentStep >= this.steps.length - 1) {
            this.currentStep = 0;
        }
        const self = this;
        this.timer = setInterval(function() {
            if (self.currentStep < self.steps.length - 1) {
                self.currentStep++;
                self.render();
            } else {
                self.stop();
            }
        }, this.speed);
    }

    stop() {
        this.isPlaying = false;
        if (this.playIcon) {
            this.playIcon.innerHTML = '<polygon points="5 3 19 12 5 21 5 3"></polygon>';
        }
        clearInterval(this.timer);
    }

    reset() {
        this.stop();
        this.currentStep = 0;
        this.render();
    }

    prevStep() {
        this.stop();
        if (this.currentStep > 0) {
            this.currentStep--;
            this.render();
        }
    }

    nextStep() {
        this.stop();
        if (this.currentStep < this.steps.length - 1) {
            this.currentStep++;
            this.render();
        }
    }
}

const visualizer = new HuffmanVisualizer();
</script>
</body>
</html>
'''

write_with_bom('pages/sudoku.html', sudoku_content)
write_with_bom('pages/huffman.html', huffman_content)
print("Both files regenerated successfully!")
