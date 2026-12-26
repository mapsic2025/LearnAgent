---
title: "fastmcp.dependencies"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.dependencies

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-dependencies.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-dependencies)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>依赖性注射出口 FastMCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Dependency injection exports for FastMCP.</p></details>

<p v-pre>这个模块再出口依赖性注射符号，为所有依赖性相关功能提供一个干净，集中的导入位置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module re-exports dependency injection symbols to provide a clean, centralized import location for all dependency-related functionality.</p></details>

<p v-pre>DI特性(Depends,ExtinualContext,ExtinualFastMCP)使用不为DI引擎的pydocket进行工作。 备案目录中特有的依赖( <code>CurrentDocket</code> , <code>CurrentWorker</code> )活在 <code>fastmcp-tasks</code> 套件( <code>fastmcp_tasks.dependencies</code> )中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>DI features (Depends, CurrentContext, CurrentFastMCP) work without pydocket using the uncalled-for DI engine. The docket-specific dependencies (<code>CurrentDocket</code>, <code>CurrentWorker</code>) live in the <code>fastmcp-tasks</code> package (<code>fastmcp_tasks.dependencies</code>).</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
