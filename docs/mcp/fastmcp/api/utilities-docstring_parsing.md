---
title: "fastmcp.utilities.docstring_parsing"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.utilities.docstring_parsing

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-utilities-docstring_parsing.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-utilities-docstring_parsing)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>从函数符号串中提取描述。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Extract descriptions from function docstrings.</p></details>

<p v-pre>使用griffelib来解析Google,NumPy，以及Sphinx风格的docstrings. 界面有意缩小——一个函数返回一个 <code>ParsedDocstring</code> ——所以可以互换执行而不用触碰调用器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Uses griffelib to parse Google, NumPy, and Sphinx-style docstrings. The interface is intentionally narrow — a single function returning a <code>ParsedDocstring</code> — so the implementation can be swapped without touching callers.</p></details>

## 函数

### `parse_docstring`

`python`

<pre v-pre><code>parse_docstring(fn: Callable[..., Any]) -&gt; ParsedDocstring</code></pre>

<p v-pre>将函数的docstring 分析成一个摘要和参数描述。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Parse a function's docstring into a summary and parameter descriptions.</p></details>

<p v-pre>Tries Google, NumPy，和Sphinx 解析器按顺序排列，使用第一个识别结构化的段(参数，返回，升起等)。 描述是第一个这样的章节之前的免费格式文本。 如果没有 parser 识别一个段落，则返回完整 docstring作为描述，没有参数描述。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tries Google, NumPy, and Sphinx parsers in order, using the first one that recognizes a structured section (parameters, returns, raises, and so on). The description is the free-form text before the first such section. If no parser recognizes a section, returns the full docstring as the description with no parameter descriptions.</p></details>

## 类

### `ParsedDocstring`

<p v-pre>提取的描述和每参数描述从一个剂量弦。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The extracted description and per-parameter descriptions from a docstring.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
