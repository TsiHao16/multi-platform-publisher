# 多平台内容发布工具

一键适配公众号、知乎、B站、小红书等平台格式，支持模拟发布与插件化扩展。

## ✨ 功能特性

- 📝 富文本编辑器（基于 TipTap，支持 Markdown 快捷键）
- 🎨 自动适配各平台格式：
  - **公众号**：标题截断至22字符、图片居中、段落间距优化
  - **知乎**：小标题加粗、引用框样式、段落空行
  - **B站**：纯文本提取、结尾自动添加关注提示
  - **小红书**：首行埋关键词、长句拆分加 emoji、话题标签转换
- 🚀 模拟发布：完整展示适配后效果，不真实发布，避免违规
- 🔌 插件化架构：新增平台仅需实现适配器接口，热插拔

## 🛠 技术栈

- **前端**：React 18 + Vite + TailwindCSS + TipTap
- **后端**：Node.js + Express + Prisma + SQLite
- **语言**：JavaScript (ES6+)

## 📦 快速开始

### 环境要求
- Node.js 18.x 或更高
- npm 9.x 或更高

### 安装与运行

```bash
# 克隆仓库
git clone https://github.com/TsiHao16/multi-platform-publisher.git
cd multi-platform-publisher

# 后端安装与启动
cd backend
npm install
npx prisma migrate dev --name init
npm run dev
# 后端运行在 http://localhost:3001

# 前端安装与启动（新终端）
cd frontend
npm install
npm run dev
# 前端运行在 http://localhost:5173

## 🎬 演示视频
[点击观看演示视频](https://www.bilibili.com/video/BV1gdVh6VErA/?spm_id_from=333.1387.upload.video_card.click&vd_source=8f6fbe9fc614aa2c4fd0c7be8107e436)
