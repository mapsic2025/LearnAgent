---
title: "fastmcp.cli.cimd"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.cli.cimd

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-cli-cimd.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-cli-cimd)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>CIMD( 计算机ID元数据文档) CLI 命令。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>CIMD (Client ID Metadata Document) CLI commands.</p></details>

## 函数

### `create_command`

`python`

<pre v-pre><code>create_command() -&gt; None</code></pre>

<p v-pre>生成一个CIMD文件用于托管。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Generate a CIMD document for hosting.</p></details>

<p v-pre>创建客户端ID元数据文档，您可以在 HTTPS URL 中主机。 您所主机的 URL 成为您的客户端_ id。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a Client ID Metadata Document that you can host at an HTTPS URL. The URL where you host this document becomes your client_id.</p></details>

<p v-pre>创建文档后，将其托管在 HTTPS URL 上，并附带非根路径，例如： https://myapp.example.com/oauth/client.json</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>After creating the document, host it at an HTTPS URL with a non-root path, for example: https://myapp.example.com/oauth/client.json</p></details>

### `validate_command`

`python`

<pre v-pre><code>validate_command(url: Annotated[str, cyclopts.Parameter(help='URL of the CIMD document to validate')]) -&gt; None</code></pre>

<p v-pre>验证主机CIMD文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Validate a hosted CIMD document.</p></details>

<p v-pre>从给定的 URL 获取文档并验证：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Fetches the document from the given URL and validates:</p></details>

<p v-pre>- URL是有效的 CIMD URL(HTTPS，非根路)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- URL is valid CIMD URL (HTTPS, non-root path)</p></details>

<p v-pre>- 文档是有效的JSON</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Document is valid JSON</p></details>

<p v-pre>- 符合CIMD计划的文件</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Document conforms to CIMD schema</p></details>

<p v-pre>- 文档中的客户端_ID与 URL 匹配</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- client_id in document matches the URL</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
