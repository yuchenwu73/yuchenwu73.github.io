# 吴宇辰的个人主页

[English](README.md) | [简体中文](README_zh-CN.md)

![Last Commit](https://img.shields.io/github/last-commit/yuchenwu73/yuchenwu73.github.io)
![License](https://img.shields.io/github/license/yuchenwu73/yuchenwu73.github.io)

## 关于

这是我的个人学术主页的源代码，托管在 [https://yuchenwu73.github.io](https://yuchenwu73.github.io)。

## 维护和预览

[英文首页](index.html)和[中文首页](zh/index.html)在关闭 JavaScript 时仍可显示个人简介和联系方式。简介下方直接展示已发表论文，预印本单独列出。

- 教育经历、研究方向、论文、项目、竞赛和荣誉从 [contents/](contents/) 读取。更新时同步修改中英文文件。
- 论文、预印本和项目都使用完整的概览图或模型架构图。图片与外层链接指向同一份原图，`alt` 用作图注。论文 PDF 放在 [paper/](paper/) 中。每篇论文的 BibTeX 标识需唯一，并与复制按钮使用的标识一致。
- 页脚从网页和各栏目的 Markdown 响应中读取最新的有效 `Last-Modified` 时间。线上显示最近一次发布的日期，没有有效时间时自动隐藏日期。版权年份随日历更新。两者均按北京时间显示，无需手改日期或调用 GitHub API。
- 首页配色、图标和交互代码位于 [static/](static/) 中。排版和交互约定见 [DESIGN.md](DESIGN.md)。
- [EOMentor](eomentor/) 和 [GeoBox-R1](geobox-r1/) 各自使用独立的项目页面。

在仓库根目录启动本地服务器，让浏览器能正确读取 Markdown 文件和站内资源。

```bash
python3 scripts/preview-homepage.py
```

打开[英文版](http://127.0.0.1:4173/)或[中文版](http://127.0.0.1:4173/zh/)预览。修改后刷新浏览器，按 `Ctrl+C` 停止。仅需 Python 3.9 或更高版本，无需额外安装依赖。

## 许可证

本项目采用MIT许可证，详见[LICENSE](LICENSE)文件。

## 致谢

本网站基于以下优秀项目和个人的工作构建：

- **原始模板**：[Sen Li的学术主页模板](https://github.com/senli1073/senli1073.github.io) - 一个简洁优雅的支持Markdown的学术个人网站模板
- **Bootstrap主题**：[Start Bootstrap - New Age](https://github.com/StartBootstrap/startbootstrap-new-age) - 旧版主页使用的 Bootstrap 主题
- **特别感谢**：感谢Sen Li创建并分享了原始模板，使本网站得以实现
