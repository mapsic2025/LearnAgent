---
title: "fastmcp.cli.deploy.authentication"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.cli.deploy.authentication

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-cli-deploy-authentication.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-cli-deploy-authentication)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>地平线设备授权工作流程。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Horizon device authorization workflow.</p></details>

## 函数

### `poll_device_authorization`

`python`

<pre v-pre><code>poll_device_authorization(client: HorizonClient, authorization: DeviceAuthorization) -&gt; SecretStr</code></pre>

<p v-pre>在服务器间隔时进行投票，直到设备请求完成。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Poll at the server interval until the device request completes.</p></details>

### `authorize_device`

`python`

<pre v-pre><code>authorize_device(client: HorizonClient) -&gt; SecretStr</code></pre>

<p v-pre>创建、 提交并完成 Horizon 设备授权。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create, present, and complete a Horizon device authorization.</p></details>

## 类

### `DeviceAuthorizationError`

<p v-pre>设备授权未完成。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Device authorization did not complete.</p></details>

### `DeviceAuthorizationDeniedError`

<p v-pre>用户拒绝了设备授权请求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The user denied the device authorization request.</p></details>

### `DeviceAuthorizationExpiredError`

<p v-pre>设备授权请求过期。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The device authorization request expired.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
