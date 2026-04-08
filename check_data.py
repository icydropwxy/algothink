import re

# 检查各个数据文件
files = ['data/problems.js', 'data/poj_problems.js', 'data/poj_problems_extended.js']

for file in files:
    try:
        with open(file, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # 统计题目ID
        problem_ids = re.findall(r'id:\s*"([^"]+)"', content)
        chapters = re.findall(r'chapter\d+:', content)
        
        print(f"\n=== {file} ===")
        print(f"题目数量: {len(problem_ids)}")
        print(f"章节数量: {len(chapters)}")
        if problem_ids:
            print(f"示例ID: {problem_ids[:5]}")
    except Exception as e:
        print(f"\n=== {file} ===")
        print(f"错误: {e}")
