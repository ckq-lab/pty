# 🎯 扫雷游戏 (Minesweeper Game)

一个精美的网页版扫雷游戏，具有现代化的用户界面和流畅的游戏体验。

![扫雷游戏](https://img.shields.io/badge/游戏-扫雷-blue) ![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## ✨ 特性

- 🎮 **三种难度等级**：简单（9×9，10个地雷）、中等（16×16，40个地雷）、困难（16×30，99个地雷）
- 🚩 **炸弹标记功能**：右键点击标记/取消标记炸弹位置
- ⏱️ **实时计时器**：记录游戏时间
- 📊 **地雷计数器**：显示剩余地雷数量
- 🎨 **精美界面**：现代化设计，渐变背景，动画效果
- 📱 **响应式设计**：支持各种屏幕尺寸
- 🎯 **智能展开**：自动展开空白区域
- 💥 **爆炸效果**：踩到地雷时的视觉反馈

## 🎮 游戏规则

1. **目标**：找出所有地雷而不踩到炸弹
2. **操作**：
   - 🖱️ **左键点击**：翻开格子
   - 🖱️ **右键点击**：标记/取消标记炸弹
3. **数字含义**：格子中的数字表示周围8个格子中地雷的数量
4. **胜利条件**：翻开所有非地雷格子

## 🚀 快速开始

### 在线游玩

直接在浏览器中打开 `index.html` 文件即可开始游戏。

### 本地运行

1. 克隆或下载项目文件
2. 在浏览器中打开 `index.html`
3. 开始游戏！

### GitHub Pages 部署

1. 将项目上传到 GitHub 仓库
2. 在仓库设置中启用 GitHub Pages
3. 选择源分支（通常是 main 或 master）
4. 访问 `https://你的用户名.github.io/仓库名` 即可在线游玩

## 📁 项目结构

```
minesweeper/
├── index.html          # 主页面
├── styles.css          # 样式文件
├── script.js           # 游戏逻辑
└── README.md           # 项目说明
```

## 🎨 技术栈

- **HTML5**：页面结构和语义化标签
- **CSS3**：样式设计、动画效果、响应式布局
- **JavaScript (ES6+)**：游戏逻辑、事件处理、DOM操作

## 🔧 自定义配置

可以在 `script.js` 文件中修改游戏配置：

```javascript
// 难度设置
this.difficulties = {
    easy: { rows: 9, cols: 9, mines: 10 },
    medium: { rows: 16, cols: 16, mines: 40 },
    hard: { rows: 16, cols: 30, mines: 99 }
};
```

## 🌟 特色功能

### 视觉效果
- 渐变背景和毛玻璃效果
- 平滑的动画过渡
- 数字颜色编码（1-8不同颜色）
- 爆炸和标记动画

### 用户体验
- 直观的界面设计
- 清晰的操作说明
- 实时游戏状态反馈
- 移动端友好的响应式设计

### 游戏机制
- 智能的空白区域自动展开
- 精确的地雷计数
- 多种难度选择
- 完整的游戏状态管理

## 📱 浏览器兼容性

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+

## 🤝 贡献

欢迎提交 Issue 和 Pull Request 来改进这个项目！

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

## 🎯 未来计划

- [ ] 添加音效
- [ ] 保存最佳成绩
- [ ] 自定义棋盘大小
- [ ] 主题切换功能
- [ ] 多人游戏模式

---

**享受游戏吧！** 🎮✨
