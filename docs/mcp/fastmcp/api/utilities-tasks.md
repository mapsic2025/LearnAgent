---
title: "fastmcp.utilities.tasks"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.utilities.tasks

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-utilities-tasks.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-utilities-tasks)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>任务配置原始版用于 FastMCP 组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Task configuration primitives for FastMCP components.</p></details>

## 类

### `TaskMeta`

<p v-pre>任务执行请求元数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Metadata for task-augmented execution requests.</p></details>

<p v-pre>属性</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Attributes:</p></details>

<p v-pre>- <code>ttl</code> :客户端要求的TTL以毫秒计。 如果没有，请使用服务器默认值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ttl</code>: Client-requested TTL in milliseconds. If None, uses server default.</p></details>

<p v-pre>- <code>fn_key</code> : Docket 路由键。 无则从组件名称自动生成。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>fn_key</code>: Docket routing key. Auto-derived from component name if None.</p></details>

### `TaskConfig`

<p v-pre>MCP 后台任务执行的配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Configuration for MCP background task execution.</p></details>

<p v-pre>控制组件如何处理任务响应请求：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Controls how a component handles task-augmented requests:</p></details>

<p v-pre>- <code>forbidden</code> :组件不支持任务执行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>forbidden</code>: Component does not support task execution.</p></details>

<p v-pre>- <code>optional</code> :组件支持同步执行和任务执行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>optional</code>: Component supports both synchronous and task execution.</p></details>

<p v-pre>- <code>required</code> :组件需要任务执行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>required</code>: Component requires task execution.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `from_bool`

`python`

<pre v-pre><code>from_bool(cls, value: bool) -&gt; TaskConfig</code></pre>

<p v-pre>将布尔任务旗转换为任务配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Convert a boolean task flag to a TaskConfig.</p></details>

#### `supports_tasks`

`python`

<pre v-pre><code>supports_tasks(self) -&gt; bool</code></pre>

<p v-pre>检查此组件是否支持任务执行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Check if this component supports task execution.</p></details>

#### `validate_function`

`python`

<pre v-pre><code>validate_function(self, fn: Callable[..., Any], name: str) -&gt; None</code></pre>

<p v-pre>验证一个函数是否与此任务配置兼容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Validate that a function is compatible with this task config.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
