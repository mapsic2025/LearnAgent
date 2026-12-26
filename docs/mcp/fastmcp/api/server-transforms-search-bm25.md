---
title: "fastmcp.server.transforms.search.bm25"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.transforms.search.bm25

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-transforms-search-bm25.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-transforms-search-bm25)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>基于BM25的搜索变换。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>BM25-based search transform.</p></details>

## 类

### `BM25SearchTransform`

<p v-pre>使用BM25 Okapi相关排名进行搜索转型。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Search transform using BM25 Okapi relevance ranking.</p></details>

<p v-pre>保持一个内存索引，当工具目录的可搜索文本更改时，该索引会懒散重建。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Maintains an in-memory index that is lazily rebuilt when the tool catalog's searchable text changes.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
