---
title: "fastmcp.settings"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.settings

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-settings.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-settings)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>用于fastmcp.sings模块的API参考。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>API reference for the fastmcp.settings module.</p></details>

## 类

### `Settings`

<p v-pre>FastMCP 设置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP settings.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `get_setting`

`python`

<pre v-pre><code>get_setting(self, attr: str) -&gt; Any</code></pre>

<p v-pre>找个环境 如果设置包含一个或多个 <code>__</code> ，则会作为嵌入式设置处理。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get a setting. If the setting contains one or more <code>__</code>, it will be treated as a nested setting.</p></details>

#### `set_setting`

`python`

<pre v-pre><code>set_setting(self, attr: str, value: Any) -&gt; None</code></pre>

<p v-pre>设定一个设定。 如果设置包含一个或多个 <code>__</code> ，则会作为嵌入式设置处理。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Set a setting. If the setting contains one or more <code>__</code>, it will be treated as a nested setting.</p></details>

#### `normalize_log_level`

`python`

<pre v-pre><code>normalize_log_level(cls, v)</code></pre>

#### `parse_disabled_session_idle_timeout`

`python`

<pre v-pre><code>parse_disabled_session_idle_timeout(cls, v)</code></pre>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
