---
title: "生成式界面"
editLink: false
prev: false
next: false
outline: 2
---

# 生成式界面

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/apps/generative.mdx) · [中文站对照](https://fastmcp.cn/apps/generative)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>让LLM在苍蝇上建立定制的Prefab UIs.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Let the LLM build custom Prefab UIs on the fly.</p></details>

**引入版本**　3.2.0

<p v-pre>与 Generative UI 一起，LLM 以运行时写入 UI 代码。 模型不叫一个有固定形状的预建工具，而是写作Prefab Python 适应当前数据和请求。 用户在模型生成时会监视UI流。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>With Generative UI, the LLM writes the UI code at runtime. Instead of calling a pre-built tool with a fixed shape, the model writes Prefab Python tailored to the current data and request. The user watches the UI stream in as the model generates it.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.apps.generative import GenerativeUI&#10;&#10;mcp = FastMCP("Prefab Studio")&#10;mcp.add_provider(GenerativeUI())</code></pre>

<p v-pre>一个供应商登记了三件事：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>One provider registers three things:</p></details>

<p v-pre>- <code>generate_prefab_ui</code> —一个接受 Python 代码的工具，在 Pyodide 沙盒中执行，并将结果变成 Prefab app</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>generate_prefab_ui</code> — a tool that accepts Python code, executes it in a Pyodide sandbox, and renders the result as a Prefab app</p></details>

<p v-pre>- <code>search_prefab_components</code> — LLM 用来发现哪些组件的工具</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>search_prefab_components</code> — a tool the LLM uses to discover what components are available</p></details>

<p v-pre>- 流化渲染器——一种 <code>ui://</code> 带有浏览器侧面的 Pyodide 资源，随着LLM生成它，它逐渐使部分代码成为了</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The streaming renderer — a <code>ui://</code> resource with browser-side Pyodide that progressively renders partial code as the LLM generates it</p></details>

## 工作原理

<p v-pre>LLM调用 <code>generate_prefab_ui</code> 时，它将Prefab Python 代码写进 <code>code</code> 论证。 MCP Apps 协议与工具调用平行创建渲染器iframe，因此应用程序已经在部分参数开始流时运行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When the LLM calls <code>generate_prefab_ui</code>, it writes Prefab Python code into the <code>code</code> argument. The MCP Apps protocol creates the renderer iframe in parallel with the tool call, so the app is already running by the time partial arguments start flowing.</p></details>

<p v-pre>当 LLM 生成每个符号时：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>As the LLM generates each token:</p></details>

<p v-pre>1. 主机通过 <code>ontoolinputpartial</code> 向应用程序转发部分参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. The host forwards partial arguments to the app via <code>ontoolinputpartial</code></p></details>

<p v-pre>2. 渲染器提取生长 <code>code</code> 字符串</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. The renderer extracts the growing <code>code</code> string</p></details>

<p v-pre>3. 浏览器侧 Pyodide 执行任何成功编译的操作</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Browser-side Pyodide executes whatever compiles successfully</p></details>

<p v-pre>4. 用户看到组件在写时出现</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. The user sees components appear as they're written</p></details>

<p v-pre>LLM完成后，服务器在服务器侧Pyodide沙盒中运行完整的代码进行验证，渲染器将流化预览交换，以获取服务器最终验证的结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When the LLM finishes, the server runs the complete code in a server-side Pyodide sandbox for validation, and the renderer swaps the streaming preview for the final server-validated result.</p></details>

## 语言语言法写什么

<p v-pre>工具描述包括教模型Prefab模式的例子。 典型的一代人看起来像：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The tool description includes examples that teach the model the Prefab patterns. A typical generation looks like:</p></details>

`python`

<pre v-pre><code>from prefab_ui.components import Column, Row, Heading, Text, Badge, Card, CardContent&#10;from prefab_ui.components.charts import BarChart, ChartSeries&#10;from prefab_ui.app import PrefabApp&#10;&#10;with PrefabApp() as app:&#10;    with Column(gap=6, css_class="p-6"):&#10;        Heading("Q3 Revenue Report")&#10;&#10;        BarChart(&#10;            data=[&#10;                {"month": "Jul", "revenue": 42000},&#10;                {"month": "Aug", "revenue": 51000},&#10;                {"month": "Sep", "revenue": 63000},&#10;            ],&#10;            series=[ChartSeries(data_key="revenue", label="Revenue")],&#10;            x_axis="month",&#10;        )&#10;&#10;        with Row(gap=4):&#10;            with Card():&#10;                with CardContent():&#10;                    Text("Total", css_class="text-sm text-muted-foreground")&#10;                    Heading("$156,000")&#10;            with Card():&#10;                with CardContent():&#10;                    Text("Growth", css_class="text-sm text-muted-foreground")&#10;                    Badge("+18%", variant="success")</code></pre>

<p v-pre>模型写真 Python ——循环，f-strings，计算，帮助函数。 预发版给它图表，表格，表格，卡片，徽章，以及布局原始的来作曲。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The model writes real Python — loops, f-strings, computation, helper functions. Prefab gives it charts, tables, forms, cards, badges, and layout primitives to compose.</p></details>

## 组件搜索工具

<p v-pre>在写代码之前，LLM可以拨 <code>search_prefab_components</code> 来发现什么是可用的：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Before writing code, the LLM can call <code>search_prefab_components</code> to discover what's available:</p></details>

`text`

<pre v-pre><code>search_prefab_components("Chart")&#10;→ 9 components matching 'Chart':&#10;&#10;  ## Charts&#10;  Import: `from prefab_ui.components.charts import &lt;name&gt;`&#10;  AreaChart — Area chart with one or more series.&#10;  BarChart — Bar chart with one or more series.&#10;  ...</code></pre>

<p v-pre>空格分隔的术语独立匹配，因此 <code>"Card Badge Metric"</code> 返回全部三个。 匹配五个或更少组件的查询返回完整剂量弦和参数;一个更广泛的查询返回此压缩列表。 传 <code>detail=True</code> 或 <code>detail=False</code> 以超。 搜索工具在运行时的内视(prifab class)，因此与安装的版本匹配。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Space-separated terms match independently, so <code>"Card Badge Metric"</code> returns all three. A query that matches five or fewer components returns full docstrings and arguments; a broader one returns this compact listing. Pass <code>detail=True</code> or <code>detail=False</code> to override. The search tool introspects Prefab classes at runtime, so it matches the installed version.</p></details>

## 传送数据

<p v-pre><code>generate_prefab_ui</code> 工具接受 <code>data</code> 参数。 值成为沙盒中的全局变量：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>generate_prefab_ui</code> tool accepts a <code>data</code> parameter. Values become global variables in the sandbox:</p></details>

`python`

<pre v-pre><code># The LLM can reference 'sales_data' directly in its code&#10;result = await generate_prefab_ui(&#10;    code="...",&#10;    data={"sales_data": [{"month": "Jan", "revenue": 42000}, ...]}&#10;)</code></pre>

<p v-pre>这让模型使用对话中较早时的数据来构建可视化。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This lets the model use data from earlier in the conversation to build visualizations.</p></details>

## 配置

<p v-pre><code>GenerativeUI</code> 选择自定义工具名称：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>GenerativeUI</code> takes options for customizing tool names:</p></details>

`python`

<pre v-pre><code>GenerativeUI(&#10;    tool_name="generate_prefab_ui",           # default&#10;    components_tool_name="search_prefab_components",  # default&#10;    include_components_tool=True,              # default&#10;)</code></pre>

## 所需经费

<p v-pre>基因UI需要 <code>fastmcp[apps]</code> ，它拉入 <code>prefab-ui</code> . 服务器侧的Pyodide沙盒(用于最终验证)需要Deno在您的 <code>PATH</code> 上; FastMCP 不安装它， <code>generate_prefab_ui</code> 调用失败直到它存在。 基本身在第一次使用时下载。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Generative UI needs <code>fastmcp[apps]</code>, which pulls in <code>prefab-ui</code>. The server-side Pyodide sandbox (for final validation) requires Deno on your <code>PATH</code>; FastMCP does not install it, and <code>generate_prefab_ui</code> calls fail until it is present. Pyodide itself downloads on first use.</p></details>

[Deno](https://deno.land)

<p v-pre>流线渲染器在浏览器中从CDN装入Pyodide. CSP由提供者自动配置——没有手动设置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The streaming renderer loads Pyodide from CDN in the browser. The CSP is configured automatically by the provider — no manual setup.</p></details>

## 沙盒限制

<p v-pre>型沙盒包括： Python 标准库和Prefab。 外部包(NumPy, panda,requests等)无法提供——LLM的代码必须只与内置 Python 和Prefab配合。 如果LLM导入了一些没有的东西，沙盒会提高 <code>ImportError</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The Pyodide sandbox includes the Python standard library and Prefab. External packages (NumPy, pandas, requests, etc.) are not available — the LLM's code must work with only built-in Python and Prefab. If the LLM imports something unavailable, the sandbox raises <code>ImportError</code>.</p></details>

## 下一步

<p v-pre>- 互动工具——LLM将使用的组件构件</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Interactive Tools — the component building blocks the LLM will use</p></details>

[交互式工具](/mcp/fastmcp/apps/prefab)

<p v-pre>- 预发部分参考——完整部分库</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Prefab component reference — full component library</p></details>

[Prefab component reference](https://prefab.prefect.io/docs/components)

<p v-pre>- 开发——预览本地基因工具 <code>fastmcp dev apps</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Development — preview generative tools locally with <code>fastmcp dev apps</code></p></details>

[开发应用](/mcp/fastmcp/apps/development)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
