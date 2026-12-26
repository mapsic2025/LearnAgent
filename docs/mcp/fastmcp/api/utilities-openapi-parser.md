---
title: "fastmcp.utilities.openapi.parser"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.utilities.openapi.parser

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-utilities-openapi-parser.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-utilities-openapi-parser)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>OpenAPI 解析转换 OpenAPI 的字符谱到 HTTPROUTE 对象的逻辑。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OpenAPI parsing logic for converting OpenAPI specs to HTTPRoute objects.</p></details>

## 函数

### `parse_openapi_to_http_routes`

`python`

<pre v-pre><code>parse_openapi_to_http_routes(openapi_dict: dict[str, Any]) -&gt; list[HTTPRoute]</code></pre>

<p v-pre>将一个 OpenAPI 的 schema 词典解为使用openapi-pydantic 库的 HTTPROUTE 对象列表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Parses an OpenAPI schema dictionary into a list of HTTPRoute objects using the openapi-pydantic library.</p></details>

<p v-pre>支持 OpenAPI 3.0x和3.1.x两个版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Supports both OpenAPI 3.0.x and 3.1.x versions.</p></details>

## 类

### `OpenAPIParser`

<p v-pre>OpenAPI 具有通用类型参数的图案统一解析器，可以同时处理3.0和3.1.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Unified parser for OpenAPI schemas with generic type parameters to handle both 3.0 and 3.1.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `parse`

`python`

<pre v-pre><code>parse(self) -&gt; list[HTTPRoute]</code></pre>

<p v-pre>分析 OpenAPI 计划进入HTTP路线。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Parse the OpenAPI schema into HTTP routes.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
