---
title: "fastmcp.cli.deploy.configuration"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.cli.deploy.configuration

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-cli-deploy-configuration.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-cli-deploy-configuration)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>FastMCP CLI全球非秘密配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Global non-secret configuration for the FastMCP CLI.</p></details>

## 类

### `HorizonConfiguration`

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `validate_api_origin`

`python`

<pre v-pre><code>validate_api_origin(cls, value: str) -&gt; str</code></pre>

### `ConfigurationStore`

<p v-pre>坚持地平线API起源，没有组织状态。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Persist the Horizon API origin without organization state.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `load`

`python`

<pre v-pre><code>load(self) -&gt; HorizonConfiguration</code></pre>

#### `save`

`python`

<pre v-pre><code>save(self, configuration: HorizonConfiguration) -&gt; None</code></pre>

#### `set_api_origin`

`python`

<pre v-pre><code>set_api_origin(self, api_origin: str) -&gt; HorizonConfiguration</code></pre>

<p v-pre>在来源改变之前设定来源和清晰的证书。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Set the origin and clear credentials before an origin change.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
