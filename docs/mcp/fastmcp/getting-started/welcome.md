---
title: "认识 FastMCP"
editLink: false
prev: false
next: false
outline: 2
---

# 认识 FastMCP

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/getting-started/welcome.mdx) · [中文站对照](https://fastmcp.cn/getting-started/welcome)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>FastMCP 是用来构建 MCP 服务器、客户端和交互应用的框架。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP is the standard framework for building Model Context Protocol (MCP) servers, clients, and interactive applications.</p></details>

<p v-pre>FastMCP 为模型上下文协议（MCP）应用提供统一的 API。你可以把 Python 函数发布成 MCP 工具，连接本地或远程服务器，也可以直接从工具返回交互界面。框架负责生成数据模式、验证、传输、身份认证和协议兼容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP is a full framework for building Model Context Protocol (MCP) applications. It gives you one coherent API for servers, clients, and interactive apps. Use it to expose Python functions as MCP tools, connect to local or remote MCP servers, and return interactive interfaces directly from your tools. FastMCP manages schema generation, validation, transport, authentication, and protocol compatibility around your application code.</p></details>

[Model Context Protocol](https://modelcontextprotocol.io/)

<p v-pre>从一段普通的 Python 代码开始。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A FastMCP server starts with ordinary Python:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("Demo 🚀")&#10;&#10;&#10;@mcp.tool&#10;def add(a: int, b: int) -&gt; int:&#10;    """Add two numbers."""&#10;    return a + b&#10;&#10;&#10;if __name__ == "__main__":&#10;    mcp.run()</code></pre>

## 把精力放在应用功能上

<p v-pre>MCP 应用除了注册函数，还要向模型提供准确的参数模式，为调用者验证结果，支持客户端使用的传输方式，在生产环境做好认证和生命周期管理。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An effective MCP application needs more than a function registry. Models need accurate schemas, callers need validated results, clients need compatible transports, and production servers need authentication and predictable lifecycle management.</p></details>

<p v-pre>FastMCP 接管这些工作。声明 Python 函数后，框架自动推导模式、校验输入输出并通过 MCP 发布。客户端连接 URL 后，框架负责协议协商、身份认证和连接生命周期。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP treats those as framework responsibilities. Declare a Python function and FastMCP derives its schema, validates its inputs and outputs, and exposes it through MCP. Connect a client to a URL and FastMCP handles protocol negotiation, authentication, and connection lifecycle. Your application remains ordinary Python while FastMCP keeps the MCP boundary correct.</p></details>

<p v-pre>官方 MCP Python SDK 在 2024 年引入了 FastMCP 的高层 Python API。按该版上游文档的统计，独立项目的日下载量超过一百万次，各种语言编写的 MCP 服务器中约七成使用了某个版本的 FastMCP。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>That's why FastMCP is the standard framework for working with MCP. FastMCP created the high-level Python API incorporated into the official MCP Python SDK in 2024. The actively maintained standalone project is now downloaded more than a million times a day, and some version of FastMCP powers 70% of MCP servers across all languages.</p></details>

## 服务器、客户端与应用

<p v-pre>这三部分共同覆盖 MCP 应用的完整生命周期。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP covers the full MCP application lifecycle through three complementary pillars:</p></details>

#### 服务器

<p v-pre>把 Python 函数、数据和指令分别发布为 MCP 工具、资源和提示模板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Expose Python functions, data, and instructions as MCP tools, resources, and prompts.</p></details>

#### 应用

<p v-pre>在对话中直接呈现工具返回的交互界面。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Give MCP tools interactive user interfaces rendered directly in the conversation.</p></details>

#### 客户端

<p v-pre>通过 Python、命令行或另一个 MCP 应用连接 MCP 服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Connect to any MCP server through Python, the command line, or another MCP application.</p></details>

<p v-pre>服务器将应用逻辑转换为带模式和校验的 MCP 能力。客户端连接本地或远程服务器。应用允许工具在常规结果之外返回表单、表格和图表等交互界面。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Servers turn your application logic into MCP capabilities with generated schemas and validation. Clients connect to local or remote MCP servers with full protocol support. Apps let tools return forms, tables, charts, and other interactive interfaces alongside ordinary MCP results.</p></details>

[FastMCP 服务器](/mcp/fastmcp/servers/server) · [FastMCP 客户端](/mcp/fastmcp/clients/client) · [应用概览](/mcp/fastmcp/apps/overview)

<p v-pre>三者采用同一分工。FastMCP 处理协议细节，开发者用 Python 编写应用逻辑。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The three pillars share one model: FastMCP owns the protocol machinery while your code defines what the application does.</p></details>

<p v-pre>使用 TypeScript 开发时也可了解 FastMCP 的 TypeScript 版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Building in TypeScript? FastMCP for TypeScript is the official counterpart, built and maintained by the same team. Its servers, clients, and apps follow the same concepts, so what you learn here carries over.</p></details>

[FastMCP for TypeScript](https://github.com/PrefectHQ/fastmcp/tree/main/ts)

#### 安装 FastMCP

<p v-pre>用 <code>uv add fastmcp</code> 加入项目，验证安装并查看升级说明。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add FastMCP to your project with <code>uv add fastmcp</code>, verify the package, and find the right upgrade guide.</p></details>

#### 构建第一台服务器

<p v-pre>创建工具，运行服务，用客户端调用，再为工具添加交互界面。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a tool, run its server, call it from a client, and add an interactive UI.</p></details>

<p v-pre>FastMCP 由 Prefect 团队开发。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP is made with 💙 by Prefect.</p></details>

[Prefect](https://www.prefect.io/)

**提示**

<p v-pre>上游在线文档跟随 <code>main</code> 分支，有时会提前介绍尚未发布的功能。请核对所安装版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This documentation reflects FastMCP's <code>main</code> branch, so it may describe features that have not reached a stable release. Version badges identify when features were introduced.</p></details>

## 用 FastMCP Gateway 扩展部署

<p v-pre>FastMCP 负责应用层，企业网关集中治理跨团队的服务部署、发现、安全和使用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP handles the MCP application layer. FastMCP Gateway is the enterprise MCP gateway for scaling servers and tools across teams, with centralized governance over how they are deployed, discovered, secured, and used.</p></details>

[FastMCP Gateway](https://www.prefect.io/horizon?utm_source=gofastmcp&utm_medium=docs&utm_campaign=docs_welcome&utm_content=welcome_body)

<p v-pre>FastMCP Gateway 支持从 GitHub 部署、分支预览、快速回滚和私有注册表，也提供单点登录、工具级角色权限控制、审计日志与遥测。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP Gateway applies the operational patterns developed while maintaining FastMCP: deploy servers from GitHub with branch previews and instant rollback, organize them in a private registry, protect access with SSO and tool-level RBAC, and observe activity through audit logs and telemetry.</p></details>

<p v-pre>可为不同团队和智能体组合已批准的工具，提供专用 MCP 端点，访问策略仍由网关统一管理。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP Gateway can also combine approved tools into purpose-built MCP endpoints for different teams and agents, while keeping access policy and governance centralized.</p></details>

<p v-pre>先使用 FastMCP 开发，需要时通过 FastMCP Gateway 扩展。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Start with FastMCP. Scale with FastMCP Gateway →</p></details>

[Scale with FastMCP Gateway →](https://www.prefect.io/horizon?utm_source=gofastmcp&utm_medium=docs&utm_campaign=docs_welcome&utm_content=welcome_cta)

## 让大模型阅读文档

<p v-pre>面向开发者和编程智能体，官方站点提供单页 Markdown、全站索引、完整文档以及 MCP 搜索服务。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP documentation is designed for developers and coding agents. Every page is available as Markdown, the complete documentation is published in <code>llms.txt</code> formats, and the documentation itself is exposed through an MCP server.</p></details>

### MCP 文档服务器

<p v-pre>将兼容 MCP 的智能体连接到 <code>https://gofastmcp.com/mcp</code> 即可搜索文档，也可以直接用 FastMCP Python 客户端连接。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Point any MCP-compatible agent at <code>https://gofastmcp.com/mcp</code> to let it search the documentation as it works. You can also connect with FastMCP's Python client directly:</p></details>

`python`

<pre v-pre><code>import asyncio&#10;&#10;from fastmcp import Client&#10;&#10;&#10;async def main() -&gt; None:&#10;    async with Client("https://gofastmcp.com/mcp") as client:&#10;        result = await client.call_tool(&#10;            name="search_fast_mcp",&#10;            arguments={"query": "deploy a FastMCP server"},&#10;        )&#10;        print(result)&#10;&#10;&#10;asyncio.run(main())</code></pre>

### Markdown 格式

<p v-pre>文档还提供 <code>llms.txt</code> 格式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The documentation is also available in <code>llms.txt</code> formats:</p></details>

[llms.txt](https://llmstxt.org/)

<p v-pre>- <code>llms.txt</code> 列出全部文档页面。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>llms.txt</code> lists every documentation page.</p></details>

[llms.txt](https://gofastmcp.com/llms.txt)

<p v-pre>- <code>llms-full.txt</code> 将全部文档合并为一个文件，可能超出部分模型的上下文窗口。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>llms-full.txt</code> contains the complete documentation in one file and may exceed some context windows.</p></details>

[llms-full.txt](https://gofastmcp.com/llms-full.txt)

<p v-pre>在上游文档 URL 后加 <code>.md</code> 可以读取 Markdown，例如 <code>https://gofastmcp.com/getting-started/welcome.md</code>。也可以在原站用 <code>Cmd+C</code> 或 <code>Ctrl+C</code> 复制当前页面。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Append <code>.md</code> to any documentation URL to retrieve that page as Markdown. For example, this page is available at <code>https://gofastmcp.com/getting-started/welcome.md</code>. You can also copy the current page as Markdown by pressing <code>Cmd+C</code> or <code>Ctrl+C</code>.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
