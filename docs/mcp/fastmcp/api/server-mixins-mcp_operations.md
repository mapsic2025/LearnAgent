---
title: "fastmcp.server.mixins.mcp_operations"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.mixins.mcp_operations

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-mixins-mcp_operations.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-mixins-mcp_operations)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>MCP 协议处理器设置和 FastMCP 服务器的线条格式处理器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>MCP protocol handler setup and wire-format handlers for FastMCP Server.</p></details>

## 类

### `MCPOperationsMixin`

<p v-pre>Mixin提供 MCP 协议处理器设置和线条格式处理器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Mixin providing MCP protocol handler setup and wire-format handlers.</p></details>

<p v-pre>手提箱通过 <code>add_request_handler(method, params_type, handler)</code> 在低级SDK服务器上注册。 每个适配器都取 <code>(ctx: ServerRequestContext, params)</code> 并返回裸体SDK结果模型(没有 <code>ServerResult</code> 包装——SDK v2 跑者将结果本身序列化).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Handlers are registered via <code>add_request_handler(method, params_type, handler)</code> on the low-level SDK server. Each adapter takes <code>(ctx: ServerRequestContext, params)</code> and returns the bare SDK result model (no <code>ServerResult</code> wrapping — the SDK v2 runner serializes the result itself).</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
