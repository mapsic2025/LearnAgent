---
title: "服务端能力总览"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 服务端能力总览

[译文目录](/mcp/official)　/　2024-11-05 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2024-11-05/server/index.mdx)

> Overview
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

服务器通过 MCP 为语言模型添加上下文提供了基本构件。 这些原始物使得客户端，服务器，语言模型之间能够进行丰富的交互：

<details class="mcp-en"><summary>英文对照</summary><p>Servers provide the fundamental building blocks for adding context to language models via MCP. These primitives enable rich interactions between clients, servers, and language models:</p></details>

- 提示：指导语言模型互动的预定义模板或指示

<details class="mcp-en"><summary>英文对照</summary><p>- Prompts: Pre-defined templates or instructions that guide language model interactions</p></details>

- 资源：结构化数据或内容，为模型提供附加背景

<details class="mcp-en"><summary>英文对照</summary><p>- Resources: Structured data or content that provides additional context to the model</p></details>

- 工具：可执行功能，使模型能够执行动作或检索信息

<details class="mcp-en"><summary>英文对照</summary><p>- Tools: Executable functions that allow models to perform actions or retrieve information</p></details>

每种原始物可归纳为以下控制等级：1.

<details class="mcp-en"><summary>英文对照</summary><p>Each primitive can be summarized in the following control hierarchy:</p></details>

| 初级<br><small>Primitive</small> | 控制器<br><small>Control</small> | 说明<br><small>Description</small> | 示例<br><small>Example</small> |
| --- | --- | --- | --- |
| 提示模板<br><small>Prompts</small> | 用户控制<br><small>User-controlled</small> | 用户选择引用的交互式模板<br><small>Interactive templates invoked by user choice</small> | 斜线命令，菜单选项<br><small>Slash commands, menu options</small> |
| 资源<br><small>Resources</small> | 应用程序控制<br><small>Application-controlled</small> | 客户端附载和管理的背景数据<br><small>Contextual data attached and managed by the client</small> | 文件内容，git 历史<br><small>File contents, git history</small> |
| 工具<br><small>Tools</small> | 模型控制<br><small>Model-controlled</small> | 暴露在LLM上以采取行动的功能<br><small>Functions exposed to the LLM to take actions</small> | API POST 请求，文件写入<br><small>API POST requests, file writing</small> |

对这些关键原始物进行更详尽的探索如下：

<details class="mcp-en"><summary>英文对照</summary><p>Explore these key primitives in more detail below:</p></details>

#### 提示模板

[提示模板（Prompts）](/mcp/zh/specification/2024-11-05/server/prompts)

#### 资源

[资源（Resources）](/mcp/zh/specification/2024-11-05/server/resources)

#### 工具

[工具（Tools）](/mcp/zh/specification/2024-11-05/server/tools)

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
