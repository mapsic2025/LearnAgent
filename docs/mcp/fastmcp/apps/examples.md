---
title: "应用示例"
editLink: false
prev: false
next: false
outline: 2
---

# 应用示例

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/apps/examples.mdx) · [中文站对照](https://fastmcp.cn/apps/examples)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>例应用您可以运行现在。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example apps you can run right now.</p></details>

**引入版本**　3.2.0

<p v-pre>下面的每块瓷砖都是一个工作 FastMCP 服务器，您可以使用 <code>fastmcp dev apps</code> 运行，也可以从任何 MCP 主机连接到。 源居 <code>examples/apps/</code> 寄存器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each tile below is a working FastMCP server you can run with <code>fastmcp dev apps</code> or connect to from any MCP host. Source lives in <code>examples/apps/</code> in the repository.</p></details>

<p v-pre><code>Tile href="#sales-dashboard" title="Sales Dashboard" description="Metrics, charts, and deal pipeline"</code></p>

<p v-pre></p>

![FastMCP 示例](/fastmcp-images/apps/images/app-example-sales-dashboard.png)

<p v-pre></p>

![FastMCP 示例](/fastmcp-images/apps/images/app-example-system-dashboard.png)

<p v-pre></p>

![FastMCP 示例](/fastmcp-images/apps/images/app-example-quiz.png)

<p v-pre></p>

![FastMCP 示例](/fastmcp-images/apps/images/app-example-map.png)

<p v-pre></p>

![FastMCP 示例](/fastmcp-images/apps/images/app-file-upload.png)

<p v-pre></p>

![FastMCP 示例](/fastmcp-images/apps/images/app-approval.png)

<p v-pre></p>

![FastMCP 示例](/fastmcp-images/apps/images/app-choice.png)

<p v-pre></p>

![FastMCP 示例](/fastmcp-images/apps/images/app-form.png)

<p v-pre></p>

![FastMCP 示例](/fastmcp-images/apps/images/app-showcase.png)

<p v-pre>&lt;/校对：Soup</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>&lt;/Columns&gt;</p></details>

## 运行实例

<p v-pre>用 Dev 服务器预览浏览器中的任何实例：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Preview any example in your browser with the dev server:</p></details>

`bash`

<pre v-pre><code>pip install "fastmcp[apps]"&#10;fastmcp dev apps examples/apps/sales_dashboard/sales_dashboard_server.py</code></pre>

<p v-pre>dev UI让你选择一个工具并填充参数。 在真实的部署中，LLM 提供了这些来自对话背景的论据——当连接到像鹅或 Claude Desktop 这样的主机时，测试的例子特别闪耀，LLM 产生问题本身。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The dev UI lets you pick a tool and fill in arguments. In a real deployment the LLM provides those arguments from conversation context — the quiz example especially shines when connected to a host like Goose or Claude Desktop, where the LLM generates the questions itself.</p></details>

## 独立应用程序

### 销售仪表板

<p v-pre>完整的仪表板，包含KPI的度量衡，收入趋势，分部细分，以及交易管道表。 显示您用单个 <code>app=True</code> 工具和 Prefab 的图表和数据组件可以构建什么。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A full dashboard with KPI metrics, revenue trends, segment breakdown, and a deal pipeline table. Shows what you can build with a single <code>app=True</code> tool and Prefab's chart and data components.</p></details>

`bash`

<pre v-pre><code>fastmcp dev apps examples/apps/sales_dashboard/sales_dashboard_server.py</code></pre>

### 系统监视器

<p v-pre>读取您使用 <code>psutil</code> 的机器的 CPU 、 内存和磁盘统计器。 自动更新通过 <code>SetInterval</code> 调用后端工具，并有滴滴控制刷新速率。 该图随着时间的推移积累了多达100个数据点。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Reads live CPU, memory, and disk stats from your machine using <code>psutil</code>. Auto-refreshes via <code>SetInterval</code> calling a backend tool, with a dropdown to control the refresh rate. The chart accumulates up to 100 data points over time.</p></details>

`bash`

<pre v-pre><code>pip install psutil&#10;fastmcp dev apps examples/apps/system_monitor/system_monitor_server.py</code></pre>

### 问

<p v-pre>LLM生成三维问题，然后传递到工具上。 用户通过按钮回答，看到正确/不正确的反馈，并跟踪跨问题的得分。 与 FastMCPAPpp 一起演示多回合客户端侧状态。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The LLM generates trivia questions and passes them to the tool. The user answers via buttons, sees correct/incorrect feedback, and tracks score across questions. Demonstrates multi-turn client-side state with FastMCPApp.</p></details>

`bash`

<pre v-pre><code>fastmcp dev apps examples/apps/quiz/quiz_server.py</code></pre>

### 媒体拾取器

<p v-pre>该模型找到有自己搜索的视频，并传递他们的YouTube链接;服务器在显示之前通过oEmbed验证每个链接。 <code>Play</code> 和 <code>Save</code> 直接调用只应用的工具， <code>Play</code> 可以驱动一台电视通过另一个 MCP 服务器， <code>More like this</code> 发送后续请求到对话中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The model finds videos with its own search and passes their YouTube links; the server verifies each link through oEmbed before showing it. <code>Play</code> and <code>Save</code> call app-only tools directly, <code>Play</code> can drive a TV through another MCP server, and <code>More like this</code> sends a follow-up request to the conversation.</p></details>

`bash`

<pre v-pre><code>fastmcp dev apps examples/apps/media_picker/media_picker_server.py</code></pre>

### 交互式地图

<p v-pre>接受地址或地名，通过OpenStreetMap Nominatim(免费，无API密钥)进行地理编码，并使用Prefab的 <code>Embed</code> 组件制作交互式的Leaflet地图，并带有内含HTML. 提醒Prefab应用程序在需要时可以从内置组件中突出。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Accepts addresses or place names, geocodes them via OpenStreetMap Nominatim (free, no API key), and renders an interactive Leaflet map using Prefab's <code>Embed</code> component with inline HTML. A reminder that Prefab apps can break out of built-in components when they need to.</p></details>

`bash`

<pre v-pre><code>fastmcp dev apps examples/apps/map/map_server.py</code></pre>

<p v-pre>关于现成的构件，如批准，选择拾取者，文件上传，以及 Pydantic 表，参见供应商组。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For ready-made building blocks like approvals, choice pickers, file uploads, and Pydantic forms, see the Providers group.</p></details>

[审批](/mcp/fastmcp/apps/providers/approval)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
