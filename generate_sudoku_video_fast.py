#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
数独求解可视化视频帧生成器 - 快速版（抽取关键帧）
"""

from PIL import Image, ImageDraw, ImageFont
import os

OUTPUT_DIR = "sudoku_frames_fast"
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
        self.cell_size = 60
        self.board_margin = 40
        self.panel_height = 150
        self.width = self.cell_size * 9 + self.board_margin * 2
        self.height = self.cell_size * 9 + self.board_margin * 2 + self.panel_height
        
        # 加载中文字体
        font_paths = [
            "C:/Windows/Fonts/msyh.ttc",
            "C:/Windows/Fonts/simsun.ttc",
            "C:/Windows/Fonts/simhei.ttf"
        ]
        
        self.font_large = None
        self.font_medium = None
        self.font_small = None
        
        for font_path in font_paths:
            try:
                self.font_large = ImageFont.truetype(font_path, 28)
                self.font_medium = ImageFont.truetype(font_path, 20)
                self.font_small = ImageFont.truetype(font_path, 16)
                print(f"Using font: {font_path}")
                break
            except:
                continue
        
        if not self.font_large:
            self.font_large = ImageFont.load_default()
            self.font_medium = ImageFont.load_default()
            self.font_small = ImageFont.load_default()
    
    def solve_and_record(self):
        self.steps = []
        self.try_count = 0
        self.backtrack_count = 0
        frame_skip = 0
        
        self.steps.append({
            'board': [row[:] for row in self.board],
            'action': 'start',
            'description': 'Start Solving',
            'try_count': 0,
            'backtrack_count': 0,
            'highlight': None
        })
        
        self._solve_recursive()
        
        self.steps.append({
            'board': [row[:] for row in self.board],
            'action': 'complete',
            'description': 'Solved!',
            'try_count': self.try_count,
            'backtrack_count': self.backtrack_count,
            'highlight': None
        })
        
        return self.steps
    
    def _solve_recursive(self):
        empty = self._find_empty()
        if not empty:
            return True
        
        row, col = empty
        
        for num in range(1, 10):
            self.try_count += 1
            
            # 只记录关键帧（每10步取1步，或特定事件）
            record_frame = (self.try_count % 10 == 0) or (self.try_count <= 50)
            
            if self._is_valid(num, row, col):
                self.board[row][col] = num
                
                if record_frame:
                    self.steps.append({
                        'board': [row[:] for row in self.board],
                        'action': 'place',
                        'description': f'Place {num} at ({row+1},{col+1})',
                        'try_count': self.try_count,
                        'backtrack_count': self.backtrack_count,
                        'highlight': (row, col),
                        'num': num
                    })
                
                if self._solve_recursive():
                    return True
                
                self.backtrack_count += 1
                self.board[row][col] = 0
                
                if self.backtrack_count % 5 == 0:  # 记录部分回溯
                    self.steps.append({
                        'board': [row[:] for row in self.board],
                        'action': 'backtrack',
                        'description': f'Backtrack at ({row+1},{col+1})',
                        'try_count': self.try_count,
                        'backtrack_count': self.backtrack_count,
                        'highlight': (row, col),
                        'num': None
                    })
        
        return False
    
    def _find_empty(self):
        for i in range(9):
            for j in range(9):
                if self.board[i][j] == 0:
                    return (i, j)
        return None
    
    def _is_valid(self, num, row, col):
        for c in range(9):
            if self.board[row][c] == num:
                return False
        for r in range(9):
            if self.board[r][col] == num:
                return False
        box_row, box_col = 3 * (row // 3), 3 * (col // 3)
        for r in range(box_row, box_row + 3):
            for c in range(box_col, box_col + 3):
                if self.board[r][c] == num:
                    return False
        return True
    
    def draw_frame(self, step_index, step, total_steps):
        img = Image.new('RGB', (self.width, self.height), COLORS['bg'])
        draw = ImageDraw.Draw(img)
        
        # Title
        title = "Sudoku Solver - Backtracking"
        draw.text((self.width//2, 20), title, 
                  fill=COLORS['text_normal'], font=self.font_medium, anchor="mm")
        
        # Board
        board_top = 50
        for row in range(9):
            for col in range(9):
                x = self.board_margin + col * self.cell_size
                y = board_top + row * self.cell_size
                
                value = step['board'][row][col]
                original_value = self.original[row][col]
                
                cell_color = COLORS['cell_bg']
                text_color = COLORS['text_normal']
                
                if original_value != 0:
                    cell_color = COLORS['cell_fixed']
                    text_color = COLORS['text_fixed']
                
                if step['highlight'] == (row, col):
                    if step['action'] == 'place':
                        cell_color = '#14532d'
                        text_color = COLORS['text_success']
                    elif step['action'] == 'backtrack':
                        cell_color = '#7f1d1d'
                        text_color = COLORS['text_backtrack']
                
                draw.rectangle([x, y, x+self.cell_size, y+self.cell_size], 
                              fill=cell_color, outline=COLORS['grid_line'])
                
                if value != 0:
                    draw.text((x + self.cell_size//2, y + self.cell_size//2), 
                             str(value), fill=text_color, 
                             font=self.font_large, anchor="mm")
        
        # Thick lines for 3x3 boxes
        for i in range(4):
            y = board_top + i * 3 * self.cell_size
            draw.line([(self.board_margin, y), 
                      (self.board_margin + 9*self.cell_size, y)], 
                     fill=COLORS['box_line'], width=3)
            x = self.board_margin + i * 3 * self.cell_size
            draw.line([(x, board_top), 
                      (x, board_top + 9*self.cell_size)], 
                     fill=COLORS['box_line'], width=3)
        
        # Info panel
        panel_y = board_top + 9 * self.cell_size + 20
        panel_width = self.width - 2 * self.board_margin
        stat_width = panel_width // 3
        
        stats = [
            ("Tries", step['try_count']),
            ("Backtracks", step['backtrack_count']),
            ("Step", f"{step_index + 1}/{total_steps}")
        ]
        
        for i, (label, value) in enumerate(stats):
            x = self.board_margin + i * stat_width
            draw.rectangle([x, panel_y, x + stat_width - 10, panel_y + 60], 
                          fill=COLORS['panel_bg'], outline=COLORS['grid_line'])
            draw.text((x + stat_width//2 - 5, panel_y + 15), label, 
                     fill=COLORS['text_info'], font=self.font_small, anchor="mm")
            draw.text((x + stat_width//2 - 5, panel_y + 40), str(value), 
                     fill=COLORS['text_highlight'], font=self.font_medium, anchor="mm")
        
        # Description
        desc_y = panel_y + 80
        draw.rectangle([self.board_margin, desc_y, 
                       self.width - self.board_margin, desc_y + 40],
                      fill=COLORS['panel_bg'], outline=COLORS['grid_line'])
        draw.text((self.width//2, desc_y + 20), step['description'], 
                 fill=COLORS['text_normal'], font=self.font_small, anchor="mm")
        
        return img
    
    def generate_frames(self):
        print("Solving Sudoku...")
        self.solve_and_record()
        print(f"Total steps: {len(self.steps)}")
        
        print("Generating frames...")
        for i, step in enumerate(self.steps):
            img = self.draw_frame(i, step, len(self.steps))
            img.save(f"{OUTPUT_DIR}/frame_{i:04d}.png")
            
            if (i + 1) % 50 == 0:
                print(f"Generated {i + 1}/{len(self.steps)} frames")
        
        print(f"Done! Frames saved to {OUTPUT_DIR}/")
        return len(self.steps)

def main():
    generator = SudokuFrameGenerator()
    total_frames = generator.generate_frames()
    print(f"\nTotal: {total_frames} frames")
    print(f"Output: {os.path.abspath(OUTPUT_DIR)}")

if __name__ == "__main__":
    main()
