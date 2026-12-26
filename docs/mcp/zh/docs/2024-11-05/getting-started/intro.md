---
title: "什么是模型上下文协议（MCP）？"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 什么是模型上下文协议（MCP）？

[译文目录](/mcp/official)　/　2024-11-05 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2024-11-05/getting-started/intro.mdx)

> What is the Model Context Protocol (MCP)?
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

MCP（Model Context Protocol，模型上下文协议）是一项开源标准，用于将 AI 应用连接到外部系统。

<details class="mcp-en"><summary>英文对照</summary><p>MCP (Model Context Protocol) is an open-source standard for connecting AI applications to external systems.</p></details>

借助 MCP，Claude、ChatGPT 等 AI 应用可以连接数据源（如本地文件和数据库）、工具（如搜索引擎和计算器）与工作流（如专用提示模板），从中获取关键信息并执行任务。

<details class="mcp-en"><summary>英文对照</summary><p>Using MCP, AI applications like Claude or ChatGPT can connect to data sources (e.g. local files, databases), tools (e.g. search engines, calculators) and workflows (e.g. specialized prompts)—enabling them to access key information and perform tasks.</p></details>

可以把 MCP 想象成 AI 应用的 USB-C 接口。USB-C 为电子设备提供统一的连接方式，MCP 则让 AI 应用通过统一的方式连接外部系统。

<details class="mcp-en"><summary>英文对照</summary><p>Think of MCP like a USB-C port for AI applications. Just as USB-C provides a standardized way to connect electronic devices, MCP provides a standardized way to connect AI applications to external systems.</p></details>

![示意图](/mcp-images/mcp-simple-diagram.png)

## MCP 能做什么？

- 智能体可以访问你的 Google 日历和 Notion，提供更贴合个人需求的帮助。

<details class="mcp-en"><summary>英文对照</summary><p>- Agents can access your Google Calendar and Notion, acting as a more personalized AI assistant.</p></details>

- Claude Code 可以根据 Figma 设计稿生成完整的 Web 应用。

<details class="mcp-en"><summary>英文对照</summary><p>- Claude Code can generate an entire web app using a Figma design.</p></details>

- 企业聊天机器人可以接入组织内的多个数据库，让用户通过对话分析数据。

<details class="mcp-en"><summary>英文对照</summary><p>- Enterprise chatbots can connect to multiple databases across an organization, empowering users to analyze data using chat.</p></details>

- AI 模型可以在 Blender 中完成三维设计，并用 3D 打印机制作实物。

<details class="mcp-en"><summary>英文对照</summary><p>- AI models can create 3D designs on Blender and print them out using a 3D printer.</p></details>

## 为什么 MCP 很重要？

MCP 带来的好处取决于你在生态系统中扮演的角色。

<details class="mcp-en"><summary>英文对照</summary><p>Depending on where you sit in the ecosystem, MCP can have a range of benefits.</p></details>

- 对开发者而言，开发或集成 AI 应用与智能体所需的时间更短，工作也更简单。

<details class="mcp-en"><summary>英文对照</summary><p>- Developers: MCP reduces development time and complexity when building, or integrating with, an AI application or agent.</p></details>

- 对 AI 应用和智能体而言，可以利用整个生态中的数据源、工具与应用，扩展功能并改善用户体验。

<details class="mcp-en"><summary>英文对照</summary><p>- AI applications or agents: MCP gives them access to an ecosystem of data sources, tools and apps, which enhances their capabilities and improves the end-user experience.</p></details>

- 对最终用户而言，AI 应用和智能体可以按需访问用户数据，代用户执行操作。

<details class="mcp-en"><summary>英文对照</summary><p>- End-users: MCP results in more capable AI applications or agents that can access user data and take actions on the user's behalf when necessary.</p></details>

## 广泛的生态支持

MCP 是开放协议，多种客户端和服务器都已支持它。Claude 和 ChatGPT 等 AI 助手、Visual Studio Code、Cursor、MCPJam 等开发工具均可接入。一套实现就能用于多个平台。

[Claude](https://claude.com/docs/connectors/building) · [ChatGPT](https://developers.openai.com/api/docs/mcp/) · [Visual Studio Code](https://code.visualstudio.com/docs/copilot/chat/mcp-servers) · [Cursor](https://cursor.com/docs/context/mcp) · [MCPJam](https://docs.mcpjam.com/getting-started)

<details class="mcp-en"><summary>英文对照</summary><p>MCP is an open protocol supported across a wide range of clients and servers. AI assistants like Claude and ChatGPT, development tools like Visual Studio Code, Cursor, MCPJam, and many others all support MCP — making it easy to build once and integrate everywhere.</p></details>

## 开始开发

#### 构建服务器

[构建 MCP 服务器](/mcp/zh/docs/2024-11-05/develop/build-server)

创建 MCP 服务器，对外提供数据和工具。

<details class="mcp-en"><summary>英文对照</summary><p>Create MCP servers to expose your data and tools</p></details>

#### 构建客户端

[构建 MCP 客户端](/mcp/zh/docs/2024-11-05/develop/build-client)

开发能连接 MCP 服务器的应用。

<details class="mcp-en"><summary>英文对照</summary><p>Develop applications that connect to MCP servers</p></details>

#### 构建 MCP Apps

[MCP Apps 概览](/mcp/zh/extensions/apps/overview)

开发在 AI 客户端内运行的交互应用。

<details class="mcp-en"><summary>英文对照</summary><p>Build interactive apps that run inside AI clients</p></details>

## 深入学习

#### 架构

[MCP 架构概览](/mcp/zh/docs/2024-11-05/learn/architecture)

了解 MCP 的核心概念和架构。

<details class="mcp-en"><summary>英文对照</summary><p>Learn the core concepts and architecture of MCP</p></details>

#### 安全

[安全最佳实践](/mcp/zh/docs/2024-11-05/tutorials/security/security_best_practices)

了解 MCP 的安全注意事项和最佳实践。

<details class="mcp-en"><summary>英文对照</summary><p>Understand the security considerations and best practices for MCP</p></details>

## 社区

#### 参与贡献

[参与 MCP 贡献](/mcp/zh/community/contributing)

了解如何参与 MCP 社区并为项目做贡献。

<details class="mcp-en"><summary>英文对照</summary><p>Learn how to get involved and contribute to MCP</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
