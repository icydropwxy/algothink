#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
将数独求解帧合成为视频（快速版 - 抽取关键帧）
"""

import os
import imageio.v2 as imageio
import glob
import numpy as np

INPUT_DIR = "sudoku_frames"
OUTPUT_VIDEO = "sudoku_solution.mp4"
FPS = 10  # 帧率
MAX_FRAMES = 2000  # 最大帧数

# 获取所有帧文件
frame_files = sorted(glob.glob(f"{INPUT_DIR}/frame_*.png"))

if not frame_files:
    print(f"错误: 在 {INPUT_DIR}/ 目录下没有找到帧图片")
    exit(1)

total_frames = len(frame_files)
print(f"找到 {total_frames} 帧图片")

# 如果帧数太多，进行采样
if total_frames > MAX_FRAMES:
    step = total_frames // MAX_FRAMES
    frame_files = frame_files[::step]
    print(f"采样后: {len(frame_files)} 帧 (每 {step} 帧取 1)")

print(f"开始合成视频 (FPS: {FPS}, 预计时长: {len(frame_files)/FPS:.1f}秒)...")

# 分批读取帧
BATCH_SIZE = 100
all_frames = []

for batch_start in range(0, len(frame_files), BATCH_SIZE):
    batch_end = min(batch_start + BATCH_SIZE, len(frame_files))
    batch_files = frame_files[batch_start:batch_end]
    
    batch_frames = []
    for file in batch_files:
        batch_frames.append(imageio.imread(file))
    
    all_frames.extend(batch_frames)
    print(f"已处理 {batch_end}/{len(frame_files)} 帧")

print(f"正在写入视频文件 {OUTPUT_VIDEO}...")

# 设置宏块大小为1避免调整大小
imageio.mimsave(OUTPUT_VIDEO, all_frames, fps=FPS, quality=8, macro_block_size=1)

print(f"✅ 完成! 视频已保存为 {OUTPUT_VIDEO}")
print(f"📹 视频时长: {len(all_frames)/FPS:.1f} 秒")
print(f"📊 总帧数: {len(all_frames)}")
