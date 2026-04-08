# 犀燃网站风格统一说明

## 更新日期
2026年4月7日

## 修复内容

### 1. 乱码修复
- **文件**: `pages/algorithm-map.html`
- **问题**: 标题和副标题存在乱码
- **修复前**: `计算科学核心算法体系/h1>`
- **修复后**: `计算科学核心算法体系</h1>`

### 2. 背景色统一

#### 问题
`algorithm-map.html` 使用了深色背景 (#0f172a)，与其他页面不一致

#### 解决方案
将所有页面背景统一为浅色主题：

| 页面 | 修复前 | 修复后 |
|------|--------|--------|
| algorithm-map.html | #0f172a (深色) | #faf9f6 (浅色) |
| applications.html | #0f172a (区块) | #faf9f6 (浅色) |

#### 统一配色方案

```css
:root {
    /* 品牌色 */
    --xiran-primary: #f59e0b;      /* 犀燃橙 */
    --xiran-primary-dark: #d97706; /* 深橙 */
    --xiran-flame: #ef4444;        /* 火焰红 */
    --xiran-deep: #1e293b;         /* 深海蓝 */
    --xiran-amber: #fbbf24;        /* 琥珀金 */
    
    /* 背景色 */
    --bg-primary: #faf9f6;         /* 主背景 */
    --bg-secondary: #f5f3f0;       /* 次级背景 */
    --bg-card: #ffffff;            /* 卡片背景 */
    
    /* 文字色 */
    --text-primary: #1e293b;       /* 主文字 */
    --text-secondary: #64748b;     /* 次级文字 */
}
```

### 3. 全站配色规范

#### 背景色使用规范
- **主背景**: `#faf9f6` (温暖浅灰)
- **Hero区域**: `linear-gradient(135deg, #faf9f6 0%, #f5f3f0 100%)`
- **卡片背景**: `#ffffff` (纯白)
- **页脚背景**: `#1e293b` (深色，与浅色内容形成对比)

#### 文字色使用规范
- **主标题**: `#1e293b` (深 slate)
- **正文**: `#334155` (中 slate)
- **辅助文字**: `#64748b` (浅 slate)
- **占位符**: `#94a3b8` (更浅)

#### 品牌色使用规范
- **主按钮**: `#f59e0b` (犀燃橙)
- **悬停状态**: `#d97706` (深橙)
- **强调/标签**: `#ef4444` (火焰红)
- **链接**: `#3b82f6` (蓝色)

### 4. 已统一页面列表

- [x] index.html (首页)
- [x] pages/algorithm-map.html (算法全景图)
- [x] pages/applications.html (应用领域)
- [x] pages/applications-industry.html (行业洞察)
- [x] pages/community/index.html (社区首页)
- [x] pages/community/discussion.html (讨论详情)
- [x] pages/paradigm.html (设计范式)
- [x] pages/structure.html (数据结构)
- [x] pages/domain.html (问题领域)
- [x] pages/advanced.html (高级体系)

### 5. 文件更新

- `css/common.css` - 更新了品牌配色变量
- `pages/algorithm-map.html` - 修复乱码 + 统一背景色
- `pages/applications.html` - 统一背景色

## 视觉效果

全站现在使用统一的浅色温暖主题：
- 背景: 温暖的米白色 (#faf9f6)
- 卡片: 纯白悬浮效果
- 强调色: 犀燃橙 (#f59e0b)
- 整体风格: 简洁、专业、温暖

## 后续维护

如需修改全局配色，只需更新 `css/common.css` 中的 `:root` 变量即可影响全站。
