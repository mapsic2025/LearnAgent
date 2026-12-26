---
title: "认证工具"
editLink: false
prev: false
next: false
outline: 2
---

# 认证工具

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/cli/auth.mdx) · [中文站对照](https://fastmcp.cn/cli/auth)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>创建和验证 CIMD 文档 OAuth</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create and validate CIMD documents for OAuth</p></details>

**引入版本**　3.0.0

<p v-pre>调用 <code>fastmcp auth</code> 命令帮助 CIMD( 用户ID 元数据文档) 管理—— 部分 MCP 's OAuth 认证流程。 ACIMD是您在HTTPS URL 中主机的JSON文档，用于识别您的客户端应用程序到 MCP 服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>fastmcp auth</code> commands help with CIMD (Client ID Metadata Document) management — part of MCP's OAuth authentication flow. A CIMD is a JSON document you host at an HTTPS URL to identify your client application to MCP servers.</p></details>

## 创建 CIMD 程序

<p v-pre><code>fastmcp auth cimd create</code> 生成一个 CIMD 文档：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>fastmcp auth cimd create</code> generates a CIMD document:</p></details>

`bash`

<pre v-pre><code>fastmcp auth cimd create \&#10;  --name "My App" \&#10;  --redirect-uri "http://localhost:*/callback"</code></pre>

`json`

<pre v-pre><code>{&#10;  "client_id": "https://YOUR-DOMAIN.com/path/to/client.json",&#10;  "client_name": "My App",&#10;  "redirect_uris": ["http://localhost:*/callback"],&#10;  "token_endpoint_auth_method": "none",&#10;  "grant_types": ["authorization_code"],&#10;  "response_types": ["code"]&#10;}</code></pre>

<p v-pre>默认情况下，生成的文档包括一个占位符 <code>client_id</code> . 更新后匹配您在部署前会托管文档的 URL，或者在生成文件时通过 <code>--client-id</code> 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default, the generated document includes a placeholder <code>client_id</code>. Update it to match the URL where you'll host the document before deploying, or pass <code>--client-id</code> when generating the file.</p></details>

### 选项

<table v-pre><tbody><tr><th>选项</th><th>参数</th><th>描述</th></tr><tr><td>名称</td><td><code>--name</code></td><td>Required. 人读客户名</td></tr><tr><td>重定向 URI 中</td><td><code>--redirect-uri</code>, <code>-r</code></td><td>Required. 允许重定向 URI(可重置)</td></tr><tr><td>客户身份</td><td><code>--client-id</code></td><td>将本文档主机所在的 URL; 默认为占位符</td></tr><tr><td>客户端 URI</td><td><code>--client-uri</code></td><td>客户端主页 URL</td></tr><tr><td>日志 URI</td><td><code>--logo-uri</code></td><td>客户端的标志 URL</td></tr><tr><td>适用范围</td><td><code>--scope</code></td><td>空间分隔的瞄准镜列表</td></tr><tr><td>产出</td><td><code>--output</code>, <code>-o</code></td><td>保存到文件( 默认：stdout)</td></tr><tr><td>漂亮，你这小妞</td><td><code>--pretty</code></td><td>Pretty-print JSON( 默认：真; 传 <code>--pretty=false</code> 用于压缩输出)</td></tr></tbody></table>

### 示例

`bash`

<pre v-pre><code>fastmcp auth cimd create \&#10;  --name "My Production App" \&#10;  --redirect-uri "http://localhost:*/callback" \&#10;  --redirect-uri "https://myapp.example.com/callback" \&#10;  --client-id "https://myapp.example.com/oauth/client.json" \&#10;  --client-uri "https://myapp.example.com" \&#10;  --scope "read write" \&#10;  --output client.json</code></pre>

## 验证计算机化和元数据化模型

<p v-pre><code>fastmcp auth cimd validate</code> 获取一个主机CIMD，并验证它符合规范：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>fastmcp auth cimd validate</code> fetches a hosted CIMD and verifies it conforms to the spec:</p></details>

`bash`

<pre v-pre><code>fastmcp auth cimd validate https://myapp.example.com/oauth/client.json</code></pre>

<p v-pre>验证器检查URL是否有效(HTTPS，非根路由)，文档是有效的JSON, <code>client_id</code> 与URL匹配，没有使用共享密钥认证方法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The validator checks that the URL is valid (HTTPS, non-root path), the document is valid JSON, the <code>client_id</code> matches the URL, and no shared-secret auth methods are used.</p></details>

<p v-pre>关于成功：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>On success:</p></details>

`text`

<pre v-pre><code>→ Fetching https://myapp.example.com/oauth/client.json...&#10;✓ Valid CIMD document&#10;&#10;Document details:&#10;  client_id: https://myapp.example.com/oauth/client.json&#10;  client_name: My App&#10;  token_endpoint_auth_method: none&#10;  redirect_uris:&#10;    • http://localhost:*/callback</code></pre>

<table v-pre><tbody><tr><th>选项</th><th>参数</th><th>描述</th></tr><tr><td>超时</td><td><code>--timeout</code>, <code>-t</code></td><td>HTTP 请求超时数秒( 默认为 10)</td></tr></tbody></table>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
