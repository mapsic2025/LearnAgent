---
title: "fastmcp.server.auth.providers.debug"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.auth.providers.debug

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-auth-providers-debug.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-auth-providers-debug)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>用于测试和特殊情况的调试符号验证器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Debug token verifier for testing and special cases.</p></details>

<p v-pre>这个模块提供了灵活的符号验证器，将验证结果下放给一个可调用的定制。 可用于测试，开发，或无法进行标准验证的情景(如不透视的不透明符号).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides a flexible token verifier that delegates validation to a custom callable. Useful for testing, development, or scenarios where standard verification isn't possible (like opaque tokens without introspection).</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.debug import DebugTokenVerifier&#10;&#10;# Accept all tokens (default - useful for testing)&#10;auth = DebugTokenVerifier()&#10;&#10;# Custom sync validation logic&#10;auth = DebugTokenVerifier(validate=lambda token: token.startswith("valid-"))&#10;&#10;# Custom async validation logic&#10;async def check_cache(token: str) -&gt; bool:&#10;    return await redis.exists(f"token:{token}")&#10;&#10;auth = DebugTokenVerifier(validate=check_cache)&#10;&#10;mcp = FastMCP("My Server", auth=auth)</code></pre>

## 类

### `DebugTokenVerifier`

<p v-pre>带有自定义验证逻辑的托肯验证器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Token verifier with custom validation logic.</p></details>

<p v-pre>该核查员将验证文件交给用户提供的可调用文件。 默认情况下，它接受所有非空的代币(用于测试).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This verifier delegates token validation to a user-provided callable. By default, it accepts all non-empty tokens (useful for testing).</p></details>

<p v-pre>使用大小写：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use cases:</p></details>

<p v-pre>- 测试：接受任何没有真正核实的令牌</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Testing: Accept any token without real verification</p></details>

<p v-pre>- 开发：原型的自定义验证逻辑</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Development: Custom validation logic for prototyping</p></details>

<p v-pre>-不透明标志：当您有没有内向输入终点的标志时</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Opaque tokens: When you have tokens with no introspection endpoint</p></details>

<p v-pre>这绕过标准的安全检查 只在控制环境中使用，或当您了解安全影响时使用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>WARNING: This bypasses standard security checks. Only use in controlled environments or when you understand the security implications.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `verify_token`

`python`

<pre v-pre><code>verify_token(self, token: str) -&gt; AccessToken | None</code></pre>

<p v-pre>使用自定义验证逻辑验证器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Verify token using custom validation logic.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>token</code> :用于验证的符号串</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>token</code>: The token string to validate</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-如果验证成功，AccessToken 则无其他操作</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- AccessToken if validation succeeds, None otherwise</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
