---
title: "fastmcp.apps.form"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.apps.form

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-apps-form.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-apps-form)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>FormInput——收集用户结构化输入的提供者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FormInput — a Provider that collects structured input from the user.</p></details>

<p v-pre>定义一个 Pydantic 模型用于您需要的数据， <code>FormInput</code> 生成一个窗体UI. 用户填写，提交书被验证，一个可选的回调处理结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Define a Pydantic model for the data you need, and <code>FormInput</code> generates a form UI. The user fills it out, the submission is validated, and an optional callback processes the result.</p></details>

<p v-pre>要求 <code>fastmcp[apps]</code> (预发-ui).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Requires <code>fastmcp[apps]</code> (prefab-ui).</p></details>

<p v-pre>用法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Usage::</p></details>

<p v-pre>从 pydantic 导入 BaseModel从 fastmcp 导入 FastMCP 从 fastmcp.apps.form 导入格式输入</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>from pydantic import BaseModel from fastmcp import FastMCP from fastmcp.apps.form import FormInput</p></details>

<p v-pre>类航运地址(BaseModel):街道：str市：str州：strzip_code:str</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>class ShippingAddress(BaseModel): street: str city: str state: str zip_code: str</p></details>

<p v-pre>mcp = FastMCP ("我的服务器")mcp.add_ professor(FormInput(型号=ShiptingAddress)) 互联网档案馆的存檔，存档日期2013-09-02.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>mcp = FastMCP("My Server") mcp.add_provider(FormInput(model=ShippingAddress))</p></details>

## 类

### `FormInput`

<p v-pre>一种通过 Pydantic 模型收集结构化输入的提供者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A Provider that collects structured input via a Pydantic model.</p></details>

<p v-pre>定义您需要的数据的模型， <code>FormInput</code> 使用 <code>Form.from_model()</code> 生成一个表单。 字段类型，标签，描述，和验证都来源于模型。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Define a model for the data you need, and <code>FormInput</code> generates a form from it using <code>Form.from_model()</code>. Field types, labels, descriptions, and validation are all derived from the model.</p></details>

<p v-pre>可选地提供 <code>on_submit</code> 回调处理验证数据。 回调接收到一个模型实例，并返回一个可以返回LLM的字符串。 没有回调，验证过的JSON直接发送。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Optionally provide an <code>on_submit</code> callback to process the validated data. The callback receives a model instance and returns a string that goes back to the LLM. Without a callback, the validated JSON is sent directly.</p></details>

<p v-pre>示例：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example::</p></details>

<p v-pre>从 pydantic 导入 BaseModel从 fastmcp 导入 FastMCP 从 fastmcp.apps.form 导入格式输入</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>from pydantic import BaseModel from fastmcp import FastMCP from fastmcp.apps.form import FormInput</p></details>

<p v-pre>类联系人( BaseModel): 名称：st 电子邮件：str</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>class Contact(BaseModel): name: str email: str</p></details>

<p v-pre>mcp = FastMCP ("我的服务器")mcp.add_ professor(FormInput(型号=联系))</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>mcp = FastMCP("My Server") mcp.add_provider(FormInput(model=Contact))</p></details>

<p v-pre>以回话：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>With a callback::</p></details>

<p v-pre>def 保存_ contact( 联系人：联系人) -&gt; str: db. interact( 联系人。model_dump()) return f" Saved &#123; contact.name&#125;"</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>def save_contact(contact: Contact) -&gt; str: db.insert(contact.model_dump()) return f"Saved &#123;contact.name&#125;"</p></details>

<p v-pre>mcp.add_提供方(FormInput(模型=联系，在_提交=save_接触)上)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>mcp.add_provider(FormInput(model=Contact, on_submit=save_contact))</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
