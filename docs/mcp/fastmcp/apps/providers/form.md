---
title: "表单输入"
editLink: false
prev: false
next: false
outline: 2
---

# 表单输入

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/apps/providers/form.mdx) · [中文站对照](https://fastmcp.cn/apps/providers/form)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>通过 Pydantic 模型从用户收集结构化数据</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Collect structured data from users via Pydantic models</p></details>

**引入版本**　3.2.0

<p v-pre><code>FormInput</code> 从 Pydantic 模型生成一个验证的形态。 用户填写，提交材料在返回前会对照模型进行验证。 结构化的诱导无法产生幻觉</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>FormInput</code> generates a validated form from a Pydantic model. The user fills it out, and the submission is validated against the model before being returned. Structured elicitation that can't be hallucinated.</p></details>

![FastMCP 示例](/fastmcp-images/apps/images/app-form.png)

`python`

<pre v-pre><code>from typing import Literal&#10;&#10;from pydantic import BaseModel, Field&#10;from fastmcp import FastMCP&#10;from fastmcp.apps.form import FormInput&#10;&#10;class BugReport(BaseModel):&#10;    title: str = Field(description="Brief summary")&#10;    severity: Literal["low", "medium", "high", "critical"]&#10;    description: str = Field(&#10;        description="Detailed description",&#10;        json_schema_extra={"ui": {"type": "textarea"}},&#10;    )&#10;&#10;mcp = FastMCP("My Server")&#10;mcp.add_provider(FormInput(model=BugReport))</code></pre>

<p v-pre>登记了两种工具：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This registers two tools:</p></details>

<table v-pre><tbody><tr><th>工具</th><th>可见度</th><th>用途</th></tr><tr><td><code>collect_bugreport</code></td><td>型号</td><td>打开窗体UI</td></tr><tr><td><code>submit_form</code></td><td>仅应用</td><td>验证和处理划界案</td></tr></tbody></table>

<p v-pre>工具名称来源于模型类名称，小写： <code>collect_&#123;modelname&#125;</code> . 因此 <code>BugReport</code> 成为 <code>collect_bugreport</code> , <code>ShippingAddress</code> 成为 <code>collect_shippingaddress</code> . 需要时使用 <code>tool_name</code> 来覆盖。 LLM以即时解释的方式调用它需要什么，用户得到一个与模型匹配的字段的表单。 LLM还可以通过 <code>title</code> 和 <code>submit_text</code> 来覆盖卡片标题和按钮标签，以及 <code>default</code> ，这是部分字段值的指令，它预填表格，供用户确认或编辑。 <code>default</code> 需要 <code>prefab-ui&gt;=0.19.1</code> ，在旧版本上被忽略。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The tool name is derived from the model class name, lowercased: <code>collect_&#123;modelname&#125;</code>. So <code>BugReport</code> becomes <code>collect_bugreport</code>, <code>ShippingAddress</code> becomes <code>collect_shippingaddress</code>. Use <code>tool_name</code> to override if needed. The LLM calls it with a prompt explaining what it needs, and the user gets a form with fields matching the model. The LLM can also pass <code>title</code> and <code>submit_text</code> to override the card heading and button label, and <code>default</code>, a partial dict of field values that pre-fills the form for the user to confirm or edit. <code>default</code> requires <code>prefab-ui&gt;=0.19.1</code> and is ignored on older versions.</p></details>

## 实地测绘

<p v-pre><code>FormInput</code> 使用 Prefab 的 <code>Form.from_model()</code> ，它绘制 Pydantic 类型以组成组件：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>FormInput</code> uses Prefab's <code>Form.from_model()</code>, which maps Pydantic types to form components:</p></details>

<table v-pre><tbody><tr><th>Python 类型</th><th>窗体组件</th></tr><tr><td><code>str</code></td><td>文本输入</td></tr><tr><td><code>int</code>, <code>float</code></td><td>数字输入</td></tr><tr><td><code>bool</code></td><td>复选框</td></tr><tr><td><code>datetime.date</code></td><td>摘枣者</td></tr><tr><td><code>Literal[...]</code></td><td>选择下拉</td></tr><tr><td><code>SecretStr</code></td><td>密码输入</td></tr></tbody></table>

<p v-pre>使用 <code>Field()</code> 元数据来控制标签( <code>title</code> )，占位符( <code>description</code> )，以及验证( <code>min_length</code> , <code>max_length</code> , <code>ge</code> , <code>le</code> . 使用 <code>json_schema_extra=&#123;"ui": &#123;"type": "textarea"&#125;&#125;</code> 用于多行文本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use <code>Field()</code> metadata to control labels (<code>title</code>), placeholders (<code>description</code>), and validation (<code>min_length</code>, <code>max_length</code>, <code>ge</code>, <code>le</code>). Use <code>json_schema_extra=&#123;"ui": &#123;"type": "textarea"&#125;&#125;</code> for multiline text.</p></details>

## 回电

<p v-pre>默认情况下，验证过的模型会作为JSON返回。 提供一个 <code>on_submit</code> 回调处理数据服务器侧：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default, the validated model is returned as JSON. Provide an <code>on_submit</code> callback to process the data server-side:</p></details>

`python`

<pre v-pre><code>from pydantic import BaseModel&#10;from fastmcp import FastMCP&#10;from fastmcp.apps.form import FormInput&#10;&#10;class BugReport(BaseModel):&#10;    title: str&#10;    description: str&#10;&#10;reports: list[BugReport] = []&#10;&#10;def save_report(report: BugReport) -&gt; str:&#10;    reports.append(report)&#10;    return f"Bug #{len(reports)} filed: {report.title}"&#10;&#10;mcp = FastMCP("My Server")&#10;mcp.add_provider(FormInput(model=BugReport, on_submit=save_report))</code></pre>

<p v-pre>回调器收到一个经验证的模型实例，并返回一个成为 <code>submit_form</code> 回调结果的字符串。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The callback receives a validated model instance and returns a string that becomes the result of the <code>submit_form</code> call.</p></details>

## 配置

`python`

<pre v-pre><code>FormInput(&#10;    model=BugReport,             # Required: the Pydantic model&#10;    name="BugTracker",           # App name (default: model name)&#10;    title="File a Bug",          # Card heading (default: model name)&#10;    tool_name="file_bug",        # Tool name (default: collect_{model})&#10;    submit_text="Submit Report", # Button label (default: "Submit")&#10;    on_submit=save_report,       # Optional callback&#10;    send_message=True,           # Push result as a chat message&#10;)</code></pre>

<p v-pre>Set <code>send_message=True</code> 通过 <code>SendMessage</code> 将结果推回对话，触发LLM的下一个转弯。 没有它，结果只到UI的形式，它显示"屈服",LLM不见提交。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Set <code>send_message=True</code> to push the result back into the conversation via <code>SendMessage</code>, triggering the LLM's next turn. Without it, the result goes only to the form UI, which shows "Submitted.", and the LLM does not see the submission.</p></details>

## 多种形式

<p v-pre>为不同的模型添加多个提供者——每个都获得自己的工具：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add multiple providers for different models — each gets its own tool:</p></details>

`python`

<pre v-pre><code>from pydantic import BaseModel&#10;from fastmcp import FastMCP&#10;from fastmcp.apps.form import FormInput&#10;&#10;class ShippingAddress(BaseModel):&#10;    street: str&#10;    city: str&#10;&#10;class BugReport(BaseModel):&#10;    title: str&#10;    description: str&#10;&#10;class ContactInfo(BaseModel):&#10;    name: str&#10;    email: str&#10;&#10;mcp = FastMCP(&#10;    "My Server",&#10;    providers=[&#10;        FormInput(model=ShippingAddress),&#10;        FormInput(model=BugReport),&#10;        FormInput(model=ContactInfo),&#10;    ],&#10;)</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
