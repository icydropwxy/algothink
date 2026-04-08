/**
 * 犀燃 - 算法可视化核心库
 * 支持多种排序算法的可视化演示
 */

class SortVisualizer {
    constructor(config = {}) {
        // 默认配置
        this.config = {
            containerId: 'visualizer',
            stepInfoId: 'stepInfo',
            stepCounterId: 'stepCounter',
            btnPlayId: 'btnPlay',
            playIconId: 'playIcon',
            arrayInputId: 'arrayInput',
            sizeSliderId: 'sizeSlider',
            sizeValueId: 'sizeValue',
            speedSliderId: 'speedSlider',
            maxArraySize: 50,
            maxValue: 999,
            barHeight: 280,
            ...config
        };

        // 状态
        this.array = [];
        this.steps = [];
        this.currentStep = 0;
        this.isPlaying = false;
        this.speed = 500;
        this.timer = null;
        this.algorithmType = config.algorithmType || 'bubble';
        this.initialized = false;

        this.init();
    }

    init() {
        this.initElements();
        this.bindEvents();
        
        // 延迟初始化，确保子类构造完成
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.initialize());
        } else {
            setTimeout(() => this.initialize(), 0);
        }
    }

    initElements() {
        const c = this.config;
        this.visualizer = document.getElementById(c.containerId);
        this.stepInfo = document.getElementById(c.stepInfoId);
        this.stepCounter = document.getElementById(c.stepCounterId);
        this.btnPlay = document.getElementById(c.btnPlayId);
        this.playIcon = document.getElementById(c.playIconId);
        this.arrayInput = document.getElementById(c.arrayInputId);
        this.sizeSlider = document.getElementById(c.sizeSliderId);
        this.sizeValue = document.getElementById(c.sizeValueId);
        this.speedSlider = document.getElementById(c.speedSliderId);

        // 验证关键元素
        if (!this.visualizer) console.error('未找到可视化容器:', c.containerId);
        if (!this.arrayInput) console.error('未找到输入框:', c.arrayInputId);
    }

    bindEvents() {
        // 播放控制
        const btnReset = document.getElementById('btnReset');
        const btnPrev = document.getElementById('btnPrev');
        const btnNext = document.getElementById('btnNext');
        const btnRandom = document.getElementById('btnRandom');
        const btnGenerate = document.getElementById('btnGenerate');
        const btnExample = document.getElementById('btnExample');

        if (this.btnPlay) this.btnPlay.addEventListener('click', () => this.togglePlay());
        if (btnReset) btnReset.addEventListener('click', () => this.reset());
        if (btnPrev) btnPrev.addEventListener('click', () => this.prevStep());
        if (btnNext) btnNext.addEventListener('click', () => this.nextStep());
        if (btnRandom) btnRandom.addEventListener('click', () => this.randomize());
        if (btnGenerate) {
            btnGenerate.addEventListener('click', (e) => {
                e.preventDefault();
                this.generateFromInput();
            });
        }
        if (btnExample) btnExample.addEventListener('click', () => this.loadExample());

        // 滑块事件
        if (this.sizeSlider) {
            this.sizeSlider.addEventListener('input', (e) => {
                try {
                    const size = parseInt(e.target.value) || 10;
                    if (this.sizeValue) this.sizeValue.textContent = size;
                    this.generateRandomArray(size);
                    this.generateSteps();
                    this.reset();
                } catch (error) {
                    console.error('Size slider error:', error);
                }
            });
        }

        if (this.speedSlider) {
            this.speedSlider.addEventListener('input', (e) => {
                const value = parseInt(e.target.value);
                this.speed = 1050 - (value * 100);
                if (this.isPlaying) {
                    this.stop();
                    this.play();
                }
            });
        }
    }

    initialize() {
        if (this.initialized) return;
        this.initialized = true;
        
        this.generateRandomArray(10);
        this.generateSteps();
        this.reset();
        console.log(this.algorithmType + ' visualizer initialized');
    }

    // ==================== 数组生成 ====================

    generateRandomArray(size = 10) {
        this.array = [];
        for (let i = 0; i < size; i++) {
            this.array.push(Math.floor(Math.random() * 90) + 10);
        }
        if (this.arrayInput) {
            this.arrayInput.value = this.array.join(', ');
        }
    }

    generateFromInput() {
        try {
            const input = this.arrayInput.value.trim();
            if (!input) {
                alert('请输入数组内容');
                return;
            }

            const values = input.split(/[,，\s\n]+/).filter(v => v.trim() !== '');
            const arr = [];

            for (const v of values) {
                const trimmed = v.trim();
                if (!trimmed) continue;

                const num = parseInt(trimmed, 10);
                if (isNaN(num)) {
                    alert('"' + trimmed + '" 不是有效数字');
                    return;
                }
                if (num < 0 || num > this.config.maxValue) {
                    alert('数字范围应在 0-' + this.config.maxValue + ' 之间');
                    return;
                }
                arr.push(num);
            }

            if (arr.length < 2) {
                alert('至少需要2个元素');
                return;
            }

            if (arr.length > this.config.maxArraySize) {
                alert('元素数量不能超过' + this.config.maxArraySize + '个');
                return;
            }

            this.array = arr;
            this.arrayInput.value = arr.join(', ');

            const displaySize = Math.min(Math.max(arr.length, 5), 30);
            if (this.sizeSlider) this.sizeSlider.value = displaySize;
            if (this.sizeValue) this.sizeValue.textContent = arr.length;

            this.generateSteps();
            this.reset();

        } catch (error) {
            console.error('Generate error:', error);
            alert('生成演示时出错，请检查输入格式');
        }
    }

    loadExample() {
        const examples = {
            bubble: [[64, 34, 25, 12, 22, 11, 90], [5, 1, 4, 2, 8], [3, 44, 38, 5, 47, 15]],
            selection: [[29, 10, 14, 37, 13], [64, 25, 12, 22, 11], [5, 3, 8, 4, 2]],
            insertion: [[12, 11, 13, 5, 6], [31, 41, 59, 26, 53], [8, 4, 1, 9, 5]],
            quick: [[10, 7, 8, 9, 1, 5], [64, 34, 25, 12, 22, 11], [3, 7, 8, 5, 2, 1]],
            merge: [[12, 11, 13, 5, 6, 7], [38, 27, 43, 3, 9, 82], [6, 5, 12, 10, 9, 1]]
        };

        const algoExamples = examples[this.algorithmType] || examples.bubble;
        const example = algoExamples[Math.floor(Math.random() * algoExamples.length)];

        this.array = [...example];
        this.arrayInput.value = this.array.join(', ');
        if (this.sizeSlider) this.sizeSlider.value = Math.min(this.array.length, 30);
        if (this.sizeValue) this.sizeValue.textContent = this.array.length;

        this.generateSteps();
        this.reset();
    }

    randomize() {
        try {
            const size = parseInt(this.sizeSlider?.value) || 10;
            this.generateRandomArray(size);
            this.generateSteps();
            this.reset();
        } catch (error) {
            console.error('Randomize error:', error);
        }
    }

    // ==================== 步骤生成（由子类实现）====================

    generateSteps() {
        console.warn('generateSteps() should be implemented by subclass');
    }

    // ==================== 渲染和播放控制 ====================

    render() {
        if (!this.steps || this.steps.length === 0) {
            console.warn('No steps to render');
            return;
        }

        const step = this.steps[this.currentStep];
        if (!step) {
            console.warn('Step ' + this.currentStep + ' does not exist');
            return;
        }

        if (!this.visualizer) return;

        this.visualizer.innerHTML = '';
        const maxValue = Math.max(...step.array) || 1;
        const barWidth = Math.max(20, Math.min(60, 800 / step.array.length));

        step.array.forEach((value, index) => {
            const bar = document.createElement('div');
            bar.className = 'bar';
            bar.style.height = ((value / maxValue) * this.config.barHeight) + 'px';
            bar.style.width = barWidth + 'px';
            bar.style.minWidth = '20px';
            bar.classList.add('bar-default');
            bar.innerHTML = '<span class="bar-value">' + value + '</span><span class="bar-index">' + index + '</span>';
            this.visualizer.appendChild(bar);
        });

        if (this.stepInfo) {
            this.stepInfo.textContent = step.description || '';
        }

        if (this.stepCounter) {
            this.stepCounter.textContent = '步骤: ' + this.currentStep + ' / ' + (this.steps.length - 1);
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

// 导出
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SortVisualizer;
}
