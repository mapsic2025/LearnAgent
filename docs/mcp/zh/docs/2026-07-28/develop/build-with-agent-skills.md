---
title: "借助 Agent Skills 开发"
outline: 2
prev: false
next: false
editLink: false
---

# 借助 Agent Skills 开发

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2026-07-28/develop/build-with-agent-skills.mdx)

> Build with Agent Skills
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

使用代理技能通过 MCP 服务器设计和实施来引导 AI 编码助理

<details class="mcp-en"><summary>英文对照</summary><p>Use agent skills to guide AI coding assistants through MCP server design and implementation</p></details>

代理技能是可移植的指令集，为某项任务提供AI编码助理域知识。 对于 MCP 开发，他们编码了设计决定(部署模型，工具模式，认证)，这样你的代理商就可以询问你的使用大小写，并脚手架一个适合的服务器。

[Agent skills](https://agentskills.io/home)

<details class="mcp-en"><summary>英文对照</summary><p>Agent skills are portable instruction sets that give AI coding assistants domain knowledge for a task. For MCP development, they encode the design decisions (deployment model, tool patterns, auth) so your agent can interrogate your use case and scaffold a server that fits.</p></details>

## 现有技能

参考集 MCP 开发技能作为 `mcp-server-dev` 插件提供。 它提供三种编导技能：

[mcp-server-dev plugin](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/mcp-server-dev)

<details class="mcp-en"><summary>英文对照</summary><p>A reference set of MCP development skills is available as the &#96;mcp-server-dev&#96; plugin. It provides three composing skills:</p></details>

| 技能<br><small>Skill</small> | 用途<br><small>Purpose</small> |
| --- | --- |
| `build-mcp-server` | 入门点。 审讯使用案，选用部署模式和工具设计模式，途径专业技能。<br><small>Entry point. Interrogates the use case, picks a deployment model and tool-design pattern, routes to specialized skills.</small> |
| `build-mcp-app` | 添加在聊天中渲染的交互式 UI 部件( 窗体、 拾取器、 仪表板)。<br><small>Adds interactive UI widgets (forms, pickers, dashboards) rendered inline in chat.</small> |
| `build-mcpb` | 以运行时间包装本地 stdio 服务器，这样用户就可以在没有节点或 Python 的情况下安装。<br><small>Packages a local stdio server with its runtime so users can install it without Node or Python.</small> |

每个技能船都有一个 `SKILL.md` 文件，加上一个 `references/` 辅助材料的文件夹(自动流、工具设计模式、部件模板、表单计划)，由代理商按要求阅读。 文件遵循开放格式，与任何执行标准的代理机构合作。 例如，安装在 Claude Code 中：

<details class="mcp-en"><summary>英文对照</summary><p>Each skill ships a &#96;SKILL.md&#96; file plus a &#96;references/&#96; folder of supporting material (auth flows, tool-design patterns, widget templates, manifest schemas) that the agent reads on demand. The files follow the open format and work with any agent that implements the standard. For example, to install them in Claude Code:</p></details>

*bash*

<pre v-pre><code>/plugin marketplace add anthropics/claude-plugins-official&#10;/plugin install mcp-server-dev</code></pre>

对于其他代理，请检查您的技能或扩展目录，或者将技能目录( `SKILL.md` + `references/` )克隆到代理的技能位置。

[skill directories](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/mcp-server-dev/skills)

<details class="mcp-en"><summary>英文对照</summary><p>For other agents, check your skills or extensions catalog, or clone the skill directories (&#96;SKILL.md&#96; plus &#96;references/&#96;) into your agent's skills location.</p></details>

## 开始建设

使用安装的技能，请您的代理帮助您构建一个 MCP 服务器。 进入技能触发自然语言请求，或者可以直接使用代理技能调用语法引用。

<details class="mcp-en"><summary>英文对照</summary><p>With the skills installed, ask your agent to help you build an MCP server. The entry skill triggers on natural-language requests, or you can invoke it directly using your agent's skill-invocation syntax.</p></details>

该技能在写出任何代码之前，会进行一个短暂的发现阶段。 期望以下问题：

<details class="mcp-en"><summary>英文对照</summary><p>The skill runs a short discovery phase before writing any code. Expect questions about:</p></details>

- 连接到什么——一个云 API，一个本地进程，文件系统，硬件

<details class="mcp-en"><summary>英文对照</summary><p>- What it connects to — a cloud API, a local process, the filesystem, hardware</p></details>

- 谁会用它，只有你，你的团队，或任何安装它的人

<details class="mcp-en"><summary>英文对照</summary><p>- Who will use it — just you, your team, or anyone who installs it</p></details>

- 行动表面大小——少数行动与包扎大型API

<details class="mcp-en"><summary>英文对照</summary><p>- Action surface size — a handful of operations versus wrapping a large API</p></details>

- 用户交互需要——纯文本结果、通过引证进行的结构化输入，或丰富的UI部件

[向用户征询信息（Elicitation）](/mcp/zh/specification/2026-07-28/client/elicitation)

<details class="mcp-en"><summary>英文对照</summary><p>- User interaction needs — plain text results, structured input via elicitation, or rich UI widgets</p></details>

- 上游 assent —— API 密钥， OAuth 2.0 ，或无

<details class="mcp-en"><summary>英文对照</summary><p>- Upstream auth — API keys, OAuth 2.0, or none</p></details>

如果您的开封信息已经覆盖了这些，代理机会跳过到推荐前。

<details class="mcp-en"><summary>英文对照</summary><p>If your opening message already covers these, the agent skips ahead to the recommendation.</p></details>

## 部署路径

根据发现，技能推荐了四条路径中的一条，并相应推荐脚手架：

<details class="mcp-en"><summary>英文对照</summary><p>Based on discovery, the skill recommends one of four paths and scaffolds accordingly:</p></details>

远程 Streamable HTTP 是任何包装云 API 的默认值。 0安装摩擦，一个部署为所有用户服务， OAuth 流量正常工作，因为服务器可以处理重定向和信使存储。 参考技能包括为 Cloudflare 工作进程提供的脚手架和便携式快车/ FastMCP 设置。

[Streamable HTTP](/mcp/zh/specification/2026-07-28/basic/transports/streamable-http)

<details class="mcp-en"><summary>英文对照</summary><p>Remote Streamable HTTP is the default for anything wrapping a cloud API. Zero install friction, one deployment serves all users, and OAuth flows work properly because the server can handle redirects and token storage. The reference skill includes scaffolds for Cloudflare Workers and portable Express/FastMCP setups.</p></details>

MCP apps 扩展服务器，提供聊天中提供的互动部件，如可搜索的拾取器，图表，以及活的仪表板。 当引引力的平面形约束不适应时，技能手动切换到 `build-mcp-app` .

[MCP Apps 概览](/mcp/zh/extensions/apps/overview) · [向用户征询信息（Elicitation）](/mcp/zh/specification/2026-07-28/client/elicitation)

<details class="mcp-en"><summary>英文对照</summary><p>MCP apps extend a server with interactive widgets rendered in chat, such as searchable pickers, charts, and live dashboards. The skill hands off to &#96;build-mcp-app&#96; when elicitation's flat-form constraints don't fit.</p></details>

MCP Bundles (MCPB) 将本地服务器及其运行时间作为单 `.mcpb` 存档，这样用户就可以在不设置节点或 Python 的情况下安装。 当服务器必须触摸用户的机器时使用此路径：读取本地文件，驱动桌面应用程序，或与本地主机服务交谈。 技能手关 `build-mcpb` .

[MCP Bundles (MCPB)](https://github.com/modelcontextprotocol/mcpb)

<details class="mcp-en"><summary>英文对照</summary><p>MCP Bundles (MCPB) package a local server together with its runtime as a single &#96;.mcpb&#96; archive, so users can install it without setting up Node or Python. Use this path when the server must touch the user's machine: reading local files, driving desktop apps, or talking to localhost services. The skill hands off to &#96;build-mcpb&#96;.</p></details>

本地 stdio 仍然可供原型制作，在准备分发时，有一条可注意的升级路径可到达MCPB.

[标准输入输出（stdio）](/mcp/zh/specification/2026-07-28/basic/transports/stdio)

<details class="mcp-en"><summary>英文对照</summary><p>Local stdio remains available for prototyping, with a noted upgrade path to MCPB when you're ready to distribute.</p></details>

## 下一步

一旦你的代理脚手架安装了服务器，将按工具描述和错误处理进行移动，然后测试和传送：

<details class="mcp-en"><summary>英文对照</summary><p>Once your agent scaffolds the server, iterate on tool descriptions and error handling, then test and ship:</p></details>

#### MCP Inspector

[MCP Inspector 入门](/mcp/zh/docs/2026-07-28/tools/inspector)

测试您的服务器的工具、资源，并交互提示

<details class="mcp-en"><summary>英文对照</summary><p>Test your server's tools, resources, and prompts interactively</p></details>

#### 连接到客户端

[连接本地 MCP 服务器](/mcp/zh/docs/2026-07-28/develop/connect-local-servers)

通过本地或远程配置将您的服务器连接到一个 MCP 客户端

<details class="mcp-en"><summary>英文对照</summary><p>Wire your server into an MCP client via local or remote configuration</p></details>

#### 向书记官处公布

[快速入门 · 发布 MCP 服务器](/mcp/zh/registry/quickstart)

使您的服务器在 MCP 注册中可以发现

<details class="mcp-en"><summary>英文对照</summary><p>Make your server discoverable in the MCP Registry</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
