#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import codecs

def write_with_bom(filepath, content):
    with open(filepath, 'wb') as f:
        f.write(codecs.BOM_UTF8 + content.encode('utf-8'))
    print(f"Generated: {filepath}")

# ========== EDIT DISTANCE ==========
edit_distance_content = '''<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>编辑距离 - 莱文斯坦距离 | 犀燃</title>
<link rel="stylesheet" href="../css/common.css">
<style>
.edit-container { background: var(--gray-900); border-radius: 12px; padding: 30px; min-height: 400px; }
.strings-compare { display: flex; flex-direction: column; gap: 20px; margin-bottom: 30px; }
.string-row { display: flex; align-items: center; gap: 12px; }
.string-label { color: #9ca3af; font-size: 14px; width: 80px; }
.chars-row { display: flex; gap: 4px; }
.edit-char { width: 45px; height: 45px; background: #1f2937; border: 2px solid #374151; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 18px; font-weight: bold; color: white; transition: all 0.3s; }
.edit-char.match { background: #22c55e; border-color: #4ade80; }
.edit-char.replace { background: #f59e0b; border-color: #fbbf24; }
.edit-char.delete { background: #ef4444; border-color: #f87171; }
.edit-char.insert { background: #8b5cf6; border-color: #a78bfa; }
.dp-grid { display: grid; gap: 2px; margin: 20px 0; justify-content: center; }
.dp-cell { width: 50px; height: 50px; background: #1f2937; border: 1px solid #374151; display: flex; align-items: center; justify-content: center; font-size: 14px; color: #d1d5db; transition: all 0.3s; }
.dp-cell.header { background: #374151; font-weight: bold; color: white; }
.dp-cell.active { background: #3b82f6; color: white; transform: scale(1.1); }
.dp-cell.path { background: #22c55e; color: white; }
.operations-panel { background: rgba(255,255,255,0.05); padding: 16px; border-radius: 8px; margin: 20px 0; }
.operations-title { color: #9ca3af; font-size: 14px; margin-bottom: 12px; }
.operation-steps { display: flex; flex-wrap: wrap; gap: 8px; }
.operation-tag { padding: 6px 12px; border-radius: 20px; font-size: 12px; font-weight: 500; }
.operation-tag.match { background: #22c55e; color: white; }
.operation-tag.replace { background: #f59e0b; color: white; }
.operation-tag.delete { background: #ef4444; color: white; }
.operation-tag.insert { background: #8b5cf6; color: white; }
.cost-display { text-align: center; margin-top: 20px; }
.cost-label { color: #9ca3af; font-size: 14px; margin-bottom: 8px; }
.cost-value { font-size: 36px; font-weight: bold; color: #22c55e; }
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
.input-strings { display: flex; gap: 16px; flex-wrap: wrap; }
.input-strings .input-group { flex: 1; min-width: 200px; }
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
<a href="paradigm.html#dp">动态规划</a><span>/</span>
<span>编辑距离</span>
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
<a href="edit-distance.html" class="algo-item active">编辑距离</a>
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
<a href="sudoku.html" class="algo-item">数独求解</a>
</li>
</ul>
</aside>
<main class="content">
<div class="card">
<div class="algo-header">
<div>
<h1 class="algo-title">编辑距离 (Edit Distance)</h1>
<p class="algo-subtitle">莱文斯坦距离 - 计算字符串相似度的经典算法</p>
</div>
<div class="complexity-badges">
<span class="badge badge-time">时间: O(mn)</span>
<span class="badge badge-space">空间: O(mn)</span>
</div>
</div>
<p class="algo-description">
编辑距离（莱文斯坦距离）是指将一个字符串转换成另一个字符串所需的最少编辑操作次数。
允许的编辑操作包括：插入一个字符、删除一个字符、替换一个字符。
该算法广泛应用于拼写检查、DNA序列比对、模糊字符串匹配和自然语言处理等领域。
</p>
</div>

<div class="card">
<div class="card-header">
<h2 class="card-title">编辑操作可视化</h2>
<div class="legend">
<div class="legend-item"><div class="legend-color" style="background: #22c55e;"></div><span>匹配</span></div>
<div class="legend-item"><div class="legend-color" style="background: #f59e0b;"></div><span>替换</span></div>
<div class="legend-item"><div class="legend-color" style="background: #ef4444;"></div><span>删除</span></div>
<div class="legend-item"><div class="legend-color" style="background: #8b5cf6;"></div><span>插入</span></div>
</div>
</div>

<div class="edit-container">
<div class="strings-compare">
<div class="string-row">
<span class="string-label">源字符串:</span>
<div class="chars-row" id="sourceString"></div>
</div>
<div class="string-row">
<span class="string-label">目标字符串:</span>
<div class="chars-row" id="targetString"></div>
</div>
</div>
<div class="operations-panel">
<div class="operations-title">当前编辑操作序列</div>
<div class="operation-steps" id="operationSteps">
<span style="color: var(--gray-500);">点击播放查看转换过程</span>
</div>
</div>
<div class="dp-grid" id="dpGrid"></div>
<div class="cost-display">
<div class="cost-label">编辑距离</div>
<div class="cost-value" id="editCost">-</div>
</div>
</div>

<div class="step-info" id="stepInfo">点击"播放"开始编辑距离计算过程</div>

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
<input type="range" class="speed-slider" id="speedSlider" min="1" max="10" value="4">
<span>快</span>
</div>
</div>
<div class="step-counter" id="stepCounter">步骤: 0 / 0</div>
</div>

<div class="input-section">
<div class="input-row input-strings">
<div class="input-group">
<label class="input-label">源字符串</label>
<input type="text" class="text-input" id="inputSource" value="kitten" maxlength="8">
</div>
<div class="input-group">
<label class="input-label">目标字符串</label>
<input type="text" class="text-input" id="inputTarget" value="sitting" maxlength="8">
</div>
</div>
<div class="input-row" style="margin-top: 12px;">
<button class="btn btn-secondary" id="btnExample1">kitten→sitting</button>
<button class="btn btn-secondary" id="btnExample2">Saturday→Sunday</button>
<button class="btn btn-secondary" id="btnExample3">intention→execution</button>
<button class="btn btn-primary" id="btnGenerate">生成演示</button>
</div>
</div>
</div>

<div class="card">
<h2 class="card-title">代码实现</h2>
<div class="code-tabs">
<button class="code-tab active" data-lang="python">Python</button>
<button class="code-tab" data-lang="javascript">JavaScript</button>
</div>
<pre class="code-block" id="codeBlock">
def edit_distance(s1, s2):
    m, n = len(s1), len(s2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    
    # 初始化边界
    for i in range(m + 1):
        dp[i][0] = i  # 删除i个字符
    for j in range(n + 1):
        dp[0][j] = j  # 插入j个字符
    
    # 填充DP表
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if s1[i-1] == s2[j-1]:
                dp[i][j] = dp[i-1][j-1]  # 字符相同，无操作
            else:
                dp[i][j] = 1 + min(
                    dp[i-1][j],     # 删除
                    dp[i][j-1],     # 插入
                    dp[i-1][j-1]    # 替换
                )
    
    return dp[m][n]
</pre>
</div>

<div class="card">
<h2 class="card-title">算法详解</h2>
<div class="explanation-content">
<h3>状态定义</h3>
<p>dp[i][j] 表示将 s1[0..i-1] 转换为 s2[0..j-1] 的最小编辑距离</p>
<h3>状态转移方程</h3>
<div style="background: var(--gray-100); padding: 16px; border-radius: 8px; margin: 16px 0; font-family: monospace;">
如果 s1[i-1] == s2[j-1]:<br>
&nbsp;&nbsp;dp[i][j] = dp[i-1][j-1]  (字符相同，无需操作)<br>
否则:<br>
&nbsp;&nbsp;dp[i][j] = 1 + min(<br>
&nbsp;&nbsp;&nbsp;&nbsp;dp[i-1][j],    (删除)<br>
&nbsp;&nbsp;&nbsp;&nbsp;dp[i][j-1],    (插入)<br>
&nbsp;&nbsp;&nbsp;&nbsp;dp[i-1][j-1]   (替换)<br>
&nbsp;&nbsp;)
</div>
<h3>应用场景</h3>
<p>拼写检查、DNA序列比对、模糊字符串匹配、自然语言处理</p>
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
            block.textContent = `def edit_distance(s1, s2):
    m, n = len(s1), len(s2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    
    for i in range(m + 1):
        dp[i][0] = i
    for j in range(n + 1):
        dp[0][j] = j
    
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if s1[i-1] == s2[j-1]:
                dp[i][j] = dp[i-1][j-1]
            else:
                dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])
    
    return dp[m][n]`;
        } else {
            block.textContent = `function editDistance(s1, s2) {
    const m = s1.length, n = s2.length;
    const dp = Array(m + 1).fill(null).map(() => Array(n + 1).fill(0));
    
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            if (s1[i-1] === s2[j-1]) {
                dp[i][j] = dp[i-1][j-1];
            } else {
                dp[i][j] = 1 + Math.min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]);
            }
        }
    }
    return dp[m][n];
}`;
        }
    });
});

class EditDistanceVisualizer {
    constructor() {
        this.source = 'kitten';
        this.target = 'sitting';
        this.steps = [];
        this.currentStep = 0;
        this.isPlaying = false;
        this.speed = 300;
        this.timer = null;
        this.initElements();
        this.bindEvents();
        setTimeout(() => this.initialize(), 0);
    }

    initElements() {
        this.sourceEl = document.getElementById('sourceString');
        this.targetEl = document.getElementById('targetString');
        this.dpGrid = document.getElementById('dpGrid');
        this.stepInfo = document.getElementById('stepInfo');
        this.stepCounter = document.getElementById('stepCounter');
        this.playIcon = document.getElementById('playIcon');
        this.operationSteps = document.getElementById('operationSteps');
        this.editCost = document.getElementById('editCost');
        this.inputSource = document.getElementById('inputSource');
        this.inputTarget = document.getElementById('inputTarget');
    }

    bindEvents() {
        document.getElementById('btnPlay').addEventListener('click', () => this.togglePlay());
        document.getElementById('btnReset').addEventListener('click', () => this.reset());
        document.getElementById('btnPrev').addEventListener('click', () => this.prevStep());
        document.getElementById('btnNext').addEventListener('click', () => this.nextStep());
        document.getElementById('btnGenerate').addEventListener('click', () => this.generate());
        
        document.getElementById('btnExample1').addEventListener('click', () => {
            this.inputSource.value = 'kitten';
            this.inputTarget.value = 'sitting';
            this.generate();
        });
        document.getElementById('btnExample2').addEventListener('click', () => {
            this.inputSource.value = 'Saturday';
            this.inputTarget.value = 'Sunday';
            this.generate();
        });
        document.getElementById('btnExample3').addEventListener('click', () => {
            this.inputSource.value = 'intention';
            this.inputTarget.value = 'execution';
            this.generate();
        });
        
        document.getElementById('speedSlider').addEventListener('input', (e) => {
            this.speed = 550 - parseInt(e.target.value) * 50;
            if (this.isPlaying) {
                this.stop();
                this.play();
            }
        });
    }

    initialize() {
        this.renderStrings();
        this.generateSteps();
        this.render();
    }

    generate() {
        this.source = this.inputSource.value || 'abc';
        this.target = this.inputTarget.value || 'def';
        this.stop();
        this.currentStep = 0;
        this.renderStrings();
        this.generateSteps();
        this.render();
    }

    renderStrings() {
        this.sourceEl.innerHTML = '';
        this.targetEl.innerHTML = '';
        
        this.source.split('').forEach(char => {
            const div = document.createElement('div');
            div.className = 'edit-char';
            div.textContent = char;
            this.sourceEl.appendChild(div);
        });
        
        this.target.split('').forEach(char => {
            const div = document.createElement('div');
            div.className = 'edit-char';
            div.textContent = char;
            this.targetEl.appendChild(div);
        });
    }

    generateSteps() {
        this.steps = [];
        const m = this.source.length;
        const n = this.target.length;
        const dp = Array(m + 1).fill(null).map(() => Array(n + 1).fill(0));
        
        // 初始化
        for (let i = 0; i <= m; i++) dp[i][0] = i;
        for (let j = 0; j <= n; j++) dp[0][j] = j;
        
        this.steps.push({
            dp: dp.map(row => [...row]),
            i: 0, j: 0,
            action: 'init',
            description: '初始化DP表'
        });
        
        for (let i = 1; i <= m; i++) {
            for (let j = 1; j <= n; j++) {
                if (this.source[i-1] === this.target[j-1]) {
                    dp[i][j] = dp[i-1][j-1];
                    this.steps.push({
                        dp: dp.map(row => [...row]),
                        i, j,
                        action: 'match',
                        description: `字符'${this.source[i-1]}'匹配，dp[${i}][${j}] = ${dp[i][j]}`
                    });
                } else {
                    const del = dp[i-1][j];
                    const ins = dp[i][j-1];
                    const rep = dp[i-1][j-1];
                    dp[i][j] = 1 + Math.min(del, ins, rep);
                    
                    let action = 'replace';
                    if (del <= ins && del <= rep) action = 'delete';
                    else if (ins <= del && ins <= rep) action = 'insert';
                    
                    this.steps.push({
                        dp: dp.map(row => [...row]),
                        i, j,
                        action,
                        description: `字符不匹配，选择${action === 'delete' ? '删除' : action === 'insert' ? '插入' : '替换'}操作，dp[${i}][${j}] = ${dp[i][j]}`
                    });
                }
            }
        }
        
        this.steps.push({
            dp: dp.map(row => [...row]),
            action: 'complete',
            description: `编辑距离 = ${dp[m][n]}`
        });
    }

    render() {
        if (!this.steps.length) return;
        const step = this.steps[this.currentStep];
        
        // 渲染DP表
        this.dpGrid.innerHTML = '';
        this.dpGrid.style.gridTemplateColumns = `repeat(${this.target.length + 2}, 50px)`;
        
        // 表头
        this.dpGrid.appendChild(this.createCell('', 'header'));
        this.dpGrid.appendChild(this.createCell('ε', 'header'));
        this.target.split('').forEach(c => this.dpGrid.appendChild(this.createCell(c, 'header')));
        
        // 数据行
        for (let i = 0; i <= this.source.length; i++) {
            if (i === 0) {
                this.dpGrid.appendChild(this.createCell('ε', 'header'));
            } else {
                this.dpGrid.appendChild(this.createCell(this.source[i-1], 'header'));
            }
            for (let j = 0; j <= this.target.length; j++) {
                let cellClass = '';
                if (step.i === i && step.j === j) {
                    cellClass = 'active';
                }
                this.dpGrid.appendChild(this.createCell(step.dp[i][j], cellClass));
            }
        }
        
        // 更新编辑距离显示
        if (step.action === 'complete') {
            this.editCost.textContent = step.dp[this.source.length][this.target.length];
        }
        
        if (this.stepInfo) {
            this.stepInfo.textContent = step.description;
        }
        if (this.stepCounter) {
            this.stepCounter.textContent = '步骤: ' + this.currentStep + ' / ' + (this.steps.length - 1);
        }
    }

    createCell(content, className) {
        const cell = document.createElement('div');
        cell.className = 'dp-cell' + (className ? ' ' + className : '');
        cell.textContent = content;
        return cell;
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
        this.editCost.textContent = '-';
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

const visualizer = new EditDistanceVisualizer();
</script>
</body>
</html>
'''

write_with_bom('pages/edit-distance.html', edit_distance_content)
print("edit-distance.html regenerated successfully!")
