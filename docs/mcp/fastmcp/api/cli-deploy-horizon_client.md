---
title: "fastmcp.cli.deploy.horizon_client"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.cli.deploy.horizon_client

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-cli-deploy-horizon_client.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-cli-deploy-horizon_client)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>为地平线控制平面打入的HTTP客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Typed HTTP client for the Horizon control plane.</p></details>

## 函数

### `normalize_api_origin`

`python`

<pre v-pre><code>normalize_api_origin(value: str) -&gt; str</code></pre>

<p v-pre>验证和规范 Horizon API 源头。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Validate and normalize a Horizon API origin.</p></details>

## 类

### `HorizonError`

<p v-pre>一个安全 Horizon 客户端错误。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A safe Horizon client error.</p></details>

### `HorizonUnavailableError`

<p v-pre>无法达到 Horizon API。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The Horizon API could not be reached.</p></details>

### `HorizonUnauthorizedError`

<p v-pre>地平线证书被拒绝。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The Horizon credential was rejected.</p></details>

### `HorizonResponseError`

<p v-pre>地平线返回了意外的响应。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Horizon returned an unexpected response.</p></details>

### `DeviceAuthorization`

### `DeviceAccessToken`

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `require_nonempty_access_token`

`python`

<pre v-pre><code>require_nonempty_access_token(cls, value: SecretStr) -&gt; SecretStr</code></pre>

### `HorizonUser`

### `HorizonOrganization`

### `DeviceMetadata`

### `DeviceTokenPoll`

### `HorizonClient`

<p v-pre>调用 FastMCP CLI认证所使用的地平线路线。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Call the Horizon routes used by FastMCP CLI authentication.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `aclose`

`python`

<pre v-pre><code>aclose(self) -&gt; None</code></pre>

#### `create_device_authorization`

`python`

<pre v-pre><code>create_device_authorization(self, metadata: DeviceMetadata | None = None) -&gt; DeviceAuthorization</code></pre>

#### `exchange_device_authorization`

`python`

<pre v-pre><code>exchange_device_authorization(self, device_code: str) -&gt; DeviceTokenPoll</code></pre>

#### `get_current_user`

`python`

<pre v-pre><code>get_current_user(self) -&gt; HorizonUser</code></pre>

#### `list_organizations`

`python`

<pre v-pre><code>list_organizations(self) -&gt; tuple[HorizonOrganization, ...]</code></pre>

#### `revoke_current_api_key`

`python`

<pre v-pre><code>revoke_current_api_key(self) -&gt; None</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
