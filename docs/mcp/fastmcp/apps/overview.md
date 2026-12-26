---
title: "应用概览"
editLink: false
prev: false
next: false
outline: 2
---

# 应用概览

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/apps/overview.mdx) · [中文站对照](https://fastmcp.cn/apps/overview)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>给您在对话中直接实现的工具交互 UIs。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Give your tools interactive UIs rendered directly in the conversation.</p></details>

**引入版本**　3.0.0

<p v-pre>A FastMCP app是一个返回交互UI而不是文本的工具。 当主机调用时，用户会看到一个图表，一个表格，一个表格，或者一个整个仪表板在对话中直接制成，有工作排序，搜索，工具提示，和状态。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A FastMCP app is a tool that returns an interactive UI instead of text. When the host calls it, the user sees a chart, a table, a form, or a whole dashboard rendered right inside the conversation, with working sort, search, tooltips, and state.</p></details>

[在原站查看交互演示或视频](https://gofastmcp.com/apps/overview)

<p v-pre>上面的仪表板是一个Prefab的展示——尝尝你从一个工具中可以交付的东西 FastMCP . 每张卡片，图表，滑动器，对话框，和旋转木马都是 Python 组件。 构建这样的组成，添加 <code>@mcp.tool(app=True)</code> ，主持人使其在对话中产生。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The dashboard above is a Prefab showcase — a taste of what you can deliver from a FastMCP tool. Every card, chart, slider, dialog, and carousel is a Python component. Build a composition like this, add <code>@mcp.tool(app=True)</code>, and the host renders it inside the conversation.</p></details>

[Prefab](https://prefab.prefect.io)

<p v-pre>在罩下， FastMCP 在 MCP Apps 扩展的基础上，使用Prefab来描述 Python 中的UI.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Under the hood, FastMCP builds on the MCP Apps extension and uses Prefab to describe UIs in Python.</p></details>

[MCP Apps extension](https://modelcontextprotocol.io/docs/extensions/apps)

`bash`

<pre v-pre><code>pip install "fastmcp[apps]"</code></pre>

**版本提醒**　Prefab 变化较快。部署前请自行固定 `prefab-ui` 的精确版本。

## 选择你的路

<p v-pre>四个模式几乎覆盖了你想建立的一切。 大多数应用程序都从交互式工具开始;只有在达到特定极限时才能为其他人联系。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Four patterns cover almost everything you'd want to build. Most apps start with Interactive Tools; you only reach for the others when you've hit a specific limit.</p></details>

### 交互式工具-从这里开始

<p v-pre>将 <code>app=True</code> 添加到工具中，并返回 Prefab 组件。 图表，表格，仪表板，以及客户端交互(toggles,tabs,filtering)，所有工作都没有任何服务器的圆路。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add <code>app=True</code> to a tool and return a Prefab component. Charts, tables, dashboards, and client-side interactivity (toggles, tabs, filtering) all work without any server round-trips.</p></details>

`python`

<pre v-pre><code>@mcp.tool(app=True)&#10;def team_directory() -&gt; DataTable:&#10;    return DataTable(columns=[...], rows=employees, search=True)</code></pre>

### FastMCPAPpp—当用户界面回调服务器时

<p v-pre>保存数据的形式，触发后端工作的按钮，搜索会击中数据库。 <code>FastMCPApp</code> 管理UI动作和后端工具之间的线条，拥有稳定的工具识别符，在服务器构成中幸存。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Forms that save data, buttons that trigger backend work, search that hits a database. <code>FastMCPApp</code> manages the wiring between UI actions and backend tools, with stable tool identifiers that survive server composition.</p></details>

### 基因UI——当LLM写UI时

<p v-pre>注册一个提供者和模型可以写出适合当前数据和请求的Prefab代码。 用户在模型生成时观看UI的积分。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Register one provider and the model can write Prefab code tailored to the current data and request. The user watches the UI build up as the model generates it.</p></details>

`python`

<pre v-pre><code>mcp.add_provider(GenerativeUI())</code></pre>

### 自定义 HTML -当您需要完全控制时

<p v-pre>写入自己的HTML,CSS，以及JavaScript. 使用特定框架，在地图或3D查看器中滴入，嵌入视频。 你直接跟 MCP Apps 协议说话。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Write your own HTML, CSS, and JavaScript. Use a specific framework, drop in a map or 3D viewer, embed video. You're talking to the MCP Apps protocol directly.</p></details>

## 接下来要做什么?

<p v-pre>-快启动 - 一分钟后建立工作应用程序</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Quickstart — build a working app in a minute</p></details>

[应用快速入门](/mcp/fastmcp/apps/quickstart)

<p v-pre>- 例子——您今天可以运行的完整工作服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Examples — complete working servers you can run today</p></details>

[应用示例](/mcp/fastmcp/apps/examples)

<p v-pre>- 供应商——现成能力(核准、选择选择、文件上传、表格)，您加一行</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Providers — ready-made capabilities (approvals, choice pickers, file upload, forms) you add with one line</p></details>

[审批](/mcp/fastmcp/apps/providers/approval)

<p v-pre>- 开发——本地预览应用工具 <code>fastmcp dev apps</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Development — preview app tools locally with <code>fastmcp dev apps</code></p></details>

[开发应用](/mcp/fastmcp/apps/development)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
