---
title: "上传文件"
editLink: false
prev: false
next: false
outline: 2
---

# 上传文件

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/apps/providers/file-upload.mdx) · [中文站对照](https://fastmcp.cn/apps/providers/file-upload)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>任何文件上传拖放 MCP 服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Drag-and-drop file upload for any MCP server</p></details>

**引入版本**　3.2.0

<p v-pre><code>FileUpload</code> 将拖放文件上传到任何服务器。 用户通过交互的UI上传文件，绕过LLM上下文窗口全部。 LLM然后可以通过模式可见工具列出和读取上传的文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>FileUpload</code> adds drag-and-drop file upload to any server. Users upload files through an interactive UI, bypassing the LLM context window entirely. The LLM can then list and read uploaded files through model-visible tools.</p></details>

![FastMCP 示例](/fastmcp-images/apps/images/app-file-upload.png)

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.apps.file_upload import FileUpload&#10;&#10;mcp = FastMCP("My Server")&#10;mcp.add_provider(FileUpload())</code></pre>

<p v-pre>登记了四种工具：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This registers four tools:</p></details>

<table v-pre><tbody><tr><th>工具</th><th>可见度</th><th>用途</th></tr><tr><td><code>file_manager</code></td><td>型号</td><td>打开拖放上传的 UI</td></tr><tr><td><code>store_files</code></td><td>仅应用</td><td>当用户点击上传时，用户用户界面已调用</td></tr><tr><td><code>list_files</code></td><td>型号</td><td>返回所有上传文件的元数据</td></tr><tr><td><code>read_file</code></td><td>型号</td><td>按名称返回文件内容</td></tr></tbody></table>

<p v-pre>LLM见 <code>file_manager</code> , <code>list_files</code> ，和 <code>read_file</code> . 它调用 <code>file_manager</code> 显示上传界面，然后使用 <code>list_files</code> 和 <code>read_file</code> 来配合任何用户上传的功能。 <code>store_files</code> 是只应用——UI直接调用，LLM从不需要知道。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The LLM sees <code>file_manager</code>, <code>list_files</code>, and <code>read_file</code>. It calls <code>file_manager</code> to show the upload interface, then uses <code>list_files</code> and <code>read_file</code> to work with whatever the user uploaded. <code>store_files</code> is app-only — the UI calls it directly and the LLM never needs to know about it.</p></details>

## 配置

`python`

<pre v-pre><code>FileUpload(&#10;    name="Files",                    # App name (used in tool routing)&#10;    max_file_size=10 * 1024 * 1024,  # 10 MB default, enforced server-side&#10;    title="File Upload",             # Heading shown in the UI&#10;    description="Drop files to...",  # Description text below the heading&#10;    drop_label="Drop files here",    # Label inside the drop zone&#10;)</code></pre>

<p v-pre><code>max_file_size</code> 限制既在UI(DropZone拒绝超大小文件)中执行，在服务器( <code>store_files</code> 工具在调用 <code>on_store</code> 前验证)上执行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>max_file_size</code> limit is enforced both in the UI (the DropZone rejects oversized files) and on the server (the <code>store_files</code> tool validates before calling <code>on_store</code>).</p></details>

### 保留记忆

<p v-pre>设定 <code>max_total_size</code> 在默认的存储中为合并解码文件字节封顶，覆盖到每个会话。 批次被完全接受或拒绝;替换文件名时使用其最终内容的大小。 此限制计算文件内容，而不是基础64编码的间接或文件元数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Set <code>max_total_size</code> to cap the combined decoded file bytes in the default in-memory store across every session. A batch is accepted in full or rejected; replacing a filename uses the size of its final contents. This limit counts file contents, rather than base64 encoding overhead or file metadata.</p></details>

<p v-pre>设定 <code>file_ttl_seconds</code> ，上传后固定的年限后过期文件。 替换文件开始一个新的过期期; 读取它不会。 当默认存储方法存储，列表或读取文件时，过期的文件会在所有范围中被删除。 清理工作在这些操作上运行，没有背景计时器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Set <code>file_ttl_seconds</code> to expire files after a fixed age since upload. Replacing a file starts a new expiry period; reading it does not. Expired files are removed across all scopes when the default storage methods store, list, or read files. Cleanup runs on these operations, without a background timer.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.apps.file_upload import FileUpload&#10;&#10;mcp = FastMCP("My Server")&#10;mcp.add_provider(FileUpload(&#10;    max_total_size=50 * 1024 * 1024,&#10;    file_ttl_seconds=3600,&#10;))</code></pre>

<p v-pre>两种选项都默认为 <code>None</code> ，为服务器进程生命周期保存文件，不设集合大小限制。 <code>max_total_size</code> 接受非负整数; <code>file_ttl_seconds</code> 接受正，限时。 这些控制适用于默认的内存方法。 如果您超过存储方法，您的执行会设定自己的保留政策。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Both options default to <code>None</code>, keeping files for the server process's lifetime without an aggregate size limit. <code>max_total_size</code> accepts a nonnegative integer; <code>file_ttl_seconds</code> accepts a positive, finite duration. These controls apply to the default in-memory methods. If you override the storage methods, your implementation sets its own retention policy.</p></details>

## 储存范围界定

<p v-pre>默认情况下，文件被存储在内存中，并被范围化到上传到它们的客户端，因此一个客户端的文件无法被另一个客户端所看到。 FastMCP 如何识别该客户端取决于所谈判的连接协议版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default, files are stored in memory and scoped to the client that uploaded them, so one client's files aren't visible to another. How FastMCP identifies that client depends on the protocol version the connection negotiated.</p></details>

<p v-pre>在握手时代的连接( <code>mode="legacy"</code> ，或一个客户端早于 MCP 2026-07-28 )上，文件被范围化为 MCP 会话ID. 与 stdio ,SSE，和状态HTTP传输一起工作，在各种请求中，会话一直持续。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>On a handshake-era connection (<code>mode="legacy"</code>, or a client that predates MCP 2026-07-28), files are scoped by MCP session ID. This works with stdio, SSE, and stateful HTTP transports, where sessions persist across requests.</p></details>

<p v-pre>MCP 2026-07-28 连接，是 FastMCP 客户端默认谈判，没有会话。 文件被标注在认证用户的身上，而使用相同的身份 <code>UserSession</code> . 没有对象的符号被设定为该访问符号，因此其文件不会结转到客户端的下一个符号。 没有认证， stdio 服务器为这一过程保留一个商店，因为一个 stdio 服务器服务于一个单一的客户端。 一个未经认证的HTTP请求在请求之间没有携带任何识别其客户端的功能，因此默认存储会以错误拒绝它，而不是在客户端之间共享文件。 添加认证到服务器，或覆盖 <code>_get_scope_key</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>MCP 2026-07-28 connections, which FastMCP clients negotiate by default, have no session. Files are scoped to the authenticated user instead, the same identity <code>UserSession</code> uses. A token with no subject is scoped to that access token, so its files do not carry over to the client's next token. Without authentication, stdio servers keep one store for the process, because a stdio server serves a single client. An unauthenticated HTTP request carries nothing that identifies its client between requests, so the default storage rejects it with an error rather than sharing files across clients. Add authentication to the server, or override <code>_get_scope_key</code>.</p></details>

[会话状态](/mcp/fastmcp/servers/sessions) · [身份认证](/mcp/fastmcp/servers/auth/authentication)

**警告**

<p v-pre>在握手时代连接到无状态的HTTP服务器时，每个请求都会创建一个带有新ID的新会话。 一个请求中存储的文件(如UI上传)对下一个请求是隐形的(如LLM调用 <code>list_files</code> ). 对于这些客户端，您必须覆盖 <code>_get_scope_key</code> 才能使用稳定的标识符，例如您认证符中的用户ID。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>On handshake-era connections to a stateless HTTP server, each request creates a new session with a new ID. Files stored during one request (e.g. the UI upload) are invisible to the next request (e.g. the LLM calling <code>list_files</code>). For these clients you must override <code>_get_scope_key</code> to use a stable identifier, such as a user ID from your auth token.</p></details>

<p v-pre>以您自己的稳定标识来对文件进行范围化，覆盖 <code>_get_scope_key</code> 。 使用认证用户对文件进行范围化，请读取来自 <code>get_access_token()</code> 的调用器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To scope files by a stable identifier of your own, override <code>_get_scope_key</code>. To scope files by authenticated user, read the caller from <code>get_access_token()</code>.</p></details>

<p v-pre>在没有键标时拒绝请求。 <code>get_access_token()</code> 在未经认证的请求下返回 <code>None</code> , <code>subject</code> 即使在有效的符上也是可选的，因为并不是每个验证者都会填充它。 回到后退状态就会把每个这样的调用者都放进一个共用的桶里这样他们就能看见对方的上传信息</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Reject the request when there is no subject to key on. <code>get_access_token()</code> returns <code>None</code> on an unauthenticated request, and <code>subject</code> is optional even on a valid token, since not every verifier populates it. Returning a fallback in either case would put every such caller in one shared bucket, so they would see each other's uploads.</p></details>

`python`

<pre v-pre><code>from fastmcp.apps.file_upload import FileUpload&#10;from fastmcp.server.dependencies import get_access_token&#10;&#10;class UserScopedUpload(FileUpload):&#10;    def _get_scope_key(self, ctx):&#10;        token = get_access_token()&#10;        if token is None or not token.subject:&#10;            raise ValueError("File scoping requires an authenticated user with a subject")&#10;        return token.subject</code></pre>

<p v-pre>如果您的提供者在不同的声称中携带用户身份，请从 <code>token.claims</code> 读取，并同样验证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your provider carries the user identity in a different claim, read it from <code>token.claims</code> and validate it the same way.</p></details>

<p v-pre>用于全流程共享存储(所有用户都参见所有文件):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For process-wide shared storage (all users see all files):</p></details>

`python`

<pre v-pre><code>from fastmcp.apps.file_upload import FileUpload&#10;&#10;class SharedUpload(FileUpload):&#10;    def _get_scope_key(self, ctx):&#10;        return "__shared__"</code></pre>

## 自定义存储

<p v-pre>默认执行存储文件，用于存储服务器进程的生命期。 对于持续存储，子类 <code>FileUpload</code> 并超越三种方法。 每个都收到当前 <code>Context</code> ，允许您访问会话ID，认证符，并请求元数据进行分区和授权。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The default implementation stores files in memory for the lifetime of the server process. For persistent storage, subclass <code>FileUpload</code> and override three methods. Each receives the current <code>Context</code>, giving you access to session IDs, auth tokens, and request metadata for partitioning and authorization.</p></details>

`python`

<pre v-pre><code>import base64&#10;&#10;import boto3&#10;&#10;from fastmcp.apps.file_upload import FileUpload&#10;from fastmcp.server.dependencies import get_access_token&#10;&#10;s3 = boto3.client("s3")&#10;&#10;class S3Upload(FileUpload):&#10;    def _get_scope_key(self, ctx):&#10;        token = get_access_token()&#10;        if token is None or not token.subject:&#10;            raise ValueError("File scoping requires an authenticated user with a subject")&#10;        return token.subject&#10;&#10;    def on_store(self, files, ctx):&#10;        user_id = self._get_scope_key(ctx)&#10;        for f in files:&#10;            s3.put_object(&#10;                Bucket="uploads",&#10;                Key=f"{user_id}/{f['name']}",&#10;                Body=base64.b64decode(f["data"]),&#10;            )&#10;        return self.on_list(ctx)&#10;&#10;    def on_list(self, ctx):&#10;        user_id = self._get_scope_key(ctx)&#10;        objects = s3.list_objects(Bucket="uploads", Prefix=f"{user_id}/")&#10;        return [&#10;            {&#10;                "name": obj["Key"].split("/", 1)[1],&#10;                "type": "application/octet-stream",&#10;                "size": obj["Size"],&#10;                "size_display": f"{obj['Size']} B",&#10;                "uploaded_at": obj["LastModified"].isoformat(),&#10;            }&#10;            for obj in objects.get("Contents", [])&#10;        ]&#10;&#10;    def on_read(self, name, ctx):&#10;        user_id = self._get_scope_key(ctx)&#10;        obj = s3.get_object(Bucket="uploads", Key=f"{user_id}/{name}")&#10;        content = obj["Body"].read()&#10;        return {&#10;            "name": name,&#10;            "size": obj["ContentLength"],&#10;            "type": obj["ContentType"],&#10;            "uploaded_at": obj["LastModified"].isoformat(),&#10;            "content": content.decode("utf-8"),&#10;        }</code></pre>

<p v-pre>每个文件dict传递给 <code>on_store</code> 包含 <code>name</code> , <code>size</code> , <code>type</code> ，以及 <code>data</code> (base64-encoded内容). <code>on_store</code> 和 <code>on_list</code> 的返回值应该是一个包含 <code>name</code> , <code>type</code> , <code>size</code> , <code>size_display</code> , <code>uploaded_at</code> 字段的简要命令列表——这些将文件列表填入UI.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each file dict passed to <code>on_store</code> contains <code>name</code>, <code>size</code>, <code>type</code>, and <code>data</code> (base64-encoded content). The return value from <code>on_store</code> and <code>on_list</code> should be a list of summary dicts with <code>name</code>, <code>type</code>, <code>size</code>, <code>size_display</code>, and <code>uploaded_at</code> fields — these populate the file list in the UI.</p></details>

<p v-pre><code>on_read</code> 返回带有文件元数据的文件命令，或者 <code>content</code> (解码文本)或者 <code>content_base64</code> (二进制文件的基数64预览).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>on_read</code> returns a dict with file metadata and either <code>content</code> (decoded text) or <code>content_base64</code> (a base64 preview for binary files).</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
