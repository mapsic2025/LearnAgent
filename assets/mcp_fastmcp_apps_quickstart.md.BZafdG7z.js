import{_ as t,o,c as a,a2 as r}from"./chunks/framework.B3-UceDD.js";const s="/LearnAgent/fastmcp-images/apps/images/app-quickstart-dev-2.png",q=JSON.parse('{"title":"应用快速入门","description":"","frontmatter":{"title":"应用快速入门","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/apps/quickstart.md","filePath":"mcp/fastmcp/apps/quickstart.md"}'),n={name:"mcp/fastmcp/apps/quickstart.md"};function c(u,e,p,i,d,l){return o(),a("div",null,[...e[0]||(e[0]=[r(`<h1 id="应用快速入门" tabindex="-1">应用快速入门 <a class="header-anchor" href="#应用快速入门" aria-label="Permalink to &quot;应用快速入门&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/apps/quickstart.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/apps/quickstart" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>一分钟内就开始安装你的第一台 FastMCP 应用程序。</p><details class="mcp-en"><summary>英文对照</summary><p>Build your first FastMCP app in under a minute.</p></details><p><strong>引入版本</strong>　3.2.0</p><p>到本页末，你会有一个工作工具，返回这个：</p><details class="mcp-en"><summary>英文对照</summary><p>By the end of this page, you&#39;ll have a working tool that returns this:</p></details><p><a href="https://gofastmcp.com/apps/quickstart" target="_blank" rel="noreferrer">在原站查看交互演示或视频</a></p><p>一张派图可以让用户徘徊，一张表可以整理和搜索——和一张单 Python 工具。</p><details class="mcp-en"><summary>英文对照</summary><p>A pie chart the user can hover, a table they can sort and search — and a single Python tool.</p></details><h2 id="安装" tabindex="-1">安装 <a class="header-anchor" href="#安装" aria-label="Permalink to &quot;安装&quot;">​</a></h2><p><code>bash</code></p><pre><code>pip install &quot;fastmcp[apps]&quot;</code></pre><p><code>apps</code> 附加拉在Prefab, Python 组件库用于构建app UI.</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>apps</code> extra pulls in Prefab, the Python component library used to build app UIs.</p></details><p><a href="https://prefab.prefect.io" target="_blank" rel="noreferrer">Prefab</a></p><h2 id="写入工具" tabindex="-1">写入工具 <a class="header-anchor" href="#写入工具" aria-label="Permalink to &quot;写入工具&quot;">​</a></h2><p>创建 <code>server.py</code> . 有趣的部分： <code>app=True</code> 告诉 FastMCP 这个工具使一个UI, <code>with PrefabApp() as app:</code> 是编译一个的犬形图案。</p><details class="mcp-en"><summary>英文对照</summary><p>Create <code>server.py</code>. The interesting parts: <code>app=True</code> tells FastMCP this tool renders a UI, and <code>with PrefabApp() as app:</code> is the canonical pattern for composing one.</p></details><p><code>python server.py expandable</code></p><pre><code>from collections import Counter

from prefab_ui.app import PrefabApp
from prefab_ui.components import Column, DataTable, DataTableColumn, Grid
from prefab_ui.components.charts import PieChart
from fastmcp import FastMCP

mcp = FastMCP(&quot;My First App&quot;)


@mcp.tool(app=True)
def team_directory() -&gt; PrefabApp:
    &quot;&quot;&quot;Browse the team directory.&quot;&quot;&quot;
    members = [
        {&quot;name&quot;: &quot;Alice Chen&quot;, &quot;role&quot;: &quot;Staff Engineer&quot;, &quot;office&quot;: &quot;San Francisco&quot;},
        {&quot;name&quot;: &quot;Bob Martinez&quot;, &quot;role&quot;: &quot;Lead Designer&quot;, &quot;office&quot;: &quot;New York&quot;},
        {&quot;name&quot;: &quot;Carol Johnson&quot;, &quot;role&quot;: &quot;Senior Engineer&quot;, &quot;office&quot;: &quot;London&quot;},
        {&quot;name&quot;: &quot;David Kim&quot;, &quot;role&quot;: &quot;Product Manager&quot;, &quot;office&quot;: &quot;San Francisco&quot;},
        {&quot;name&quot;: &quot;Eva Mueller&quot;, &quot;role&quot;: &quot;Engineer&quot;, &quot;office&quot;: &quot;Berlin&quot;},
        {&quot;name&quot;: &quot;Frank Lee&quot;, &quot;role&quot;: &quot;Data Scientist&quot;, &quot;office&quot;: &quot;San Francisco&quot;},
        {&quot;name&quot;: &quot;Grace Park&quot;, &quot;role&quot;: &quot;Engineering Manager&quot;, &quot;office&quot;: &quot;New York&quot;},
    ]

    office_counts = [
        {&quot;office&quot;: office, &quot;count&quot;: count}
        for office, count in Counter(m[&quot;office&quot;] for m in members).items()
    ]

    with PrefabApp() as app:
        with Column(gap=4, css_class=&quot;p-6&quot;):
            with Grid(columns=[1, 2], gap=4):
                PieChart(
                    data=office_counts,
                    data_key=&quot;count&quot;,
                    name_key=&quot;office&quot;,
                    show_legend=True,
                )
                DataTable(
                    columns=[
                        DataTableColumn(key=&quot;name&quot;, header=&quot;Name&quot;, sortable=True),
                        DataTableColumn(key=&quot;role&quot;, header=&quot;Role&quot;, sortable=True),
                        DataTableColumn(key=&quot;office&quot;, header=&quot;Office&quot;, sortable=True),
                    ],
                    rows=members,
                    search=True,
                )

    return app</code></pre><p>预发码读自上而下。 <code>PrefabApp()</code> 是根;其 <code>with</code> 块内的一切都成为UI. <code>Column</code> 垂直堆放儿童， <code>Grid</code> 将其放在柱子上。 <code>DataTable</code> 取行和列定义，并给你排序和搜索免费。</p><details class="mcp-en"><summary>英文对照</summary><p>The Prefab code reads top-to-bottom. <code>PrefabApp()</code> is the root; everything inside its <code>with</code> block becomes the UI. <code>Column</code> stacks children vertically, <code>Grid</code> lays them out in columns. <code>DataTable</code> takes rows and column definitions and gives you sort and search for free.</p></details><p><code>app=True</code> 其他的则：它设置了渲染器资源，内容安全政策，以及告诉主机&quot;这个工具返回一个UI&quot;的元数据。主机加载的结果是一个沙盒的iframe，用户可以与之互动——所有客户端，没有圆路。</p><details class="mcp-en"><summary>英文对照</summary><p><code>app=True</code> does the rest: it sets up the renderer resource, the content security policy, and the metadata that tells the host &quot;this tool returns a UI.&quot; The host loads the result in a sandboxed iframe where the user can interact with it — all client-side, no round-trips.</p></details><h2 id="预览一下" tabindex="-1">预览一下 <a class="header-anchor" href="#预览一下" aria-label="Permalink to &quot;预览一下&quot;">​</a></h2><p>FastMCP 将您的应用工具装入浏览器的dev服务器，没有 MCP 主机需要：</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP ships a dev server that renders your app tools in a browser, no MCP host needed:</p></details><p><code>bash</code></p><pre><code>fastmcp dev apps server.py</code></pre><p>打开 <code>http://localhost:8080</code> ，选择 <code>team_directory</code> ，并尝试排序列和搜索。</p><details class="mcp-en"><summary>英文对照</summary><p>Open <code>http://localhost:8080</code>, pick <code>team_directory</code>, and try sorting columns and searching.</p></details><p><img src="`+s+`" alt="FastMCP 示例"></p><h2 id="让它反应起来" tabindex="-1">让它反应起来 <a class="header-anchor" href="#让它反应起来" aria-label="Permalink to &quot;让它反应起来&quot;">​</a></h2><p>上面的UI从你身上做了一次 Python . Prefab应用也可以对用户输入进行实时响应，无需任何服务器的往返。 关键概念是状态：一个客户端的密钥值商店，组件从中读取并写入。</p><details class="mcp-en"><summary>英文对照</summary><p>The UI above renders once from your Python. Prefab apps can also respond to user input live, without any server round-trips. The key concept is state: a client-side key-value store that components read from and write to.</p></details><p>点击下面演示文稿中的一行可看到一个细节卡：</p><details class="mcp-en"><summary>英文对照</summary><p>Click a row in the demo below to see a detail card appear:</p></details><p><a href="https://gofastmcp.com/apps/quickstart" target="_blank" rel="noreferrer">在原站查看交互演示或视频</a></p><p>添加一些导入，给每个成员一个多的字段，给一个点击处理器电线，并在选定某物时制作一个细节卡：</p><details class="mcp-en"><summary>英文对照</summary><p>Add a few imports, give each member a couple more fields, wire up a click handler, and render a detail card when something&#39;s selected:</p></details><p><code>python expandable server.py</code></p><pre><code>from collections import Counter

from prefab_ui.actions import SetState
from prefab_ui.app import PrefabApp
from prefab_ui.components import (
    Badge, Card, CardContent, CardHeader, Column, DataTable, DataTableColumn,
    Grid, H3, Row, Small, Text,
)
from prefab_ui.components.charts import PieChart
from prefab_ui.components.control_flow import If
from prefab_ui.rx import Rx, STATE
from fastmcp import FastMCP

mcp = FastMCP(&quot;My First App&quot;)

MEMBERS = [
    {&quot;name&quot;: &quot;Alice Chen&quot;, &quot;role&quot;: &quot;Staff Engineer&quot;, &quot;office&quot;: &quot;San Francisco&quot;, &quot;email&quot;: &quot;alice@company.com&quot;, &quot;projects&quot;: 3},
    {&quot;name&quot;: &quot;Bob Martinez&quot;, &quot;role&quot;: &quot;Lead Designer&quot;, &quot;office&quot;: &quot;New York&quot;, &quot;email&quot;: &quot;bob@company.com&quot;, &quot;projects&quot;: 5},
    # ... more members ...
]

OFFICE_COUNTS = [
    {&quot;office&quot;: o, &quot;count&quot;: c}
    for o, c in Counter(m[&quot;office&quot;] for m in MEMBERS).items()
]


@mcp.tool(app=True)
def team_directory() -&gt; PrefabApp:
    &quot;&quot;&quot;Browse the team directory.&quot;&quot;&quot;
    with PrefabApp(state={&quot;selected&quot;: None}) as app:
        with Column(gap=4, css_class=&quot;p-6&quot;):
            with Grid(columns=[1, 2], gap=4):
                PieChart(
                    data=OFFICE_COUNTS,
                    data_key=&quot;count&quot;,
                    name_key=&quot;office&quot;,
                    show_legend=True,
                )
                DataTable(
                    columns=[
                        DataTableColumn(key=&quot;name&quot;, header=&quot;Name&quot;, sortable=True),
                        DataTableColumn(key=&quot;role&quot;, header=&quot;Role&quot;, sortable=True),
                        DataTableColumn(key=&quot;office&quot;, header=&quot;Office&quot;, sortable=True),
                    ],
                    rows=MEMBERS,
                    search=True,
                    on_row_click=SetState(&quot;selected&quot;, Rx(&quot;$event&quot;)),
                )

            with If(STATE.selected):
                with Card():
                    with CardHeader():
                        with Row(gap=2, align=&quot;center&quot;):
                            H3(Rx(&quot;selected.name&quot;))
                            Badge(Rx(&quot;selected.office&quot;))
                    with CardContent():
                        with Grid(columns=3, gap=4):
                            with Column(gap=0):
                                Small(&quot;Role&quot;)
                                Text(Rx(&quot;selected.role&quot;))
                            with Column(gap=0):
                                Small(&quot;Email&quot;)
                                Text(Rx(&quot;selected.email&quot;))
                            with Column(gap=0):
                                Small(&quot;Active Projects&quot;)
                                Text(Rx(&quot;selected.projects&quot;))

    return app</code></pre><p>三个新想法都做了所有的工作：</p><details class="mcp-en"><summary>英文对照</summary><p>Three new ideas do all the work:</p></details><p>- <code>on_row_click=SetState(&quot;selected&quot;, Rx(&quot;$event&quot;))</code> — 点击一行将其数据写入 <code>selected</code> 状态密钥。 <code>$event</code> 是点击的行dict.</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>on_row_click=SetState(&quot;selected&quot;, Rx(&quot;$event&quot;))</code> — clicking a row writes its data into the <code>selected</code> state key. <code>$event</code> is the clicked row dict.</p></details><p>- <code>Rx(&quot;selected.name&quot;)</code> ——反应性参考。 它不持有 Python 值;它编译到浏览器侧式表达式，每当 <code>selected</code> 变化时都会重新评价，因此 <code>Text(Rx(&quot;selected.name&quot;))</code> 总是显示最新的点击名称。</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>Rx(&quot;selected.name&quot;)</code> — a reactive reference. It doesn&#39;t hold a Python value; it compiles to a browser-side expression that re-evaluates whenever <code>selected</code> changes, so <code>Text(Rx(&quot;selected.name&quot;))</code> always shows the latest clicked name.</p></details><p>- <code>If(STATE.selected)</code> ——有条件地使其身体。 在点击之前， <code>selected</code> 是 <code>None</code> ，卡片会一直隐藏。</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>If(STATE.selected)</code> — conditionally renders its body. Before any click, <code>selected</code> is <code>None</code> and the card stays hidden.</p></details><p><code>state={&quot;selected&quot;: None}</code> 字法在 <code>PrefabApp</code> 上设定了初始值。 其他一切发生在浏览器中——用户点击时，不向您的服务器进行往返。</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>state={&quot;selected&quot;: None}</code> dict on <code>PrefabApp</code> sets the initial value. Everything else happens in the browser — no round-trips to your server when the user clicks.</p></details><h2 id="下一个去哪里" tabindex="-1">下一个去哪里? <a class="header-anchor" href="#下一个去哪里" aria-label="Permalink to &quot;下一个去哪里?&quot;">​</a></h2><p>你造了一个工具，可以返回一个互动的，反应性的UI. 这种模式涵盖了巨大的使用案例：构建一个可视化，还原，用户在对话中获得它的权利。</p><details class="mcp-en"><summary>英文对照</summary><p>You&#39;ve built a tool that returns an interactive, reactive UI. This pattern covers a huge range of use cases: build a visualization, return it, and the user gets it rendered right in the conversation.</p></details><p>- 互动工具——图表、表格、仪表板、反应状态，并有现场演示</p><details class="mcp-en"><summary>英文对照</summary><p>- Interactive Tools — charts, tables, dashboards, reactive state, with live demos</p></details><p><a href="/LearnAgent/mcp/fastmcp/apps/prefab.html">交互式工具</a></p><p>- FastMCPAPP -当UI需要回调您的服务器时( 格式、 搜索、 CRUD)</p><details class="mcp-en"><summary>英文对照</summary><p>- FastMCPApp — when the UI needs to call back to your server (forms, search, CRUD)</p></details><p><a href="/LearnAgent/mcp/fastmcp/apps/fastmcp-app.html">FastMCPApp</a></p><p>- 例子——您今天可以运行的完整工作服务器</p><details class="mcp-en"><summary>英文对照</summary><p>- Examples — complete working servers you can run today</p></details><p><a href="/LearnAgent/mcp/fastmcp/apps/examples.html">应用示例</a></p><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,68)])])}const h=t(n,[["render",c]]);export{q as __pageData,h as default};
