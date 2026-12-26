import{_ as e,o,c as a,a2 as r}from"./chunks/framework.B3-UceDD.js";const i=JSON.parse('{"title":"交互式工具","description":"","frontmatter":{"title":"交互式工具","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/apps/prefab.md","filePath":"mcp/fastmcp/apps/prefab.md"}'),u={name:"mcp/fastmcp/apps/prefab.md"};function n(s,t,p,c,q,l){return o(),a("div",null,[...t[0]||(t[0]=[r(`<h1 id="交互式工具" tabindex="-1">交互式工具 <a class="header-anchor" href="#交互式工具" aria-label="Permalink to &quot;交互式工具&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/apps/prefab.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/apps/prefab" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>将工具转换成交互式用户界面，并配有图表、表格和仪表板。</p><details class="mcp-en"><summary>英文对照</summary><p>Turn your tools into interactive UIs with charts, tables, and dashboards.</p></details><p><strong>引入版本</strong>　3.1.0</p><p><strong>版本提醒</strong>　Prefab 变化较快。部署前请自行固定 <code>prefab-ui</code> 的精确版本。</p><p><a href="https://gofastmcp.com/apps/prefab" target="_blank" rel="noreferrer">在原站查看交互演示或视频</a></p><p>信不信由你，那仪表盘是 FastMCP 工具。 图表有工具提示。 桌子可以分类 徽章的样式是按交易阶段排列的。 整件事大约40行 Python ，用户在他们的对话中看到它，而不是JSON的一面墙。</p><details class="mcp-en"><summary>英文对照</summary><p>Believe it or not, that dashboard is a FastMCP tool. The chart has tooltips. The table is sortable. The badges are styled by deal stage. The whole thing is about 40 lines of Python, and the user sees it right inside their conversation instead of a wall of JSON.</p></details><p>本页面每个示例背后的图案都是一样的：在您的工具中添加 <code>app=True</code> ，构建一个带有Prefab组件的UI，并返回为 <code>PrefabApp</code> . 预发式有100+组件，从数据表和图表到表格和进度栏。 由您在 Python 中编曲;主机将它们作为活的，交互式的应用程序。</p><details class="mcp-en"><summary>英文对照</summary><p>The pattern behind every example on this page is the same: add <code>app=True</code> to your tool, build a UI with Prefab components, and return it as a <code>PrefabApp</code>. Prefab has 100+ components, from data tables and charts to forms and progress bars. You compose them in Python; the host renders them as a live, interactive application.</p></details><p><a href="https://prefab.prefect.io" target="_blank" rel="noreferrer">Prefab</a> · <a href="https://prefab.prefect.io/docs/components" target="_blank" rel="noreferrer">100+ components</a></p><h2 id="以表格开头" tabindex="-1">以表格开头 <a class="header-anchor" href="#以表格开头" aria-label="Permalink to &quot;以表格开头&quot;">​</a></h2><p>大多数工具都返回用户想要探索的数据。 A <code>DataTable</code> 往往是最小的有用升级——你的数据从一个JSON blob到一个可搜索，可排序的表格：</p><details class="mcp-en"><summary>英文对照</summary><p>Most tools return data the user wants to explore. A <code>DataTable</code> is often the smallest useful upgrade — your data goes from a JSON blob to a searchable, sortable table:</p></details><p><a href="https://gofastmcp.com/apps/prefab" target="_blank" rel="noreferrer">在原站查看交互演示或视频</a></p><p><code>python</code></p><pre><code>from prefab_ui.components import DataTable, DataTableColumn
from fastmcp import FastMCP

mcp = FastMCP(&quot;Directory&quot;)


@mcp.tool(app=True)
def team_directory() -&gt; DataTable:
    &quot;&quot;&quot;Browse the team directory.&quot;&quot;&quot;
    employees = [
        {&quot;name&quot;: &quot;Alice Chen&quot;, &quot;role&quot;: &quot;Staff Engineer&quot;, &quot;dept&quot;: &quot;Platform&quot;},
        {&quot;name&quot;: &quot;Bob Martinez&quot;, &quot;role&quot;: &quot;Lead Designer&quot;, &quot;dept&quot;: &quot;Design&quot;},
        {&quot;name&quot;: &quot;Carol Johnson&quot;, &quot;role&quot;: &quot;Senior Engineer&quot;, &quot;dept&quot;: &quot;Platform&quot;},
        {&quot;name&quot;: &quot;David Kim&quot;, &quot;role&quot;: &quot;Product Manager&quot;, &quot;dept&quot;: &quot;Product&quot;},
        {&quot;name&quot;: &quot;Eva Mueller&quot;, &quot;role&quot;: &quot;Engineer&quot;, &quot;dept&quot;: &quot;Platform&quot;},
        {&quot;name&quot;: &quot;Frank Lee&quot;, &quot;role&quot;: &quot;Data Scientist&quot;, &quot;dept&quot;: &quot;ML&quot;},
        {&quot;name&quot;: &quot;Grace Park&quot;, &quot;role&quot;: &quot;Eng Manager&quot;, &quot;dept&quot;: &quot;Platform&quot;},
    ]

    return DataTable(
        columns=[
            DataTableColumn(key=&quot;name&quot;, header=&quot;Name&quot;, sortable=True),
            DataTableColumn(key=&quot;role&quot;, header=&quot;Role&quot;, sortable=True),
            DataTableColumn(key=&quot;dept&quot;, header=&quot;Dept&quot;, sortable=True),
        ],
        rows=employees,
        search=True,
    )</code></pre><p>就是这样。 添加 <code>app=True</code> ，返回一个 Prefab 组件，而不是原始 dicts. FastMCP 处理渲染，沙箱，以及安全。 像这样的简单案子不需要包装课</p><details class="mcp-en"><summary>英文对照</summary><p>That&#39;s it. Add <code>app=True</code>, return a Prefab component instead of raw dicts. FastMCP handles the rendering, sandboxing, and security. No wrapper class needed for simple cases like this.</p></details><h2 id="添加图表" tabindex="-1">添加图表 <a class="header-anchor" href="#添加图表" aria-label="Permalink to &quot;添加图表&quot;">​</a></h2><p>当数字以视觉方式呈现出更好的故事时，用图表来交换。 API 相同：将您的数据作为 dict 列表传递，告诉图中要绘制的键。</p><details class="mcp-en"><summary>英文对照</summary><p>When numbers tell a better story as a visual, swap in a chart. The API is the same: pass your data as a list of dicts, tell the chart which keys to plot.</p></details><p><a href="https://gofastmcp.com/apps/prefab" target="_blank" rel="noreferrer">在原站查看交互演示或视频</a></p><p><code>python</code></p><pre><code>from prefab_ui.components.charts import BarChart, ChartSeries


@mcp.tool(app=True)
def quarterly_revenue(year: int) -&gt; BarChart:
    &quot;&quot;&quot;Show quarterly revenue as a bar chart.&quot;&quot;&quot;
    data = [
        {&quot;quarter&quot;: &quot;Q1&quot;, &quot;revenue&quot;: 42000, &quot;costs&quot;: 28000},
        {&quot;quarter&quot;: &quot;Q2&quot;, &quot;revenue&quot;: 51000, &quot;costs&quot;: 31000},
        {&quot;quarter&quot;: &quot;Q3&quot;, &quot;revenue&quot;: 47000, &quot;costs&quot;: 29000},
        {&quot;quarter&quot;: &quot;Q4&quot;, &quot;revenue&quot;: 63000, &quot;costs&quot;: 35000},
    ]

    return BarChart(
        data=data,
        series=[
            ChartSeries(data_key=&quot;revenue&quot;, label=&quot;Revenue&quot;),
            ChartSeries(data_key=&quot;costs&quot;, label=&quot;Costs&quot;),
        ],
        x_axis=&quot;quarter&quot;,
        show_legend=True,
    )</code></pre><p>每个 <code>ChartSeries</code> 都绘制了与数据不同的密钥。 <code>BarChart</code> , <code>LineChart</code> , <code>AreaChart</code> , <code>PieChart</code> , <code>RadarChart</code> , <code>RadialChart</code> 都遵循同样的模式。 翻过栏杆看工具提示。</p><details class="mcp-en"><summary>英文对照</summary><p>Each <code>ChartSeries</code> plots a different key from the data. <code>BarChart</code>, <code>LineChart</code>, <code>AreaChart</code>, <code>PieChart</code>, <code>RadarChart</code>, and <code>RadialChart</code> all follow the same pattern. Hover over the bars to see tooltips.</p></details><p><a href="https://gofastmcp.com/apps/prefab" target="_blank" rel="noreferrer">在原站查看交互演示或视频</a></p><p><code>python</code></p><pre><code>from prefab_ui.components.charts import PieChart


@mcp.tool(app=True)
def ticket_breakdown() -&gt; PieChart:
    &quot;&quot;&quot;Show open tickets by category.&quot;&quot;&quot;
    data = [
        {&quot;category&quot;: &quot;Bug&quot;, &quot;count&quot;: 42},
        {&quot;category&quot;: &quot;Feature&quot;, &quot;count&quot;: 28},
        {&quot;category&quot;: &quot;Docs&quot;, &quot;count&quot;: 15},
        {&quot;category&quot;: &quot;Infra&quot;, &quot;count&quot;: 10},
    ]

    return PieChart(
        data=data,
        data_key=&quot;count&quot;,
        name_key=&quot;category&quot;,
        inner_radius=50,
        show_legend=True,
    )</code></pre><p>用于堆叠、曲线、自定义颜色等的Prefab图表文件。</p><details class="mcp-en"><summary>英文对照</summary><p>See the Prefab chart docs for stacking, curves, custom colors, and more.</p></details><p><a href="https://prefab.prefect.io/docs/components" target="_blank" rel="noreferrer">Prefab chart docs</a></p><h2 id="编一个仪表板" tabindex="-1">编一个仪表板 <a class="header-anchor" href="#编一个仪表板" aria-label="Permalink to &quot;编一个仪表板&quot;">​</a></h2><p>表格和图表本身是有用的，但真正的力量来自它们的组成。 <code>Column</code> 垂直堆放儿童， <code>Row</code> 并排排列， <code>with</code> 块建立巢——缩合是布局。</p><details class="mcp-en"><summary>英文对照</summary><p>Tables and charts are useful on their own, but the real power comes from composing them. <code>Column</code> stacks children vertically, <code>Row</code> lays them out side by side, and <code>with</code> blocks establish nesting — the indentation is the layout.</p></details><p><a href="https://gofastmcp.com/apps/prefab" target="_blank" rel="noreferrer">在原站查看交互演示或视频</a></p><p><code>python expandable</code></p><pre><code>from prefab_ui.app import PrefabApp
from prefab_ui.components import (
    Badge, Column, DataTable, DataTableColumn, Metric, Row, Separator,
)
from prefab_ui.components.charts import BarChart, ChartSeries


@mcp.tool(app=True)
def sales_dashboard() -&gt; PrefabApp:
    &quot;&quot;&quot;Show sales KPIs, trends, and deals.&quot;&quot;&quot;
    monthly = [
        {&quot;month&quot;: &quot;Jan&quot;, &quot;revenue&quot;: 48200, &quot;costs&quot;: 31000},
        {&quot;month&quot;: &quot;Feb&quot;, &quot;revenue&quot;: 52100, &quot;costs&quot;: 32500},
        {&quot;month&quot;: &quot;Mar&quot;, &quot;revenue&quot;: 61800, &quot;costs&quot;: 34200},
        {&quot;month&quot;: &quot;Apr&quot;, &quot;revenue&quot;: 58400, &quot;costs&quot;: 33800},
    ]
    deals = [
        {&quot;account&quot;: &quot;Acme Corp&quot;, &quot;value&quot;: &quot;$84,000&quot;, &quot;stage&quot;: &quot;Won&quot;},
        {&quot;account&quot;: &quot;Globex Inc&quot;, &quot;value&quot;: &quot;$52,000&quot;, &quot;stage&quot;: &quot;Negotiation&quot;},
        {&quot;account&quot;: &quot;Initech&quot;, &quot;value&quot;: &quot;$31,500&quot;, &quot;stage&quot;: &quot;Proposal&quot;},
        {&quot;account&quot;: &quot;Wayne Enterprises&quot;, &quot;value&quot;: &quot;$45,000&quot;, &quot;stage&quot;: &quot;Lost&quot;},
    ]

    rows = [
        {
            &quot;account&quot;: d[&quot;account&quot;],
            &quot;value&quot;: d[&quot;value&quot;],
            &quot;stage&quot;: Badge(
                d[&quot;stage&quot;],
                variant=&quot;success&quot; if d[&quot;stage&quot;] == &quot;Won&quot;
                else &quot;destructive&quot; if d[&quot;stage&quot;] == &quot;Lost&quot;
                else &quot;secondary&quot;,
            ),
        }
        for d in deals
    ]

    total = sum(m[&quot;revenue&quot;] for m in monthly)

    with PrefabApp() as app:
        with Column(gap=4, css_class=&quot;p-6&quot;):
            with Row(gap=6):
                Metric(label=&quot;Revenue (Q1-Q4)&quot;, value=f&quot;\${total:,}&quot;)
                Metric(label=&quot;Deals&quot;, value=f&quot;{len(deals)}&quot;)
            BarChart(
                data=monthly,
                series=[
                    ChartSeries(data_key=&quot;revenue&quot;, label=&quot;Revenue&quot;),
                    ChartSeries(data_key=&quot;costs&quot;, label=&quot;Costs&quot;),
                ],
                x_axis=&quot;month&quot;,
                show_legend=True,
            )
            Separator()
            DataTable(
                columns=[
                    DataTableColumn(key=&quot;account&quot;, header=&quot;Account&quot;, sortable=True),
                    DataTableColumn(key=&quot;value&quot;, header=&quot;Value&quot;, sortable=True),
                    DataTableColumn(key=&quot;stage&quot;, header=&quot;Stage&quot;),
                ],
                rows=rows,
            )

    return app</code></pre><p>注意 <code>Badge</code> 组件如何被放置在表格单元格中——任何Prefab组件都作为单元格值起作用，这样您也可以在表格中放置进度栏，图标，或按钮。</p><details class="mcp-en"><summary>英文对照</summary><p>Notice how <code>Badge</code> components can be placed inside table cells — any Prefab component works as a cell value, so you can put progress bars, icons, or buttons in your tables too.</p></details><h2 id="让它反应起来" tabindex="-1">让它反应起来 <a class="header-anchor" href="#让它反应起来" aria-label="Permalink to &quot;让它反应起来&quot;">​</a></h2><p>上面的一切都从你 Python 提供的数据中产生一次。 但交互式工具也可以实时响应用户输入，无需任何服务器的往返。 Prefab的状态系统允许组件读写客户端值，因此UI在用户与之互动时即刻更新。</p><details class="mcp-en"><summary>英文对照</summary><p>Everything above renders once from the data your Python provides. But interactive tools can also respond to user input in real time, without any server round-trips. Prefab&#39;s state system lets components read and write client-side values, so the UI updates instantly as the user interacts with it.</p></details><p><a href="https://gofastmcp.com/apps/prefab" target="_blank" rel="noreferrer">在原站查看交互演示或视频</a></p><p>尝试在下拉时切换区域，并选择打开和关闭切换。</p><details class="mcp-en"><summary>英文对照</summary><p>Try switching regions in the dropdown, and toggling the switch on and off.</p></details><p><code>python expandable</code></p><pre><code>from prefab_ui.app import PrefabApp
from prefab_ui.components import (
    Column, Metric, Row, Select, SelectOption, Switch, Text,
)
from prefab_ui.components.charts import BarChart, ChartSeries
from prefab_ui.components.control_flow import If
from prefab_ui.rx import Rx


@mcp.tool(app=True)
def regional_sales() -&gt; PrefabApp:
    &quot;&quot;&quot;Sales by region with a live filter.&quot;&quot;&quot;
    north = [
        {&quot;month&quot;: &quot;Jan&quot;, &quot;sales&quot;: 22000},
        {&quot;month&quot;: &quot;Feb&quot;, &quot;sales&quot;: 25500},
        {&quot;month&quot;: &quot;Mar&quot;, &quot;sales&quot;: 24200},
    ]
    south = [
        {&quot;month&quot;: &quot;Jan&quot;, &quot;sales&quot;: 5800},
        {&quot;month&quot;: &quot;Feb&quot;, &quot;sales&quot;: 6400},
        {&quot;month&quot;: &quot;Mar&quot;, &quot;sales&quot;: 5600},
    ]
    west = [
        {&quot;month&quot;: &quot;Jan&quot;, &quot;sales&quot;: 6000},
        {&quot;month&quot;: &quot;Feb&quot;, &quot;sales&quot;: 6000},
        {&quot;month&quot;: &quot;Mar&quot;, &quot;sales&quot;: 5600},
    ]

    with PrefabApp(
        state={
            &quot;region&quot;: &quot;north&quot;,
            &quot;north&quot;: north, &quot;south&quot;: south, &quot;west&quot;: west,
            &quot;show_target&quot;: True,
        },
    ) as app:
        with Column(
            gap=4,
            css_class=&quot;p-6&quot;,
            let={&quot;data&quot;: &quot;{{ region == &#39;south&#39; ? south&quot;
                         &quot; : region == &#39;west&#39; ? west&quot;
                         &quot; : north }}&quot;},
        ):
            with Row(gap=4, align=&quot;center&quot;):
                with Select(name=&quot;region&quot;, css_class=&quot;w-40&quot;):
                    SelectOption(value=&quot;north&quot;, label=&quot;North&quot;)
                    SelectOption(value=&quot;south&quot;, label=&quot;South&quot;)
                    SelectOption(value=&quot;west&quot;, label=&quot;West&quot;)
                Switch(name=&quot;show_target&quot;, css_class=&quot;ml-auto&quot;)
                Text(&quot;Show target&quot;, css_class=&quot;text-sm text-muted-foreground&quot;)
            BarChart(
                data=Rx(&quot;data&quot;),
                series=[ChartSeries(data_key=&quot;sales&quot;, label=&quot;Sales&quot;)],
                x_axis=&quot;month&quot;,
            )
            with If(Rx(&quot;show_target&quot;)):
                Metric(label=&quot;Q1 Target&quot;, value=&quot;$75,000&quot;)

    return app</code></pre><p><code>state</code> 有关 <code>PrefabApp</code> 的指令宣布了初始值。 <code>Select</code> 写给 <code>region</code> 每一次变化的密钥。 A <code>let</code> 绑定选择匹配数据集，图表重报。 <code>Switch</code> 切换 a <code>Metric</code> 上下通过 <code>If(Rx(&quot;show_target&quot;))</code> . 所有这一切都发生在浏览器中——没有回你的服务器的调用。</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>state</code> dict on <code>PrefabApp</code> declares initial values. The <code>Select</code> writes to the <code>region</code> key on every change. A <code>let</code> binding picks the matching dataset, and the chart re-renders. The <code>Switch</code> toggles a <code>Metric</code> on and off through <code>If(Rx(&quot;show_target&quot;))</code>. All of this happens in the browser — no calls back to your server.</p></details><p><code>Rx</code> 是一种反应性参考： <code>Rx(&quot;region&quot;)</code> 编译成一个渲染器评价活的表达式。 它支持算术，比较，格式化管道( <code>.currency()</code> , <code>.percent()</code> )，以及三元条件( <code>.then()</code> ). 关于完整的州系统，请参见Prefab州文件及表达式文件。</p><details class="mcp-en"><summary>英文对照</summary><p><code>Rx</code> is a reactive reference: <code>Rx(&quot;region&quot;)</code> compiles to an expression the renderer evaluates live. It supports arithmetic, comparisons, formatting pipes (<code>.currency()</code>, <code>.percent()</code>), and ternary conditionals (<code>.then()</code>). For the full state system, see the Prefab state docs and expression docs.</p></details><p><a href="https://prefab.prefect.io/docs/concepts/state" target="_blank" rel="noreferrer">Prefab state docs</a> · <a href="https://prefab.prefect.io/docs/concepts/expressions" target="_blank" rel="noreferrer">expression docs</a></p><h2 id="内容安全政策" tabindex="-1">内容安全政策 <a class="header-anchor" href="#内容安全政策" aria-label="Permalink to &quot;内容安全政策&quot;">​</a></h2><p>互动工具在沙盒式的iframe中渲染，并带有严格的CSP. 如果工具加载外部资源——嵌入iframes，从API获取，加载脚本——则添加所需的域：</p><details class="mcp-en"><summary>英文对照</summary><p>Interactive tools render in a sandboxed iframe with a strict CSP. If your tool loads external resources — embedding iframes, fetching from APIs, loading scripts — add the required domains:</p></details><p><code>python</code></p><pre><code>from prefab_ui.app import PrefabApp
from fastmcp.apps import PrefabAppConfig, ResourceCSP


@mcp.tool(app=PrefabAppConfig(
    csp=ResourceCSP(frame_domains=[&quot;https://example.com&quot;]),
))
def dashboard_with_embed() -&gt; PrefabApp:
    ...</code></pre><p><code>PrefabAppConfig()</code> 无论据相当于 <code>app=True</code> .</p><details class="mcp-en"><summary>英文对照</summary><p><code>PrefabAppConfig()</code> with no arguments is equivalent to <code>app=True</code>.</p></details><h2 id="提供llm背景" tabindex="-1">提供LLM背景 <a class="header-anchor" href="#提供llm背景" aria-label="Permalink to &quot;提供LLM背景&quot;">​</a></h2><p>默认情况下，LLM视 <code>&quot;[Rendered Prefab UI]&quot;</code> 为工具结果。 如果模型需要解释数据，则返回一个 <code>ToolResult</code> ，并附上文本摘要，同时附上UI:</p><details class="mcp-en"><summary>英文对照</summary><p>By default, the LLM sees <code>&quot;[Rendered Prefab UI]&quot;</code> as the tool result. If the model needs to reason about the data, return a <code>ToolResult</code> with a text summary alongside the UI:</p></details><p><code>python</code></p><pre><code>from prefab_ui.components import Column
from prefab_ui.components.charts import BarChart, ChartSeries
from fastmcp.tools import ToolResult


@mcp.tool(app=True)
def sales_overview(year: int) -&gt; ToolResult:
    &quot;&quot;&quot;Show sales visually, summarize for the model.&quot;&quot;&quot;
    data = get_sales_data(year)
    total = sum(row[&quot;revenue&quot;] for row in data)

    with Column(gap=4, css_class=&quot;p-6&quot;) as view:
        BarChart(data=data, series=[ChartSeries(data_key=&quot;revenue&quot;)])

    return ToolResult(
        content=f&quot;Total revenue for {year}: \${total:,} across {len(data)} quarters&quot;,
        structured_content=view,
    )</code></pre><p>用户看图。 模型见总结。</p><details class="mcp-en"><summary>英文对照</summary><p>The user sees the chart. The model sees the summary.</p></details><h2 id="下一步" tabindex="-1">下一步 <a class="header-anchor" href="#下一步" aria-label="Permalink to &quot;下一步&quot;">​</a></h2><p>- FastMCPApp -当您的 UI 需要调用后端工具时( 窗体，搜索，CRUD)</p><details class="mcp-en"><summary>英文对照</summary><p>- FastMCPApp — when your UI needs to call backend tools (forms, search, CRUD)</p></details><p><a href="/LearnAgent/mcp/fastmcp/apps/fastmcp-app.html">FastMCPApp</a></p><p>- 基因UI——在运行时间让LLM设计UI</p><details class="mcp-en"><summary>英文对照</summary><p>- Generative UI — let the LLM design the UI at runtime</p></details><p><a href="/LearnAgent/mcp/fastmcp/apps/generative.html">生成式界面</a></p><p>-自定义 HTML -当 Prefab 不够时(地图、 3D、 自己的框架)</p><details class="mcp-en"><summary>英文对照</summary><p>- Custom HTML — when Prefab isn&#39;t enough (maps, 3D, your own framework)</p></details><p><a href="/LearnAgent/mcp/fastmcp/apps/low-level.html">自定义 HTML 应用</a></p><p>- 例子——您今天可以运行的完整工作服务器</p><details class="mcp-en"><summary>英文对照</summary><p>- Examples — complete working servers you can run today</p></details><p><a href="/LearnAgent/mcp/fastmcp/apps/examples.html">应用示例</a></p><p>- 开发——以 <code>fastmcp dev apps</code> 本地预览工具</p><details class="mcp-en"><summary>英文对照</summary><p>- Development — preview your tools locally with <code>fastmcp dev apps</code></p></details><p><a href="/LearnAgent/mcp/fastmcp/apps/development.html">开发应用</a></p><p>- 预发UI——包含100+组件、主题和先进模式的完整组件参考</p><details class="mcp-en"><summary>英文对照</summary><p>- Prefab UI — full component reference with 100+ components, theming, and advanced patterns</p></details><p><a href="https://prefab.prefect.io" target="_blank" rel="noreferrer">Prefab UI</a></p><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,91)])])}const m=e(u,[["render",n]]);export{i as __pageData,m as default};
