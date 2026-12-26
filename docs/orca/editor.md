# 终端、文件与浏览器

## 终端 {#src-terminal}

<small>官方文档选译　·　[Terminal](https://orca.dev/docs/terminal)</small>

Orca 使用与 VS Code 同系的 xterm.js 终端，并针对 AI 助手工作流增加交互能力。一个工作树可以同时有助手进程和普通 Shell。把测试放在独立 Shell 中，避免将输入误发给正等待审批的助手。

## 文件树 {#src-editing-file-explorer}

<small>官方文档选译　·　[File explorer & external drag-drop](https://orca.dev/docs/editing/file-explorer)</small>

右侧 **Files** 实时跟踪磁盘变化，新建、重命名、删除和移动都会直接操作文件系统。支持本机、SSH 和稀疏检出。找不到文件时先确认工作树和检出范围。

## Monaco 编辑器 {#src-editing-monaco}

<small>官方文档选译　·　[Monaco editor & autosave](https://orca.dev/docs/editing/monaco)</small>

内置代码编辑器提供自动保存、外部变更冲突检测、保存时格式化、行尾格式和行内 Git blame。若差异意外覆盖全文件，先看格式化与换行符是否改变。

## Markdown {#src-editing-markdown}

<small>官方文档选译　·　[Rich markdown editor](https://orca.dev/docs/editing/markdown)</small>

默认富文本视图带斜杠菜单、工具栏、图片与代码预览、内部链接补全。支持表格、Wiki 链接、提示块和评审批注。可以从设置更改默认视图。编辑本站文档时，检查源文件里的代码围栏和相对路径，再运行构建。

## 内置预览器 {#src-editing-viewers}

<small>官方文档选译　·　[HTML, Mermaid, PDF & image viewers](https://orca.dev/docs/editing/viewers)</small>

可直接预览 HTML、Mermaid、PDF、图片、音频和视频，也能编辑 CSV/TSV 表格及使用交互式 Python Notebook。预览测试报告时注意表格编辑会改文件，运行 Notebook 单元也会执行代码。

## 工作树中的浏览器 {#src-browser-overview}

<small>官方文档选译　·　[Per-worktree browser](https://orca.dev/docs/browser/overview)</small>

内置 Chromium 有地址栏、历史和开发者工具，浏览器标签归属于工作树。让两个工作树的服务各监听一个端口，再分别打开相应网址。这样切换任务时能同时看到对应版本。

## 身份与 Cookie {#src-browser-profiles}

<small>官方文档选译　·　[Browser-use profiles](https://orca.dev/docs/browser/profiles)</small>

浏览器配置文件可隔离用户身份和 Cookie，支持从 Chrome、Edge 或 Vivaldi 导入 Cookie。需要复现不同角色看到的页面时，可以分别准备两个测试用户。标签归属与账号隔离应分别确认，不要导入生产管理员会话。

## 设计模式 {#src-browser-design-mode}

<small>官方文档选译　·　[Design Mode](https://orca.dev/docs/browser/design-mode)</small>

在 Design Mode 中选取渲染后的元素，添加意见并将选择器、可用的源码位置发给助手。按需附带 HTML、DOM 路径和计算后的 CSS。发出前检查页面细节中是否有用户数据。
