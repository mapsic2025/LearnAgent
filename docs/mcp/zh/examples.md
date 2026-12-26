---
title: "示例服务器"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 示例服务器

[译文目录](/mcp/official)　/　路线图与示例　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/examples.mdx)

> Example Servers
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

实例服务器和执行列表

<details class="mcp-en"><summary>英文对照</summary><p>A list of example servers and implementations</p></details>

本页面展示了各种 模型上下文协议 ( MCP )服务器，这些服务器展示了协议的能力和多功能。 这些服务器使大语言模型(LLMs)能够安全地访问工具和数据源。

<details class="mcp-en"><summary>英文对照</summary><p>This page showcases various Model Context Protocol (MCP) servers that demonstrate the protocol's capabilities and versatility. These servers enable Large Language Models (LLMs) to securely access tools and data sources.</p></details>

## 参考执行情况

这些官方参考服务器展示了核心 MCP 特征和SDK的用法：

<details class="mcp-en"><summary>英文对照</summary><p>These official reference servers demonstrate core MCP features and SDK usage:</p></details>

### 当前参考服务器

-一切 - 参考/测试服务器，带有提示、资源和工具

[Everything](https://github.com/modelcontextprotocol/servers/tree/main/src/everything)

<details class="mcp-en"><summary>英文对照</summary><p>- Everything - Reference / test server with prompts, resources, and tools</p></details>

- 获取 - 网页内容获取和转换，以高效使用 LLM

[Fetch](https://github.com/modelcontextprotocol/servers/tree/main/src/fetch)

<details class="mcp-en"><summary>英文对照</summary><p>- Fetch - Web content fetching and conversion for efficient LLM usage</p></details>

-文件系统 - 安全文件操作，并配置可配置访问控制

[Filesystem](https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem)

<details class="mcp-en"><summary>英文对照</summary><p>- Filesystem - Secure file operations with configurable access controls</p></details>

- Git - 用于读取、搜索和操纵 Git 寄存器的工具

[Git](https://github.com/modelcontextprotocol/servers/tree/main/src/git)

<details class="mcp-en"><summary>英文对照</summary><p>- Git - Tools to read, search, and manipulate Git repositories</p></details>

- 记忆 - 以知识图表为基础的持续记忆系统

[Memory](https://github.com/modelcontextprotocol/servers/tree/main/src/memory)

<details class="mcp-en"><summary>英文对照</summary><p>- Memory - Knowledge graph-based persistent memory system</p></details>

动态和反射式问题解决，通过思维序列

[Sequential Thinking](https://github.com/modelcontextprotocol/servers/tree/main/src/sequentialthinking)

<details class="mcp-en"><summary>英文对照</summary><p>- Sequential Thinking - Dynamic and reflective problem-solving through thought sequences</p></details>

时间 - 时间和时区转换能力

[Time](https://github.com/modelcontextprotocol/servers/tree/main/src/time)

<details class="mcp-en"><summary>英文对照</summary><p>- Time - Time and timezone conversion capabilities</p></details>

### 其它实例服务器( 存档)

访问服务器存档寄存器，以获取不再积极维护的存档实例服务器的访问权限。

[servers-archived repository](https://github.com/modelcontextprotocol/servers-archived)

<details class="mcp-en"><summary>英文对照</summary><p>Visit the servers-archived repository to get access to archived example servers that are no longer actively maintained.</p></details>

仅提供历史参考。

<details class="mcp-en"><summary>英文对照</summary><p>They are provided for historical reference only.</p></details>

## 更多服务器

访问 MCP Register.modelcontextprocol.io的登记，供公司和社区成员公布的服务器使用。

[参考链接](https://registry.modelcontextprotocol.io/)

<details class="mcp-en"><summary>英文对照</summary><p>Visit the MCP Registry at registry.modelcontextprotocol.io for servers published by companies and community members.</p></details>

## 开始使用

### 使用参考服务器

TypeScript -基于服务器可以直接使用 `npx` :

<details class="mcp-en"><summary>英文对照</summary><p>TypeScript-based servers can be used directly with &#96;npx&#96;:</p></details>

*bash*

<pre v-pre><code>npx -y @modelcontextprotocol/server-memory@2.2.2</code></pre>

Python -基于服务器可以使用 `uvx` (建议)或 `pip` :

<details class="mcp-en"><summary>英文对照</summary><p>Python-based servers can be used with &#96;uvx&#96; (recommended) or &#96;pip&#96;:</p></details>

*bash*

<pre v-pre><code># Using uvx&#10;uvx mcp-server-git@2026.11.27&#10;&#10;# Using pip&#10;pip install mcp-server-git==2026.11.27&#10;python -m mcp_server_git</code></pre>

如上所示，总是指定准确的版本。 请检查当前版本的软件包npm或PyPI页面，并在安全修复发布时更新该标针。 针头不覆盖包的依赖性。 见本地服务器安全。

[Local Server Security](https://modelcontextprotocol.io/docs/tutorials/security/local-server-security#check-provenance-before-you-install)

<details class="mcp-en"><summary>英文对照</summary><p>Always specify an exact version, as shown above. Check the package's npm or PyPI page for the current version, and update the pin when a security fix is released. The pin doesn't cover the package's dependencies. See Local Server Security.</p></details>

### 与Claude配置

要使用一个 MCP 服务器，与Claude，添加到您的配置中：

<details class="mcp-en"><summary>英文对照</summary><p>To use an MCP server with Claude, add it to your configuration:</p></details>

*json*

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "memory": {&#10;      "command": "npx",&#10;      "args": ["-y", "@modelcontextprotocol/server-memory@2.2.2"],&#10;      "env": {&#10;        "MEMORY_FILE_PATH": "/path/to/memory.jsonl"&#10;      }&#10;    },&#10;    "filesystem": {&#10;      "command": "npx",&#10;      "args": [&#10;        "-y",&#10;        "@modelcontextprotocol/server-filesystem@2.4.1",&#10;        "/path/to/allowed/files"&#10;      ]&#10;    }&#10;  }&#10;}</code></pre>

## 额外资源

访问我们 GitHub 讨论与 MCP 社区接触。

[GitHub Discussions](https://github.com/modelcontextprotocol/modelcontextprotocol/discussions)

<details class="mcp-en"><summary>英文对照</summary><p>Visit our GitHub Discussions to engage with the MCP community.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
