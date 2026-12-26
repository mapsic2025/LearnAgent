---
title: "fastmcp.server.auth.oauth_proxy.consent"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.auth.oauth_proxy.consent

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-auth-oauth_proxy-consent.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-auth-oauth_proxy-consent)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>OAuth 代理同意管理。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OAuth Proxy Consent Management.</p></details>

<p v-pre>本模块包含 OAuth 代理的同意管理功能。 CommondMixin类提供了处理用户同意流量，饼干管理和同意页面渲染的方法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module contains consent management functionality for the OAuth proxy. The ConsentMixin class provides methods for handling user consent flows, cookie management, and consent page rendering.</p></details>

## 类

### `ConsentMixin`

<p v-pre>Mixin类为OAuthProxy提供同意管理功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Mixin class providing consent management functionality for OAuthProxy.</p></details>

<p v-pre>混合方法包含所有与下列有关的方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This mixin contains all methods related to:</p></details>

<p v-pre>- 饼干签名和验证</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Cookie signing and verification</p></details>

<p v-pre>- 同意页渲染</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Consent page rendering</p></details>

<p v-pre>- 同意核准/拒绝处理</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Consent approval/denial handling</p></details>

<p v-pre>- 铀IR正常化，以跟踪同意情况</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- URI normalization for consent tracking</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
