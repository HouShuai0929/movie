# 侯帅的影院

一个简洁美观的多页面影视网站，包含首页、电影、电视剧、综艺、动漫及详情页。

## 项目结构

```
movie-website/
├── components/          # 可复用组件
│   ├── header.html      # 公共头部
│   └── footer.html      # 公共底部
├── css/                 # 样式文件
│   ├── index.css        # 全局样式 + 列表页样式
│   └── detail.css       # 详情页样式
├── js/                  # 脚本文件
│   ├── common.js         # 公共脚本（header/footer/导航/搜索/标签）
│   └── detail.js         # 详情页脚本
├── index.html           # 首页
├── movie.html           # 电影列表页
├── tv.html             # 电视剧列表页
├── variety.html        # 综艺列表页
├── anime.html          # 动漫列表页
└── detail.html         # 详情播放页
```

## 页面介绍

### 首页 (index.html)
- 正在上映影片展示
- 本周排行榜
- 分类标签筛选（电影/电视剧/综艺/动漫）

### 列表页 (movie.html / tv.html / variety.html / anime.html)
- 分类、地区、年份筛选
- 排序方式切换（时间/人气/评分）
- 海报卡片展示
- 点击海报跳转详情页

### 详情页 (detail.html)
- 影片信息展示
- HTML5 视频播放器
- 播放线路选择
- 剧集排序切换
- 播放类型切换

## 功能特性

### 公共组件
- Header 和 Footer 通过 JavaScript 动态加载
- 导航栏自动高亮当前页面
- 响应式搜索框

### 筛选功能
- 分类、地区、年份标签独立切换
- 排序方式（时间/人气/评分）独立切换
- 点击标签背景变为粉红色 (#ff385c)

### 视频播放
- 标准 HTML5 video 播放器
- 16:9 比例自适应
- 最大宽度 1200px

### 主题设计
- **主色调**: 粉红色 (#ff385c)
- **背景色**: 浅灰色 (#f5f5f5)
- **响应式布局**: 支持移动端适配

## 技术栈

- **HTML5**: 语义化标签
- **CSS3**: Flexbox、Grid、媒体查询、CSS 变量
- **JavaScript**: 原生 ES6+，Fetch API，DOM 操作
- **无框架依赖**: 纯原生实现

## 快速开始

1. 使用 Live Server 或任意本地服务器打开 `index.html`

```bash
# 使用 VS Code Live Server 扩展
# 右键 index.html → "Open with Live Server"

# 或使用 Python 简易服务器
python -m http.server 8000
```

2. 访问 `http://localhost:8000`

## 文件说明

### CSS
| 文件 | 说明 |
|------|------|
| index.css | 全局样式、header/footer、列表页样式 |
| detail.css | 详情页专用样式（播放器、信息展示） |

### JavaScript
| 文件 | 说明 |
|------|------|
| common.js | 组件加载、导航高亮、搜索功能、标签点击、海报跳转 |
| detail.js | 详情页标签切换逻辑 |

## 注意事项

- 所有页面引用 `css/index.css` 和 `js/common.js`
- 详情页额外引用 `css/detail.css` 和 `js/detail.js`
- 视频播放需要有效的视频源 URL
- 组件加载使用 Fetch API，需通过服务器访问