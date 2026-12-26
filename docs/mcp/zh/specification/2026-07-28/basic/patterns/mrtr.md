---
title: "多轮往返请求（MRTR）"
outline: 2
prev: false
next: false
editLink: false
---

# 多轮往返请求（MRTR）

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/2026-07-28/basic/patterns/mrtr.mdx)

> Multi Round-Trip Requests
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

**说明**

本版 MCP 规范引入了多轮往返请求（MRTR），取代此前由服务器主动发送请求的方式。服务器必须通过 MRTR 模式向客户端提出 `roots/list`、`sampling/createMessage`、`elicitation/create` 等请求。旧的服务器主动请求模式已不再受支持。这是一项不向后兼容的变更。

<details class="mcp-en"><summary>英文对照</summary><p>Multi Round-Trip Requests (MRTR) was introduced in this version of the MCP specification. This replaces the previous approach of sending server-initiated requests. Servers MUST send server-to-client requests (such as &#96;roots/list&#96;, &#96;sampling/createMessage&#96;, or &#96;elicitation/create&#96;) using the MRTR pattern. The previous pattern of server-initiated requests is no longer supported. This is a breaking change.</p></details>

**说明**

为便于阅读，本页的请求示例省略了 `_meta` 请求元数据（`io.modelcontextprotocol/protocolVersion`、`io.modelcontextprotocol/clientInfo` 和 `io.modelcontextprotocol/clientCapabilities`）。实际发送的每个请求都必须包含 `_meta` 中的必填字段，详见 `_meta`。

[基础协议概览](/mcp/zh/specification/2026-07-28/basic/overview)

<details class="mcp-en"><summary>英文对照</summary><p>For brevity, the request examples on this page omit the &#96;_meta&#96; request metadata (&#96;io.modelcontextprotocol/protocolVersion&#96;, &#96;io.modelcontextprotocol/clientInfo&#96;, and &#96;io.modelcontextprotocol/clientCapabilities&#96;). Every request MUST include the required &#96;_meta&#96; fields; see &#96;_meta&#96;.</p></details>

## 多轮往返请求

MCP 允许服务器在处理客户端请求时通过多种方式向用户索取补充信息，例如 `roots/list`、`sampling/createMessage` 和 `elicitation/create`。多轮往返请求模式为此提供了统一的处理方式，服务器实例之间无需共享存储，负载均衡器也无需维护会话状态。

<details class="mcp-en"><summary>英文对照</summary><p>The Model Context Protocol (MCP) defines several ways for servers to request additional information from users during the processing of client requests (such as &#96;roots/list&#96;, &#96;sampling/createMessage&#96;, or &#96;elicitation/create&#96;). The multi round-trip requests pattern provides a standardized way to handle these server-requests without requiring a shared storage layer across server instances or requiring stateful load balancing.</p></details>

整个流程分为四步。

<details class="mcp-en"><summary>英文对照</summary><p>The high level flow functions as follows:</p></details>

1. 客户端向服务器发送初始请求，带上执行操作所需的参数。

<details class="mcp-en"><summary>英文对照</summary><p>1. Client sends an initial request to the server with the parameters needed to perform the operation.</p></details>

2. 服务器判断还需要其他信息才能处理请求，于是在响应中要求补充信息。

<details class="mcp-en"><summary>英文对照</summary><p>1. Server determines that additional information is required to fulfill the request and responds requesting more information.</p></details>

3. 客户端从用户或其他来源收集信息，携带补充信息重新发送原请求。

<details class="mcp-en"><summary>英文对照</summary><p>1. Client gathers the requested information from the user or other sources, then retries the original request including the additional requested information.</p></details>

4. 服务器确认信息齐全，完成操作并返回最终结果。

<details class="mcp-en"><summary>英文对照</summary><p>1. Server determines it has sufficient information to complete the operation, and responds with the final result.</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant C as Client&#10;    participant S as Server&#10;    C-&gt;&gt;S: client request (id: 1, request params)&#10;    note over S: Server needs more info &lt;br/&gt; to process request.&#10;    S--&gt;&gt;C: Request for additional input.&#10;&#10;    note over C: Client gathers input and &lt;br/&gt; retries initial request.&#10;    C-&gt;&gt;S: client request (id: 2, request params, requested input)&#10;    note over S: Server has enough information &lt;br/&gt; to complete the request.&#10;    S--&gt;&gt;C: Result (id: 2, result)</code></pre>

### 核心类型

MCP 使用以下类型实现上述流程。

<details class="mcp-en"><summary>英文对照</summary><p>This flow is implemented in MCP using the following Types.</p></details>

#### InputRequests

`InputRequests` 对象是一张映射表，包含服务器向客户端提出的请求。键是服务器分配的字符串标识符，值是请求对象，例如 `ElicitRequest`、`CreateMessageRequest` 或 `ListRootsRequest`。

[数据结构参考（Schema）](/mcp/zh/specification/2026-07-28/schema)

<details class="mcp-en"><summary>英文对照</summary><p>An &#96;InputRequests&#96; object is a map of server-client requests. Keys are server-assigned string identifiers; values are request objects (e.g., &#96;ElicitRequest&#96;, &#96;CreateMessageRequest&#96;, or &#96;ListRootsRequest&#96;).</p></details>

*json*

<pre v-pre><code>{&#10;  "github_login": {&#10;    "method": "elicitation/create",&#10;    "params": {&#10;      "mode": "form",&#10;      "message": "Please provide your GitHub username",&#10;      "requestedSchema": {&#10;        "type": "object",&#10;        "properties": {&#10;          "name": { "type": "string" }&#10;        },&#10;        "required": ["name"]&#10;      }&#10;    }&#10;  },&#10;  "capital_of_france": {&#10;    "method": "sampling/createMessage",&#10;    "params": {&#10;      "messages": [&#10;        {&#10;          "role": "user",&#10;          "content": {&#10;            "type": "text",&#10;            "text": "What is the capital of France?"&#10;          }&#10;        }&#10;      ],&#10;      "systemPrompt": "You are a helpful assistant.",&#10;      "maxTokens": 100&#10;    }&#10;  }&#10;}</code></pre>

#### 输入响应

An `InputResponses` 对象是一个客户端响应服务器请求的地图。 密钥对应 `InputRequests` 映射中的密钥;值是每个请求(如 `ElicitResult` , `CreateMessageResult` ，或 `ListRootsResult` )的客户端结果。

[数据结构参考（Schema）](/mcp/zh/specification/2026-07-28/schema)

<details class="mcp-en"><summary>英文对照</summary><p>An &#96;InputResponses&#96; object is a map of client responses to the server requests. Keys correspond to the keys in the &#96;InputRequests&#96; map; values are the client's result for each request (e.g., &#96;ElicitResult&#96;, &#96;CreateMessageResult&#96;, or &#96;ListRootsResult&#96;).</p></details>

*json*

<pre v-pre><code>{&#10;  "github_login": {&#10;    "action": "accept",&#10;    "content": {&#10;      "name": "octocat"&#10;    }&#10;  },&#10;  "capital_of_france": {&#10;    "role": "assistant",&#10;    "content": {&#10;      "type": "text",&#10;      "text": "The capital of France is Paris."&#10;    },&#10;    "model": "claude-3-sonnet-20240307",&#10;    "stopReason": "endTurn"&#10;  }&#10;}</code></pre>

#### 输入需要的复方

一种 `InputRequiredResult` 是 `Result` 的一种，表示在完成请求之前需要额外的输入。

[数据结构参考（Schema）](/mcp/zh/specification/2026-07-28/schema) · [基础协议概览](/mcp/zh/specification/2026-07-28/basic/overview)

<details class="mcp-en"><summary>英文对照</summary><p>An &#96;InputRequiredResult&#96; is a type of &#96;Result&#96;, indicating that additional input is needed before the request can be completed.</p></details>

- `inputRequests` 为可选的 `InputRequests` 映射，其中包含服务器发起、需要客户端处理的请求。

[数据结构参考（Schema）](/mcp/zh/specification/2026-07-28/schema)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;inputRequests&#96; _(optional)_: An &#96;InputRequests&#96; map of server-initiated requests that the client must fulfill.</p></details>

- `requestState` \_(可选)\_:仅对服务器有意义的不透明字符串。 不得 客户端检查，分析，修改，或对其内容做出任何假设。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;requestState&#96; _(optional)_: An opaque string meaningful only to the server. Clients MUST NOT inspect, parse, modify, or make any assumptions about its contents.</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "result": {&#10;    "resultType": "input_required",&#10;    "inputRequests": {&#10;      // Elicitation request.&#10;      "github_login": {&#10;        "method": "elicitation/create",&#10;        "params": {&#10;          "mode": "form",&#10;          "message": "Please provide your GitHub username",&#10;          "requestedSchema": {&#10;            "type": "object",&#10;            "properties": {&#10;              "name": { "type": "string" }&#10;            },&#10;            "required": ["name"]&#10;          }&#10;        }&#10;      },&#10;      // Sampling request.&#10;      "capital_of_france": {&#10;        "method": "sampling/createMessage",&#10;        "params": {&#10;          "messages": [&#10;            {&#10;              "role": "user",&#10;              "content": {&#10;                "type": "text",&#10;                "text": "What is the capital of France?"&#10;              }&#10;            }&#10;          ],&#10;          "modelPreferences": {&#10;            "hints": [{ "name": "claude-3-sonnet" }],&#10;            "intelligencePriority": 0.8,&#10;            "speedPriority": 0.5&#10;          },&#10;          "systemPrompt": "You are a helpful assistant.",&#10;          "maxTokens": 100&#10;        }&#10;      }&#10;    },&#10;    "requestState": "AEAD-protected blob"&#10;  }&#10;}</code></pre>

### 支持的请求

服务器 可以 就下列客户端请求发送 `InputRequiredResult` 回复：

<details class="mcp-en"><summary>英文对照</summary><p>Servers MAY send &#96;InputRequiredResult&#96; responses on the following client requests:</p></details>

| 客户端请求<br><small>Client Request</small> | 支持输入要求<br><small>Supports InputRequiredResult</small> |
| --- | --- |
| `prompts/get`<br>[提示模板（Prompts）](/mcp/zh/specification/2026-07-28/server/prompts) | 是<br><small>Yes</small> |
| `resources/read`<br>[资源（Resources）](/mcp/zh/specification/2026-07-28/server/resources) | 是<br><small>Yes</small> |
| `tools/call`<br>[工具（Tools）](/mcp/zh/specification/2026-07-28/server/tools) | 是<br><small>Yes</small> |

服务器 不得 就任何其他客户端请求发送 `InputRequiredResult` 回复。

<details class="mcp-en"><summary>英文对照</summary><p>Servers MUST NOT send &#96;InputRequiredResult&#96; responses on any other client requests.</p></details>

### 基本工作流程

基本的工作流程描述服务器如何作为客户端-服务器请求的一部分，请求客户端提供额外的输入。 在这个例子中，我们使用 `tools/call` 作为客户端请求，但同样的模式适用于上述任何支持请求。

<details class="mcp-en"><summary>英文对照</summary><p>The basic workflow describes how a server can request additional input from the client as part of a client-server request. In this example we use &#96;tools/call&#96; as the client request, but the same pattern applies to any of the supported requests listed above.</p></details>

值得注意的是，它允许服务器请求额外信息而不保持任何服务器侧状态。 服务器将任何需要的上下文编码到 `requestState` 字段，客户端在重试时回响。

<details class="mcp-en"><summary>英文对照</summary><p>Notably, it allows servers to request additional information without maintaining any server-side state. The server encodes any needed context into the &#96;requestState&#96; field, which the client echoes back on retry.</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    participant U as User&#10;    participant C as Client&#10;    participant S as Server&#10;    C-&gt;&gt;S: tools/call (id: 1)&#10;    note over S: Server needs more info via Elicitation&#10;    S--&gt;&gt;C: InputRequiredResult (id: 1, ElicitRequest, requestState)&#10;    note over C,S: Initial Request Terminated&#10;&#10;    C-&gt;&gt;U: Prompts user for input&#10;    U--&gt;&gt;C: Provides responses&#10;&#10;    note over C: Client retries tool call &lt;br/&gt; with inputResponses and requestState&#10;    C-&gt;&gt;S: tools/call (id: 2, ElicitResult, requestState)&#10;    note over S: Server reconstitutes state&lt;br/&gt;Completes execution&#10;    S--&gt;&gt;C: Result (id: 2, CallToolResult)</code></pre>

注意每个步骤中的请求是完全独立的：服务器处理重试时不需要超出重试请求中直接显示的信息以外的任何信息。

<details class="mcp-en"><summary>英文对照</summary><p>Note that the requests in each step are completely independent: the server processing the retry does not need any information beyond what is directly present in the retry request.</p></details>

#### 服务器要求(基本工作流程)

1. 服务器 可以 对任何支持的客户端请求以 `InputRequiredResult` 回应。

[supported client request](https://modelcontextprotocol.io/specification/2026-07-28/basic/patterns/mrtr#supported-requests)

<details class="mcp-en"><summary>英文对照</summary><p>1. Servers MAY respond to any supported client request with an &#96;InputRequiredResult&#96;.</p></details>

1. `InputRequiredResult` 可以 包括一个 `inputRequests` 字段。

<details class="mcp-en"><summary>英文对照</summary><p>1. The &#96;InputRequiredResult&#96; MAY include an &#96;inputRequests&#96; field.</p></details>

- `inputRequests` 密钥是服务器指定的标识符， 必须 在请求范围内是独一无二的。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;inputRequests&#96; keys are server assigned identifiers and MUST be unique within the scope of the request.</p></details>

- `inputRequests` 值是请求对象， 必须 是 `ElicitRequest` , `CreateMessageRequest` ，或 `ListRootsRequest` 之一

[数据结构参考（Schema）](/mcp/zh/specification/2026-07-28/schema)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;inputRequests&#96; values are request objects that MUST be one of &#96;ElicitRequest&#96;, &#96;CreateMessageRequest&#96;, or &#96;ListRootsRequest&#96;</p></details>

1. `InputRequiredResult` 可以 包括一个 `requestState` 字段。 如果指定，此字段仅对服务器不透明。 服务器可以任意格式(如base64-encoded JSON，加密JWT，序列化二进制)对状态进行编码。

<details class="mcp-en"><summary>英文对照</summary><p>1. The &#96;InputRequiredResult&#96; MAY include a &#96;requestState&#96; field. If specified, this field is an opaque string meaningful only to the server. Servers are free to encode the state in any format (e.g. base64-encoded JSON, encrypted JWT, serialized binary).</p></details>

1. 如果客户端请求包含一个 `requestState` 字段，服务器 必须 将 `requestState` 视为攻击者控制的输入。 如果 `requestState` 影响授权，资源访问，或业务逻辑，服务器 必须 保护它的完整性(例如。 HMAC或AEAD)和 必须 拒绝不验证的状态。 只有在篡改不会造成比请求失败更糟糕的情形下，才能省略诚信保护 可以 .

<details class="mcp-en"><summary>英文对照</summary><p>1. If a client request contains a &#96;requestState&#96; field, servers MUST treat &#96;requestState&#96; as an attacker-controlled input. If &#96;requestState&#96; influences authorization, resource access, or business logic, servers MUST protect its integrity (e.g. HMAC or AEAD) and MUST reject state that fails verification. Integrity protection MAY be omitted only when tampering can cause nothing worse than request failure.</p></details>

1. 为防止重放，服务器应该将下列内容纳入受完整性保护的 `requestState` 载荷，并在接收后逐项验证。

<details class="mcp-en"><summary>英文对照</summary><p>1. To prevent replay, servers SHOULD include the following inside the integrity-protected &#96;requestState&#96; payload and verify each on receipt:</p></details>

- 被认证的校长，拒绝由不同校长提出的国家。

<details class="mcp-en"><summary>英文对照</summary><p>- the authenticated principal, rejecting state presented by a different principal.</p></details>

- 短期限，在过期后拒绝状态;

<details class="mcp-en"><summary>英文对照</summary><p>- a short expiry (TTL), rejecting state presented after it lapses;</p></details>

- 原始请求的标识符，例如方法名称及其显著参数的文摘，拒绝在请求中提出的不匹配的状态。

<details class="mcp-en"><summary>英文对照</summary><p>- an identifier for the originating request, e.g. the method name and a digest of its salient parameters, rejecting state presented on a request that does not match.</p></details>

**警告**

注意这些措施束缚了重播窗口，防止了交叉用户和交叉请求的重复使用，但本身并不能保证单次使用。 给定 `requestState` 必须最多消耗一次的服务器(例如一次性赎回) 必须 强制使用这个不常变的服务器侧。

<details class="mcp-en"><summary>英文对照</summary><p>Note that these measures bound the replay window and prevent cross-user and cross-request reuse, but do not by themselves guarantee single-use. Servers for which a given &#96;requestState&#96; must be consumed at most once (e.g., one-time redemptions) MUST enforce that invariant server-side.</p></details>

1. 服务器 必须 在每 `InputRequiredResult` 个响应中至少包括一个 `inputRequests` 或 `requestState` .

<details class="mcp-en"><summary>英文对照</summary><p>1. Servers MUST include at least one of &#96;inputRequests&#96; or &#96;requestState&#96; in every &#96;InputRequiredResult&#96; response.</p></details>

1. 服务器 不得 发送一个 `inputRequests` ，客户端尚未声明其能力支持。 例如，如果客户端不声明支持 `elicitation` ，服务器 不得 在 `inputRequests` 字段中包含任何 `elicitation/create` 请求。

<details class="mcp-en"><summary>英文对照</summary><p>1. Servers MUST NOT send an &#96;inputRequests&#96; that the client has not declared support for in its capabilities. For example, if a client does not declare support for &#96;elicitation&#96;, the server MUST NOT include any &#96;elicitation/create&#96; requests in the &#96;inputRequests&#96; field.</p></details>

1. 服务器 不得 假设客户端将完成 `inputRequests` 或重试原请求。 服务器 可以 如果想要反复提示用户获取信息，直到他们得到完成请求所需的东西，则选择在同一请求中多次尝试时返回一个 `InputRequiredResult` .

<details class="mcp-en"><summary>英文对照</summary><p>1. Servers MUST NOT assume that clients will fulfill the &#96;inputRequests&#96; or retry the original request. Servers MAY choose to return an &#96;InputRequiredResult&#96; on multiple attempts at the same request if they want to repeatedly prompt the user for information until they have what they need to complete the request.</p></details>

#### 客户需求(基本工作流程)

1. 如果客户端收到包含 `inputRequests` 字段的 `InputRequiredResult` ，客户端 必须 在重试原请求之前先构建请求输入。 如果 `InputRequiredResult` 确实\_not\_包含 `inputRequests` 字段，客户端 可以 立即重试原请求。

<details class="mcp-en"><summary>英文对照</summary><p>1. If a client receives an &#96;InputRequiredResult&#96; that contains the &#96;inputRequests&#96; field, the client MUST construct the requested inputs before retrying the original request. If the &#96;InputRequiredResult&#96; does _not_ contain the &#96;inputRequests&#96; field, the client MAY retry the original request immediately.</p></details>

1. 如果一个 `InputRequiredResult` 包含 `requestState` 字段，客户端 必须 在重试原请求时回溯该字段的确切值。 不得 客户端检查，分析，修改，或对 `requestState` 内容做出任何假设。 如果 `InputRequiredResult` 没有包含 `requestState` 字段，客户端 不得 在重试中包含一个字段。

<details class="mcp-en"><summary>英文对照</summary><p>1. If an &#96;InputRequiredResult&#96; contains the &#96;requestState&#96; field, the client MUST echo back the exact value of that field when retrying the original request. Clients MUST NOT inspect, parse, modify, or make any assumptions about the &#96;requestState&#96; contents. If the &#96;InputRequiredResult&#96; does not contain a &#96;requestState&#96; field, the client MUST NOT include one in the retry.</p></details>

1. JSON-RPC `id` 必须 初回请求和复试之间是不同的，因为它们是独立的请求。

<details class="mcp-en"><summary>英文对照</summary><p>1. The JSON-RPC &#96;id&#96; MUST be different between the initial request and the retry, as they are independent requests.</p></details>

1. `inputRequests` 和 `requestState` 字段都只影响客户端对原始请求的重试。 不得 用于客户端可能同时发送的任何其他请求。

<details class="mcp-en"><summary>英文对照</summary><p>1. Both the &#96;inputRequests&#96; and &#96;requestState&#96; fields affect only the client's retry of the original request. They MUST NOT be used for any other request that the client may be sending in parallel.</p></details>

### 错误处理

服务器 应该 验证客户端提供的数据是有效的 `InputResponses` 对象，并且可以正确解析内部的信息。 协议错误(malform JSON，无效的chema，内部服务器错误) 应该 返回一个 JSON-RPC 错误响应，并附有适当的错误代码和消息。

<details class="mcp-en"><summary>英文对照</summary><p>Servers SHOULD validate that the data provided by the client is a valid &#96;InputResponses&#96; object and that the information inside can be correctly parsed. Protocol errors (malformed JSON, invalid schema, internal server errors) SHOULD return a JSON-RPC error response with an appropriate error code and message.</p></details>

如果在 `InputResponses` 对象中提供了额外的，意想不到的参数，服务器 应该 忽略了它不承认或不需要的任何信息。

<details class="mcp-en"><summary>英文对照</summary><p>If additional, unexpected parameters are provided in the &#96;InputResponses&#96; object, the server SHOULD ignore any information it does not recognize or need.</p></details>

如果客户端未能发送之前 `InputRequests` 中所要求的全部信息，且缺失的信息是服务器处理请求的必要条件，服务器 应该 以新的 `InputRequiredResult` 再次请求缺失信息，而不是返回错误。

<details class="mcp-en"><summary>英文对照</summary><p>If the client fails to send all the information requested in a previous &#96;InputRequests&#96;, and the missing information is necessary for the server to process the request, the server SHOULD respond with a new &#96;InputRequiredResult&#96; requesting the missing information again, rather than returning an error.</p></details>

### 安全注意事项

因为 `requestState` 通过客户端，恶意或失密客户端可能会试图修改它以改变服务器行为，绕行授权检查，或腐败服务器逻辑。 服务器 必须 验证上述服务器要求中所述的请求状态。

[server requirements](https://modelcontextprotocol.io/specification/2026-07-28/basic/patterns/mrtr#server-requirements-basic-workflow)

<details class="mcp-en"><summary>英文对照</summary><p>Because &#96;requestState&#96; passes through the client, malicious or compromised clients could attempt to modify it to alter server behavior, bypass authorization checks, or corrupt server logic. Servers MUST validate request state as described in the server requirements above.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
