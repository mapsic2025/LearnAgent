---
title: "fastmcp.server.auth.providers.huggingface"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.auth.providers.huggingface

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-auth-providers-huggingface.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-auth-providers-huggingface)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>拥抱面部 OAuth 提供商为 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Hugging Face OAuth provider for FastMCP.</p></details>

## 类

### `HuggingFaceTokenVerifier`

<p v-pre>拖曳面孔的托肯验证器 OAuth 访问符。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Token verifier for Hugging Face OAuth access tokens.</p></details>

<p v-pre>hugging Face OAuth 访问符是不透明的，因此通过调用Hugging Face的用户info端点来进行验证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Hugging Face OAuth access tokens are opaque, so validation is performed by calling Hugging Face's userinfo endpoint.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `verify_token`

`python`

<pre v-pre><code>verify_token(self, token: str) -&gt; AccessToken | None</code></pre>

<p v-pre>使用用户info endpoint验证一个 Hugging Face OAuth 令牌。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Verify a Hugging Face OAuth token using the userinfo endpoint.</p></details>

### `HuggingFaceProvider`

<p v-pre>完成 Hugging Face OAuth 提供商为 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Complete Hugging Face OAuth provider for FastMCP.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
