---
title: "fastmcp.utilities.mcp_server_config.v1.sources.filesystem"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.utilities.mcp_server_config.v1.sources.filesystem

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-utilities-mcp_server_config-v1-sources-filesystem.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-utilities-mcp_server_config-v1-sources-filesystem)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>festmcp.utilities.mcp_server_config.v1. sources.filesystem模块的API参考。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>API reference for the fastmcp.utilities.mcp_server_config.v1.sources.filesystem module.</p></details>

## 类

### `FileSystemSource`

<p v-pre>本地 Python 文件的源代码。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Source for local Python files.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `parse_path_with_object`

`python`

<pre v-pre><code>parse_path_with_object(cls, v: str) -&gt; str</code></pre>

<p v-pre>解析路径：对象语法并提取对象名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Parse path:object syntax and extract the object name.</p></details>

<p v-pre>这个验证器在模型创建之前运行，让我们在模型边界处理"file.py:object"语法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This validator runs before the model is created, allowing us to handle the "file.py:object" syntax at the model boundary.</p></details>

#### `load_server`

`python`

<pre v-pre><code>load_server(self) -&gt; Any</code></pre>

<p v-pre>从文件系统装入服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Load server from filesystem.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
