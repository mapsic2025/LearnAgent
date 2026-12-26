---
title: "自动补全"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 自动补全

[译文目录](/mcp/official)　/　Draft · 草案，内容可能变化　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/draft/server/utilities/completion.mdx)

> Completion
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

模型上下文协议 ( MCP )为服务器提供了一种标准的方法，为提示和资源模板的参数提供自动补全建议。 当用户为特定提示(以名称识别)或资源模板(以URI识别)填充参数值时，服务器可以提供上下文建议。

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) provides a standardized way for servers to offer autocompletion suggestions for the arguments of prompts and resource templates. When users are filling in argument values for a specific prompt (identified by name) or resource template (identified by URI), servers can provide contextual suggestions.</p></details>

**说明**

为便于阅读，本页的请求示例省略了 `_meta` 请求元数据（`io.modelcontextprotocol/protocolVersion`、`io.modelcontextprotocol/clientInfo` 和 `io.modelcontextprotocol/clientCapabilities`）。实际发送的每个请求都必须包含 `_meta` 中的必填字段，详见 `_meta`。

[基础协议概览](/mcp/zh/specification/draft/basic/overview)

<details class="mcp-en"><summary>英文对照</summary><p>For brevity, the request examples on this page omit the &#96;_meta&#96; request metadata (&#96;io.modelcontextprotocol/protocolVersion&#96;, &#96;io.modelcontextprotocol/clientInfo&#96;, and &#96;io.modelcontextprotocol/clientCapabilities&#96;). Every request MUST include the required &#96;_meta&#96; fields; see &#96;_meta&#96;.</p></details>

## 用户交互模式

在 MCP 中完成，旨在支持类似于IDE代码完成的交互式用户体验。

<details class="mcp-en"><summary>英文对照</summary><p>Completion in MCP is designed to support interactive user experiences similar to IDE code completion.</p></details>

例如，应用程序可能在下拉或弹出菜单中显示完成建议作为用户类型，能够从可用的选项中过滤和选择。

<details class="mcp-en"><summary>英文对照</summary><p>For example, applications may show completion suggestions in a dropdown or popup menu as users type, with the ability to filter and select from available options.</p></details>

然而，执行是自由的，可以通过任何适合其需要的接口模式来显示完成情况——协议本身没有规定任何具体的用户互动模式。

<details class="mcp-en"><summary>英文对照</summary><p>However, implementations are free to expose completion through any interface pattern that suits their needs—the protocol itself does not mandate any specific user interaction model.</p></details>

## 能力

支持完成的服务器 必须 声明 `completions` 能力：

<details class="mcp-en"><summary>英文对照</summary><p>Servers that support completions MUST declare the &#96;completions&#96; capability:</p></details>

*json*

<pre v-pre><code>{&#10;  "capabilities": {&#10;    "completions": {}&#10;  }&#10;}</code></pre>

## 协议消息

### 请求完成

为了获得完成建议，客户端发送一个 `completion/complete` 请求，具体说明正在通过一个参考类型完成哪些内容：

<details class="mcp-en"><summary>英文对照</summary><p>To get completion suggestions, clients send a &#96;completion/complete&#96; request specifying what is being completed through a reference type:</p></details>

请：

<details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "method": "completion/complete",&#10;  "params": {&#10;    "ref": {&#10;      "type": "ref/prompt",&#10;      "name": "code_review"&#10;    },&#10;    "argument": {&#10;      "name": "language",&#10;      "value": "py"&#10;    }&#10;  }&#10;}</code></pre>

答复：

<details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "result": {&#10;    "resultType": "complete",&#10;    "completion": {&#10;      "values": ["python", "pytorch", "pyside"],&#10;      "total": 10,&#10;      "hasMore": true&#10;    }&#10;  }&#10;}</code></pre>

对于具有多个参数的提示或URI模板，客户端应当将之前的完成内容包含在 `context.arguments` 对象中，以便为后续请求提供上下文。

<details class="mcp-en"><summary>英文对照</summary><p>For prompts or URI templates with multiple arguments, clients should include previous completions in the &#96;context.arguments&#96; object to provide context for subsequent requests.</p></details>

请：

<details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "method": "completion/complete",&#10;  "params": {&#10;    "ref": {&#10;      "type": "ref/prompt",&#10;      "name": "code_review"&#10;    },&#10;    "argument": {&#10;      "name": "framework",&#10;      "value": "fla"&#10;    },&#10;    "context": {&#10;      "arguments": {&#10;        "language": "python"&#10;      }&#10;    }&#10;  }&#10;}</code></pre>

答复：

<details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "result": {&#10;    "resultType": "complete",&#10;    "completion": {&#10;      "values": ["flask"],&#10;      "total": 1,&#10;      "hasMore": false&#10;    }&#10;  }&#10;}</code></pre>

### 参考类型

协议支持两种类型的完成引用：

<details class="mcp-en"><summary>英文对照</summary><p>The protocol supports two types of completion references:</p></details>

| 类型<br><small>Type</small> | 说明<br><small>Description</small> | 示例<br><small>Example</small> |
| --- | --- | --- |
| `ref/prompt` | 引用一个名词提示<br><small>References a prompt by name</small> | `{"type": "ref/prompt", "name": "code_review"}` |
| `ref/resource` | 引用资源 URI 或 URI 模板<br><small>References a resource URI or URI template</small> | `{"type": "ref/resource", "uri": "file:///{path}"}` |

### 完成结果

服务器返回一系列按相关性排序的完成值，其内容为：

<details class="mcp-en"><summary>英文对照</summary><p>Servers return an array of completion values ranked by relevance, with:</p></details>

-每份答复最多100件

<details class="mcp-en"><summary>英文对照</summary><p>- Maximum 100 items per response</p></details>

-可选的可选匹配总数

<details class="mcp-en"><summary>英文对照</summary><p>- Optional total number of available matches</p></details>

- 布尔表示是否还有其他结果

<details class="mcp-en"><summary>英文对照</summary><p>- Boolean indicating if additional results exist</p></details>

## 消息流

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant Client&#10;    participant Server&#10;&#10;    Note over Client: User types argument&#10;    Client-&gt;&gt;Server: completion/complete&#10;    Server--&gt;&gt;Client: Completion suggestions&#10;&#10;    Note over Client: User continues typing&#10;    Client-&gt;&gt;Server: completion/complete&#10;    Server--&gt;&gt;Client: Refined suggestions</code></pre>

## 数据类型

### 请求完成

- `ref` : A `PromptReference` 或 `ResourceTemplateReference` . 对于 `ResourceTemplateReference` , `uri` 是一个URI或URI模板。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;ref&#96;: A &#96;PromptReference&#96; or &#96;ResourceTemplateReference&#96;. For &#96;ResourceTemplateReference&#96;, &#96;uri&#96; is a URI or URI template.</p></details>

- `argument` :包含：

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;argument&#96;: Object containing:</p></details>

- `name` :参数名称

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;name&#96;: Argument name</p></details>

- `value` :当前值

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;value&#96;: Current value</p></details>

- `context` :包含：

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;context&#96;: Optional object containing:</p></details>

- `arguments` :可选的将已经解析的参数名称映射到它们的值。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;arguments&#96;: Optional mapping of already-resolved argument names to their values.</p></details>

### 完整结果

- `completion` :包含：

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;completion&#96;: Object containing:</p></details>

- `values` :建议组合(最多100个)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;values&#96;: Array of suggestions (max 100)</p></details>

- `total` :可选总匹配

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;total&#96;: Optional total matches</p></details>

- `hasMore` :可选附加结果旗

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;hasMore&#96;: Optional additional results flag</p></details>

## 错误处理

服务器 应该 返回常见故障的标准 JSON-RPC 错误：

<details class="mcp-en"><summary>英文对照</summary><p>Servers SHOULD return standard JSON-RPC errors for common failure cases:</p></details>

- 找不到方法： `-32601` (不支持能力)

<details class="mcp-en"><summary>英文对照</summary><p>- Method not found: &#96;-32601&#96; (Capability not supported)</p></details>

- 无效的提示名称： `-32602` (无效参数)

<details class="mcp-en"><summary>英文对照</summary><p>- Invalid prompt name: &#96;-32602&#96; (Invalid params)</p></details>

- 缺少必要的论据： `-32602` (无效参数)

<details class="mcp-en"><summary>英文对照</summary><p>- Missing required arguments: &#96;-32602&#96; (Invalid params)</p></details>

- 内部错误： `-32603` (内部错误)

<details class="mcp-en"><summary>英文对照</summary><p>- Internal errors: &#96;-32603&#96; (Internal error)</p></details>

## 实现注意事项

1. 服务器 应该 :

<details class="mcp-en"><summary>英文对照</summary><p>1. Servers SHOULD:</p></details>

-按相关性排序的返回建议

<details class="mcp-en"><summary>英文对照</summary><p>- Return suggestions sorted by relevance</p></details>

- 酌情实施模糊的匹配

<details class="mcp-en"><summary>英文对照</summary><p>- Implement fuzzy matching where appropriate</p></details>

- 要求完成的费率限制

<details class="mcp-en"><summary>英文对照</summary><p>- Rate limit completion requests</p></details>

- 验证所有输入

<details class="mcp-en"><summary>英文对照</summary><p>- Validate all inputs</p></details>

2. 客户端 应该 :

<details class="mcp-en"><summary>英文对照</summary><p>2. Clients SHOULD:</p></details>

- 取消快速完成请求

<details class="mcp-en"><summary>英文对照</summary><p>- Debounce rapid completion requests</p></details>

- 酌情取得缓存完成结果

<details class="mcp-en"><summary>英文对照</summary><p>- Cache completion results where appropriate</p></details>

- 处理缺失或部分结果优雅

<details class="mcp-en"><summary>英文对照</summary><p>- Handle missing or partial results gracefully</p></details>

## 安全

执行 必须 :

<details class="mcp-en"><summary>英文对照</summary><p>Implementations MUST:</p></details>

- 验证所有完成投入

<details class="mcp-en"><summary>英文对照</summary><p>- Validate all completion inputs</p></details>

- 执行适当的限制费率措施

<details class="mcp-en"><summary>英文对照</summary><p>- Implement appropriate rate limiting</p></details>

- 控制敏感建议的访问

<details class="mcp-en"><summary>英文对照</summary><p>- Control access to sensitive suggestions</p></details>

- 防止基于完成的信息披露

<details class="mcp-en"><summary>英文对照</summary><p>- Prevent completion-based information disclosure</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
