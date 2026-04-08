# -*- coding: utf-8 -*-
import os
import re
from pathlib import Path

def find_html_files():
    """查找所有HTML文件"""
    html_files = []
    for root, dirs, files in os.walk('.'):
        # 跳过隐藏目录和node_modules
        dirs[:] = [d for d in dirs if not d.startswith('.') and d not in ['node_modules', '__pycache__']]
        for file in files:
            if file.endswith('.html'):
                html_files.append(os.path.join(root, file))
    return sorted(html_files)

def check_file(filepath):
    """检查单个文件"""
    issues = {
        'old_brand': [],
        'garbled': [],
        'old_logo': [],
        'title_issue': []
    }
    
    try:
        with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
            content = f.read()
            lines = content.split('\n')
    except Exception as e:
        return None, f"Error reading: {e}"
    
    # 检查旧品牌名称
    old_brand_patterns = ['算境', 'AlgoRealm']
    for pattern in old_brand_patterns:
        if pattern in content:
            issues['old_brand'].append(pattern)
    
    # 检查乱码 (常见的乱码字符)
    garbled_patterns = ['�', '/h1>', '/div>', '/p>', '/span>', '/a>', '？', '�']
    # 排除正常的结束标签，只检查异常的
    abnormal_endings = ['/h1>', '/div>', '/p>', '/span>', '/a>']
    
    for i, line in enumerate(lines, 1):
        # 检查乱码字符
        if '�' in line or '？' in line or '�' in line:
            issues['garbled'].append(f"Line {i}: {line.strip()[:50]}")
        
        # 检查异常的标签结束（前面没有<）
        for ending in ['/h1>', '/title>', '/div>']:
            if ending in line and f'<{ending}' not in line:
                # 检查是否是真正的乱码（前面没有<）
                idx = line.find(ending)
                if idx > 0 and line[idx-1] != '<':
                    issues['garbled'].append(f"Line {i}: {line.strip()[:50]}")
    
    # 检查Logo引用
    if 'logo' in content.lower() or 'src=' in content:
        # 检查是否使用了旧的logo路径或没有使用犀燃logo
        if '.svg' in content and 'logo' in content.lower():
            # 检查是否是旧的几何logo而不是犀燃logo
            if 'xiran' not in content.lower() and 'generated' not in content.lower():
                issues['old_logo'].append("May be using old SVG logo")
        
        # 检查是否使用了犀燃logo
        if 'xiran_logo' not in content.lower() and 'logo' in content.lower():
            # 检查是否是导航栏的logo
            if '<nav' in content or 'navbar' in content:
                issues['old_logo'].append("Navigation logo not updated to Xiran logo")
    
    return issues, None

def main():
    print("=" * 80)
    print("犀燃网站全面检查报告")
    print("=" * 80)
    
    html_files = find_html_files()
    print(f"\n找到 {len(html_files)} 个HTML文件\n")
    
    total_issues = 0
    
    for filepath in html_files:
        issues, error = check_file(filepath)
        if error:
            print(f"\n[ERROR] {filepath}: {error}")
            continue
        
        has_issues = any(issues[k] for k in issues)
        
        if has_issues:
            total_issues += 1
            print(f"\n{'='*60}")
            print(f"文件: {filepath}")
            print('='*60)
            
            if issues['old_brand']:
                print("  [旧品牌名称]")
                for item in set(issues['old_brand']):
                    print(f"    - 发现: {item}")
            
            if issues['garbled']:
                print("  [乱码问题]")
                for item in issues['garbled'][:5]:  # 最多显示5个
                    print(f"    - {item}")
                if len(issues['garbled']) > 5:
                    print(f"    ... 还有 {len(issues['garbled'])-5} 处")
            
            if issues['old_logo']:
                print("  [Logo未更新]")
                for item in set(issues['old_logo']):
                    print(f"    - {item}")
    
    print(f"\n{'='*80}")
    print(f"检查完成: 发现 {total_issues} 个文件需要修复")
    print('='*80)

if __name__ == "__main__":
    main()
