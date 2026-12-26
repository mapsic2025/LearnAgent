import{_ as t}from"./chunks/app-form.C57otZTt.js";import{_ as o,o as d,c as a,a2 as r}from"./chunks/framework.B3-UceDD.js";const f=JSON.parse('{"title":"表单输入","description":"","frontmatter":{"title":"表单输入","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/apps/providers/form.md","filePath":"mcp/fastmcp/apps/providers/form.md"}'),s={name:"mcp/fastmcp/apps/providers/form.md"};function c(n,e,p,i,m,l){return d(),a("div",null,[...e[0]||(e[0]=[r('<h1 id="表单输入" tabindex="-1">表单输入 <a class="header-anchor" href="#表单输入" aria-label="Permalink to &quot;表单输入&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/apps/providers/form.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/apps/providers/form" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>通过 Pydantic 模型从用户收集结构化数据</p><details class="mcp-en"><summary>英文对照</summary><p>Collect structured data from users via Pydantic models</p></details><p><strong>引入版本</strong>　3.2.0</p><p><code>FormInput</code> 从 Pydantic 模型生成一个验证的形态。 用户填写，提交材料在返回前会对照模型进行验证。 结构化的诱导无法产生幻觉</p><details class="mcp-en"><summary>英文对照</summary><p><code>FormInput</code> generates a validated form from a Pydantic model. The user fills it out, and the submission is validated against the model before being returned. Structured elicitation that can&#39;t be hallucinated.</p></details><p><img src="'+t+`" alt="FastMCP 示例"></p><p><code>python</code></p><pre><code>from typing import Literal

from pydantic import BaseModel, Field
from fastmcp import FastMCP
from fastmcp.apps.form import FormInput

class BugReport(BaseModel):
    title: str = Field(description=&quot;Brief summary&quot;)
    severity: Literal[&quot;low&quot;, &quot;medium&quot;, &quot;high&quot;, &quot;critical&quot;]
    description: str = Field(
        description=&quot;Detailed description&quot;,
        json_schema_extra={&quot;ui&quot;: {&quot;type&quot;: &quot;textarea&quot;}},
    )

mcp = FastMCP(&quot;My Server&quot;)
mcp.add_provider(FormInput(model=BugReport))</code></pre><p>登记了两种工具：</p><details class="mcp-en"><summary>英文对照</summary><p>This registers two tools:</p></details><table><tbody><tr><th>工具</th><th>可见度</th><th>用途</th></tr><tr><td><code>collect_bugreport</code></td><td>型号</td><td>打开窗体UI</td></tr><tr><td><code>submit_form</code></td><td>仅应用</td><td>验证和处理划界案</td></tr></tbody></table><p>工具名称来源于模型类名称，小写： <code>collect_{modelname}</code> . 因此 <code>BugReport</code> 成为 <code>collect_bugreport</code> , <code>ShippingAddress</code> 成为 <code>collect_shippingaddress</code> . 需要时使用 <code>tool_name</code> 来覆盖。 LLM以即时解释的方式调用它需要什么，用户得到一个与模型匹配的字段的表单。 LLM还可以通过 <code>title</code> 和 <code>submit_text</code> 来覆盖卡片标题和按钮标签，以及 <code>default</code> ，这是部分字段值的指令，它预填表格，供用户确认或编辑。 <code>default</code> 需要 <code>prefab-ui&gt;=0.19.1</code> ，在旧版本上被忽略。</p><details class="mcp-en"><summary>英文对照</summary><p>The tool name is derived from the model class name, lowercased: <code>collect_{modelname}</code>. So <code>BugReport</code> becomes <code>collect_bugreport</code>, <code>ShippingAddress</code> becomes <code>collect_shippingaddress</code>. Use <code>tool_name</code> to override if needed. The LLM calls it with a prompt explaining what it needs, and the user gets a form with fields matching the model. The LLM can also pass <code>title</code> and <code>submit_text</code> to override the card heading and button label, and <code>default</code>, a partial dict of field values that pre-fills the form for the user to confirm or edit. <code>default</code> requires <code>prefab-ui&gt;=0.19.1</code> and is ignored on older versions.</p></details><h2 id="实地测绘" tabindex="-1">实地测绘 <a class="header-anchor" href="#实地测绘" aria-label="Permalink to &quot;实地测绘&quot;">​</a></h2><p><code>FormInput</code> 使用 Prefab 的 <code>Form.from_model()</code> ，它绘制 Pydantic 类型以组成组件：</p><details class="mcp-en"><summary>英文对照</summary><p><code>FormInput</code> uses Prefab&#39;s <code>Form.from_model()</code>, which maps Pydantic types to form components:</p></details><table><tbody><tr><th>Python 类型</th><th>窗体组件</th></tr><tr><td><code>str</code></td><td>文本输入</td></tr><tr><td><code>int</code>, <code>float</code></td><td>数字输入</td></tr><tr><td><code>bool</code></td><td>复选框</td></tr><tr><td><code>datetime.date</code></td><td>摘枣者</td></tr><tr><td><code>Literal[...]</code></td><td>选择下拉</td></tr><tr><td><code>SecretStr</code></td><td>密码输入</td></tr></tbody></table><p>使用 <code>Field()</code> 元数据来控制标签( <code>title</code> )，占位符( <code>description</code> )，以及验证( <code>min_length</code> , <code>max_length</code> , <code>ge</code> , <code>le</code> . 使用 <code>json_schema_extra={&quot;ui&quot;: {&quot;type&quot;: &quot;textarea&quot;}}</code> 用于多行文本。</p><details class="mcp-en"><summary>英文对照</summary><p>Use <code>Field()</code> metadata to control labels (<code>title</code>), placeholders (<code>description</code>), and validation (<code>min_length</code>, <code>max_length</code>, <code>ge</code>, <code>le</code>). Use <code>json_schema_extra={&quot;ui&quot;: {&quot;type&quot;: &quot;textarea&quot;}}</code> for multiline text.</p></details><h2 id="回电" tabindex="-1">回电 <a class="header-anchor" href="#回电" aria-label="Permalink to &quot;回电&quot;">​</a></h2><p>默认情况下，验证过的模型会作为JSON返回。 提供一个 <code>on_submit</code> 回调处理数据服务器侧：</p><details class="mcp-en"><summary>英文对照</summary><p>By default, the validated model is returned as JSON. Provide an <code>on_submit</code> callback to process the data server-side:</p></details><p><code>python</code></p><pre><code>from pydantic import BaseModel
from fastmcp import FastMCP
from fastmcp.apps.form import FormInput

class BugReport(BaseModel):
    title: str
    description: str

reports: list[BugReport] = []

def save_report(report: BugReport) -&gt; str:
    reports.append(report)
    return f&quot;Bug #{len(reports)} filed: {report.title}&quot;

mcp = FastMCP(&quot;My Server&quot;)
mcp.add_provider(FormInput(model=BugReport, on_submit=save_report))</code></pre><p>回调器收到一个经验证的模型实例，并返回一个成为 <code>submit_form</code> 回调结果的字符串。</p><details class="mcp-en"><summary>英文对照</summary><p>The callback receives a validated model instance and returns a string that becomes the result of the <code>submit_form</code> call.</p></details><h2 id="配置" tabindex="-1">配置 <a class="header-anchor" href="#配置" aria-label="Permalink to &quot;配置&quot;">​</a></h2><p><code>python</code></p><pre><code>FormInput(
    model=BugReport,             # Required: the Pydantic model
    name=&quot;BugTracker&quot;,           # App name (default: model name)
    title=&quot;File a Bug&quot;,          # Card heading (default: model name)
    tool_name=&quot;file_bug&quot;,        # Tool name (default: collect_{model})
    submit_text=&quot;Submit Report&quot;, # Button label (default: &quot;Submit&quot;)
    on_submit=save_report,       # Optional callback
    send_message=True,           # Push result as a chat message
)</code></pre><p>Set <code>send_message=True</code> 通过 <code>SendMessage</code> 将结果推回对话，触发LLM的下一个转弯。 没有它，结果只到UI的形式，它显示&quot;屈服&quot;,LLM不见提交。</p><details class="mcp-en"><summary>英文对照</summary><p>Set <code>send_message=True</code> to push the result back into the conversation via <code>SendMessage</code>, triggering the LLM&#39;s next turn. Without it, the result goes only to the form UI, which shows &quot;Submitted.&quot;, and the LLM does not see the submission.</p></details><h2 id="多种形式" tabindex="-1">多种形式 <a class="header-anchor" href="#多种形式" aria-label="Permalink to &quot;多种形式&quot;">​</a></h2><p>为不同的模型添加多个提供者——每个都获得自己的工具：</p><details class="mcp-en"><summary>英文对照</summary><p>Add multiple providers for different models — each gets its own tool:</p></details><p><code>python</code></p><pre><code>from pydantic import BaseModel
from fastmcp import FastMCP
from fastmcp.apps.form import FormInput

class ShippingAddress(BaseModel):
    street: str
    city: str

class BugReport(BaseModel):
    title: str
    description: str

class ContactInfo(BaseModel):
    name: str
    email: str

mcp = FastMCP(
    &quot;My Server&quot;,
    providers=[
        FormInput(model=ShippingAddress),
        FormInput(model=BugReport),
        FormInput(model=ContactInfo),
    ],
)</code></pre><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,41)])])}const g=o(s,[["render",c]]);export{f as __pageData,g as default};
