---
title: "fastmcp.utilities.auth"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.utilities.auth

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-utilities-auth.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-utilities-auth)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>认证工具助手。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Authentication utility helpers.</p></details>

## 函数

### `decode_jwt_header`

`python`

<pre v-pre><code>decode_jwt_header(token: str) -&gt; dict[str, Any]</code></pre>

<p v-pre>解码JWT头不签名验证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Decode JWT header without signature verification.</p></details>

<p v-pre>用于提取JWKS搜索的密钥ID( kid)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Useful for extracting the key ID (kid) for JWKS lookup.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>token</code> :JWT标志字符串(header.pailload.sign)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>token</code>: JWT token string (header.payload.signature)</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 解码为字典的页眉</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Decoded header as a dictionary</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>ValueError</code> :如果符号不是有效的JWT格式</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ValueError</code>: If token is not a valid JWT format</p></details>

### `decode_jwt_payload`

`python`

<pre v-pre><code>decode_jwt_payload(token: str) -&gt; dict[str, Any]</code></pre>

<p v-pre>解码JWT载荷而不进行签名验证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Decode JWT payload without signature verification.</p></details>

<p v-pre>只用于直接从信任来源收到的符号(如IDP符号终点).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use only for tokens received directly from trusted sources (e.g., IdP token endpoints).</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>token</code> :JWT标志字符串(header.pailload.sign)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>token</code>: JWT token string (header.payload.signature)</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 解码载荷作为词典</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Decoded payload as a dictionary</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>ValueError</code> :如果符号不是有效的JWT格式</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ValueError</code>: If token is not a valid JWT format</p></details>

### `parse_scopes`

`python`

<pre v-pre><code>parse_scopes(value: Any) -&gt; list[str] | None</code></pre>

<p v-pre>从环境变量或设置值分析范围。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Parse scopes from environment variables or settings values.</p></details>

<p v-pre>接受 JSON 阵列字符串，逗号或空格分隔字符串，字符串列表，或 <code>None</code> . 如果未提供值，则返回范围列表或 <code>None</code> 。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Accepts either a JSON array string, a comma- or space-separated string, a list of strings, or <code>None</code>. Returns a list of scopes or <code>None</code> if no value is provided.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
