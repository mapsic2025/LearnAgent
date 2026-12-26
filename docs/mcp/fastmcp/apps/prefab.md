---
title: "交互式工具"
editLink: false
prev: false
next: false
outline: 2
---

# 交互式工具

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/apps/prefab.mdx) · [中文站对照](https://fastmcp.cn/apps/prefab)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>将工具转换成交互式用户界面，并配有图表、表格和仪表板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Turn your tools into interactive UIs with charts, tables, and dashboards.</p></details>

**引入版本**　3.1.0

**版本提醒**　Prefab 变化较快。部署前请自行固定 `prefab-ui` 的精确版本。

[在原站查看交互演示或视频](https://gofastmcp.com/apps/prefab)

<p v-pre>信不信由你，那仪表盘是 FastMCP 工具。 图表有工具提示。 桌子可以分类 徽章的样式是按交易阶段排列的。 整件事大约40行 Python ，用户在他们的对话中看到它，而不是JSON的一面墙。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Believe it or not, that dashboard is a FastMCP tool. The chart has tooltips. The table is sortable. The badges are styled by deal stage. The whole thing is about 40 lines of Python, and the user sees it right inside their conversation instead of a wall of JSON.</p></details>

<p v-pre>本页面每个示例背后的图案都是一样的：在您的工具中添加 <code>app=True</code> ，构建一个带有Prefab组件的UI，并返回为 <code>PrefabApp</code> . 预发式有100+组件，从数据表和图表到表格和进度栏。 由您在 Python 中编曲;主机将它们作为活的，交互式的应用程序。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The pattern behind every example on this page is the same: add <code>app=True</code> to your tool, build a UI with Prefab components, and return it as a <code>PrefabApp</code>. Prefab has 100+ components, from data tables and charts to forms and progress bars. You compose them in Python; the host renders them as a live, interactive application.</p></details>

[Prefab](https://prefab.prefect.io) · [100+ components](https://prefab.prefect.io/docs/components)

## 以表格开头

<p v-pre>大多数工具都返回用户想要探索的数据。 A <code>DataTable</code> 往往是最小的有用升级——你的数据从一个JSON blob到一个可搜索，可排序的表格：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Most tools return data the user wants to explore. A <code>DataTable</code> is often the smallest useful upgrade — your data goes from a JSON blob to a searchable, sortable table:</p></details>

[在原站查看交互演示或视频](https://gofastmcp.com/apps/prefab)

`python`

<pre v-pre><code>from prefab_ui.components import DataTable, DataTableColumn&#10;from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("Directory")&#10;&#10;&#10;@mcp.tool(app=True)&#10;def team_directory() -&gt; DataTable:&#10;    """Browse the team directory."""&#10;    employees = [&#10;        {"name": "Alice Chen", "role": "Staff Engineer", "dept": "Platform"},&#10;        {"name": "Bob Martinez", "role": "Lead Designer", "dept": "Design"},&#10;        {"name": "Carol Johnson", "role": "Senior Engineer", "dept": "Platform"},&#10;        {"name": "David Kim", "role": "Product Manager", "dept": "Product"},&#10;        {"name": "Eva Mueller", "role": "Engineer", "dept": "Platform"},&#10;        {"name": "Frank Lee", "role": "Data Scientist", "dept": "ML"},&#10;        {"name": "Grace Park", "role": "Eng Manager", "dept": "Platform"},&#10;    ]&#10;&#10;    return DataTable(&#10;        columns=[&#10;            DataTableColumn(key="name", header="Name", sortable=True),&#10;            DataTableColumn(key="role", header="Role", sortable=True),&#10;            DataTableColumn(key="dept", header="Dept", sortable=True),&#10;        ],&#10;        rows=employees,&#10;        search=True,&#10;    )</code></pre>

<p v-pre>就是这样。 添加 <code>app=True</code> ，返回一个 Prefab 组件，而不是原始 dicts. FastMCP 处理渲染，沙箱，以及安全。 像这样的简单案子不需要包装课</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>That's it. Add <code>app=True</code>, return a Prefab component instead of raw dicts. FastMCP handles the rendering, sandboxing, and security. No wrapper class needed for simple cases like this.</p></details>

## 添加图表

<p v-pre>当数字以视觉方式呈现出更好的故事时，用图表来交换。 API 相同：将您的数据作为 dict 列表传递，告诉图中要绘制的键。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When numbers tell a better story as a visual, swap in a chart. The API is the same: pass your data as a list of dicts, tell the chart which keys to plot.</p></details>

[在原站查看交互演示或视频](https://gofastmcp.com/apps/prefab)

`python`

<pre v-pre><code>from prefab_ui.components.charts import BarChart, ChartSeries&#10;&#10;&#10;@mcp.tool(app=True)&#10;def quarterly_revenue(year: int) -&gt; BarChart:&#10;    """Show quarterly revenue as a bar chart."""&#10;    data = [&#10;        {"quarter": "Q1", "revenue": 42000, "costs": 28000},&#10;        {"quarter": "Q2", "revenue": 51000, "costs": 31000},&#10;        {"quarter": "Q3", "revenue": 47000, "costs": 29000},&#10;        {"quarter": "Q4", "revenue": 63000, "costs": 35000},&#10;    ]&#10;&#10;    return BarChart(&#10;        data=data,&#10;        series=[&#10;            ChartSeries(data_key="revenue", label="Revenue"),&#10;            ChartSeries(data_key="costs", label="Costs"),&#10;        ],&#10;        x_axis="quarter",&#10;        show_legend=True,&#10;    )</code></pre>

<p v-pre>每个 <code>ChartSeries</code> 都绘制了与数据不同的密钥。 <code>BarChart</code> , <code>LineChart</code> , <code>AreaChart</code> , <code>PieChart</code> , <code>RadarChart</code> , <code>RadialChart</code> 都遵循同样的模式。 翻过栏杆看工具提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each <code>ChartSeries</code> plots a different key from the data. <code>BarChart</code>, <code>LineChart</code>, <code>AreaChart</code>, <code>PieChart</code>, <code>RadarChart</code>, and <code>RadialChart</code> all follow the same pattern. Hover over the bars to see tooltips.</p></details>

[在原站查看交互演示或视频](https://gofastmcp.com/apps/prefab)

`python`

<pre v-pre><code>from prefab_ui.components.charts import PieChart&#10;&#10;&#10;@mcp.tool(app=True)&#10;def ticket_breakdown() -&gt; PieChart:&#10;    """Show open tickets by category."""&#10;    data = [&#10;        {"category": "Bug", "count": 42},&#10;        {"category": "Feature", "count": 28},&#10;        {"category": "Docs", "count": 15},&#10;        {"category": "Infra", "count": 10},&#10;    ]&#10;&#10;    return PieChart(&#10;        data=data,&#10;        data_key="count",&#10;        name_key="category",&#10;        inner_radius=50,&#10;        show_legend=True,&#10;    )</code></pre>

<p v-pre>用于堆叠、曲线、自定义颜色等的Prefab图表文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See the Prefab chart docs for stacking, curves, custom colors, and more.</p></details>

[Prefab chart docs](https://prefab.prefect.io/docs/components)

## 编一个仪表板

<p v-pre>表格和图表本身是有用的，但真正的力量来自它们的组成。 <code>Column</code> 垂直堆放儿童， <code>Row</code> 并排排列， <code>with</code> 块建立巢——缩合是布局。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tables and charts are useful on their own, but the real power comes from composing them. <code>Column</code> stacks children vertically, <code>Row</code> lays them out side by side, and <code>with</code> blocks establish nesting — the indentation is the layout.</p></details>

[在原站查看交互演示或视频](https://gofastmcp.com/apps/prefab)

`python expandable`

<pre v-pre><code>from prefab_ui.app import PrefabApp&#10;from prefab_ui.components import (&#10;    Badge, Column, DataTable, DataTableColumn, Metric, Row, Separator,&#10;)&#10;from prefab_ui.components.charts import BarChart, ChartSeries&#10;&#10;&#10;@mcp.tool(app=True)&#10;def sales_dashboard() -&gt; PrefabApp:&#10;    """Show sales KPIs, trends, and deals."""&#10;    monthly = [&#10;        {"month": "Jan", "revenue": 48200, "costs": 31000},&#10;        {"month": "Feb", "revenue": 52100, "costs": 32500},&#10;        {"month": "Mar", "revenue": 61800, "costs": 34200},&#10;        {"month": "Apr", "revenue": 58400, "costs": 33800},&#10;    ]&#10;    deals = [&#10;        {"account": "Acme Corp", "value": "$84,000", "stage": "Won"},&#10;        {"account": "Globex Inc", "value": "$52,000", "stage": "Negotiation"},&#10;        {"account": "Initech", "value": "$31,500", "stage": "Proposal"},&#10;        {"account": "Wayne Enterprises", "value": "$45,000", "stage": "Lost"},&#10;    ]&#10;&#10;    rows = [&#10;        {&#10;            "account": d["account"],&#10;            "value": d["value"],&#10;            "stage": Badge(&#10;                d["stage"],&#10;                variant="success" if d["stage"] == "Won"&#10;                else "destructive" if d["stage"] == "Lost"&#10;                else "secondary",&#10;            ),&#10;        }&#10;        for d in deals&#10;    ]&#10;&#10;    total = sum(m["revenue"] for m in monthly)&#10;&#10;    with PrefabApp() as app:&#10;        with Column(gap=4, css_class="p-6"):&#10;            with Row(gap=6):&#10;                Metric(label="Revenue (Q1-Q4)", value=f"${total:,}")&#10;                Metric(label="Deals", value=f"{len(deals)}")&#10;            BarChart(&#10;                data=monthly,&#10;                series=[&#10;                    ChartSeries(data_key="revenue", label="Revenue"),&#10;                    ChartSeries(data_key="costs", label="Costs"),&#10;                ],&#10;                x_axis="month",&#10;                show_legend=True,&#10;            )&#10;            Separator()&#10;            DataTable(&#10;                columns=[&#10;                    DataTableColumn(key="account", header="Account", sortable=True),&#10;                    DataTableColumn(key="value", header="Value", sortable=True),&#10;                    DataTableColumn(key="stage", header="Stage"),&#10;                ],&#10;                rows=rows,&#10;            )&#10;&#10;    return app</code></pre>

<p v-pre>注意 <code>Badge</code> 组件如何被放置在表格单元格中——任何Prefab组件都作为单元格值起作用，这样您也可以在表格中放置进度栏，图标，或按钮。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Notice how <code>Badge</code> components can be placed inside table cells — any Prefab component works as a cell value, so you can put progress bars, icons, or buttons in your tables too.</p></details>

## 让它反应起来

<p v-pre>上面的一切都从你 Python 提供的数据中产生一次。 但交互式工具也可以实时响应用户输入，无需任何服务器的往返。 Prefab的状态系统允许组件读写客户端值，因此UI在用户与之互动时即刻更新。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Everything above renders once from the data your Python provides. But interactive tools can also respond to user input in real time, without any server round-trips. Prefab's state system lets components read and write client-side values, so the UI updates instantly as the user interacts with it.</p></details>

[在原站查看交互演示或视频](https://gofastmcp.com/apps/prefab)

<p v-pre>尝试在下拉时切换区域，并选择打开和关闭切换。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Try switching regions in the dropdown, and toggling the switch on and off.</p></details>

`python expandable`

<pre v-pre><code>from prefab_ui.app import PrefabApp&#10;from prefab_ui.components import (&#10;    Column, Metric, Row, Select, SelectOption, Switch, Text,&#10;)&#10;from prefab_ui.components.charts import BarChart, ChartSeries&#10;from prefab_ui.components.control_flow import If&#10;from prefab_ui.rx import Rx&#10;&#10;&#10;@mcp.tool(app=True)&#10;def regional_sales() -&gt; PrefabApp:&#10;    """Sales by region with a live filter."""&#10;    north = [&#10;        {"month": "Jan", "sales": 22000},&#10;        {"month": "Feb", "sales": 25500},&#10;        {"month": "Mar", "sales": 24200},&#10;    ]&#10;    south = [&#10;        {"month": "Jan", "sales": 5800},&#10;        {"month": "Feb", "sales": 6400},&#10;        {"month": "Mar", "sales": 5600},&#10;    ]&#10;    west = [&#10;        {"month": "Jan", "sales": 6000},&#10;        {"month": "Feb", "sales": 6000},&#10;        {"month": "Mar", "sales": 5600},&#10;    ]&#10;&#10;    with PrefabApp(&#10;        state={&#10;            "region": "north",&#10;            "north": north, "south": south, "west": west,&#10;            "show_target": True,&#10;        },&#10;    ) as app:&#10;        with Column(&#10;            gap=4,&#10;            css_class="p-6",&#10;            let={"data": "{{ region == 'south' ? south"&#10;                         " : region == 'west' ? west"&#10;                         " : north }}"},&#10;        ):&#10;            with Row(gap=4, align="center"):&#10;                with Select(name="region", css_class="w-40"):&#10;                    SelectOption(value="north", label="North")&#10;                    SelectOption(value="south", label="South")&#10;                    SelectOption(value="west", label="West")&#10;                Switch(name="show_target", css_class="ml-auto")&#10;                Text("Show target", css_class="text-sm text-muted-foreground")&#10;            BarChart(&#10;                data=Rx("data"),&#10;                series=[ChartSeries(data_key="sales", label="Sales")],&#10;                x_axis="month",&#10;            )&#10;            with If(Rx("show_target")):&#10;                Metric(label="Q1 Target", value="$75,000")&#10;&#10;    return app</code></pre>

<p v-pre><code>state</code> 有关 <code>PrefabApp</code> 的指令宣布了初始值。 <code>Select</code> 写给 <code>region</code> 每一次变化的密钥。 A <code>let</code> 绑定选择匹配数据集，图表重报。 <code>Switch</code> 切换 a <code>Metric</code> 上下通过 <code>If(Rx("show_target"))</code> . 所有这一切都发生在浏览器中——没有回你的服务器的调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>state</code> dict on <code>PrefabApp</code> declares initial values. The <code>Select</code> writes to the <code>region</code> key on every change. A <code>let</code> binding picks the matching dataset, and the chart re-renders. The <code>Switch</code> toggles a <code>Metric</code> on and off through <code>If(Rx("show_target"))</code>. All of this happens in the browser — no calls back to your server.</p></details>

<p v-pre><code>Rx</code> 是一种反应性参考： <code>Rx("region")</code> 编译成一个渲染器评价活的表达式。 它支持算术，比较，格式化管道( <code>.currency()</code> , <code>.percent()</code> )，以及三元条件( <code>.then()</code> ). 关于完整的州系统，请参见Prefab州文件及表达式文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>Rx</code> is a reactive reference: <code>Rx("region")</code> compiles to an expression the renderer evaluates live. It supports arithmetic, comparisons, formatting pipes (<code>.currency()</code>, <code>.percent()</code>), and ternary conditionals (<code>.then()</code>). For the full state system, see the Prefab state docs and expression docs.</p></details>

[Prefab state docs](https://prefab.prefect.io/docs/concepts/state) · [expression docs](https://prefab.prefect.io/docs/concepts/expressions)

## 内容安全政策

<p v-pre>互动工具在沙盒式的iframe中渲染，并带有严格的CSP. 如果工具加载外部资源——嵌入iframes，从API获取，加载脚本——则添加所需的域：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Interactive tools render in a sandboxed iframe with a strict CSP. If your tool loads external resources — embedding iframes, fetching from APIs, loading scripts — add the required domains:</p></details>

`python`

<pre v-pre><code>from prefab_ui.app import PrefabApp&#10;from fastmcp.apps import PrefabAppConfig, ResourceCSP&#10;&#10;&#10;@mcp.tool(app=PrefabAppConfig(&#10;    csp=ResourceCSP(frame_domains=["https://example.com"]),&#10;))&#10;def dashboard_with_embed() -&gt; PrefabApp:&#10;    ...</code></pre>

<p v-pre><code>PrefabAppConfig()</code> 无论据相当于 <code>app=True</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>PrefabAppConfig()</code> with no arguments is equivalent to <code>app=True</code>.</p></details>

## 提供LLM背景

<p v-pre>默认情况下，LLM视 <code>"[Rendered Prefab UI]"</code> 为工具结果。 如果模型需要解释数据，则返回一个 <code>ToolResult</code> ，并附上文本摘要，同时附上UI:</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default, the LLM sees <code>"[Rendered Prefab UI]"</code> as the tool result. If the model needs to reason about the data, return a <code>ToolResult</code> with a text summary alongside the UI:</p></details>

`python`

<pre v-pre><code>from prefab_ui.components import Column&#10;from prefab_ui.components.charts import BarChart, ChartSeries&#10;from fastmcp.tools import ToolResult&#10;&#10;&#10;@mcp.tool(app=True)&#10;def sales_overview(year: int) -&gt; ToolResult:&#10;    """Show sales visually, summarize for the model."""&#10;    data = get_sales_data(year)&#10;    total = sum(row["revenue"] for row in data)&#10;&#10;    with Column(gap=4, css_class="p-6") as view:&#10;        BarChart(data=data, series=[ChartSeries(data_key="revenue")])&#10;&#10;    return ToolResult(&#10;        content=f"Total revenue for {year}: ${total:,} across {len(data)} quarters",&#10;        structured_content=view,&#10;    )</code></pre>

<p v-pre>用户看图。 模型见总结。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The user sees the chart. The model sees the summary.</p></details>

## 下一步

<p v-pre>- FastMCPApp -当您的 UI 需要调用后端工具时( 窗体，搜索，CRUD)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- FastMCPApp — when your UI needs to call backend tools (forms, search, CRUD)</p></details>

[FastMCPApp](/mcp/fastmcp/apps/fastmcp-app)

<p v-pre>- 基因UI——在运行时间让LLM设计UI</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Generative UI — let the LLM design the UI at runtime</p></details>

[生成式界面](/mcp/fastmcp/apps/generative)

<p v-pre>-自定义 HTML -当 Prefab 不够时(地图、 3D、 自己的框架)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Custom HTML — when Prefab isn't enough (maps, 3D, your own framework)</p></details>

[自定义 HTML 应用](/mcp/fastmcp/apps/low-level)

<p v-pre>- 例子——您今天可以运行的完整工作服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Examples — complete working servers you can run today</p></details>

[应用示例](/mcp/fastmcp/apps/examples)

<p v-pre>- 开发——以 <code>fastmcp dev apps</code> 本地预览工具</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Development — preview your tools locally with <code>fastmcp dev apps</code></p></details>

[开发应用](/mcp/fastmcp/apps/development)

<p v-pre>- 预发UI——包含100+组件、主题和先进模式的完整组件参考</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Prefab UI — full component reference with 100+ components, theming, and advanced patterns</p></details>

[Prefab UI](https://prefab.prefect.io)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
