#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
数独求解可视化视频帧生成器
生成数独求解过程的每一帧图片，可用 FFmpeg 合成视频
"""

from PIL import Image, ImageDraw, ImageFont
import os
import copy

# 创建输出目录
OUTPUT_DIR = "sudoku_frames"
os.makedirs(OUTPUT_DIR, exist_ok=True)

# 数独题目（简单难度）
PUZZLE = [
    [5,3,0,0,7,0,0,0,0],
    [6,0,0,1,9,5,0,0,0],
    [0,9,8,0,0,0,0,6,0],
    [8,0,0,0,6,0,0,0,3],
    [4,0,0,8,0,3,0,0,1],
    [7,0,0,0,2,0,0,0,6],
    [0,6,0,0,0,0,2,8,0],
    [0,0,0,4,1,9,0,0,5],
    [0,0,0,0,8,0,0,7,9]
]

# 颜色配置
COLORS = {
    'bg': '#111827',
    'cell_bg': '#1f2937',
    'cell_fixed': '#374151',
    'text_fixed': '#f3f4f6',
    'text_normal': '#ffffff',
    'text_trying': '#f59e0b',
    'text_success': '#22c55e',
    'text_backtrack': '#ef4444',
    'grid_line': '#4b5563',
    'box_line': '#9ca3af',
    'panel_bg': '#1f2937',
    'text_info': '#9ca3af',
    'text_highlight': '#3b82f6'
}

class SudokuFrameGenerator:
    def __init__(self):
        self.board = [row[:] for row in PUZZLE]
        self.original = [row[:] for row in PUZZLE]
        self.steps = []
        self.cell_size = 60
        self.board_margin = 40
        self.panel_height = 150
        self.width = self.cell_size * 9 + self.board_margin * 2
        self.height = self.cell_size * 9 + self.board_margin * 2 + self.panel_height
        
        # 尝试加载中文字体
        font_paths = [
            "C:/Windows/Fonts/msyh.ttc",  # 微软雅黑
            "C:/Windows/Fonts/simsun.ttc",  # 宋体
            "C:/Windows/Fonts/simhei.ttf",  # 黑体
            "arial.ttf"
        ]
        
        self.font_large = None
        self.font_medium = None
        self.font_small = None
        
        for font_path in font_paths:
            try:
                self.font_large = ImageFont.truetype(font_path, 28)
                self.font_medium = ImageFont.truetype(font_path, 20)
                self.font_small = ImageFont.truetype(font_path, 16)
                print(f"使用字体: {font_path}")
                break
            except:
                continue
        
        if not self.font_large:
            print("警告: 未找到中文字体，使用默认字体")
            self.font_large = ImageFont.load_default()
            self.font_medium = ImageFont.load_default()
            self.font_small = ImageFont.load_default()
    
    def solve_and_record(self):
        """求解数独并记录每一步"""
        self.steps = []
        self.try_count = 0
        self.backtrack_count = 0
        
        # 初始状态
        self.steps.append({
            'board': [row[:] for row in self.board],
            'action': 'start',
            'description': '开始求解数独',
            'try_count': 0,
            'backtrack_count': 0,
            'highlight': None
        })
        
        self._solve_recursive()
        
        # 完成状态
        self.steps.append({
            'board': [row[:] for row in self.board],
            'action': 'complete',
            'description': '数独求解完成！',
            'try_count': self.try_count,
            'backtrack_count': self.backtrack_count,
            'highlight': None
        })
        
        return self.steps
    
    def _solve_recursive(self):
        """递归求解"""
        empty = self._find_empty()
        if not empty:
            return True
        
        row, col = empty
        
        for num in range(1, 10):
            self.try_count += 1
            
            # 记录尝试
            self.steps.append({
                'board': [row[:] for row in self.board],
                'action': 'try',
                'description': f'尝试在 ({row+1},{col+1}) 填入 {num}',
                'try_count': self.try_count,
                'backtrack_count': self.backtrack_count,
                'highlight': (row, col),
                'num': num
            })
            
            if self._is_valid(num, row, col):
                self.board[row][col] = num
                
                # 记录成功放置
                self.steps.append({
                    'board': [row[:] for row in self.board],
                    'action': 'place',
                    'description': f'({row+1},{col+1}) = {num} 有效',
                    'try_count': self.try_count,
                    'backtrack_count': self.backtrack_count,
                    'highlight': (row, col),
                    'num': num
                })
                
                if self._solve_recursive():
                    return True
                
                # 回溯
                self.backtrack_count += 1
                self.board[row][col] = 0
                
                self.steps.append({
                    'board': [row[:] for row in self.board],
                    'action': 'backtrack',
                    'description': f'回溯: ({row+1},{col+1}) 重置',
                    'try_count': self.try_count,
                    'backtrack_count': self.backtrack_count,
                    'highlight': (row, col),
                    'num': None
                })
        
        return False
    
    def _find_empty(self):
        """找到空格"""
        for i in range(9):
            for j in range(9):
                if self.board[i][j] == 0:
                    return (i, j)
        return None
    
    def _is_valid(self, num, row, col):
        """检查数字是否有效"""
        # 检查行
        for c in range(9):
            if self.board[row][c] == num:
                return False
        # 检查列
        for r in range(9):
            if self.board[r][col] == num:
                return False
        # 检查3x3宫格
        box_row, box_col = 3 * (row // 3), 3 * (col // 3)
        for r in range(box_row, box_row + 3):
            for c in range(box_col, box_col + 3):
                if self.board[r][c] == num:
                    return False
        return True
    
    def draw_frame(self, step_index, step):
        """绘制单帧"""
        img = Image.new('RGB', (self.width, self.height), COLORS['bg'])
        draw = ImageDraw.Draw(img)
        
        # 绘制标题
        draw.text((self.width//2, 20), "数独求解 - 回溯算法", 
                  fill=COLORS['text_normal'], font=self.font_medium, anchor="mm")
        
        # 绘制数独棋盘
        board_top = 50
        for row in range(9):
            for col in range(9):
                x = self.board_margin + col * self.cell_size
                y = board_top + row * self.cell_size
                
                value = step['board'][row][col]
                original_value = self.original[row][col]
                
                # 确定单元格颜色
                cell_color = COLORS['cell_bg']
                text_color = COLORS['text_normal']
                
                if original_value != 0:
                    cell_color = COLORS['cell_fixed']
                    text_color = COLORS['text_fixed']
                
                # 高亮当前操作
                if step['highlight'] == (row, col):
                    if step['action'] == 'try':
                        cell_color = '#78350f'  # 深橙色背景
                        text_color = COLORS['text_trying']
                    elif step['action'] == 'place':
                        cell_color = '#14532d'  # 深绿色背景
                        text_color = COLORS['text_success']
                    elif step['action'] == 'backtrack':
                        cell_color = '#7f1d1d'  # 深红色背景
                        text_color = COLORS['text_backtrack']
                
                # 绘制单元格
                draw.rectangle([x, y, x+self.cell_size, y+self.cell_size], 
                              fill=cell_color, outline=COLORS['grid_line'])
                
                # 绘制数字
                if value != 0:
                    draw.text((x + self.cell_size//2, y + self.cell_size//2), 
                             str(value), fill=text_color, 
                             font=self.font_large, anchor="mm")
        
        # 绘制粗线（3x3宫格）
        for i in range(4):
            # 横线
            y = board_top + i * 3 * self.cell_size
            draw.line([(self.board_margin, y), 
                      (self.board_margin + 9*self.cell_size, y)], 
                     fill=COLORS['box_line'], width=3)
            # 竖线
            x = self.board_margin + i * 3 * self.cell_size
            draw.line([(x, board_top), 
                      (x, board_top + 9*self.cell_size)], 
                     fill=COLORS['box_line'], width=3)
        
        # 绘制信息面板
        panel_y = board_top + 9 * self.cell_size + 20
        
        # 统计信息
        stats = [
            ("尝试次数", step['try_count']),
            ("回溯次数", step['backtrack_count']),
            ("步骤", f"{step_index + 1}/{len(self.steps)}")
        ]
        
        panel_width = self.width - 2 * self.board_margin
        stat_width = panel_width // 3
        
        for i, (label, value) in enumerate(stats):
            x = self.board_margin + i * stat_width
            # 绘制统计框
            draw.rectangle([x, panel_y, x + stat_width - 10, panel_y + 60], 
                          fill=COLORS['panel_bg'], outline=COLORS['grid_line'])
            # 标签
            draw.text((x + stat_width//2 - 5, panel_y + 15), label, 
                     fill=COLORS['text_info'], font=self.font_small, anchor="mm")
            # 数值
            draw.text((x + stat_width//2 - 5, panel_y + 40), str(value), 
                     fill=COLORS['text_highlight'], font=self.font_medium, anchor="mm")
        
        # 绘制步骤描述
        desc_y = panel_y + 80
        draw.rectangle([self.board_margin, desc_y, 
                       self.width - self.board_margin, desc_y + 40],
                      fill=COLORS['panel_bg'], outline=COLORS['grid_line'])
        draw.text((self.width//2, desc_y + 20), step['description'], 
                 fill=COLORS['text_normal'], font=self.font_small, anchor="mm")
        
        return img
    
    def generate_frames(self):
        """生成所有帧"""
        print("开始求解数独...")
        self.solve_and_record()
        print(f"共 {len(self.steps)} 个步骤")
        
        print("生成帧图片...")
        for i, step in enumerate(self.steps):
            img = self.draw_frame(i, step)
            img.save(f"{OUTPUT_DIR}/frame_{i:04d}.png")
            
            if (i + 1) % 10 == 0:
                print(f"已生成 {i + 1}/{len(self.steps)} 帧")
        
        print(f"完成！帧图片保存在 {OUTPUT_DIR}/ 目录")
        print("\n使用 FFmpeg 合成视频命令:")
        print(f"ffmpeg -framerate 10 -i {OUTPUT_DIR}/frame_%04d.png -c:v libx264 -pix_fmt yuv420p sudoku_solution.mp4")
        
        return len(self.steps)

def main():
    generator = SudokuFrameGenerator()
    total_frames = generator.generate_frames()
    print(f"\n总计生成 {total_frames} 帧")
    print(f"输出目录: {os.path.abspath(OUTPUT_DIR)}")

if __name__ == "__main__":
    main()
