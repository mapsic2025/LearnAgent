---
title: "fastmcp.apps.file_upload"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.apps.file_upload

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-apps-file_upload.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-apps-file_upload)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>文件 Upload—一个添加拖放文件上传到任何服务器的提供者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FileUpload — a Provider that adds drag-and-drop file upload to any server.</p></details>

<p v-pre>让用户通过交互的UI直接上传文件到服务器，绕过LLM上下文窗口的全部。 LLM之后可以通过模型可见工具读取并处理上传的文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Lets users upload files directly to the server through an interactive UI, bypassing the LLM context window entirely. The LLM can then read and work with uploaded files through model-visible tools.</p></details>

<p v-pre>要求 <code>fastmcp[apps]</code> (预发-ui).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Requires <code>fastmcp[apps]</code> (prefab-ui).</p></details>

<p v-pre>用法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Usage::</p></details>

<p v-pre>从 fastmcp 导入 FastMCP 从 fastmcp.apps.files_upload 导入文件 Upload</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>from fastmcp import FastMCP from fastmcp.apps.file_upload import FileUpload</p></details>

<p v-pre>mcp = FastMCP ("我的服务器")mcp.add_ professor(FileUpload ()) 互联网档案馆的存檔，存档日期2014-09-02.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>mcp = FastMCP("My Server") mcp.add_provider(FileUpload())</p></details>

<p v-pre>对于自定义持久性，覆盖存储方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For custom persistence, override the storage methods::</p></details>

<p v-pre>S3Upload(文件): def on_store( 自己，文件，ctx):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>class S3Upload(FileUpload): def on_store(self, files, ctx):</p></details>

<p v-pre>...</p>

<p v-pre>列表中的 def(自，ctx):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>def on_list(self, ctx):</p></details>

<p v-pre>...</p>

<p v-pre>读取时的 def(自，名称，ctx):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>def on_read(self, name, ctx):</p></details>

<p v-pre>...</p>

## 类

### `FileUpload`

<p v-pre>一个向服务器添加文件上传能力的提供者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A Provider that adds file upload capabilities to a server.</p></details>

<p v-pre>注册一个拖放UI工具，一个后端存储工具，以及用于上传文件的可模式可见工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Registers a drag-and-drop UI tool, a backend storage tool, and model-visible tools for listing and reading uploaded files.</p></details>

<p v-pre>文件被范围化为 MCP 会话，默认存储在内存中。 设定 <code>max_total_size</code> 以限制所有范围的文件解码字节，或 <code>file_ttl_seconds</code> 上传后按年龄过期的文件。 两者都默认为无。 过期的文件在存储操作时被移除，没有定时器。 这些选项适用于默认的内存存储方法。 覆盖 <code>on_store</code> , <code>on_list</code> ，以及 <code>on_read</code> 自定义持久性(filesystem, S3, database, etc.). 每一种方法都接收到当前 <code>Context</code> ，给予访问会话ID，认证符，以及请求元数据进行分区和授权。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Files are scoped by MCP session and stored in memory by default. Set <code>max_total_size</code> to limit decoded file bytes across all scopes or <code>file_ttl_seconds</code> to expire files by age since upload. Both default to None. Expired files are removed on storage operations, without a timer. These options apply to the default in-memory storage methods. Override <code>on_store</code>, <code>on_list</code>, and <code>on_read</code> for custom persistence (filesystem, S3, database, etc.). Each method receives the current <code>Context</code>, giving access to session ID, auth tokens, and request metadata for partitioning and authorization.</p></details>

<p v-pre>会话范围：默认存储在握手时代连接上将文件隔离到 MCP 会话。 MCP 2026-07-28 连接没有会话，因此文件被范围化到认证用户，或者由服务器进程在 stdio 上共享。 未认证 2026-07-28 HTTP请求没有客户端身份，因此默认存储拒绝。 在无状态的HTTP模式中，每个请求都会创建一个新的会话，因此文件不会在请求之间持续。 对于无状态部署，将存储方法替换为从认证上下文中稳定标识符：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Session scoping: The default storage isolates files by MCP session on handshake-era connections. MCP 2026-07-28 connections have no session, so files are scoped to the authenticated user instead, or shared by the server process on stdio. Unauthenticated 2026-07-28 HTTP requests carry no client identity, so the default storage rejects them. In stateless HTTP mode, each request creates a new session, so files won't persist across requests. For stateless deployments, override the storage methods to partition by a stable identifier from the auth context::</p></details>

<p v-pre>类用户扫描加载( FileUpload): def on_store( self，文件，ctx): user_id = ctx. access_token ["sub"]...</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>class UserScopedUpload(FileUpload): def on_store(self, files, ctx): user_id = ctx.access_token["sub"] ...</p></details>

<p v-pre>示例：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example::</p></details>

<p v-pre>从 fastmcp 导入 FastMCP 从 fastmcp.apps.files_upload 导入文件 Upload</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>from fastmcp import FastMCP from fastmcp.apps.file_upload import FileUpload</p></details>

<p v-pre>mcp = FastMCP ("我的服务器")mcp.add_ professor(FileUpload ()) 互联网档案馆的存檔，存档日期2014-09-02.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>mcp = FastMCP("My Server") mcp.add_provider(FileUpload())</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `on_store`

`python`

<pre v-pre><code>on_store(self, files: list[dict[str, Any]], ctx: Context) -&gt; list[dict[str, Any]]</code></pre>

<p v-pre>存储上传的文件并返回摘要。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Store uploaded files and return summaries.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>files</code> :文件dicts列表，每个列表有 <code>name</code> , <code>size</code> , <code>type</code> ，以及 <code>data</code> (base64-encoded内容).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>files</code>: List of file dicts, each with <code>name</code>, <code>size</code>, <code>type</code>, and <code>data</code> (base64-encoded content).</p></details>

<p v-pre>- <code>ctx</code> :当前请求上下文。 用于会话ID，认证符号，或分区所需的任何元数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ctx</code>: The current request context. Use for session ID, auth tokens, or any metadata needed for partitioning.</p></details>

<p v-pre>取代此方法用于自定义持久性。 默认执行存储文件在内存中，范围为 <code>_get_scope_key(ctx)</code> . 备选 <code>max_total_size</code> 适用于每个范围的文件解码字节。 当最后内容超过限额时，包括替换在内，整批货物被拒绝。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Override this method for custom persistence. The default implementation stores files in memory, scoped by <code>_get_scope_key(ctx)</code>. The optional <code>max_total_size</code> applies to decoded file bytes across every scope. An entire batch is rejected when its final contents would exceed the limit, including replacements.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-文件摘要目录( <code>name</code> , <code>type</code> , <code>size</code> ),</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- List of file summary dicts (<code>name</code>, <code>type</code>, <code>size</code>,</p></details>

<p v-pre>- <code>size_display</code>, <code>uploaded_at</code>).</p>

#### `on_list`

`python`

<pre v-pre><code>on_list(self, ctx: Context) -&gt; list[dict[str, Any]]</code></pre>

<p v-pre>列出所有存储的文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List all stored files.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>ctx</code> :当前请求上下文。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ctx</code>: The current request context.</p></details>

<p v-pre>取代此方法用于自定义持久性。 默认执行从当前范围返回文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Override this method for custom persistence. The default implementation returns files from the current scope.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-文件摘要目录</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- List of file summary dicts.</p></details>

#### `on_read`

`python`

<pre v-pre><code>on_read(self, name: str, ctx: Context) -&gt; dict[str, Any]</code></pre>

<p v-pre>以名称读取文件内容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Read a file's contents by name.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>name</code> :要读的文件名。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: The filename to read.</p></details>

<p v-pre>- <code>ctx</code> :当前请求上下文。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ctx</code>: The current request context.</p></details>

<p v-pre>取代此方法用于自定义持久性。 默认执行从当前范围内存储处读取。 文本文件从基数64解码;二进制文件返回一个短数基数64预览。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Override this method for custom persistence. The default implementation reads from the current scope's in-memory store. Text files are decoded from base64; binary files return a truncated base64 preview.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 与文件元数据和 <code>content</code> (文本) 或</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Dict with file metadata and <code>content</code> (text) or</p></details>

<p v-pre>- <code>content_base64</code> (二进制预览).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>content_base64</code> (binary preview).</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>ValueError</code> :如果文件找不到。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ValueError</code>: If the file is not found.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
