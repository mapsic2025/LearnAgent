---
title: "应用快速入门"
editLink: false
prev: false
next: false
outline: 2
---

# 应用快速入门

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/apps/quickstart.mdx) · [中文站对照](https://fastmcp.cn/apps/quickstart)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>一分钟内就开始安装你的第一台 FastMCP 应用程序。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Build your first FastMCP app in under a minute.</p></details>

**引入版本**　3.2.0

<p v-pre>到本页末，你会有一个工作工具，返回这个：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By the end of this page, you'll have a working tool that returns this:</p></details>

[在原站查看交互演示或视频](https://gofastmcp.com/apps/quickstart)

<p v-pre>一张派图可以让用户徘徊，一张表可以整理和搜索——和一张单 Python 工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A pie chart the user can hover, a table they can sort and search — and a single Python tool.</p></details>

## 安装

`bash`

<pre v-pre><code>pip install "fastmcp[apps]"</code></pre>

<p v-pre><code>apps</code> 附加拉在Prefab, Python 组件库用于构建app UI.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>apps</code> extra pulls in Prefab, the Python component library used to build app UIs.</p></details>

[Prefab](https://prefab.prefect.io)

## 写入工具

<p v-pre>创建 <code>server.py</code> . 有趣的部分： <code>app=True</code> 告诉 FastMCP 这个工具使一个UI, <code>with PrefabApp() as app:</code> 是编译一个的犬形图案。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create <code>server.py</code>. The interesting parts: <code>app=True</code> tells FastMCP this tool renders a UI, and <code>with PrefabApp() as app:</code> is the canonical pattern for composing one.</p></details>

`python server.py expandable`

<pre v-pre><code>from collections import Counter&#10;&#10;from prefab_ui.app import PrefabApp&#10;from prefab_ui.components import Column, DataTable, DataTableColumn, Grid&#10;from prefab_ui.components.charts import PieChart&#10;from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("My First App")&#10;&#10;&#10;@mcp.tool(app=True)&#10;def team_directory() -&gt; PrefabApp:&#10;    """Browse the team directory."""&#10;    members = [&#10;        {"name": "Alice Chen", "role": "Staff Engineer", "office": "San Francisco"},&#10;        {"name": "Bob Martinez", "role": "Lead Designer", "office": "New York"},&#10;        {"name": "Carol Johnson", "role": "Senior Engineer", "office": "London"},&#10;        {"name": "David Kim", "role": "Product Manager", "office": "San Francisco"},&#10;        {"name": "Eva Mueller", "role": "Engineer", "office": "Berlin"},&#10;        {"name": "Frank Lee", "role": "Data Scientist", "office": "San Francisco"},&#10;        {"name": "Grace Park", "role": "Engineering Manager", "office": "New York"},&#10;    ]&#10;&#10;    office_counts = [&#10;        {"office": office, "count": count}&#10;        for office, count in Counter(m["office"] for m in members).items()&#10;    ]&#10;&#10;    with PrefabApp() as app:&#10;        with Column(gap=4, css_class="p-6"):&#10;            with Grid(columns=[1, 2], gap=4):&#10;                PieChart(&#10;                    data=office_counts,&#10;                    data_key="count",&#10;                    name_key="office",&#10;                    show_legend=True,&#10;                )&#10;                DataTable(&#10;                    columns=[&#10;                        DataTableColumn(key="name", header="Name", sortable=True),&#10;                        DataTableColumn(key="role", header="Role", sortable=True),&#10;                        DataTableColumn(key="office", header="Office", sortable=True),&#10;                    ],&#10;                    rows=members,&#10;                    search=True,&#10;                )&#10;&#10;    return app</code></pre>

<p v-pre>预发码读自上而下。 <code>PrefabApp()</code> 是根;其 <code>with</code> 块内的一切都成为UI. <code>Column</code> 垂直堆放儿童， <code>Grid</code> 将其放在柱子上。 <code>DataTable</code> 取行和列定义，并给你排序和搜索免费。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The Prefab code reads top-to-bottom. <code>PrefabApp()</code> is the root; everything inside its <code>with</code> block becomes the UI. <code>Column</code> stacks children vertically, <code>Grid</code> lays them out in columns. <code>DataTable</code> takes rows and column definitions and gives you sort and search for free.</p></details>

<p v-pre><code>app=True</code> 其他的则：它设置了渲染器资源，内容安全政策，以及告诉主机"这个工具返回一个UI"的元数据。主机加载的结果是一个沙盒的iframe，用户可以与之互动——所有客户端，没有圆路。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>app=True</code> does the rest: it sets up the renderer resource, the content security policy, and the metadata that tells the host "this tool returns a UI." The host loads the result in a sandboxed iframe where the user can interact with it — all client-side, no round-trips.</p></details>

## 预览一下

<p v-pre>FastMCP 将您的应用工具装入浏览器的dev服务器，没有 MCP 主机需要：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP ships a dev server that renders your app tools in a browser, no MCP host needed:</p></details>

`bash`

<pre v-pre><code>fastmcp dev apps server.py</code></pre>

<p v-pre>打开 <code>http://localhost:8080</code> ，选择 <code>team_directory</code> ，并尝试排序列和搜索。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Open <code>http://localhost:8080</code>, pick <code>team_directory</code>, and try sorting columns and searching.</p></details>

![FastMCP 示例](/fastmcp-images/apps/images/app-quickstart-dev-2.png)

## 让它反应起来

<p v-pre>上面的UI从你身上做了一次 Python . Prefab应用也可以对用户输入进行实时响应，无需任何服务器的往返。 关键概念是状态：一个客户端的密钥值商店，组件从中读取并写入。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The UI above renders once from your Python. Prefab apps can also respond to user input live, without any server round-trips. The key concept is state: a client-side key-value store that components read from and write to.</p></details>

<p v-pre>点击下面演示文稿中的一行可看到一个细节卡：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Click a row in the demo below to see a detail card appear:</p></details>

[在原站查看交互演示或视频](https://gofastmcp.com/apps/quickstart)

<p v-pre>添加一些导入，给每个成员一个多的字段，给一个点击处理器电线，并在选定某物时制作一个细节卡：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add a few imports, give each member a couple more fields, wire up a click handler, and render a detail card when something's selected:</p></details>

`python expandable server.py`

<pre v-pre><code>from collections import Counter&#10;&#10;from prefab_ui.actions import SetState&#10;from prefab_ui.app import PrefabApp&#10;from prefab_ui.components import (&#10;    Badge, Card, CardContent, CardHeader, Column, DataTable, DataTableColumn,&#10;    Grid, H3, Row, Small, Text,&#10;)&#10;from prefab_ui.components.charts import PieChart&#10;from prefab_ui.components.control_flow import If&#10;from prefab_ui.rx import Rx, STATE&#10;from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("My First App")&#10;&#10;MEMBERS = [&#10;    {"name": "Alice Chen", "role": "Staff Engineer", "office": "San Francisco", "email": "alice@company.com", "projects": 3},&#10;    {"name": "Bob Martinez", "role": "Lead Designer", "office": "New York", "email": "bob@company.com", "projects": 5},&#10;    # ... more members ...&#10;]&#10;&#10;OFFICE_COUNTS = [&#10;    {"office": o, "count": c}&#10;    for o, c in Counter(m["office"] for m in MEMBERS).items()&#10;]&#10;&#10;&#10;@mcp.tool(app=True)&#10;def team_directory() -&gt; PrefabApp:&#10;    """Browse the team directory."""&#10;    with PrefabApp(state={"selected": None}) as app:&#10;        with Column(gap=4, css_class="p-6"):&#10;            with Grid(columns=[1, 2], gap=4):&#10;                PieChart(&#10;                    data=OFFICE_COUNTS,&#10;                    data_key="count",&#10;                    name_key="office",&#10;                    show_legend=True,&#10;                )&#10;                DataTable(&#10;                    columns=[&#10;                        DataTableColumn(key="name", header="Name", sortable=True),&#10;                        DataTableColumn(key="role", header="Role", sortable=True),&#10;                        DataTableColumn(key="office", header="Office", sortable=True),&#10;                    ],&#10;                    rows=MEMBERS,&#10;                    search=True,&#10;                    on_row_click=SetState("selected", Rx("$event")),&#10;                )&#10;&#10;            with If(STATE.selected):&#10;                with Card():&#10;                    with CardHeader():&#10;                        with Row(gap=2, align="center"):&#10;                            H3(Rx("selected.name"))&#10;                            Badge(Rx("selected.office"))&#10;                    with CardContent():&#10;                        with Grid(columns=3, gap=4):&#10;                            with Column(gap=0):&#10;                                Small("Role")&#10;                                Text(Rx("selected.role"))&#10;                            with Column(gap=0):&#10;                                Small("Email")&#10;                                Text(Rx("selected.email"))&#10;                            with Column(gap=0):&#10;                                Small("Active Projects")&#10;                                Text(Rx("selected.projects"))&#10;&#10;    return app</code></pre>

<p v-pre>三个新想法都做了所有的工作：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Three new ideas do all the work:</p></details>

<p v-pre>- <code>on_row_click=SetState("selected", Rx("$event"))</code> — 点击一行将其数据写入 <code>selected</code> 状态密钥。 <code>$event</code> 是点击的行dict.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>on_row_click=SetState("selected", Rx("$event"))</code> — clicking a row writes its data into the <code>selected</code> state key. <code>$event</code> is the clicked row dict.</p></details>

<p v-pre>- <code>Rx("selected.name")</code> ——反应性参考。 它不持有 Python 值;它编译到浏览器侧式表达式，每当 <code>selected</code> 变化时都会重新评价，因此 <code>Text(Rx("selected.name"))</code> 总是显示最新的点击名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>Rx("selected.name")</code> — a reactive reference. It doesn't hold a Python value; it compiles to a browser-side expression that re-evaluates whenever <code>selected</code> changes, so <code>Text(Rx("selected.name"))</code> always shows the latest clicked name.</p></details>

<p v-pre>- <code>If(STATE.selected)</code> ——有条件地使其身体。 在点击之前， <code>selected</code> 是 <code>None</code> ，卡片会一直隐藏。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>If(STATE.selected)</code> — conditionally renders its body. Before any click, <code>selected</code> is <code>None</code> and the card stays hidden.</p></details>

<p v-pre><code>state=&#123;"selected": None&#125;</code> 字法在 <code>PrefabApp</code> 上设定了初始值。 其他一切发生在浏览器中——用户点击时，不向您的服务器进行往返。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>state=&#123;"selected": None&#125;</code> dict on <code>PrefabApp</code> sets the initial value. Everything else happens in the browser — no round-trips to your server when the user clicks.</p></details>

## 下一个去哪里?

<p v-pre>你造了一个工具，可以返回一个互动的，反应性的UI. 这种模式涵盖了巨大的使用案例：构建一个可视化，还原，用户在对话中获得它的权利。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You've built a tool that returns an interactive, reactive UI. This pattern covers a huge range of use cases: build a visualization, return it, and the user gets it rendered right in the conversation.</p></details>

<p v-pre>- 互动工具——图表、表格、仪表板、反应状态，并有现场演示</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Interactive Tools — charts, tables, dashboards, reactive state, with live demos</p></details>

[交互式工具](/mcp/fastmcp/apps/prefab)

<p v-pre>- FastMCPAPP -当UI需要回调您的服务器时( 格式、 搜索、 CRUD)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- FastMCPApp — when the UI needs to call back to your server (forms, search, CRUD)</p></details>

[FastMCPApp](/mcp/fastmcp/apps/fastmcp-app)

<p v-pre>- 例子——您今天可以运行的完整工作服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Examples — complete working servers you can run today</p></details>

[应用示例](/mcp/fastmcp/apps/examples)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
