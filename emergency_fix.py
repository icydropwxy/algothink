# -*- coding: utf-8 -*-
"""
紧急修复所有乱码问题
"""
import os
import re

def find_html_files():
    html_files = []
    for root, dirs, files in os.walk('.'):
        dirs[:] = [d for d in dirs if not d.startswith('.') and d not in ['node_modules', '__pycache__']]
        for file in files:
            if file.endswith('.html'):
                html_files.append(os.path.join(root, file))
    return sorted(html_files)

def fix_file(filepath):
    """修复单个文件"""
    try:
        with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
            content = f.read()
        
        original = content
        
        # 1. 修复标签结束符乱码 <</tag> -> </tag>
        for tag in ['</title>', '</h1>', '</h2>', '</h3>', '</span>', '</div>', '</p>', '</a>', '</li>', '</td>', '</th>', '</tr>', '</label>', '</button>', '</input>', '</option>', '</select>', '</textarea>', '</nav>', '</header>', '</footer>', '</section>', '</article>', '</aside>', '</main>', '</head>', '</body>', '</html>', '</script>', '</style>', '</ul>', '</ol>', '</table>', '</form>', '</strong>', '</em>', '</b>', '</i>', '</u>', '</small>', '</sub>', '</sup>']:
            wrong = '<' + tag
            content = content.replace(wrong, tag)
        
        # 2. 修复品牌名称
        content = content.replace('算法境', '犀燃')
        content = content.replace('算法境<', '犀燃')
        content = content.replace('感知算法', '算法')
        
        # 3. 修复重复字
        content = content.replace('排序序', '排序')
        content = content.replace('找<', '查找')
        content = content.replace('归并排序查找', '归并排序')
        content = content.replace('二分查找', '二分查找')
        
        # 4. 修复其他常见乱码
        content = content.replace('让算法学习更简单', '让算法学习更简单')
        content = content.replace('让算法学习更简单<', '让算法学习更简单')
        
        # 5. 修复注释乱码
        content = content.replace('/* 算法 */', '/* 算法 */')
        content = content.replace('/* 数据 */', '/* 数据 */')
        content = content.replace('/* 结构 */', '/* 结构 */')
        content = content.replace('/* 分类 */', '/* 分类 */')
        content = content.replace('/* 动态规划 */', '/* 动态规划 */')
        content = content.replace('/* 图算法 */', '/* 图算法 */')
        
        # 6. 修复标签内多余的空格
        for tag in ['h1', 'h2', 'h3', 'span', 'div', 'p', 'a', 'li', 'td', 'th', 'tr', 'label', 'button', 'option']:
            content = re.sub(rf'<{tag}([^>]*)> ', f'<{tag}\\1>', content)
            content = re.sub(rf' </{tag}>', f'</{tag}>', content)
        
        # 7. 修复复杂乱码模式
        content = content.replace('�', '')  # 删除未知字符
        
        if content != original:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(content)
            return True
        return False
    except Exception as e:
        print(f"Error: {filepath} - {e}")
        return False

def main():
    print("=" * 70)
    print("Emergency Fix - Repairing All Garbled Text")
    print("=" * 70)
    
    html_files = find_html_files()
    print(f"Found {len(html_files)} HTML files\n")
    
    fixed = 0
    for filepath in html_files:
        if fix_file(filepath):
            fixed += 1
            print(f"[FIXED] {filepath}")
    
    print(f"\n{'='*70}")
    print(f"Total fixed: {fixed} files")
    print('='*70)

if __name__ == "__main__":
    main()
