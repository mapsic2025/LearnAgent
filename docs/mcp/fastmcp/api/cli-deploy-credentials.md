---
title: "fastmcp.cli.deploy.credentials"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.cli.deploy.credentials

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-cli-deploy-credentials.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-cli-deploy-credentials)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>限制地平线证书存储和分辨率。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Restricted Horizon credential storage and resolution.</p></details>

## 函数

### `resolve_credential`

`python`

<pre v-pre><code>resolve_credential(store: CredentialStore) -&gt; ResolvedCredential</code></pre>

<p v-pre>解析环境，存储，然后是交互式的证书。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resolve environment, stored, then interactive credentials.</p></details>

### `revoke_and_clear_credential`

`python`

<pre v-pre><code>revoke_and_clear_credential(client: HorizonClient, store: CredentialStore) -&gt; None</code></pre>

<p v-pre>尝试远程吊销并总是删除存储的证书。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Attempt remote revocation and always remove the stored credential.</p></details>

## 类

### `AuthenticationRequiredError`

<p v-pre>没有交互授权，无法获取 Horizon证书。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>No Horizon credential is available without interactive authorization.</p></details>

### `AuthState`

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `require_nonempty_api_key`

`python`

<pre v-pre><code>require_nonempty_api_key(cls, value: SecretStr) -&gt; SecretStr</code></pre>

### `ResolvedCredential`

### `CredentialStore`

<p v-pre>坚持主动个人 Horizon API 键。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Persist the active personal Horizon API key.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `load`

`python`

<pre v-pre><code>load(self) -&gt; SecretStr | None</code></pre>

#### `save`

`python`

<pre v-pre><code>save(self, api_key: SecretStr | str) -&gt; None</code></pre>

#### `save_for_origin`

`python`

<pre v-pre><code>save_for_origin(self, api_key: SecretStr | str) -&gt; None</code></pre>

<p v-pre>仅在发行的 Horizon 源源源源码激活时保存一个密钥。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Save a key only while its issuing Horizon origin is active.</p></details>

#### `clear_if_matches`

`python`

<pre v-pre><code>clear_if_matches(self, api_key: SecretStr | str) -&gt; None</code></pre>

<p v-pre>仅在其地平线源和值活动时清除密钥。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Clear a key only while its Horizon origin and value are active.</p></details>

#### `clear`

`python`

<pre v-pre><code>clear(self) -&gt; None</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
