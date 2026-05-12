# 末世召唤师 / Doomsday Summoner

> 「末日降临了，但别慌，至少你还能抓几只变异兽当宠物。」

文字RPG / 开放世界 / Boss驱动 · 纯前端Web游戏

## 玩法

- **探索**：在末世废墟中移动，搜索宝箱和物资
- **战斗**：双模式战斗系统（速战/共鸣战）
- **养成**：契约变异兽、装备收集、进化培养
- **Boss战**：共鸣值+突变能量+三阶段变化

## 操作

| 按键 | 功能 |
|------|------|
| WASD | 移动 |
| E | 互动/确认 |
| F | 遇怪/探索切换 |
| M | 世界地图 |
| I | 背包 |
| C | 契约兽管理 |
| ESC | 保存 |

## 快速开始

直接打开 `index.html` 即可游玩。

```bash
# 生成AI素材（需要ComfyUI）
python tools/generate_assets.py
```

## 技术栈

- 纯前端（HTML + CSS + JavaScript）
- localStorage 存档
- ComfyUI + z_image 模型生成像素风素材

## 目录结构

```
末世召唤师/
├── index.html          # 入口
├── css/                # 样式
├── js/
│   ├── core/           # 核心引擎
│   ├── data/           # 数据（地图/技能/物品/变异兽）
│   ├── systems/        # 战斗/捕捉等系统
│   └── ui/             # 界面模块
├── resources/          # AI生成素材（gitignore）
├── tools/              # 生图脚本
└── 项目设计书.md
```

## 设计文档

详见 `项目设计书.md`

---

v0.1.0 | 2026