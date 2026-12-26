---
title: "根目录（Roots）"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 根目录（Roots）

[译文目录](/mcp/official)　/　Draft · 草案，内容可能变化　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/draft/client/roots.mdx)

> Roots
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

**警告**

折价：根子特性在协议版本 `2026-07-28` ( SEP -2577)时被折价。 根据该特征生命周期政策，在修订发布后，该特征至少保留12个月，然后才有资格被清除。 新执行 不应 通过它;现有执行 应该 通过工具参数，资源URI，或服务器配置，迁移到通过目录或文件。 参见已弃用的特征注册。

[SEP-2577](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2577) · [功能生命周期与弃用](/mcp/zh/community/feature-lifecycle) · [已弃用与已移除的功能](/mcp/zh/specification/draft/deprecated)

<details class="mcp-en"><summary>英文对照</summary><p>Deprecated: The Roots feature is deprecated as of protocol version &#96;2026-07-28&#96; (SEP-2577). Under the feature lifecycle policy, it remains in the specification for at least twelve months after that revision's release before it becomes eligible for removal. New implementations SHOULD NOT adopt it; existing implementations SHOULD migrate to passing directories or files via tool parameters, resource URIs, or server configuration. See the deprecated features registry.</p></details>

模型上下文协议 ( MCP )为客户端提供了一个标准的方法，让文件系统"基础"暴露在服务器上。 根向服务器通报客户端认为相关的目录和文件，这样服务器就可以相应地将业务重点集中起来。 它们是信息指导，而不是一个准入控制机制。 协议不强制服务器留在根内。 服务器可以从支持客户端中请求根列表。

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) provides a standardized way for clients to expose filesystem "roots" to servers. Roots inform servers about the directories and files the client considers relevant, so that servers can focus their operations accordingly. They are informational guidance rather than an access-control mechanism. The protocol does not enforce that servers stay within roots. Servers can request the list of roots from supporting clients.</p></details>

## 用户交互模式

MCP 中的根一般通过工作空间或项目配置接口曝光。

<details class="mcp-en"><summary>英文对照</summary><p>Roots in MCP are typically exposed through workspace or project configuration interfaces.</p></details>

例如，执行可以提供工作空间/项目拾取器，允许用户选择服务器应访问的目录和文件。 这可以与从版本控制系统或项目文件自动工作空间检测相结合。

<details class="mcp-en"><summary>英文对照</summary><p>For example, implementations could offer a workspace/project picker that allows users to select directories and files the server should have access to. This can be combined with automatic workspace detection from version control systems or project files.</p></details>

然而，执行是自由的，可以通过任何适合其需要的接口模式暴露根源——协议本身并没有规定任何具体的用户互动模式。

<details class="mcp-en"><summary>英文对照</summary><p>However, implementations are free to expose roots through any interface pattern that suits their needs—the protocol itself does not mandate any specific user interaction model.</p></details>

## 能力

支持根目录的客户端必须在每个请求的 `_meta.io.modelcontextprotocol/clientCapabilities` 中声明 `roots` 能力。

<details class="mcp-en"><summary>英文对照</summary><p>Clients that support roots MUST declare the &#96;roots&#96; capability in &#96;_meta.io.modelcontextprotocol/clientCapabilities&#96; on each request:</p></details>

*json*

<pre v-pre><code>{&#10;  "_meta": {&#10;    "io.modelcontextprotocol/clientCapabilities": {&#10;      "roots": {}&#10;    }&#10;  }&#10;}</code></pre>

## 协议消息

### 列出根

为了在客户端请求处理过程中获取根，服务器发送一个 `InputRequiredResult` 包含一个 `roots/list` 请求：

<details class="mcp-en"><summary>英文对照</summary><p>To retrieve roots during the processing of a client request, servers send an &#96;InputRequiredResult&#96; containing a &#96;roots/list&#96; request:</p></details>

输入请求(在内部交付 `InputRequiredResult.inputRequests` ):

[多轮往返请求（MRTR）](/mcp/zh/specification/draft/basic/patterns/mrtr)

<details class="mcp-en"><summary>英文对照</summary><p>Input request (delivered inside &#96;InputRequiredResult.inputRequests&#96;):</p></details>

*json*

<pre v-pre><code>{&#10;  "method": "roots/list"&#10;}</code></pre>

客户端结果(在重复测试时返回 `inputResponses` ):

<details class="mcp-en"><summary>英文对照</summary><p>Client result (returned inside &#96;inputResponses&#96; on the retried request):</p></details>

*json*

<pre v-pre><code>{&#10;  "roots": [&#10;    {&#10;      "uri": "file:///home/user/projects/myproject",&#10;      "name": "My Project"&#10;    }&#10;  ]&#10;}</code></pre>

## 消息流

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant Server&#10;    participant Client&#10;&#10;    Note over Server,Client: Initial Request&#10;    Client-&gt;&gt;Server: tools/call(id: 1)&#10;    Server--&gt;&gt;Client: InputRequiredResult(roots/list)&#10;    Client-&gt;&gt;Server: tools/call(id: 2, inputResponses{key: roots} + requestState)</code></pre>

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

如果发生错误，客户端不需要用错误消息重播初始调用，因为服务器不等待用 `InputRequiredResult` 模式回复。

<details class="mcp-en"><summary>英文对照</summary><p>If an error occurs, the client does not need to replay the initial call with an error message as the server is not waiting for a response with the &#96;InputRequiredResult&#96; pattern.</p></details>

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

-在行动中尊重根界限

<details class="mcp-en"><summary>英文对照</summary><p>- Respect root boundaries in operations</p></details>

- 适当的缓存根信息

<details class="mcp-en"><summary>英文对照</summary><p>- Cache root information appropriately</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
