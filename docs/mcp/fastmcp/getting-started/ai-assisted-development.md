---
title: "AI 辅助开发"
editLink: false
prev: false
next: false
outline: 2
---

# AI 辅助开发

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/getting-started/ai-assisted-development.mdx) · [中文站对照](https://fastmcp.cn/getting-started/ai-assisted-development)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>给您的编码代理 FastMCP 作者指导和文档与您的项目匹配。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Give your coding agent FastMCP authoring guidance and documentation matched to your project.</p></details>

<p v-pre>给您的编码代理 llms.txt作为它的起点 FastMCP 。 此索引链接到文档中作为Markdown。 请代理机检查您工程安装的版本，并在写入代码前阅读相关页面。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Give your coding agent llms.txt as its starting point for FastMCP. This index links to the documentation as Markdown. Ask the agent to check your project's installed version and read the relevant pages before writing code.</p></details>

[llms.txt](https://gofastmcp.com/llms.txt)

## 读取版本匹配的文档

<p v-pre>FastMCP 3，使用 <code>/v3/</code> 下的索引条目;未编辑的页描述 FastMCP 4. 每个页面都可以通过将 <code>.md</code> 附加到它的URL中，如工具指南，作为Markdown提供。 读取与任务相关的页面; llms- full.txt 包含整个文档，并可能超过代理服务器的上下文窗口。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For FastMCP 3, use the index entries under <code>/v3/</code>; unversioned pages describe FastMCP 4. Every page is available as Markdown by appending <code>.md</code> to its URL, such as the tools guide. Read the pages relevant to the task; llms-full.txt contains the entire documentation and may exceed your agent's context window.</p></details>

[the tools guide](https://gofastmcp.com/servers/tools.md) · [llms-full.txt](https://gofastmcp.com/llms-full.txt)

<p v-pre>具有 MCP 支持的代理商也可以在 <code>https://gofastmcp.com/mcp</code> 搜索文档。 客户端的例子请参见 LLM 友好文档。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Agents with MCP support can also search the documentation at <code>https://gofastmcp.com/mcp</code>. See LLM-friendly docs for a client example.</p></details>

[认识 FastMCP](/mcp/fastmcp/getting-started/welcome)

## 添加作者指导

<p v-pre>可选 <code>fastmcp-server</code> 技能在 Python 中，在 TypeScript 中，在 FastMCP TS中，或者用另一种语言的 MCP SDK 中，增加了一个工作流程，用于构建，扩展和审查服务器，或者选择合适的 MCP SDK 界面，保存有用的策略和错误，查阅版本匹配的文档，并通过一个真实的客户端验证行为。 文档索引帮助代理找到API信息;安装技能使这个作者指导可供代理选择跨任务。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The optional <code>fastmcp-server</code> skill adds a workflow for building, extending, and reviewing servers in Python, in TypeScript with FastMCP TS, or with another language's MCP SDK: choose suitable MCP interfaces, preserve useful schemas and errors, consult version-matched documentation, and verify behavior through a real client. The documentation index helps the agent find API information; installing the skill makes this authoring guidance available for the agent to select across tasks.</p></details>

[FastMCP TS](https://fastmcp-ts.docs.prefect.io)

<p v-pre>安装它与技能 CLI，允许您选择您的编码代理：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Install it with the Skills CLI, which lets you choose your coding agent:</p></details>

[Skills CLI](https://github.com/vercel-labs/skills)

`bash`

<pre v-pre><code>npx skills add https://gofastmcp.com --skill fastmcp-server</code></pre>

<p v-pre>该网站的技能发现指数列出了可用的技能。 技能源与 FastMCP 客户端的CLI技能并存;该网站发布这些相同的文件。 也可以从寄存器安装 <code>npx skills add PrefectHQ/fastmcp --skill fastmcp-server</code> . 该技能使用代理文件访问和代码执行工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The site's skill discovery index lists the available skills. The skill source lives alongside FastMCP's client CLI skill; the site publishes those same files. You can also install from the repository with <code>npx skills add PrefectHQ/fastmcp --skill fastmcp-server</code>. The skill uses the agent's documentation access and code execution tools.</p></details>

[skill discovery index](https://gofastmcp.com/.well-known/skills/index.json) · [skill source](https://github.com/PrefectHQ/fastmcp/tree/main/skills/fastmcp-server)

<p v-pre>安装后启动新代理会话。 要求它在您服务器上工作时使用 <code>fastmcp-server</code> 技能。 例如：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Start a new agent session after installing. Ask it to use the <code>fastmcp-server</code> skill when working on your server. For example:</p></details>

`text`

<pre v-pre><code>Use the fastmcp-server skill to build an MCP server for this issue tracker.&#10;Expose paginated search and issue details, preserve upstream failures as errors,&#10;and test the interface through a FastMCP client. Keep the project's FastMCP version.</code></pre>

<p v-pre>该技能在 FastMCP 寄存器中保持，并与包发布分开发展。 更新您安装的复制件以取取更改，或者在您需要再生产指令时从 Git 修订版中安装。 您的项目依赖性的限制仍然决定着代理机应该使用哪一个 FastMCP API.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The skill is maintained in the FastMCP repository and evolves separately from package releases. Update your installed copy to pick up changes, or install from a Git revision when you need reproducible instructions. Your project's dependency constraints still determine which FastMCP APIs the agent should use.</p></details>

**提示**

<p v-pre>对于需要发现和调用已有服务器的代理，使用客户端的CLI技能。 服务器的编写技能是用于写入服务器代码。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For an agent that needs to discover and call an existing server, use the client CLI skill. The server authoring skill is for writing server code.</p></details>

[client CLI skill](https://github.com/PrefectHQ/fastmcp/tree/main/skills/fastmcp-client-cli)

## 验证生成的服务器

<p v-pre>运行服务器的测试，检查客户端收到的计划及结果。 成功导入或代理端的终端消息不能确定服务器是否有效。 测试指南显示如何在不启动网络听器的情况下直接连接到您的服务器 <code>fastmcp.Client</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Run the server's tests and inspect the schemas and results that clients receive. A successful import or the agent's final message does not establish that the server works. The testing guide shows how to connect <code>fastmcp.Client</code> directly to your server without starting a network listener.</p></details>

[运行测试](/mcp/fastmcp/development/tests)

<p v-pre>对于部署工作，还测试预定的传输和认证。 使用本地固定装置或测试账户来进行改变数据的操作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For deployment work, also test the intended transport and authentication. Use local fixtures or a test account for operations that change data.</p></details>

<p v-pre>如果您的服务器用户需要跨多个操作的工作流程指导，请考虑与服务器提供技能。 技能超越 MCP 显示如何通过标准技能发现来服务一个技能文件夹作为资源。 检查安装的 FastMCP 版本和目标主机的支持，并核实主机是否实际读取和使用该技能。 发现本身不会激活它。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your server's users need guidance for workflows spanning several operations, consider supplying skills with the server. Skills over MCP shows how to serve a skills folder as resources and through standard skills discovery. Check the installed FastMCP version and target host's support, and verify that the host actually reads and uses the skill. Discovery alone does not activate it.</p></details>

[通过 MCP 分发 Skills](/mcp/fastmcp/servers/skills)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
