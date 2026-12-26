import{_ as t,o,c as a,a2 as s}from"./chunks/framework.B3-UceDD.js";const m=JSON.parse('{"title":"FastMCPApp","description":"","frontmatter":{"title":"FastMCPApp","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/apps/fastmcp-app.md","filePath":"mcp/fastmcp/apps/fastmcp-app.md"}'),n={name:"mcp/fastmcp/apps/fastmcp-app.md"};function c(r,e,p,d,u,l){return o(),a("div",null,[...e[0]||(e[0]=[s(`<h1 id="fastmcpapp" tabindex="-1">FastMCPApp <a class="header-anchor" href="#fastmcpapp" aria-label="Permalink to &quot;FastMCPApp&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/apps/fastmcp-app.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/apps/fastmcp-app" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>将一个交互式的UI线线线</p><details class="mcp-en"><summary>英文对照</summary><p>Wire an interactive UI to backend tools with managed visibility and composition safety.</p></details><p><strong>引入版本</strong>　3.2.0</p><p><strong>版本提醒</strong>　Prefab 变化较快。部署前请自行固定 <code>prefab-ui</code> 的精确版本。</p><p><a href="https://gofastmcp.com/apps/fastmcp-app" target="_blank" rel="noreferrer">在原站查看交互演示或视频</a></p><p>搜索列表，填写窗体，单击保存，更新列表。 这种模式——在服务器上读写数据的UI——需要两种东西：实际工作后端工具，以及从UI调用的方法。 <code>FastMCPApp</code> 处理线条。</p><details class="mcp-en"><summary>英文对照</summary><p>Search a list, fill out a form, click save, the list updates. That pattern — UI that reads and writes data on the server — needs two things: backend tools that actually do the work, and a way to call them from the UI. <code>FastMCPApp</code> handles the wiring.</p></details><p>页面末尾时，您将会建立到以上的联系人应用。 先以小事为首。</p><details class="mcp-en"><summary>英文对照</summary><p>You&#39;ll build up to the contacts app above by the end of this page. Let&#39;s start with something smaller.</p></details><h2 id="最小交互应用程序" tabindex="-1">最小交互应用程序 <a class="header-anchor" href="#最小交互应用程序" aria-label="Permalink to &quot;最小交互应用程序&quot;">​</a></h2><p>最小的交互式应用程序：保存注释的窗体，以及用户提交时更新的列表。</p><details class="mcp-en"><summary>英文对照</summary><p>The smallest interactive app: a form that saves a note, and a list that updates when the user submits.</p></details><p><code>python</code></p><pre><code>from prefab_ui.actions import SetState, ShowToast
from prefab_ui.actions.mcp import CallTool
from prefab_ui.app import PrefabApp
from prefab_ui.components import (
    Badge, Button, Column, ForEach, Form, Heading,
    Input, Row, Separator, Text,
)
from prefab_ui.rx import RESULT
from fastmcp import FastMCP, FastMCPApp

app = FastMCPApp(&quot;Notes&quot;)
notes_db: list[dict] = []


@app.tool()
def add_note(title: str, body: str) -&gt; list[dict]:
    &quot;&quot;&quot;Save a note and return all notes.&quot;&quot;&quot;
    notes_db.append({&quot;title&quot;: title, &quot;body&quot;: body})
    return list(notes_db)


@app.ui()
def notes_app() -&gt; PrefabApp:
    &quot;&quot;&quot;Open the notes app.&quot;&quot;&quot;
    with Column(gap=6, css_class=&quot;p-6&quot;) as view:
        Heading(&quot;Notes&quot;)

        with ForEach(&quot;notes&quot;) as note:
            with Row(gap=2, align=&quot;center&quot;):
                Text(note.title, css_class=&quot;font-semibold&quot;)
                Badge(note.body)

        Separator()

        with Form(
            on_submit=CallTool(
                &quot;add_note&quot;,
                on_success=[
                    SetState(&quot;notes&quot;, RESULT),
                    ShowToast(&quot;Note saved!&quot;, variant=&quot;success&quot;),
                ],
                on_error=ShowToast(&quot;Failed to save&quot;, variant=&quot;error&quot;),
            )
        ):
            Input(name=&quot;title&quot;, label=&quot;Title&quot;, required=True)
            Input(name=&quot;body&quot;, label=&quot;Body&quot;, required=True)
            Button(&quot;Add Note&quot;)

    return PrefabApp(view=view, state={&quot;notes&quot;: list(notes_db)})


mcp = FastMCP(&quot;Notes Server&quot;, providers=[app])</code></pre><p>有了一位尊重应用知名度的主持人，模型看到了一个工具： <code>notes_app</code> . 称它打开UI。 当用户提交表单时， <code>CallTool(&quot;add_note&quot;)</code> 火，服务器保存注释，返回更新的列表， <code>SetState(&quot;notes&quot;, RESULT)</code> 将该列表写回状态。 <code>ForEach(&quot;notes&quot;)</code> 复授记。 <code>add_note</code> 模型的工具列表中省略了。</p><details class="mcp-en"><summary>英文对照</summary><p>With a host that honors app visibility, the model sees one tool: <code>notes_app</code>. Calling it opens the UI. When the user submits the form, <code>CallTool(&quot;add_note&quot;)</code> fires, the server saves the note, returns the updated list, and <code>SetState(&quot;notes&quot;, RESULT)</code> writes that list back into state. <code>ForEach(&quot;notes&quot;)</code> re-renders. <code>add_note</code> is omitted from the model&#39;s tool list.</p></details><h2 id="为什么不只是-mcp-tool-app-true" tabindex="-1">为什么不只是 <code>@mcp.tool(app=True)</code> ? <a class="header-anchor" href="#为什么不只是-mcp-tool-app-true" aria-label="Permalink to &quot;为什么不只是 \`@mcp.tool(app=True)\` ?&quot;">​</a></h2><p>问得好 任何交互式工具都可以称为服务器工具——没有任何东西阻止你将 <code>CallTool(&quot;add_note&quot;)</code> 放入常规 <code>@mcp.tool(app=True)</code> . 其效一两工具。 应用程序一成长，事情就变得更难了：</p><details class="mcp-en"><summary>英文对照</summary><p>A fair question. Any Interactive Tool can call a server tool — there&#39;s nothing stopping you from putting <code>CallTool(&quot;add_note&quot;)</code> inside a regular <code>@mcp.tool(app=True)</code>. It works for one or two tools. Things get harder once the app grows:</p></details><p><a href="/LearnAgent/mcp/fastmcp/apps/prefab.html">交互式工具</a></p><p>- 模型应该看到哪些工具，哪些工具是只使用UI的?</p><details class="mcp-en"><summary>英文对照</summary><p>- Which tools should the model see, and which are UI-only?</p></details><p>- 发生什么了? <code>CallTool(&quot;add_note&quot;)</code> 当你在命名空间上载此服务器时，工具就会变成 <code>notes_add_note</code> ?</p><details class="mcp-en"><summary>英文对照</summary><p>- What happens to <code>CallTool(&quot;add_note&quot;)</code> when you mount this server under a namespace and the tool becomes <code>notes_add_note</code>?</p></details><p>-你怎么在编曲服务器时保持所有线程正确?</p><details class="mcp-en"><summary>英文对照</summary><p>- How do you keep it all wired correctly as you compose servers?</p></details><p><code>FastMCPApp</code> 拥有这些担忧。 入口点注册为模式可见，后端工具注册为仅UI，主机根据这些声明采取行动，决定模式所看到的。</p><details class="mcp-en"><summary>英文对照</summary><p><code>FastMCPApp</code> owns these concerns. Entry points register as model-visible, backend tools register as UI-only, and hosts act on those declarations to decide what the model sees.</p></details><p>App工具可见度不是安全边界。 后端工具仍可通过直接 MCP 客户端的客户端了解自己名字的请求调用，但需接受服务器的认证和授权检查。 使用授权和服务器侧验证来执行访问和批准要求;可见度元数据只宣布预定受众。</p><details class="mcp-en"><summary>英文对照</summary><p>App tool visibility is not a security boundary. Backend tools remain callable through direct MCP requests by clients that know their names, subject to the server&#39;s authentication and authorization checks. Use authorization and server-side validation to enforce access and approval requirements; visibility metadata only declares the intended audience.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/authorization.html">授权</a> · <a href="/LearnAgent/mcp/fastmcp/apps/low-level.html">自定义 HTML 应用</a></p><p>组成按序列处理。 a <code>FastMCPApp</code> , FastMCP 解决了每个 <code>CallTool</code> 的引用，按名称或函数，到UI到达主机时实际称为的任意工具。 将服务器挂载在命名空间和按钮调用下 <code>notes_add_note</code> ;在前面设置一个网关，并调用网关列表中的任何内容。 重现无法打破它。 架构网页涵盖了该决议的运作方式。</p><details class="mcp-en"><summary>英文对照</summary><p>Composition is handled at serialization. Inside a <code>FastMCPApp</code>, FastMCP resolves every <code>CallTool</code> reference, by name or by function, to whatever that tool is actually called when the UI reaches the host. Mount the server under a namespace and the button calls <code>notes_add_note</code>; put a gateway in front and it calls whatever the gateway lists. Renaming cannot break it. The architecture page covers how that resolution works.</p></details><p><a href="/LearnAgent/mcp/fastmcp/apps/architecture.html">应用架构</a></p><p>与此相关的一条规则：应用程序名称必须是服务器内唯一一个。 编译同一应用程序两次打破其UI——两本 <code>FastMCPApp(&quot;notes&quot;)</code> 无论你挂在何种命名空间下，都无法区分，因此 FastMCP 拒绝绑定而不是选一个。 其服务内容的命名应用程序： <code>FastMCPApp(&quot;notes-acme&quot;)</code> 和 <code>FastMCPApp(&quot;notes-globex&quot;)</code> . 建筑页面解释了身份为何这样工作。</p><details class="mcp-en"><summary>英文对照</summary><p>The one rule that comes with this: an app name must be unique within a server. Composing the same app twice breaks its UI — two copies of <code>FastMCPApp(&quot;notes&quot;)</code> are indistinguishable no matter what namespaces you mount them under, so FastMCP declines to bind rather than picking one. Name apps for what they serve: <code>FastMCPApp(&quot;notes-acme&quot;)</code> and <code>FastMCPApp(&quot;notes-globex&quot;)</code>. The architecture page explains why identity works this way.</p></details><p><a href="/LearnAgent/mcp/fastmcp/apps/architecture.html">应用架构</a></p><p>本页的其余部分依次覆盖每段。</p><details class="mcp-en"><summary>英文对照</summary><p>The rest of this page covers each piece in turn.</p></details><h2 id="app-ui-—-切入点" tabindex="-1"><code>@app.ui()</code> — 切入点 <a class="header-anchor" href="#app-ui-—-切入点" aria-label="Permalink to &quot;\`@app.ui()\` — 切入点&quot;">​</a></h2><p>入口是模型所看到的。 他们返回一个 <code>PrefabApp</code> ，默认为 <code>visibility=[&quot;model&quot;]</code> ，要求主机将它们列入LLM工具列表，并拒绝UI给他们的调用。</p><details class="mcp-en"><summary>英文对照</summary><p>Entry points are what the model sees. They return a <code>PrefabApp</code> and default to <code>visibility=[&quot;model&quot;]</code>, asking hosts to include them in the LLM tool list and reject calls to them from the UI.</p></details><p><code>python</code></p><pre><code>@app.ui()
def dashboard() -&gt; PrefabApp:
    &quot;&quot;&quot;The model calls this to open the dashboard.&quot;&quot;&quot;
    with Column(gap=4, css_class=&quot;p-6&quot;) as view:
        Heading(&quot;Dashboard&quot;)
        ...
    return PrefabApp(view=view)</code></pre><p><code>@app.ui()</code> 接受 <code>name</code> , <code>description</code> , <code>title</code> , <code>tags</code> , <code>icons</code> , <code>annotations</code> , <code>auth</code> , <code>timeout</code> .</p><details class="mcp-en"><summary>英文对照</summary><p><code>@app.ui()</code> accepts <code>name</code>, <code>description</code>, <code>title</code>, <code>tags</code>, <code>icons</code>, <code>annotations</code>, <code>auth</code>, and <code>timeout</code>.</p></details><h2 id="app-tool-—-后端工具" tabindex="-1"><code>@app.tool()</code> — 后端工具 <a class="header-anchor" href="#app-tool-—-后端工具" aria-label="Permalink to &quot;\`@app.tool()\` — 后端工具&quot;">​</a></h2><p>后端工具做工作。 默认情况下，他们宣布 <code>visibility=[&quot;app&quot;]</code> ，要求主机将其暴露在UI上，并从模型的工具列表中省略。</p><details class="mcp-en"><summary>英文对照</summary><p>Backend tools do the work. By default they declare <code>visibility=[&quot;app&quot;]</code>, asking hosts to expose them to the UI and omit them from the model&#39;s tool list.</p></details><p><code>python</code></p><pre><code>@app.tool()
def save_contact(name: str, email: str) -&gt; list[dict]:
    &quot;&quot;&quot;Save a contact and return the updated list.&quot;&quot;&quot;
    db.append({&quot;name&quot;: name, &quot;email&quot;: email})
    return list(db)</code></pre><p>如果要一个既由模型又由UI调用的工具，请通过 <code>model=True</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>If you want a tool callable by both the model and the UI, pass <code>model=True</code>:</p></details><p><code>python</code></p><pre><code>@app.tool(model=True)
def list_contacts() -&gt; list[dict]:
    &quot;&quot;&quot;Both the model and the UI can call this.&quot;&quot;&quot;
    return list(db)</code></pre><p>后端工具支持 <code>name</code> , <code>description</code> , <code>auth</code> ，和 <code>timeout</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>Backend tools support <code>name</code>, <code>description</code>, <code>auth</code>, and <code>timeout</code>.</p></details><p>App工具名匹配 <code>__&lt;12 lowercase hex&gt;_&lt;name&gt;</code> (例如， <code>__abcdef012345_save</code> )被保留给生成的工具地址。 <code>@app.tool()</code> , <code>@app.ui()</code> , <code>app.add_tool()</code> 在注册时用 <code>ValueError</code> 表示拒绝这种模式。 允许使用其他包含双下划线的名称，例如 <code>__save</code> 或 <code>save__contact</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>App tool names matching <code>__&lt;12 lowercase hex&gt;_&lt;name&gt;</code> (for example, <code>__abcdef012345_save</code>) are reserved for generated tool addresses. <code>@app.tool()</code>, <code>@app.ui()</code>, and <code>app.add_tool()</code> reject that pattern with a <code>ValueError</code> at registration. Other names containing double underscores, such as <code>__save</code> or <code>save__contact</code>, are allowed.</p></details><h2 id="calltool-—-ui-–-后端" tabindex="-1"><code>CallTool</code> — UI – 后端 <a class="header-anchor" href="#calltool-—-ui-–-后端" aria-label="Permalink to &quot;\`CallTool\` — UI – 后端&quot;">​</a></h2><p><code>CallTool</code> 即UI如何引用后端工具。 将工具的名称或函数本身传递;在 a <code>FastMCPApp</code> 内，当 UI 序列化时，两者都解析到工具当前地址：</p><details class="mcp-en"><summary>英文对照</summary><p><code>CallTool</code> is how the UI invokes a backend tool. Pass the tool&#39;s name or the function itself; inside a <code>FastMCPApp</code>, both resolve to the tool&#39;s current address when the UI is serialized:</p></details><p><code>python</code></p><pre><code>from prefab_ui.actions.mcp import CallTool

CallTool(&quot;save_contact&quot;, arguments={&quot;name&quot;: &quot;Alice&quot;, &quot;email&quot;: &quot;alice@example.com&quot;})

# Or pass the function itself
CallTool(save_contact, arguments={...})</code></pre><p>参数可以引用状态 <code>Rx</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Arguments can reference state with <code>Rx</code>:</p></details><p><code>python</code></p><pre><code>from prefab_ui.rx import STATE

CallTool(&quot;search&quot;, arguments={&quot;query&quot;: STATE.search_term})</code></pre><h3 id="处理结果" tabindex="-1">处理结果 <a class="header-anchor" href="#处理结果" aria-label="Permalink to &quot;处理结果&quot;">​</a></h3><p>服务器调用是自动调用。 使用 <code>on_success</code> 和 <code>on_error</code> 回调：</p><details class="mcp-en"><summary>英文对照</summary><p>Server calls are async. Use <code>on_success</code> and <code>on_error</code> callbacks:</p></details><p><code>python</code></p><pre><code>from prefab_ui.actions import SetState, ShowToast
from prefab_ui.rx import RESULT

CallTool(
    &quot;save_contact&quot;,
    on_success=[
        SetState(&quot;contacts&quot;, RESULT),
        ShowToast(&quot;Saved!&quot;, variant=&quot;success&quot;),
    ],
    on_error=ShowToast(&quot;Something went wrong&quot;, variant=&quot;error&quot;),
)</code></pre><p><code>RESULT</code> 是对工具的返回值的反应性参考，可于内部 <code>on_success</code> . <code>ERROR</code> (发自 <code>prefab_ui.rx</code> )是内部的对应 <code>on_error</code> . 回调可以是单动作或列表;它们执行时会按顺序和在错误时的短路执行。</p><details class="mcp-en"><summary>英文对照</summary><p><code>RESULT</code> is a reactive reference to the tool&#39;s return value, available inside <code>on_success</code>. <code>ERROR</code> (from <code>prefab_ui.rx</code>) is the counterpart inside <code>on_error</code>. Callbacks can be a single action or a list; they execute in order and short-circuit on error.</p></details><h3 id="result-key-简写" tabindex="-1"><code>result_key</code> 简写 <a class="header-anchor" href="#result-key-简写" aria-label="Permalink to &quot;\`result_key\` 简写&quot;">​</a></h3><p>当一个工具的返回值应该替换状态密钥时，使用 <code>result_key</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>When a tool&#39;s return value should replace a state key, use <code>result_key</code>:</p></details><p><code>python</code></p><pre><code>CallTool(&quot;list_contacts&quot;, result_key=&quot;contacts&quot;)

# same as:
CallTool(&quot;list_contacts&quot;, on_success=SetState(&quot;contacts&quot;, RESULT))</code></pre><h2 id="行动" tabindex="-1">行动 <a class="header-anchor" href="#行动" aria-label="Permalink to &quot;行动&quot;">​</a></h2><p><code>CallTool</code> 是多个动作之一。 动作附加到处理器上，如 <code>on_click</code> , <code>on_submit</code> , <code>on_change</code> .</p><details class="mcp-en"><summary>英文对照</summary><p><code>CallTool</code> is one of several actions. Actions attach to handlers like <code>on_click</code>, <code>on_submit</code>, and <code>on_change</code>.</p></details><p>客户端动作在浏览器中立即运行，没有服务器的往返：</p><details class="mcp-en"><summary>英文对照</summary><p>Client-side actions run instantly in the browser, no server round-trip:</p></details><p><code>python</code></p><pre><code>from prefab_ui.actions import SetState, ToggleState, AppendState, PopState, ShowToast

SetState(&quot;count&quot;, 42)
ToggleState(&quot;expanded&quot;)
AppendState(&quot;items&quot;, {&quot;name&quot;: &quot;New Item&quot;})
PopState(&quot;items&quot;, 0)
ShowToast(&quot;Done!&quot;, variant=&quot;success&quot;)</code></pre><p>将列表传递给链条动作：</p><details class="mcp-en"><summary>英文对照</summary><p>Pass a list to chain actions:</p></details><p><code>python</code></p><pre><code>Button(
    &quot;Reset&quot;,
    on_click=[
        SetState(&quot;query&quot;, &quot;&quot;),
        SetState(&quot;results&quot;, []),
        ShowToast(&quot;Cleared&quot;),
    ],
)</code></pre><h3 id="装入状态" tabindex="-1">装入状态 <a class="header-anchor" href="#装入状态" aria-label="Permalink to &quot;装入状态&quot;">​</a></h3><p>常见模式：在调用飞行时，关闭按钮并显示旋转器。</p><details class="mcp-en"><summary>英文对照</summary><p>A common pattern: disable a button and show a spinner while a call is in flight.</p></details><p><code>python</code></p><pre><code>from prefab_ui.rx import Rx

saving = Rx(&quot;saving&quot;)

Button(
    saving.then(&quot;Saving...&quot;, &quot;Save&quot;),
    disabled=saving,
    on_click=[
        SetState(&quot;saving&quot;, True),
        CallTool(
            &quot;save_data&quot;,
            on_success=[
                SetState(&quot;saving&quot;, False),
                SetState(&quot;result&quot;, RESULT),
                ShowToast(&quot;Saved!&quot;, variant=&quot;success&quot;),
            ],
            on_error=[
                SetState(&quot;saving&quot;, False),
                ShowToast(&quot;Failed&quot;, variant=&quot;error&quot;),
            ],
        ),
    ],
)

# PrefabApp(view=view, state={&quot;saving&quot;: False, ...})</code></pre><h2 id="表单" tabindex="-1">表单 <a class="header-anchor" href="#表单" aria-label="Permalink to &quot;表单&quot;">​</a></h2><p>表格收集输入并将其提交到工具中。 提交时，命名输入值成为工具的参数。</p><details class="mcp-en"><summary>英文对照</summary><p>Forms collect input and submit it to a tool. When submitted, named input values become the tool&#39;s arguments.</p></details><h3 id="手工表格" tabindex="-1">手工表格 <a class="header-anchor" href="#手工表格" aria-label="Permalink to &quot;手工表格&quot;">​</a></h3><p><code>python</code></p><pre><code>from prefab_ui.components import Form, Input, Select, SelectOption, Textarea, Button

with Form(
    on_submit=CallTool(
        &quot;create_ticket&quot;,
        on_success=ShowToast(&quot;Ticket created!&quot;, variant=&quot;success&quot;),
    )
):
    Input(name=&quot;title&quot;, label=&quot;Title&quot;, required=True)
    with Select(name=&quot;priority&quot;, label=&quot;Priority&quot;):
        SelectOption(&quot;Low&quot;, value=&quot;low&quot;)
        SelectOption(&quot;Medium&quot;, value=&quot;medium&quot;)
        SelectOption(&quot;High&quot;, value=&quot;high&quot;)
    Textarea(name=&quot;description&quot;, label=&quot;Description&quot;)
    Button(&quot;Create Ticket&quot;)</code></pre><p>提交时， <code>CallTool</code> 收到 <code>{&quot;title&quot;: ..., &quot;priority&quot;: ..., &quot;description&quot;: ...}</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>On submit, <code>CallTool</code> receives <code>{&quot;title&quot;: ..., &quot;priority&quot;: ..., &quot;description&quot;: ...}</code>.</p></details><h3 id="pydantic-型号的表单" tabindex="-1">Pydantic 型号的表单 <a class="header-anchor" href="#pydantic-型号的表单" aria-label="Permalink to &quot;Pydantic 型号的表单&quot;">​</a></h3><p>对于结构化输入， <code>Form.from_model()</code> 生成整个形式——输入，标签，验证：</p><details class="mcp-en"><summary>英文对照</summary><p>For structured input, <code>Form.from_model()</code> generates the whole form — inputs, labels, validation:</p></details><p><code>python</code></p><pre><code>from typing import Literal
from pydantic import BaseModel, Field

class BugReport(BaseModel):
    title: str = Field(title=&quot;Bug Title&quot;)
    severity: Literal[&quot;low&quot;, &quot;medium&quot;, &quot;high&quot;, &quot;critical&quot;] = Field(
        title=&quot;Severity&quot;, default=&quot;medium&quot;
    )
    description: str = Field(title=&quot;Description&quot;)


@app.ui()
def report_bug() -&gt; PrefabApp:
    with Column(gap=4, css_class=&quot;p-6&quot;) as view:
        Heading(&quot;Report a Bug&quot;)
        Form.from_model(
            BugReport,
            on_submit=CallTool(
                &quot;create_bug&quot;,
                on_success=ShowToast(&quot;Bug filed!&quot;, variant=&quot;success&quot;),
            ),
        )
    return PrefabApp(view=view)


@app.tool()
def create_bug(data: BugReport) -&gt; str:
    return f&quot;Created: {data.title}&quot;</code></pre><p><code>str</code> 成为文本输入， <code>Literal</code> 成为选择， <code>bool</code> 成为复选框。 字段标题和缺省都得到尊重。</p><details class="mcp-en"><summary>英文对照</summary><p><code>str</code> becomes a text input, <code>Literal</code> becomes a select, <code>bool</code> becomes a checkbox. Field titles and defaults are respected.</p></details><h2 id="组成和名称间隔" tabindex="-1">组成和名称间隔 <a class="header-anchor" href="#组成和名称间隔" aria-label="Permalink to &quot;组成和名称间隔&quot;">​</a></h2><p><code>FastMCPApp</code> 存在的原因——以及你为什么把它从一个平原上挑出来 <code>@mcp.tool(app=True)</code> ，这个平原上称为其他工具——就是组成安全。</p><details class="mcp-en"><summary>英文对照</summary><p>The reason <code>FastMCPApp</code> exists — and why you&#39;d pick it over a plain <code>@mcp.tool(app=True)</code> that calls other tools — is composition safety.</p></details><p>当您在命名空间下挂载服务器时，工具名称会获得前缀：</p><details class="mcp-en"><summary>英文对照</summary><p>When you mount a server under a namespace, tool names get prefixed:</p></details><p><code>python</code></p><pre><code>platform = FastMCP(&quot;Platform&quot;)
platform.mount(contacts_server, namespace=&quot;contacts&quot;)

# &quot;save_contact&quot; becomes &quot;contacts_save_contact&quot;</code></pre><p>在平原 <code>@mcp.tool(app=True)</code> , <code>CallTool(&quot;save_contact&quot;)</code> 现在指向一个已经不存在的工具。 a <code>FastMCPApp</code> 内部，同一调用由app的身份处理，并在出道时重写到 <code>contacts_save_contact</code> ，因此该应用无论是独立还是挂载，都同样有效。</p><details class="mcp-en"><summary>英文对照</summary><p>In a plain <code>@mcp.tool(app=True)</code>, <code>CallTool(&quot;save_contact&quot;)</code> would now point at a tool that no longer exists. Inside a <code>FastMCPApp</code>, the same call is addressed by the app&#39;s identity and rewritten to <code>contacts_save_contact</code> on the way out, so the app works the same whether standalone or mounted.</p></details><h3 id="正在挂载" tabindex="-1">正在挂载 <a class="header-anchor" href="#正在挂载" aria-label="Permalink to &quot;正在挂载&quot;">​</a></h3><p><code>FastMCPApp</code> 是提供商。 添加到服务器中，并带有 <code>providers=</code> 或 <code>add_provider</code> :</p><details class="mcp-en"><summary>英文对照</summary><p><code>FastMCPApp</code> is a Provider. Add it to a server with <code>providers=</code> or <code>add_provider</code>:</p></details><p><code>python</code></p><pre><code>mcp = FastMCP(&quot;Platform&quot;, providers=[app])

# or
mcp = FastMCP(&quot;Platform&quot;)
mcp.add_provider(app)</code></pre><p>多个应用程序可以在一个服务器上共存，但后端工具名称必须在所有服务器上独有。 如果同一服务器上有两个应用程序，每个应用程序注册一个名为 <code>save</code> 的工具，服务器只列出一个 <code>save</code> 工具，并用该名称调用只到达注册的应用程序先。 给每个后端工具一个其应用程序的特定名称：</p><details class="mcp-en"><summary>英文对照</summary><p>Multiple apps can coexist on one server, but backend tool names must be unique across all of them. If two apps on the same server each register a tool named <code>save</code>, the server lists only one <code>save</code> tool and calls by that name reach only the app registered first. Give each backend tool a name specific to its app:</p></details><p><code>python</code></p><pre><code>from fastmcp import FastMCP, FastMCPApp

contacts_app = FastMCPApp(&quot;Contacts&quot;)
inventory_app = FastMCPApp(&quot;Inventory&quot;)


@contacts_app.tool()
def save_contact(name: str, email: str) -&gt; dict:
    return {&quot;name&quot;: name, &quot;email&quot;: email}


@inventory_app.tool()
def save_item(sku: str, quantity: int) -&gt; dict:
    return {&quot;sku&quot;: sku, &quot;quantity&quot;: quantity}


mcp = FastMCP(&quot;Platform&quot;, providers=[contacts_app, inventory_app])</code></pre><h3 id="独立运行" tabindex="-1">独立运行 <a class="header-anchor" href="#独立运行" aria-label="Permalink to &quot;独立运行&quot;">​</a></h3><p>对于开发， <code>FastMCPApp</code> 有一个 <code>run()</code> 快捷键，将自己包在临时的 <code>FastMCP</code> 服务器中：</p><details class="mcp-en"><summary>英文对照</summary><p>For development, <code>FastMCPApp</code> has a <code>run()</code> shortcut that wraps itself in a temporary <code>FastMCP</code> server:</p></details><p><code>python</code></p><pre><code>app = FastMCPApp(&quot;Contacts&quot;)
# ... register tools ...

if __name__ == &quot;__main__&quot;:
    app.run()</code></pre><h2 id="一个完整的示例-联系人管理器" tabindex="-1">一个完整的示例：联系人管理器 <a class="header-anchor" href="#一个完整的示例-联系人管理器" aria-label="Permalink to &quot;一个完整的示例：联系人管理器&quot;">​</a></h2><p>这使得一切——入口，后端工具， Pydantic 形式，手动形式，状态，动作，以及多能见度——都聚集在一起。</p><details class="mcp-en"><summary>英文对照</summary><p>This brings everything together — entry point, backend tools, Pydantic form, manual form, state, actions, and multi-visibility.</p></details><p><code>python expandable</code></p><pre><code>from __future__ import annotations

from typing import Literal

from prefab_ui.actions import SetState, ShowToast
from prefab_ui.actions.mcp import CallTool
from prefab_ui.app import PrefabApp
from prefab_ui.components import (
    Badge, Button, Column, ForEach, Form,
    Heading, Input, Muted, Row, Separator, Text,
)
from prefab_ui.rx import RESULT, Rx
from pydantic import BaseModel, Field
from fastmcp import FastMCP, FastMCPApp

contacts_db: list[dict] = [
    {&quot;name&quot;: &quot;Arthur Dent&quot;, &quot;email&quot;: &quot;arthur@earth.com&quot;, &quot;category&quot;: &quot;Customer&quot;},
    {&quot;name&quot;: &quot;Ford Prefect&quot;, &quot;email&quot;: &quot;ford@betelgeuse.org&quot;, &quot;category&quot;: &quot;Partner&quot;},
]


class ContactModel(BaseModel):
    name: str = Field(title=&quot;Full Name&quot;, min_length=1)
    email: str = Field(title=&quot;Email&quot;)
    category: Literal[&quot;Customer&quot;, &quot;Vendor&quot;, &quot;Partner&quot;, &quot;Other&quot;] = &quot;Other&quot;


app = FastMCPApp(&quot;Contacts&quot;)


@app.tool()
def save_contact(data: ContactModel) -&gt; list[dict]:
    &quot;&quot;&quot;Save a new contact and return the updated list.&quot;&quot;&quot;
    contacts_db.append(data.model_dump())
    return list(contacts_db)


@app.tool()
def search_contacts(query: str) -&gt; list[dict]:
    &quot;&quot;&quot;Filter contacts by name or email.&quot;&quot;&quot;
    q = query.lower()
    return [
        c for c in contacts_db
        if q in c[&quot;name&quot;].lower() or q in c[&quot;email&quot;].lower()
    ]


@app.tool(model=True)
def list_contacts() -&gt; list[dict]:
    &quot;&quot;&quot;Return all contacts. Visible to both the model and the UI.&quot;&quot;&quot;
    return list(contacts_db)


@app.ui()
def contact_manager() -&gt; PrefabApp:
    &quot;&quot;&quot;Open the contact manager.&quot;&quot;&quot;
    with Column(gap=6, css_class=&quot;p-6&quot;) as view:
        Heading(&quot;Contacts&quot;)

        with ForEach(&quot;contacts&quot;) as contact:
            with Row(gap=2, align=&quot;center&quot;):
                Text(contact.name, css_class=&quot;font-medium&quot;)
                Muted(contact.email)
                Badge(contact.category)

        Separator()

        Heading(&quot;Add Contact&quot;, level=3)
        Form.from_model(
            ContactModel,
            on_submit=CallTool(
                &quot;save_contact&quot;,
                on_success=[
                    SetState(&quot;contacts&quot;, RESULT),
                    ShowToast(&quot;Contact saved!&quot;, variant=&quot;success&quot;),
                ],
                on_error=ShowToast(&quot;Failed to save&quot;, variant=&quot;error&quot;),
            ),
        )

        Separator()

        Heading(&quot;Search&quot;, level=3)
        with Form(
            on_submit=CallTool(
                &quot;search_contacts&quot;,
                arguments={&quot;query&quot;: Rx(&quot;query&quot;)},
                on_success=SetState(&quot;contacts&quot;, RESULT),
            )
        ):
            Input(name=&quot;query&quot;, placeholder=&quot;Search by name or email...&quot;)
            Button(&quot;Search&quot;)

    return PrefabApp(view=view, state={&quot;contacts&quot;: list(contacts_db)})


mcp = FastMCP(&quot;Contacts Server&quot;, providers=[app])

if __name__ == &quot;__main__&quot;:
    mcp.run()</code></pre><p>也可作为运行服务器在 <code>examples/apps/contacts/contacts_server.py</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>Also available as a runnable server at <code>examples/apps/contacts/contacts_server.py</code>.</p></details><h2 id="下一步" tabindex="-1">下一步 <a class="header-anchor" href="#下一步" aria-label="Permalink to &quot;下一步&quot;">​</a></h2><p>- 互动工具——组成部分：图表、表格、仪表板、反应状态</p><details class="mcp-en"><summary>英文对照</summary><p>- Interactive Tools — the building blocks: charts, tables, dashboards, reactive state</p></details><p><a href="/LearnAgent/mcp/fastmcp/apps/prefab.html">交互式工具</a></p><p>- 例子——完整的工作服务器</p><details class="mcp-en"><summary>英文对照</summary><p>- Examples — complete working servers</p></details><p><a href="/LearnAgent/mcp/fastmcp/apps/examples.html">应用示例</a></p><p>- 开发——在当地预览和测试应用工具</p><details class="mcp-en"><summary>英文对照</summary><p>- Development — preview and test app tools locally</p></details><p><a href="/LearnAgent/mcp/fastmcp/apps/development.html">开发应用</a></p><p>- 预发UI文件——完整部分参考</p><details class="mcp-en"><summary>英文对照</summary><p>- Prefab UI docs — full component reference</p></details><p><a href="https://prefab.prefect.io" target="_blank" rel="noreferrer">Prefab UI docs</a></p><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,159)])])}const q=t(n,[["render",c]]);export{m as __pageData,q as default};
