#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
将数独求解帧合成为视频
需要安装: pip install imageio[ffmpeg]
"""

import os
import imageio
import glob
from PIL import Image

INPUT_DIR = "sudoku_frames"
OUTPUT_VIDEO = "sudoku_solution.mp4"
FPS = 15  # 帧率

# 获取所有帧文件
frame_files = sorted(glob.glob(f"{INPUT_DIR}/frame_*.png"))

if not frame_files:
    print(f"错误: 在 {INPUT_DIR}/ 目录下没有找到帧图片")
    exit(1)

print(f"找到 {len(frame_files)} 帧图片")
print(f"开始合成视频 (FPS: {FPS})...")

# 读取所有帧并创建视频
frames = []
for i, file in enumerate(frame_files):
    if (i + 1) % 100 == 0:
        print(f"已处理 {i + 1}/{len(frame_files)} 帧")
    frames.append(imageio.imread(file))

print(f"正在写入视频文件 {OUTPUT_VIDEO}...")
imageio.mimsave(OUTPUT_VIDEO, frames, fps=FPS, quality=8)

print(f"完成! 视频已保存为 {OUTPUT_VIDEO}")
print(f"视频时长: {len(frames)/FPS:.1f} 秒")

# 清理帧文件（可选）
print(f"\n是否清理帧文件? 输入 'yes' 清理，其他跳过:")
response = input()
if response.lower() == 'yes':
    for file in frame_files:
        os.remove(file)
    os.rmdir(INPUT_DIR)
    print("已清理帧文件")
