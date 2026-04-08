# -*- coding: utf-8 -*-
"""
统一网站所有页面的主题配色
"""
import os
import re

# 需要处理的页面
pages = [
    'pages/algorithm-map.html',
    'pages/applications.html',
    'pages/applications-industry.html',
    'pages/paradigm.html',
    'pages/structure.html',
    'pages/domain.html',
    'pages/advanced.html',
]

def process_file(filepath):
    """处理单个文件"""
    try:
        with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
            content = f.read()
        
        original = content
        
        # 修复深色背景为浅色背景
        content = re.sub(
            r'background:\s*#0f172a|background:\s*var\(--bg-dark\)|background-color:\s*#0f172a',
            'background: #faf9f6',
            content
        )
        
        content = re.sub(
            r'background:\s*#1e293b|background-color:\s*#1e293b',
            'background: #ffffff',
            content
        )
        
        # 修复深色渐变背景为浅色
        content = re.sub(
            r'background:\s*linear-gradient\([^)]*#0f172a[^)]*\)',
            'background: linear-gradient(135deg, #faf9f6 0%, #f5f3f0 100%)',
            content
        )
        
        content = re.sub(
            r'background:\s*linear-gradient\([^)]*#1e293b[^)]*\)',
            'background: linear-gradient(135deg, #faf9f6 0%, #f5f3f0 100%)',
            content
        )
        
        # 修复文字颜色
        content = re.sub(
            r'color:\s*#f1f5f9|color:\s*var\(--text-primary\)',
            'color: #1e293b',
            content
        )
        
        content = re.sub(
            r'color:\s*#94a3b8|color:\s*var\(--text-secondary\)',
            'color: #64748b',
            content
        )
        
        if content != original:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(content)
            return True
        return False
    except Exception as e:
        print(f"Error processing {filepath}: {e}")
        return False

def main():
    print("Unifying website theme colors...")
    
    modified = []
    for page in pages:
        if os.path.exists(page):
            if process_file(page):
                modified.append(page)
                print(f"[MODIFIED] {page}")
            else:
                print(f"[OK] {page}")
        else:
            print(f"[NOT FOUND] {page}")
    
    print(f"\nTotal modified: {len(modified)}")
    print("Theme unification complete!")

if __name__ == "__main__":
    main()
