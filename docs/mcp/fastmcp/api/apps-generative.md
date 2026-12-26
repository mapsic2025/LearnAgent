---
title: "fastmcp.apps.generative"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.apps.generative

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-apps-generative.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-apps-generative)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>GenerativeUI——一个添加LLM生成的UI能力的提供商。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>GenerativeUI — a Provider that adds LLM-generated UI capabilities.</p></details>

<p v-pre>注册来自 <code>prefab_ui.generative</code> 的工具和资源，这样一个LLM就可以写入Prefab Python 代码，在沙盒中执行，并通过流式交互UI来渲染结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Registers tools and resources from <code>prefab_ui.generative</code> so that an LLM can write Prefab Python code, execute it in a sandbox, and render the result as a streaming interactive UI.</p></details>

<p v-pre>要求 <code>fastmcp[apps]</code> (预发-ui).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Requires <code>fastmcp[apps]</code> (prefab-ui).</p></details>

<p v-pre>用法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Usage::</p></details>

<p v-pre>从 fastmcp 导入 FastMCP 从 fastmcp.apps.generative 导入 GenerativeUI</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>from fastmcp import FastMCP from fastmcp.apps.generative import GenerativeUI</p></details>

<p v-pre>mcp = FastMCP ("我的服务器")mcp.add_ professor(GenerativeUI ()) 互联网档案馆的存檔，存档日期2013-09-02.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>mcp = FastMCP("My Server") mcp.add_provider(GenerativeUI())</p></details>

## 类

### `GenerativeUI`

<p v-pre>一个给服务器添加基因UI能力的提供方。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A Provider that adds generative UI capabilities to a server.</p></details>

<p v-pre>登记册：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Registers:</p></details>

<p v-pre>- A <code>generate_ui</code> 接受Prefab Python 代码的工具，在 Pyodide 沙盒中执行，并返回已渲染的PrefabApp. 支持流经 <code>ontoolinputpartial</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A <code>generate_ui</code> tool that accepts Prefab Python code, executes it in a Pyodide sandbox, and returns the rendered PrefabApp. Supports streaming via <code>ontoolinputpartial</code>.</p></details>

<p v-pre>-一个搜索Prefab组件库的工具 <code>components</code> 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A <code>components</code> tool that searches the Prefab component library.</p></details>

<p v-pre>- 用于Pyodide CDN访问的基因制造器资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The generative renderer resource with CSP for Pyodide CDN access.</p></details>

<p v-pre>示例：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example::</p></details>

<p v-pre>从 fastmcp 导入 FastMCP 从 fastmcp.apps.generative 导入 GenerativeUI</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>from fastmcp import FastMCP from fastmcp.apps.generative import GenerativeUI</p></details>

<p v-pre>mcp = FastMCP ("我的服务器")mcp.add_ professor(GenerativeUI ()) 互联网档案馆的存檔，存档日期2013-09-02.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>mcp = FastMCP("My Server") mcp.add_provider(GenerativeUI())</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `lifespan`

`python`

<pre v-pre><code>lifespan(self) -&gt; AsyncGenerator[None, None]</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
