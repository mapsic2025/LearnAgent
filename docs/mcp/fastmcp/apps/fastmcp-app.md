---
title: "FastMCPApp"
editLink: false
prev: false
next: false
outline: 2
---

# FastMCPApp

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/apps/fastmcp-app.mdx) · [中文站对照](https://fastmcp.cn/apps/fastmcp-app)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>将一个交互式的UI线线线</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Wire an interactive UI to backend tools with managed visibility and composition safety.</p></details>

**引入版本**　3.2.0

**版本提醒**　Prefab 变化较快。部署前请自行固定 `prefab-ui` 的精确版本。

[在原站查看交互演示或视频](https://gofastmcp.com/apps/fastmcp-app)

<p v-pre>搜索列表，填写窗体，单击保存，更新列表。 这种模式——在服务器上读写数据的UI——需要两种东西：实际工作后端工具，以及从UI调用的方法。 <code>FastMCPApp</code> 处理线条。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Search a list, fill out a form, click save, the list updates. That pattern — UI that reads and writes data on the server — needs two things: backend tools that actually do the work, and a way to call them from the UI. <code>FastMCPApp</code> handles the wiring.</p></details>

<p v-pre>页面末尾时，您将会建立到以上的联系人应用。 先以小事为首。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You'll build up to the contacts app above by the end of this page. Let's start with something smaller.</p></details>

## 最小交互应用程序

<p v-pre>最小的交互式应用程序：保存注释的窗体，以及用户提交时更新的列表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The smallest interactive app: a form that saves a note, and a list that updates when the user submits.</p></details>

`python`

<pre v-pre><code>from prefab_ui.actions import SetState, ShowToast&#10;from prefab_ui.actions.mcp import CallTool&#10;from prefab_ui.app import PrefabApp&#10;from prefab_ui.components import (&#10;    Badge, Button, Column, ForEach, Form, Heading,&#10;    Input, Row, Separator, Text,&#10;)&#10;from prefab_ui.rx import RESULT&#10;from fastmcp import FastMCP, FastMCPApp&#10;&#10;app = FastMCPApp("Notes")&#10;notes_db: list[dict] = []&#10;&#10;&#10;@app.tool()&#10;def add_note(title: str, body: str) -&gt; list[dict]:&#10;    """Save a note and return all notes."""&#10;    notes_db.append({"title": title, "body": body})&#10;    return list(notes_db)&#10;&#10;&#10;@app.ui()&#10;def notes_app() -&gt; PrefabApp:&#10;    """Open the notes app."""&#10;    with Column(gap=6, css_class="p-6") as view:&#10;        Heading("Notes")&#10;&#10;        with ForEach("notes") as note:&#10;            with Row(gap=2, align="center"):&#10;                Text(note.title, css_class="font-semibold")&#10;                Badge(note.body)&#10;&#10;        Separator()&#10;&#10;        with Form(&#10;            on_submit=CallTool(&#10;                "add_note",&#10;                on_success=[&#10;                    SetState("notes", RESULT),&#10;                    ShowToast("Note saved!", variant="success"),&#10;                ],&#10;                on_error=ShowToast("Failed to save", variant="error"),&#10;            )&#10;        ):&#10;            Input(name="title", label="Title", required=True)&#10;            Input(name="body", label="Body", required=True)&#10;            Button("Add Note")&#10;&#10;    return PrefabApp(view=view, state={"notes": list(notes_db)})&#10;&#10;&#10;mcp = FastMCP("Notes Server", providers=[app])</code></pre>

<p v-pre>有了一位尊重应用知名度的主持人，模型看到了一个工具： <code>notes_app</code> . 称它打开UI。 当用户提交表单时， <code>CallTool("add_note")</code> 火，服务器保存注释，返回更新的列表， <code>SetState("notes", RESULT)</code> 将该列表写回状态。 <code>ForEach("notes")</code> 复授记。 <code>add_note</code> 模型的工具列表中省略了。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>With a host that honors app visibility, the model sees one tool: <code>notes_app</code>. Calling it opens the UI. When the user submits the form, <code>CallTool("add_note")</code> fires, the server saves the note, returns the updated list, and <code>SetState("notes", RESULT)</code> writes that list back into state. <code>ForEach("notes")</code> re-renders. <code>add_note</code> is omitted from the model's tool list.</p></details>

## 为什么不只是 `@mcp.tool(app=True)` ?

<p v-pre>问得好 任何交互式工具都可以称为服务器工具——没有任何东西阻止你将 <code>CallTool("add_note")</code> 放入常规 <code>@mcp.tool(app=True)</code> . 其效一两工具。 应用程序一成长，事情就变得更难了：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A fair question. Any Interactive Tool can call a server tool — there's nothing stopping you from putting <code>CallTool("add_note")</code> inside a regular <code>@mcp.tool(app=True)</code>. It works for one or two tools. Things get harder once the app grows:</p></details>

[交互式工具](/mcp/fastmcp/apps/prefab)

<p v-pre>- 模型应该看到哪些工具，哪些工具是只使用UI的?</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Which tools should the model see, and which are UI-only?</p></details>

<p v-pre>- 发生什么了? <code>CallTool("add_note")</code> 当你在命名空间上载此服务器时，工具就会变成 <code>notes_add_note</code> ?</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- What happens to <code>CallTool("add_note")</code> when you mount this server under a namespace and the tool becomes <code>notes_add_note</code>?</p></details>

<p v-pre>-你怎么在编曲服务器时保持所有线程正确?</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- How do you keep it all wired correctly as you compose servers?</p></details>

<p v-pre><code>FastMCPApp</code> 拥有这些担忧。 入口点注册为模式可见，后端工具注册为仅UI，主机根据这些声明采取行动，决定模式所看到的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>FastMCPApp</code> owns these concerns. Entry points register as model-visible, backend tools register as UI-only, and hosts act on those declarations to decide what the model sees.</p></details>

<p v-pre>App工具可见度不是安全边界。 后端工具仍可通过直接 MCP 客户端的客户端了解自己名字的请求调用，但需接受服务器的认证和授权检查。 使用授权和服务器侧验证来执行访问和批准要求;可见度元数据只宣布预定受众。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>App tool visibility is not a security boundary. Backend tools remain callable through direct MCP requests by clients that know their names, subject to the server's authentication and authorization checks. Use authorization and server-side validation to enforce access and approval requirements; visibility metadata only declares the intended audience.</p></details>

[授权](/mcp/fastmcp/servers/authorization) · [自定义 HTML 应用](/mcp/fastmcp/apps/low-level)

<p v-pre>组成按序列处理。 a <code>FastMCPApp</code> , FastMCP 解决了每个 <code>CallTool</code> 的引用，按名称或函数，到UI到达主机时实际称为的任意工具。 将服务器挂载在命名空间和按钮调用下 <code>notes_add_note</code> ;在前面设置一个网关，并调用网关列表中的任何内容。 重现无法打破它。 架构网页涵盖了该决议的运作方式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Composition is handled at serialization. Inside a <code>FastMCPApp</code>, FastMCP resolves every <code>CallTool</code> reference, by name or by function, to whatever that tool is actually called when the UI reaches the host. Mount the server under a namespace and the button calls <code>notes_add_note</code>; put a gateway in front and it calls whatever the gateway lists. Renaming cannot break it. The architecture page covers how that resolution works.</p></details>

[应用架构](/mcp/fastmcp/apps/architecture)

<p v-pre>与此相关的一条规则：应用程序名称必须是服务器内唯一一个。 编译同一应用程序两次打破其UI——两本 <code>FastMCPApp("notes")</code> 无论你挂在何种命名空间下，都无法区分，因此 FastMCP 拒绝绑定而不是选一个。 其服务内容的命名应用程序： <code>FastMCPApp("notes-acme")</code> 和 <code>FastMCPApp("notes-globex")</code> . 建筑页面解释了身份为何这样工作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The one rule that comes with this: an app name must be unique within a server. Composing the same app twice breaks its UI — two copies of <code>FastMCPApp("notes")</code> are indistinguishable no matter what namespaces you mount them under, so FastMCP declines to bind rather than picking one. Name apps for what they serve: <code>FastMCPApp("notes-acme")</code> and <code>FastMCPApp("notes-globex")</code>. The architecture page explains why identity works this way.</p></details>

[应用架构](/mcp/fastmcp/apps/architecture)

<p v-pre>本页的其余部分依次覆盖每段。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The rest of this page covers each piece in turn.</p></details>

## `@app.ui()` — 切入点

<p v-pre>入口是模型所看到的。 他们返回一个 <code>PrefabApp</code> ，默认为 <code>visibility=["model"]</code> ，要求主机将它们列入LLM工具列表，并拒绝UI给他们的调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Entry points are what the model sees. They return a <code>PrefabApp</code> and default to <code>visibility=["model"]</code>, asking hosts to include them in the LLM tool list and reject calls to them from the UI.</p></details>

`python`

<pre v-pre><code>@app.ui()&#10;def dashboard() -&gt; PrefabApp:&#10;    """The model calls this to open the dashboard."""&#10;    with Column(gap=4, css_class="p-6") as view:&#10;        Heading("Dashboard")&#10;        ...&#10;    return PrefabApp(view=view)</code></pre>

<p v-pre><code>@app.ui()</code> 接受 <code>name</code> , <code>description</code> , <code>title</code> , <code>tags</code> , <code>icons</code> , <code>annotations</code> , <code>auth</code> , <code>timeout</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>@app.ui()</code> accepts <code>name</code>, <code>description</code>, <code>title</code>, <code>tags</code>, <code>icons</code>, <code>annotations</code>, <code>auth</code>, and <code>timeout</code>.</p></details>

## `@app.tool()` — 后端工具

<p v-pre>后端工具做工作。 默认情况下，他们宣布 <code>visibility=["app"]</code> ，要求主机将其暴露在UI上，并从模型的工具列表中省略。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Backend tools do the work. By default they declare <code>visibility=["app"]</code>, asking hosts to expose them to the UI and omit them from the model's tool list.</p></details>

`python`

<pre v-pre><code>@app.tool()&#10;def save_contact(name: str, email: str) -&gt; list[dict]:&#10;    """Save a contact and return the updated list."""&#10;    db.append({"name": name, "email": email})&#10;    return list(db)</code></pre>

<p v-pre>如果要一个既由模型又由UI调用的工具，请通过 <code>model=True</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you want a tool callable by both the model and the UI, pass <code>model=True</code>:</p></details>

`python`

<pre v-pre><code>@app.tool(model=True)&#10;def list_contacts() -&gt; list[dict]:&#10;    """Both the model and the UI can call this."""&#10;    return list(db)</code></pre>

<p v-pre>后端工具支持 <code>name</code> , <code>description</code> , <code>auth</code> ，和 <code>timeout</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Backend tools support <code>name</code>, <code>description</code>, <code>auth</code>, and <code>timeout</code>.</p></details>

<p v-pre>App工具名匹配 <code>__&lt;12 lowercase hex&gt;_&lt;name&gt;</code> (例如， <code>__abcdef012345_save</code> )被保留给生成的工具地址。 <code>@app.tool()</code> , <code>@app.ui()</code> , <code>app.add_tool()</code> 在注册时用 <code>ValueError</code> 表示拒绝这种模式。 允许使用其他包含双下划线的名称，例如 <code>__save</code> 或 <code>save__contact</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>App tool names matching <code>__&lt;12 lowercase hex&gt;_&lt;name&gt;</code> (for example, <code>__abcdef012345_save</code>) are reserved for generated tool addresses. <code>@app.tool()</code>, <code>@app.ui()</code>, and <code>app.add_tool()</code> reject that pattern with a <code>ValueError</code> at registration. Other names containing double underscores, such as <code>__save</code> or <code>save__contact</code>, are allowed.</p></details>

## `CallTool` — UI – 后端

<p v-pre><code>CallTool</code> 即UI如何引用后端工具。 将工具的名称或函数本身传递;在 a <code>FastMCPApp</code> 内，当 UI 序列化时，两者都解析到工具当前地址：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>CallTool</code> is how the UI invokes a backend tool. Pass the tool's name or the function itself; inside a <code>FastMCPApp</code>, both resolve to the tool's current address when the UI is serialized:</p></details>

`python`

<pre v-pre><code>from prefab_ui.actions.mcp import CallTool&#10;&#10;CallTool("save_contact", arguments={"name": "Alice", "email": "alice@example.com"})&#10;&#10;# Or pass the function itself&#10;CallTool(save_contact, arguments={...})</code></pre>

<p v-pre>参数可以引用状态 <code>Rx</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Arguments can reference state with <code>Rx</code>:</p></details>

`python`

<pre v-pre><code>from prefab_ui.rx import STATE&#10;&#10;CallTool("search", arguments={"query": STATE.search_term})</code></pre>

### 处理结果

<p v-pre>服务器调用是自动调用。 使用 <code>on_success</code> 和 <code>on_error</code> 回调：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Server calls are async. Use <code>on_success</code> and <code>on_error</code> callbacks:</p></details>

`python`

<pre v-pre><code>from prefab_ui.actions import SetState, ShowToast&#10;from prefab_ui.rx import RESULT&#10;&#10;CallTool(&#10;    "save_contact",&#10;    on_success=[&#10;        SetState("contacts", RESULT),&#10;        ShowToast("Saved!", variant="success"),&#10;    ],&#10;    on_error=ShowToast("Something went wrong", variant="error"),&#10;)</code></pre>

<p v-pre><code>RESULT</code> 是对工具的返回值的反应性参考，可于内部 <code>on_success</code> . <code>ERROR</code> (发自 <code>prefab_ui.rx</code> )是内部的对应 <code>on_error</code> . 回调可以是单动作或列表;它们执行时会按顺序和在错误时的短路执行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>RESULT</code> is a reactive reference to the tool's return value, available inside <code>on_success</code>. <code>ERROR</code> (from <code>prefab_ui.rx</code>) is the counterpart inside <code>on_error</code>. Callbacks can be a single action or a list; they execute in order and short-circuit on error.</p></details>

### `result_key` 简写

<p v-pre>当一个工具的返回值应该替换状态密钥时，使用 <code>result_key</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When a tool's return value should replace a state key, use <code>result_key</code>:</p></details>

`python`

<pre v-pre><code>CallTool("list_contacts", result_key="contacts")&#10;&#10;# same as:&#10;CallTool("list_contacts", on_success=SetState("contacts", RESULT))</code></pre>

## 行动

<p v-pre><code>CallTool</code> 是多个动作之一。 动作附加到处理器上，如 <code>on_click</code> , <code>on_submit</code> , <code>on_change</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>CallTool</code> is one of several actions. Actions attach to handlers like <code>on_click</code>, <code>on_submit</code>, and <code>on_change</code>.</p></details>

<p v-pre>客户端动作在浏览器中立即运行，没有服务器的往返：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Client-side actions run instantly in the browser, no server round-trip:</p></details>

`python`

<pre v-pre><code>from prefab_ui.actions import SetState, ToggleState, AppendState, PopState, ShowToast&#10;&#10;SetState("count", 42)&#10;ToggleState("expanded")&#10;AppendState("items", {"name": "New Item"})&#10;PopState("items", 0)&#10;ShowToast("Done!", variant="success")</code></pre>

<p v-pre>将列表传递给链条动作：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Pass a list to chain actions:</p></details>

`python`

<pre v-pre><code>Button(&#10;    "Reset",&#10;    on_click=[&#10;        SetState("query", ""),&#10;        SetState("results", []),&#10;        ShowToast("Cleared"),&#10;    ],&#10;)</code></pre>

### 装入状态

<p v-pre>常见模式：在调用飞行时，关闭按钮并显示旋转器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A common pattern: disable a button and show a spinner while a call is in flight.</p></details>

`python`

<pre v-pre><code>from prefab_ui.rx import Rx&#10;&#10;saving = Rx("saving")&#10;&#10;Button(&#10;    saving.then("Saving...", "Save"),&#10;    disabled=saving,&#10;    on_click=[&#10;        SetState("saving", True),&#10;        CallTool(&#10;            "save_data",&#10;            on_success=[&#10;                SetState("saving", False),&#10;                SetState("result", RESULT),&#10;                ShowToast("Saved!", variant="success"),&#10;            ],&#10;            on_error=[&#10;                SetState("saving", False),&#10;                ShowToast("Failed", variant="error"),&#10;            ],&#10;        ),&#10;    ],&#10;)&#10;&#10;# PrefabApp(view=view, state={"saving": False, ...})</code></pre>

## 表单

<p v-pre>表格收集输入并将其提交到工具中。 提交时，命名输入值成为工具的参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Forms collect input and submit it to a tool. When submitted, named input values become the tool's arguments.</p></details>

### 手工表格

`python`

<pre v-pre><code>from prefab_ui.components import Form, Input, Select, SelectOption, Textarea, Button&#10;&#10;with Form(&#10;    on_submit=CallTool(&#10;        "create_ticket",&#10;        on_success=ShowToast("Ticket created!", variant="success"),&#10;    )&#10;):&#10;    Input(name="title", label="Title", required=True)&#10;    with Select(name="priority", label="Priority"):&#10;        SelectOption("Low", value="low")&#10;        SelectOption("Medium", value="medium")&#10;        SelectOption("High", value="high")&#10;    Textarea(name="description", label="Description")&#10;    Button("Create Ticket")</code></pre>

<p v-pre>提交时， <code>CallTool</code> 收到 <code>&#123;"title": ..., "priority": ..., "description": ...&#125;</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>On submit, <code>CallTool</code> receives <code>&#123;"title": ..., "priority": ..., "description": ...&#125;</code>.</p></details>

### Pydantic 型号的表单

<p v-pre>对于结构化输入， <code>Form.from_model()</code> 生成整个形式——输入，标签，验证：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For structured input, <code>Form.from_model()</code> generates the whole form — inputs, labels, validation:</p></details>

`python`

<pre v-pre><code>from typing import Literal&#10;from pydantic import BaseModel, Field&#10;&#10;class BugReport(BaseModel):&#10;    title: str = Field(title="Bug Title")&#10;    severity: Literal["low", "medium", "high", "critical"] = Field(&#10;        title="Severity", default="medium"&#10;    )&#10;    description: str = Field(title="Description")&#10;&#10;&#10;@app.ui()&#10;def report_bug() -&gt; PrefabApp:&#10;    with Column(gap=4, css_class="p-6") as view:&#10;        Heading("Report a Bug")&#10;        Form.from_model(&#10;            BugReport,&#10;            on_submit=CallTool(&#10;                "create_bug",&#10;                on_success=ShowToast("Bug filed!", variant="success"),&#10;            ),&#10;        )&#10;    return PrefabApp(view=view)&#10;&#10;&#10;@app.tool()&#10;def create_bug(data: BugReport) -&gt; str:&#10;    return f"Created: {data.title}"</code></pre>

<p v-pre><code>str</code> 成为文本输入， <code>Literal</code> 成为选择， <code>bool</code> 成为复选框。 字段标题和缺省都得到尊重。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>str</code> becomes a text input, <code>Literal</code> becomes a select, <code>bool</code> becomes a checkbox. Field titles and defaults are respected.</p></details>

## 组成和名称间隔

<p v-pre><code>FastMCPApp</code> 存在的原因——以及你为什么把它从一个平原上挑出来 <code>@mcp.tool(app=True)</code> ，这个平原上称为其他工具——就是组成安全。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The reason <code>FastMCPApp</code> exists — and why you'd pick it over a plain <code>@mcp.tool(app=True)</code> that calls other tools — is composition safety.</p></details>

<p v-pre>当您在命名空间下挂载服务器时，工具名称会获得前缀：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When you mount a server under a namespace, tool names get prefixed:</p></details>

`python`

<pre v-pre><code>platform = FastMCP("Platform")&#10;platform.mount(contacts_server, namespace="contacts")&#10;&#10;# "save_contact" becomes "contacts_save_contact"</code></pre>

<p v-pre>在平原 <code>@mcp.tool(app=True)</code> , <code>CallTool("save_contact")</code> 现在指向一个已经不存在的工具。 a <code>FastMCPApp</code> 内部，同一调用由app的身份处理，并在出道时重写到 <code>contacts_save_contact</code> ，因此该应用无论是独立还是挂载，都同样有效。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In a plain <code>@mcp.tool(app=True)</code>, <code>CallTool("save_contact")</code> would now point at a tool that no longer exists. Inside a <code>FastMCPApp</code>, the same call is addressed by the app's identity and rewritten to <code>contacts_save_contact</code> on the way out, so the app works the same whether standalone or mounted.</p></details>

### 正在挂载

<p v-pre><code>FastMCPApp</code> 是提供商。 添加到服务器中，并带有 <code>providers=</code> 或 <code>add_provider</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>FastMCPApp</code> is a Provider. Add it to a server with <code>providers=</code> or <code>add_provider</code>:</p></details>

`python`

<pre v-pre><code>mcp = FastMCP("Platform", providers=[app])&#10;&#10;# or&#10;mcp = FastMCP("Platform")&#10;mcp.add_provider(app)</code></pre>

<p v-pre>多个应用程序可以在一个服务器上共存，但后端工具名称必须在所有服务器上独有。 如果同一服务器上有两个应用程序，每个应用程序注册一个名为 <code>save</code> 的工具，服务器只列出一个 <code>save</code> 工具，并用该名称调用只到达注册的应用程序先。 给每个后端工具一个其应用程序的特定名称：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Multiple apps can coexist on one server, but backend tool names must be unique across all of them. If two apps on the same server each register a tool named <code>save</code>, the server lists only one <code>save</code> tool and calls by that name reach only the app registered first. Give each backend tool a name specific to its app:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP, FastMCPApp&#10;&#10;contacts_app = FastMCPApp("Contacts")&#10;inventory_app = FastMCPApp("Inventory")&#10;&#10;&#10;@contacts_app.tool()&#10;def save_contact(name: str, email: str) -&gt; dict:&#10;    return {"name": name, "email": email}&#10;&#10;&#10;@inventory_app.tool()&#10;def save_item(sku: str, quantity: int) -&gt; dict:&#10;    return {"sku": sku, "quantity": quantity}&#10;&#10;&#10;mcp = FastMCP("Platform", providers=[contacts_app, inventory_app])</code></pre>

### 独立运行

<p v-pre>对于开发， <code>FastMCPApp</code> 有一个 <code>run()</code> 快捷键，将自己包在临时的 <code>FastMCP</code> 服务器中：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For development, <code>FastMCPApp</code> has a <code>run()</code> shortcut that wraps itself in a temporary <code>FastMCP</code> server:</p></details>

`python`

<pre v-pre><code>app = FastMCPApp("Contacts")&#10;# ... register tools ...&#10;&#10;if __name__ == "__main__":&#10;    app.run()</code></pre>

## 一个完整的示例：联系人管理器

<p v-pre>这使得一切——入口，后端工具， Pydantic 形式，手动形式，状态，动作，以及多能见度——都聚集在一起。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This brings everything together — entry point, backend tools, Pydantic form, manual form, state, actions, and multi-visibility.</p></details>

`python expandable`

<pre v-pre><code>from __future__ import annotations&#10;&#10;from typing import Literal&#10;&#10;from prefab_ui.actions import SetState, ShowToast&#10;from prefab_ui.actions.mcp import CallTool&#10;from prefab_ui.app import PrefabApp&#10;from prefab_ui.components import (&#10;    Badge, Button, Column, ForEach, Form,&#10;    Heading, Input, Muted, Row, Separator, Text,&#10;)&#10;from prefab_ui.rx import RESULT, Rx&#10;from pydantic import BaseModel, Field&#10;from fastmcp import FastMCP, FastMCPApp&#10;&#10;contacts_db: list[dict] = [&#10;    {"name": "Arthur Dent", "email": "arthur@earth.com", "category": "Customer"},&#10;    {"name": "Ford Prefect", "email": "ford@betelgeuse.org", "category": "Partner"},&#10;]&#10;&#10;&#10;class ContactModel(BaseModel):&#10;    name: str = Field(title="Full Name", min_length=1)&#10;    email: str = Field(title="Email")&#10;    category: Literal["Customer", "Vendor", "Partner", "Other"] = "Other"&#10;&#10;&#10;app = FastMCPApp("Contacts")&#10;&#10;&#10;@app.tool()&#10;def save_contact(data: ContactModel) -&gt; list[dict]:&#10;    """Save a new contact and return the updated list."""&#10;    contacts_db.append(data.model_dump())&#10;    return list(contacts_db)&#10;&#10;&#10;@app.tool()&#10;def search_contacts(query: str) -&gt; list[dict]:&#10;    """Filter contacts by name or email."""&#10;    q = query.lower()&#10;    return [&#10;        c for c in contacts_db&#10;        if q in c["name"].lower() or q in c["email"].lower()&#10;    ]&#10;&#10;&#10;@app.tool(model=True)&#10;def list_contacts() -&gt; list[dict]:&#10;    """Return all contacts. Visible to both the model and the UI."""&#10;    return list(contacts_db)&#10;&#10;&#10;@app.ui()&#10;def contact_manager() -&gt; PrefabApp:&#10;    """Open the contact manager."""&#10;    with Column(gap=6, css_class="p-6") as view:&#10;        Heading("Contacts")&#10;&#10;        with ForEach("contacts") as contact:&#10;            with Row(gap=2, align="center"):&#10;                Text(contact.name, css_class="font-medium")&#10;                Muted(contact.email)&#10;                Badge(contact.category)&#10;&#10;        Separator()&#10;&#10;        Heading("Add Contact", level=3)&#10;        Form.from_model(&#10;            ContactModel,&#10;            on_submit=CallTool(&#10;                "save_contact",&#10;                on_success=[&#10;                    SetState("contacts", RESULT),&#10;                    ShowToast("Contact saved!", variant="success"),&#10;                ],&#10;                on_error=ShowToast("Failed to save", variant="error"),&#10;            ),&#10;        )&#10;&#10;        Separator()&#10;&#10;        Heading("Search", level=3)&#10;        with Form(&#10;            on_submit=CallTool(&#10;                "search_contacts",&#10;                arguments={"query": Rx("query")},&#10;                on_success=SetState("contacts", RESULT),&#10;            )&#10;        ):&#10;            Input(name="query", placeholder="Search by name or email...")&#10;            Button("Search")&#10;&#10;    return PrefabApp(view=view, state={"contacts": list(contacts_db)})&#10;&#10;&#10;mcp = FastMCP("Contacts Server", providers=[app])&#10;&#10;if __name__ == "__main__":&#10;    mcp.run()</code></pre>

<p v-pre>也可作为运行服务器在 <code>examples/apps/contacts/contacts_server.py</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Also available as a runnable server at <code>examples/apps/contacts/contacts_server.py</code>.</p></details>

## 下一步

<p v-pre>- 互动工具——组成部分：图表、表格、仪表板、反应状态</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Interactive Tools — the building blocks: charts, tables, dashboards, reactive state</p></details>

[交互式工具](/mcp/fastmcp/apps/prefab)

<p v-pre>- 例子——完整的工作服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Examples — complete working servers</p></details>

[应用示例](/mcp/fastmcp/apps/examples)

<p v-pre>- 开发——在当地预览和测试应用工具</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Development — preview and test app tools locally</p></details>

[开发应用](/mcp/fastmcp/apps/development)

<p v-pre>- 预发UI文件——完整部分参考</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Prefab UI docs — full component reference</p></details>

[Prefab UI docs](https://prefab.prefect.io)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
