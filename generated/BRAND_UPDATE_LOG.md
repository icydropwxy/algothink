# 犀燃品牌更新日志

## 更新概览

**日期**: 2026年4月7日  
**版本**: 2.0  
**更新内容**: Logo系统全面升级 + 品牌名称统一

---

## 1. Logo 系统 (16款设计)

### 主Logo系列 (网站/App使用)

| 文件名 | 预览 | 用途 |
|--------|------|------|
| `xiran_logo_white_bg.png` | 白背景琥珀金火焰犀牛 | **主站导航栏** (已应用) |
| `xiran_logo_circle.png` | 圆形图标版 | App图标、社交媒体 |
| `xiran_logo_main.png` | 流光渐变版 | 深色背景页面 |
| `xiran_logo_line_art.png` | 线条艺术版 | 单色印刷 |

### 赛博水墨系列 (艺术/宣传使用)

| 文件名 | 风格描述 |
|--------|----------|
| `xiran_cyber_ink_rhino.png` | 霓虹电路纹理 + 中国水墨 |
| `xiran_cyber_mountain.png` | Synthwave数字山水 |
| `xiran_horn_blade.png` | 犀角光剑 (武侠×科幻) |
| `xiran_holo_rhino.png` | 全息多边形投影 |
| `xiran_burning_horn.png` | 燃烧粒子效果 |
| `xiran_mecha_rhino.png` | 机甲高达风格 |
| `xiran_quantum_rhino.png` | 量子叠加态 |
| `xiran_zen_neon.png` | 霓虹禅意 |

### 其他风格

| 文件名 | 描述 |
|--------|------|
| `xiran_logo_ink.png` | 传统水墨山水 |
| `xiran_logo_geometric.png` | 现代几何风格 |
| `xiran_logo_mascot.png` | 可爱吉祥物 (社区使用) |
| `xiran_logo_horizontal.png` | 横版文字组合 |

---

## 2. 网站更新

### 首页 (index.html)
- ✅ 导航栏Logo更新为白背景版本 (56px高度)
- ✅ 导航栏高度增至90px，更大气
- ✅ Logo旁添加"XIRAN"英文标识
- ✅ 添加橙色阴影效果，与品牌色呼应

### 社区页面
- ✅ 社区导航栏使用吉祥物Logo
- ✅ 社区导航栏高度增至80px
- ✅ 显示"犀燃社区"文字标识

---

## 3. 品牌色彩系统

```css
:root {
  --xiran-primary: #F59E0B;    /* 犀燃橙 */
  --xiran-flame: #EF4444;      /* 火焰红 */
  --xiran-deep: #1E293B;       /* 深海蓝 */
  --xiran-amber: #D97706;      /* 琥珀金 */
}
```

---

## 4. 文件位置

```
generated/
├── xiran_logo_white_bg.png       # 主站当前使用
├── xiran_logo_mascot.png         # 社区当前使用
├── xiran_cyber_ink_rhino.png     # 赛博水墨系列
├── xiran_cyber_mountain.png
├── xiran_horn_blade.png
├── xiran_holo_rhino.png
├── xiran_burning_horn.png
├── xiran_mecha_rhino.png
├── xiran_quantum_rhino.png
├── xiran_zen_neon.png
├── xiran_logo_main.png
├── xiran_logo_circle.png
├── xiran_logo_line_art.png
├── xiran_logo_geometric.png
├── xiran_logo_ink.png
├── xiran_logo_horizontal.png
├── logo_gallery.html             # Logo展示页面
├── BRAND_GUIDE.md                # 品牌手册
└── BRAND_UPDATE_LOG.md           # 本文件
```

---

## 5. 使用建议

### 网站主站
- **当前使用**: `xiran_logo_white_bg.png`
- **尺寸**: 56px高度，圆角12px
- **效果**: 橙色阴影 `box-shadow: 0 2px 12px rgba(245, 158, 11, 0.3)`

### 社区页面
- **当前使用**: `xiran_logo_mascot.png`
- **尺寸**: 40px高度，圆形
- **风格**: 友好亲和

### 深色模式页面
- **推荐**: `xiran_cyber_ink_rhino.png` 或 `xiran_holo_rhino.png`

### 技术/极客活动
- **推荐**: `xiran_mecha_rhino.png` 或 `xiran_horn_blade.png`

### 文化/品牌故事
- **推荐**: `xiran_logo_ink.png` 或 `xiran_zen_neon.png`

---

## 6. 设计特色

### 赛博+水墨融合
所有赛博水墨系列Logo均融合以下元素：
- 🎨 **中国水墨**: 流动感、意境、留白
- ⚡ **赛博朋克**: 霓虹光效、电路纹理、数字感
- 🔮 **未来科技**: 全息、量子、机甲元素

### 犀燃精神可视化
- 🔥 **燃**: 火焰、光芒、燃烧效果
- 🦏 **犀**: 犀牛、犀角、力量感
- 💡 **洞察**: 照亮、穿透、发现

---

## 7. 后续建议

1. **制作矢量版本**: 将核心Logo转为SVG/AI格式
2. **设计Favicon**: 基于圆形Logo制作各尺寸favicon
3. **品牌延展**: 使用赛博水墨风格设计宣传海报
4. **动态Logo**: 制作火焰燃烧动画效果

---

**品牌团队**: 犀燃 Xiran  
**设计工具**: 通义万相 (Qwen-VL) AI图像生成  
**更新日期**: 2026年4月7日
