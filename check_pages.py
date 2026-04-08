# -*- coding: utf-8 -*-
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

def check_file(filepath):
    issues = {
        'old_brand': [],
        'garbled': [],
        'old_logo': []
    }
    
    try:
        with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
            content = f.read()
            lines = content.split('\n')
    except Exception as e:
        return None, str(e)
    
    # Check for old brand names
    if '算境' in content:
        issues['old_brand'].append('Found: 算境')
    if 'AlgoRealm' in content:
        issues['old_brand'].append('Found: AlgoRealm')
    
    # Check for garbled characters
    garbled_count = 0
    for i, line in enumerate(lines, 1):
        if '�' in line:
            issues['garbled'].append(f"Line {i}: {line.strip()[:60]}")
            garbled_count += 1
        # Check for abnormal tag endings
        for tag in ['/h1>', '/title>', '/div>', '/p>', '/span>']:
            if tag in line:
                idx = line.find(tag)
                if idx > 0:
                    # Check if properly opened
                    if line[idx-1] != '<' and not line[idx-1].isspace():
                        issues['garbled'].append(f"Line {i}: {line.strip()[:60]}")
                        garbled_count += 1
                        break
        if garbled_count >= 10:
            issues['garbled'].append('... more garbled text')
            break
    
    # Check logo - look for nav with old logo
    if '<nav' in content.lower() or 'navbar' in content.lower():
        # Check if using xiran logo
        if 'xiran_logo' not in content.lower():
            # Check if using SVG logo (old style)
            if '<svg' in content and ('logo' in content.lower() or 'navbar' in content.lower()):
                issues['old_logo'].append('Using old SVG logo instead of Xiran logo')
    
    return issues, None

def main():
    print("=" * 70)
    print("Website Check Report")
    print("=" * 70)
    
    html_files = find_html_files()
    print(f"\nFound {len(html_files)} HTML files\n")
    
    files_with_issues = 0
    
    for filepath in html_files:
        issues, error = check_file(filepath)
        if error:
            print(f"[ERROR] {filepath}: {error}")
            continue
        
        has_issues = any(issues[k] for k in issues)
        
        if has_issues:
            files_with_issues += 1
            print(f"\n{'='*70}")
            print(f"File: {filepath}")
            print('='*70)
            
            if issues['old_brand']:
                print("  [OLD BRAND NAME]")
                for item in issues['old_brand']:
                    print(f"    - {item}")
            
            if issues['garbled']:
                print("  [GARBLED TEXT]")
                for item in issues['garbled'][:8]:
                    print(f"    - {item}")
            
            if issues['old_logo']:
                print("  [LOGO NOT UPDATED]")
                for item in issues['old_logo']:
                    print(f"    - {item}")
    
    print(f"\n{'='*70}")
    print(f"Summary: {files_with_issues} files need fixes")
    print('='*70)

if __name__ == "__main__":
    main()
