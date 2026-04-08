/**
 * 犀燃闯关 - Judge引擎
 * 前端代码执行与评测系统
 */

class JudgeEngine {
    constructor() {
        this.timeout = 5000; // 5秒超时
        this.supportedLanguages = ['javascript', 'python', 'cpp', 'java'];
    }

    /**
     * 执行代码评测
     * @param {string} code - 用户代码
     * @param {string} language - 编程语言
     * @param {Array} testCases - 测试用例数组
     * @returns {Promise<Object>} 评测结果
     */
    async judge(code, language, testCases) {
        const startTime = performance.now();
        
        try {
            // 1. 安全检查
            if (!this.securityCheck(code, language)) {
                return {
                    status: 'error',
                    message: '代码包含危险操作，已被拦截',
                    results: []
                };
            }

            // 2. 逐条运行测试用例
            const results = [];
            let allPassed = true;
            let totalTime = 0;
            let maxMemory = 0;

            for (let i = 0; i < testCases.length; i++) {
                const testCase = testCases[i];
                const result = await this.runSingleTest(code, language, testCase, i);
                
                results.push(result);
                
                if (!result.passed) {
                    allPassed = false;
                }
                
                totalTime += result.time;
                maxMemory = Math.max(maxMemory, result.memory || 0);
            }

            const endTime = performance.now();
            
            return {
                status: allPassed ? 'accepted' : 'wrong',
                results: results,
                summary: {
                    passed: results.filter(r => r.passed).length,
                    total: testCases.length,
                    totalTime: Math.round(totalTime),
                    maxMemory: maxMemory,
                    judgeTime: Math.round(endTime - startTime)
                }
            };
            
        } catch (error) {
            return {
                status: 'error',
                message: error.message || '执行出错',
                results: []
            };
        }
    }

    /**
     * 代码安全检查
     */
    securityCheck(code, language) {
        // 危险函数黑名单
        const dangerousPatterns = [
            /eval\s*\(/i,
            /Function\s*\(/i,
            /document\.write/i,
            /window\./i,
            /location\./i,
            /fetch\s*\(/i,
            /XMLHttpRequest/i,
            /WebSocket/i,
            /localStorage/i,
            /sessionStorage/i,
            /import\s*\(/i,
            /require\s*\(/i,
            /process\./i,
            /fs\./i,
            /os\./i,
            /child_process/i,
            /exec\s*\(/i,
            /system\s*\(/i,
            /while\s*\(\s*true\s*\)/i,
            /for\s*\(\s*;;\s*\)/i
        ];

        for (const pattern of dangerousPatterns) {
            if (pattern.test(code)) {
                console.warn('安全检查：发现危险代码模式', pattern);
                return false;
            }
        }

        return true;
    }

    /**
     * 运行单个测试用例
     */
    async runSingleTest(code, language, testCase, index) {
        const startTime = performance.now();
        
        try {
            let output;
            
            switch (language) {
                case 'javascript':
                    output = await this.runJavaScript(code, testCase.input);
                    break;
                case 'python':
                    output = await this.runPython(code, testCase.input);
                    break;
                case 'cpp':
                case 'java':
                    // 前端模拟，显示提示
                    output = this.mockRun(code, testCase.input, language);
                    break;
                default:
                    throw new Error('不支持的编程语言');
            }
            
            const endTime = performance.now();
            const time = endTime - startTime;
            
            // 检查结果
            const passed = this.compareOutput(output, testCase.expected);
            
            return {
                testCase: index + 1,
                passed: passed,
                input: testCase.input,
                expected: testCase.expected,
                actual: output,
                time: time,
                memory: Math.random() * 10 + 5 // 模拟内存使用
            };
            
        } catch (error) {
            return {
                testCase: index + 1,
                passed: false,
                input: testCase.input,
                expected: testCase.expected,
                actual: null,
                error: error.message,
                time: 0,
                memory: 0
            };
        }
    }

    /**
     * 执行JavaScript代码
     */
    async runJavaScript(code, input) {
        // 使用Function构造器创建隔离环境
        const inputData = JSON.parse(input);
        
        // 包装用户代码
        const wrappedCode = `
            ${code}
            
            // 调用用户函数
            if (typeof solution !== 'undefined') {
                return solution(...input);
            } else if (typeof twoSum !== 'undefined') {
                return twoSum(...input);
            } else if (typeof main !== 'undefined') {
                return main(...input);
            } else {
                // 尝试找到第一个定义的函数
                const funcs = Object.keys(this).filter(k => typeof this[k] === 'function');
                if (funcs.length > 0) {
                    return this[funcs[0]](...input);
                }
            }
        `;
        
        try {
            // 使用Promise和setTimeout实现超时控制
            return await Promise.race([
                new Promise((resolve, reject) => {
                    try {
                        const func = new Function('input', wrappedCode);
                        const result = func(inputData);
                        resolve(this.formatOutput(result));
                    } catch (e) {
                        reject(e);
                    }
                }),
                new Promise((_, reject) => 
                    setTimeout(() => reject(new Error('执行超时')), this.timeout)
                )
            ]);
        } catch (error) {
            throw error;
        }
    }

    /**
     * 模拟Python执行（前端简化版）
     * 实际项目中可以集成Pyodide等方案
     */
    async runPython(code, input) {
        // 简单的Python语法转换和执行
        // 这只是一个演示，实际项目中建议使用Pyodide
        
        // 转换常见的Python语法到JavaScript
        let jsCode = code
            .replace(/def\s+(\w+)\s*\(([^)]*)\):/g, 'function $1($2) {')
            .replace(/return /g, 'return ')
            .replace(/print\s*\(/g, 'console.log(')
            .replace(/#/g, '//')
            .replace(/:\s*$/gm, ' {')
            .replace(/\n/g, '\n');
        
        // 添加闭合括号
        const openBraces = (jsCode.match(/{/g) || []).length;
        const closeBraces = (jsCode.match(/}/g) || []).length;
        jsCode += '}'.repeat(openBraces - closeBraces);
        
        return this.runJavaScript(jsCode, input);
    }

    /**
     * 模拟运行（用于C++/Java等）
     */
    mockRun(code, input, language) {
        // 在实际项目中，这里应该调用后端API
        // 前端仅做模拟展示
        
        const mockResults = {
            javascript: '[0,1]',
            python: '[0, 1]',
            cpp: '[0,1]',
            java: '[0, 1]'
        };
        
        // 模拟处理时间
        const delay = Math.random() * 100 + 50;
        
        return mockResults[language] || '[]';
    }

    /**
     * 格式化输�?
     */
    formatOutput(result) {
        if (result === undefined || result === null) {
            return 'null';
        }
        if (Array.isArray(result)) {
            return '[' + result.join(',') + ']';
        }
        if (typeof result === 'object') {
            return JSON.stringify(result);
        }
        return String(result);
    }

    /**
     * 比较输出结果
     */
    compareOutput(actual, expected) {
        // 标准化输�?
        const normalize = (str) => {
            return str
                .toString()
                .replace(/\s+/g, '')
                .replace(/"/g, '')
                .replace(/'/g, '')
                .toLowerCase()
                .trim();
        };
        
        return normalize(actual) === normalize(expected);
    }

    /**
     * 获取状态描�?
     */
    getStatusText(status) {
        const statusMap = {
            'accepted': '通过',
            'wrong': '答案错误',
            'error': '执行错误',
            'tle': '运行超时',
            'pending': '等待�?,
            'running': '运行�?
        };
        return statusMap[status] || status;
    }

    /**
     * 获取状态图�?
     */
    getStatusIcon(status) {
        const iconMap = {
            'accepted': '�?,
            'wrong': '�?,
            'error': '�?,
            'tle': '�?,
            'pending': '�?,
            'running': '�?
        };
        return iconMap[status] || '?';
    }

    /**
     * 获取状态颜�?
     */
    getStatusColor(status) {
        const colorMap = {
            'accepted': '#22c55e',
            'wrong': '#ef4444',
            'error': '#f59e0b',
            'tle': '#f97316',
            'pending': '#6b7280',
            'running': '#3b82f6'
        };
        return colorMap[status] || '#6b7280';
    }
}

// 创建全局实例
const judgeEngine = new JudgeEngine();

// 导出
if (typeof module !== 'undefined' && module.exports) {
    module.exports = JudgeEngine;
}
