---
title: "fastmcp.skills.extension"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.skills.extension

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-skills-extension.mdx)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>FastMCP 服务器执行 MCP 技能扩展。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP server implementation of the MCP Skills extension.</p></details>

## 类

### `SkillsExtension`

<p v-pre>通过 SEP -2640方法，公开调用者范围技术来源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Expose caller-scoped skill sources through SEP-2640 methods.</p></details>

<p v-pre>技能提供者自动注册此扩展，因此大多数服务器都从未构建过。 由于没有 <code>providers</code> ，它服务于服务器上直接注册的每一个技能源，每个 <code>ProxyProvider(..., skills=True)</code> 的后端技能，以及挂载服务器的技能，重写给母机服务于他们的URIs. 传 <code>providers</code> ，将发现限制在直接注册技能提供者的明确名单之内。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Skill providers register this extension automatically, so most servers never construct it. With no <code>providers</code>, it serves every skill source registered directly on the server, the backend skills of each <code>ProxyProvider(..., skills=True)</code>, and the skills of mounted servers, rewritten to the URIs the parent serves them at. Pass <code>providers</code> to limit discovery to an explicit list of directly registered skill providers.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `clone`

`python`

<pre v-pre><code>clone(self) -&gt; SkillsExtension</code></pre>

#### `methods`

`python`

<pre v-pre><code>methods(self) -&gt; Sequence[MethodBinding]</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
