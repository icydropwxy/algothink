/**
 * 合并POJ题目到犀燃闯关系统
 * 在页面加载时自动执行
 */

// 加载POJ题目数据
function loadPOJProblems() {
    let totalChapters = 0;
    let totalProblems = 0;
    
    // 合并基础POJ题目
    if (typeof POJ_PROBLEMS !== 'undefined' && typeof PROBLEMS_DATA !== 'undefined') {
        Object.keys(POJ_PROBLEMS).forEach(key => {
            if (!PROBLEMS_DATA[key]) {
                PROBLEMS_DATA[key] = POJ_PROBLEMS[key];
                totalChapters++;
                totalProblems += POJ_PROBLEMS[key].problems.length;
            }
        });
    }
    
    // 合并扩展POJ题目
    if (typeof POJ_PROBLEMS_EXTENDED !== 'undefined' && typeof PROBLEMS_DATA !== 'undefined') {
        Object.keys(POJ_PROBLEMS_EXTENDED).forEach(key => {
            if (!PROBLEMS_DATA[key]) {
                PROBLEMS_DATA[key] = POJ_PROBLEMS_EXTENDED[key];
                totalChapters++;
                totalProblems += POJ_PROBLEMS_EXTENDED[key].problems.length;
            }
        });
    }
    
    if (totalChapters > 0) {
        console.log(`✅ POJ经典题目已导入！新增 ${totalChapters} 个章节，共 ${totalProblems} 道题目`);
        console.log(`📚 总计: ${Object.keys(PROBLEMS_DATA).length} 个章节，${Object.values(PROBLEMS_DATA).reduce((sum, ch) => sum + ch.problems.length, 0)} 道题目`);
    } else {
        console.log('POJ题目数据未找到或已全部导入');
    }
}

// 页面加载时自动合并
document.addEventListener('DOMContentLoaded', () => {
    // 延迟执行，确保POJ数据已加载
    setTimeout(loadPOJProblems, 100);
});

// 获取所有题目（扁平化数组）
function getAllProblems() {
    const problems = [];
    if (typeof PROBLEMS_DATA !== 'undefined') {
        Object.keys(PROBLEMS_DATA).forEach(chapterKey => {
            const chapter = PROBLEMS_DATA[chapterKey];
            if (chapter && chapter.problems) {
                chapter.problems.forEach(problem => {
                    problems.push({
                        ...problem,
                        chapterTitle: chapter.title,
                        chapterId: chapter.id,
                        isPOJ: !!problem.pojId
                    });
                });
            }
        });
    }
    return problems;
}

// 根据ID获取题目
function getProblemById(id) {
    if (typeof PROBLEMS_DATA !== 'undefined') {
        for (const chapterKey of Object.keys(PROBLEMS_DATA)) {
            const chapter = PROBLEMS_DATA[chapterKey];
            if (chapter && chapter.problems) {
                const problem = chapter.problems.find(p => p.id === id);
                if (problem) {
                    return {
                        ...problem,
                        chapterTitle: chapter.title,
                        chapterId: chapter.id,
                        isPOJ: !!problem.pojId
                    };
                }
            }
        }
    }
    return null;
}

// 导出函数
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { loadPOJProblems, getAllProblems, getProblemById };
}
