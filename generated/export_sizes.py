# -*- coding: utf-8 -*-
"""
导出不同尺寸的Logo版本
适用于网站、App、社交媒体等平台
"""
from PIL import Image
import os

# 标准尺寸定义
SIZES = {
    # 网站/App
    'favicon': (32, 32),
    'favicon_16': (16, 16),
    'favicon_48': (48, 48),
    'apple_touch': (180, 180),
    
    # 社交媒体
    'wechat_avatar': (200, 200),
    'twitter_card': (1200, 630),  # 需要特殊处理
    'og_image': (1200, 630),      # 需要特殊处理
    
    # App图标
    'ios_app_60': (60, 60),
    'ios_app_120': (120, 120),
    'ios_app_180': (180, 180),
    'android_app_48': (48, 48),
    'android_app_72': (72, 72),
    'android_app_96': (96, 96),
    'android_app_144': (144, 144),
    'android_app_192': (192, 192),
    
    # 通用
    'small': (128, 128),
    'medium': (256, 256),
    'large': (512, 512),
    'original': (1024, 1024),
}

def resize_logo(input_path, output_dir, prefix=""):
    """
    将Logo导出为多种尺寸
    """
    # 打开原图
    img = Image.open(input_path)
    
    # 确保是RGBA模式
    if img.mode != 'RGBA':
        img = img.convert('RGBA')
    
    base_name = os.path.splitext(os.path.basename(input_path))[0]
    output_folder = os.path.join(output_dir, f"{prefix}{base_name}_exports")
    os.makedirs(output_folder, exist_ok=True)
    
    print(f"\nExporting: {base_name}")
    print("=" * 50)
    
    for name, size in SIZES.items():
        # 创建副本
        resized = img.copy()
        
        # 使用LANCZOS重采样
        resized = resized.resize(size, Image.Resampling.LANCZOS)
        
        # 保存
        output_path = os.path.join(output_folder, f"{base_name}_{name}.png")
        resized.save(output_path, 'PNG')
        print(f"  {name}: {size[0]}x{size[1]} -> {output_path}")
    
    print(f"\nAll sizes exported to: {output_folder}")
    return output_folder

def main():
    """导出所有Logo的尺寸版本"""
    print("=" * 60)
    print("SuanJing Logo Export Tool")
    print("=" * 60)
    
    logos = [
        'logo_v1_modern.png',
        'logo_v2_ink.png', 
        'logo_v3_cyber.png',
        'logo_v4_flat.png'
    ]
    
    for logo in logos:
        if os.path.exists(logo):
            resize_logo(logo, '.')
        else:
            print(f"Warning: {logo} not found")
    
    print("\n" + "=" * 60)
    print("Export completed!")
    print("=" * 60)

if __name__ == "__main__":
    main()
