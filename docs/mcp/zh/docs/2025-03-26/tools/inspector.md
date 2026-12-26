---
title: "MCP Inspector 入门"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# MCP Inspector 入门

[译文目录](/mcp/official)　/　2025-03-26 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2025-03-26/tools/inspector.mdx)

> MCP Inspector
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

使用 MCP Inspector 进行测试和调试的深度指南 模型上下文协议 服务器

<details class="mcp-en"><summary>英文对照</summary><p>In-depth guide to using the MCP Inspector for testing and debugging Model Context Protocol servers</p></details>

MCP Inspector 是用于测试和调试 MCP 服务器的交互式开发者工具。 虽然调试指南涵盖了 Inspector 作为总体调试工具包的一部分，但本文件详细探讨了 Inspector 的特征和能力。

[MCP Inspector](https://github.com/modelcontextprotocol/inspector) · [调试指南](/mcp/zh/docs/2025-03-26/tools/debugging)

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Inspector is an interactive developer tool for testing and debugging MCP servers. While the Debugging Guide covers the Inspector as part of the overall debugging toolkit, this document provides a detailed exploration of the Inspector's features and capabilities.</p></details>

## 开始使用

### 安装和基本使用

Inspector 号直接通过 `npx` 号运行，无需安装：

<details class="mcp-en"><summary>英文对照</summary><p>The Inspector runs directly through &#96;npx&#96; without requiring installation:</p></details>

*bash*

<pre v-pre><code>npx @modelcontextprotocol/inspector &lt;command&gt;</code></pre>

*bash*

<pre v-pre><code>npx @modelcontextprotocol/inspector &lt;command&gt; &lt;arg1&gt; &lt;arg2&gt;</code></pre>

#### 从 npm 或 PyPI 检查服务器

从 npm 或 PyPI 开始服务器包的常用方法。

[npm](https://npmjs.com) · [PyPI](https://pypi.org)

<details class="mcp-en"><summary>英文对照</summary><p>A common way to start server packages from npm or PyPI.</p></details>

#### npm 软件包

*bash*

<pre v-pre><code>npx -y @modelcontextprotocol/inspector npx &lt;package-name&gt; &lt;args&gt;&#10;# For example&#10;npx -y @modelcontextprotocol/inspector npx @modelcontextprotocol/server-filesystem /Users/username/Desktop</code></pre>

#### PyPI 软件包

*bash*

<pre v-pre><code>npx @modelcontextprotocol/inspector uvx &lt;package-name&gt; &lt;args&gt;&#10;# For example&#10;npx @modelcontextprotocol/inspector uvx mcp-server-git --repository ~/code/mcp/servers.git</code></pre>

#### 检查当地开发的服务器

为了检查作为存储器在当地开发或下载的服务器，最常见的方法是：

<details class="mcp-en"><summary>英文对照</summary><p>To inspect servers locally developed or downloaded as a repository, the most common way is:</p></details>

#### TypeScript

*bash*

<pre v-pre><code>npx @modelcontextprotocol/inspector node path/to/server/index.js args...</code></pre>

#### Python

*bash*

<pre v-pre><code>npx @modelcontextprotocol/inspector \&#10;  uv \&#10;  --directory path/to/server \&#10;  run \&#10;  package-name \&#10;  args...</code></pre>

请仔细阅读所附的任何读取最准确的指令。

<details class="mcp-en"><summary>英文对照</summary><p>Please carefully read any attached README for the most accurate instructions.</p></details>

## 特征概览

![示意图](/mcp-images/mcp-inspector.png)

Inspector 提供了与您的 MCP 服务器交互的几个功能：

<details class="mcp-en"><summary>英文对照</summary><p>The Inspector provides several features for interacting with your MCP server:</p></details>

### 服务器连接窗格

- 允许选择连接到服务器的传输

[传输协议](/mcp/zh/specification/2025-03-26/basic/transports)

<details class="mcp-en"><summary>英文对照</summary><p>- Allows selecting the transport for connecting to the server</p></details>

-对于本地服务器，支持定制命令行参数和环境

<details class="mcp-en"><summary>英文对照</summary><p>- For local servers, supports customizing the command-line arguments and environment</p></details>

### 资源标签

- 列出所有可用资源

<details class="mcp-en"><summary>英文对照</summary><p>- Lists all available resources</p></details>

- 显示资源元数据(MIME类型、描述)

<details class="mcp-en"><summary>英文对照</summary><p>- Shows resource metadata (MIME types, descriptions)</p></details>

- 允许资源内容检查

<details class="mcp-en"><summary>英文对照</summary><p>- Allows resource content inspection</p></details>

- 支持订阅测试

<details class="mcp-en"><summary>英文对照</summary><p>- Supports subscription testing</p></details>

### 提示标签

- 显示可用的快速模板

<details class="mcp-en"><summary>英文对照</summary><p>- Displays available prompt templates</p></details>

- 显示快速参数和描述

<details class="mcp-en"><summary>英文对照</summary><p>- Shows prompt arguments and descriptions</p></details>

- 启用自定义参数的快速测试

<details class="mcp-en"><summary>英文对照</summary><p>- Enables prompt testing with custom arguments</p></details>

- 预览生成的消息

<details class="mcp-en"><summary>英文对照</summary><p>- Previews generated messages</p></details>

### 工具标签

- 列出现有工具

<details class="mcp-en"><summary>英文对照</summary><p>- Lists available tools</p></details>

- 显示工具的图案和说明

<details class="mcp-en"><summary>英文对照</summary><p>- Shows tool schemas and descriptions</p></details>

- 启用自定义输入的工具测试

<details class="mcp-en"><summary>英文对照</summary><p>- Enables tool testing with custom inputs</p></details>

- 显示工具执行结果

<details class="mcp-en"><summary>英文对照</summary><p>- Displays tool execution results</p></details>

### 通知窗格

- 提交服务器上记录的所有日志

<details class="mcp-en"><summary>英文对照</summary><p>- Presents all logs recorded from the server</p></details>

- 显示从服务器收到的通知

<details class="mcp-en"><summary>英文对照</summary><p>- Shows notifications received from the server</p></details>

## 最佳实践

### 发展工作流程

1. 开始开发

<details class="mcp-en"><summary>英文对照</summary><p>1. Start Development</p></details>

- 与您的服务器一起启动 Inspector

<details class="mcp-en"><summary>英文对照</summary><p>- Launch Inspector with your server</p></details>

- 核查基本连接

<details class="mcp-en"><summary>英文对照</summary><p>- Verify basic connectivity</p></details>

- 检查能力谈判

<details class="mcp-en"><summary>英文对照</summary><p>- Check capability negotiation</p></details>

2. 迭代测试

<details class="mcp-en"><summary>英文对照</summary><p>2. Iterative testing</p></details>

- 更改服务器

<details class="mcp-en"><summary>英文对照</summary><p>- Make server changes</p></details>

- 重建服务器

<details class="mcp-en"><summary>英文对照</summary><p>- Rebuild the server</p></details>

- 重接这 Inspector

<details class="mcp-en"><summary>英文对照</summary><p>- Reconnect the Inspector</p></details>

- 试验受影响的特性

<details class="mcp-en"><summary>英文对照</summary><p>- Test affected features</p></details>

- 监测信息

<details class="mcp-en"><summary>英文对照</summary><p>- Monitor messages</p></details>

3. 测试边缘大小写

<details class="mcp-en"><summary>英文对照</summary><p>3. Test edge cases</p></details>

- 无效输入

<details class="mcp-en"><summary>英文对照</summary><p>- Invalid inputs</p></details>

- 缺少快速参数

<details class="mcp-en"><summary>英文对照</summary><p>- Missing prompt arguments</p></details>

- 并行业务

<details class="mcp-en"><summary>英文对照</summary><p>- Concurrent operations</p></details>

- 校验错误处理和错误反应

<details class="mcp-en"><summary>英文对照</summary><p>- Verify error handling and error responses</p></details>

## 下一步

#### Inspector 仓库

[Inspector Repository](https://github.com/modelcontextprotocol/inspector)

检查出 MCP Inspector 源代码

<details class="mcp-en"><summary>英文对照</summary><p>Check out the MCP Inspector source code</p></details>

#### 调试指南

[调试指南](/mcp/zh/docs/2025-03-26/tools/debugging)

学习更广泛的调试策略

<details class="mcp-en"><summary>英文对照</summary><p>Learn about broader debugging strategies</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
