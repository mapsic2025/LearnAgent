---
title: "fastmcp.server.transforms.search.regex"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.transforms.search.regex

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-transforms-search-regex.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-transforms-search-regex)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>基于 Regex 的搜索变换。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Regex-based search transform.</p></details>

## 类

### `RegexSearchTransform`

<p v-pre>使用 regex 模式匹配的搜索转换。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Search transform using regex pattern matching.</p></details>

<p v-pre>工具与它们的名称，描述，和参数信息匹配，使用 Pydantic 的rust regex引擎，并配对大小写不敏感。 前后的查找和回溯参考不支持。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tools are matched against their name, description, and parameter information using Pydantic's Rust regex engine with case-insensitive matching. Lookarounds and backreferences are not supported.</p></details>

<p v-pre>搜索在大约一秒钟后停止，然后返回迄今发现的火柴，因此一个昂贵的模式不能长期地拖住工作进程。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A search stops after about a second and returns the matches found so far, so a costly pattern cannot hold the worker for long.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
