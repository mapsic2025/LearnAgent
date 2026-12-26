---
title: "根目录（Roots）"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 根目录（Roots）

[译文目录](/mcp/official)　/　2025-11-25 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2025-11-25/client/roots.mdx)

> Roots
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

模型上下文协议 ( MCP )为客户端提供了一个标准的方法，让文件系统"基础"暴露在服务器上。 根定义服务器可以在文件系统内运行的边界，让他们能够了解他们可以访问的目录和文件。 服务器可以从支持客户端处请求根列表，并在该列表更改时收到通知。

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) provides a standardized way for clients to expose filesystem "roots" to servers. Roots define the boundaries of where servers can operate within the filesystem, allowing them to understand which directories and files they have access to. Servers can request the list of roots from supporting clients and receive notifications when that list changes.</p></details>

## 用户交互模式

MCP 中的根一般通过工作空间或项目配置接口曝光。

<details class="mcp-en"><summary>英文对照</summary><p>Roots in MCP are typically exposed through workspace or project configuration interfaces.</p></details>

例如，执行可以提供工作空间/项目拾取器，允许用户选择服务器应访问的目录和文件。 这可以与从版本控制系统或项目文件自动工作空间检测相结合。

<details class="mcp-en"><summary>英文对照</summary><p>For example, implementations could offer a workspace/project picker that allows users to select directories and files the server should have access to. This can be combined with automatic workspace detection from version control systems or project files.</p></details>

然而，执行是自由的，可以通过任何适合其需要的接口模式暴露根源——协议本身并没有规定任何具体的用户互动模式。

<details class="mcp-en"><summary>英文对照</summary><p>However, implementations are free to expose roots through any interface pattern that suits their needs—the protocol itself does not mandate any specific user interaction model.</p></details>

## 能力

支持根 必须 的客户端在初始化时声明 `roots` 能力：

[生命周期](/mcp/zh/specification/2025-11-25/basic/lifecycle)

<details class="mcp-en"><summary>英文对照</summary><p>Clients that support roots MUST declare the &#96;roots&#96; capability during initialization:</p></details>

*json*

<pre v-pre><code>{&#10;  "capabilities": {&#10;    "roots": {&#10;      "listChanged": true&#10;    }&#10;  }&#10;}</code></pre>

`listChanged` 表示客户端是否会在根列表变化时发出通知。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;listChanged&#96; indicates whether the client will emit notifications when the list of roots changes.</p></details>

## 协议消息

### 列出根

要获取根，服务器发送一个 `roots/list` 请求：

<details class="mcp-en"><summary>英文对照</summary><p>To retrieve roots, servers send a &#96;roots/list&#96; request:</p></details>

请：

<details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "method": "roots/list"&#10;}</code></pre>

答复：

<details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "result": {&#10;    "roots": [&#10;      {&#10;        "uri": "file:///home/user/projects/myproject",&#10;        "name": "My Project"&#10;      }&#10;    ]&#10;  }&#10;}</code></pre>

### 根列表更改

当根位改变时，支持 `listChanged` 必须 的客户端会发送通知：

<details class="mcp-en"><summary>英文对照</summary><p>When roots change, clients that support &#96;listChanged&#96; MUST send a notification:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "method": "notifications/roots/list_changed"&#10;}</code></pre>

## 消息流

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant Server&#10;    participant Client&#10;&#10;    Note over Server,Client: Discovery&#10;    Server-&gt;&gt;Client: roots/list&#10;    Client--&gt;&gt;Server: Available roots&#10;&#10;    Note over Server,Client: Changes&#10;    Client--)Server: notifications/roots/list_changed&#10;    Server-&gt;&gt;Client: roots/list&#10;    Client--&gt;&gt;Server: Updated roots</code></pre>

## 数据类型

### 根号

根定义包括：

<details class="mcp-en"><summary>英文对照</summary><p>A root definition includes:</p></details>

- `uri` :根部唯一标识符。 这 必须 是当前规范中的 `file://` URI.

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;uri&#96;: Unique identifier for the root. This MUST be a &#96;file://&#96; URI in the current specification.</p></details>

- `name` :可选的人类可读名称，用于展示目的。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;name&#96;: Optional human-readable name for display purposes.</p></details>

不同用途的示例根：

<details class="mcp-en"><summary>英文对照</summary><p>Example roots for different use cases:</p></details>

#### 项目目录

*json*

<pre v-pre><code>{&#10;  "uri": "file:///home/user/projects/myproject",&#10;  "name": "My Project"&#10;}</code></pre>

#### 多个仓库

*json*

<pre v-pre><code>[&#10;  {&#10;    "uri": "file:///home/user/repos/frontend",&#10;    "name": "Frontend Repository"&#10;  },&#10;  {&#10;    "uri": "file:///home/user/repos/backend",&#10;    "name": "Backend Repository"&#10;  }&#10;]</code></pre>

## 错误处理

客户端 应该 返回标准 JSON-RPC 常见故障的误差：

<details class="mcp-en"><summary>英文对照</summary><p>Clients SHOULD return standard JSON-RPC errors for common failure cases:</p></details>

- 客户端不支持根 `-32601` (找不到方法)

<details class="mcp-en"><summary>英文对照</summary><p>- Client does not support roots: &#96;-32601&#96; (Method not found)</p></details>

- 内部错误： `-32603`

<details class="mcp-en"><summary>英文对照</summary><p>- Internal errors: &#96;-32603&#96;</p></details>

示例错误：

<details class="mcp-en"><summary>英文对照</summary><p>Example error:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "error": {&#10;    "code": -32601,&#10;    "message": "Roots not supported",&#10;    "data": {&#10;      "reason": "Client does not have roots capability"&#10;    }&#10;  }&#10;}</code></pre>

## 安全注意事项

1. 客户端 必须 :

<details class="mcp-en"><summary>英文对照</summary><p>1. Clients MUST:</p></details>

- 只有在有适当权限的情况下才能暴露根部

<details class="mcp-en"><summary>英文对照</summary><p>- Only expose roots with appropriate permissions</p></details>

- 验证所有根URI，以防止路径转弯

<details class="mcp-en"><summary>英文对照</summary><p>- Validate all root URIs to prevent path traversal</p></details>

- 实施适当的出入控制

<details class="mcp-en"><summary>英文对照</summary><p>- Implement proper access controls</p></details>

- 监测根的无障碍性

<details class="mcp-en"><summary>英文对照</summary><p>- Monitor root accessibility</p></details>

2. 服务器 应该 :

<details class="mcp-en"><summary>英文对照</summary><p>2. Servers SHOULD:</p></details>

- 处理无法找到根头的案件

<details class="mcp-en"><summary>英文对照</summary><p>- Handle cases where roots become unavailable</p></details>

-在行动期间尊重根边界

<details class="mcp-en"><summary>英文对照</summary><p>- Respect root boundaries during operations</p></details>

- 对照所提供的根来验证所有路径

<details class="mcp-en"><summary>英文对照</summary><p>- Validate all paths against provided roots</p></details>

## 实现指南

1. 客户端 应该 :

<details class="mcp-en"><summary>英文对照</summary><p>1. Clients SHOULD:</p></details>

-在向服务器暴露根基之前，请用户表示同意

<details class="mcp-en"><summary>英文对照</summary><p>- Prompt users for consent before exposing roots to servers</p></details>

-为根管理提供明确的用户界面

<details class="mcp-en"><summary>英文对照</summary><p>- Provide clear user interfaces for root management</p></details>

-在曝光前验证根存取

<details class="mcp-en"><summary>英文对照</summary><p>- Validate root accessibility before exposing</p></details>

- 监测根变化

<details class="mcp-en"><summary>英文对照</summary><p>- Monitor for root changes</p></details>

2. 服务器 应该 :

<details class="mcp-en"><summary>英文对照</summary><p>2. Servers SHOULD:</p></details>

-在使用前检查根部能力

<details class="mcp-en"><summary>英文对照</summary><p>- Check for roots capability before usage</p></details>

- 处理根列表的优雅更改

<details class="mcp-en"><summary>英文对照</summary><p>- Handle root list changes gracefully</p></details>

-在行动中尊重根界限

<details class="mcp-en"><summary>英文对照</summary><p>- Respect root boundaries in operations</p></details>

- 适当的缓存根信息

<details class="mcp-en"><summary>英文对照</summary><p>- Cache root information appropriately</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
