---
title: "技能扩展"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 技能扩展

[译文目录](/mcp/official)　/　MCP 扩展　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/extensions/skills/overview.mdx)

> Skills
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

从 MCP 服务器中发现并读取代理技能

<details class="mcp-en"><summary>英文对照</summary><p>Discover and read Agent Skills from MCP servers</p></details>

特技库包含官方技能扩展已公布的规范( `io.modelcontextprotocol/skills` ). SEP -2640是最终决赛。

[ext-skills repository](https://github.com/modelcontextprotocol/ext-skills) · [SEP-2640 · 技能扩展](/mcp/zh/sep-2640)

<details class="mcp-en"><summary>英文对照</summary><p>The ext-skills repository contains the published specification for the official Skills extension (&#96;io.modelcontextprotocol/skills&#96;). SEP-2640 is Final.</p></details>

"技能over " MCP 工作组维持延期。 SDK和主机支持仍在执行中;目前覆盖范围请参见客户端支持矩阵和执行列表。

[通过 MCP 提供技能的工作组章程](/mcp/zh/community/working-groups/skills-over-mcp) · [扩展支持矩阵](/mcp/zh/extensions/client-matrix) · [implementations list](https://github.com/modelcontextprotocol/ext-skills/blob/main/docs/implementations.md)

<details class="mcp-en"><summary>英文对照</summary><p>The Skills Over MCP Working Group maintains the extension. SDK and host support is still being implemented; see the client support matrix and implementations list for current coverage.</p></details>

#### modelcontextprotocol/ext-skills

[参考链接](https://github.com/modelcontextprotocol/ext-skills)

技能超标的规范和文档 MCP .

<details class="mcp-en"><summary>英文对照</summary><p>Specification and documentation for Skills over MCP.</p></details>

技能扩展允许 MCP 服务器向客户端曝光工作流程指令和支持文件。 客户端可以发现可用的技能，检索他们的元数据，并使用现有的资源原始读取其内容。

<details class="mcp-en"><summary>英文对照</summary><p>The Skills extension allows MCP servers to expose workflow instructions and supporting files to clients. Clients can discover available skills, retrieve their metadata, and read their contents using the existing Resources primitive.</p></details>

技能是一个目录，包含一个 `SKILL.md` 文件和可选支持文件，遵循Agent Swill规范。 此扩展定义了发现和检索的高度 MCP .

[Agent Skills specification](https://agentskills.io/specification)

<details class="mcp-en"><summary>英文对照</summary><p>A skill is a directory containing a &#96;SKILL.md&#96; file and optional supporting files, following the Agent Skills specification. This extension defines discovery and retrieval over MCP.</p></details>

技能对于结合若干工具或需要辅助参考，例如代码审查或文件处理的可重复使用的工作流程是有用的。 给他们服务 MCP 保持这些指示与他们所描述的服务。 客户端只有在需要时才能从元数据中发现可用的工作流程，并加载指令和辅助文件。

<details class="mcp-en"><summary>英文对照</summary><p>Skills are useful for reusable workflows that combine several tools or require supporting references, such as code review or document processing. Serving them over MCP keeps those instructions with the service they describe. Clients can discover available workflows from metadata and load instructions and supporting files only when needed.</p></details>

## 用户交互模式

宿主应用决定如何将技能暴露于模型和用户。 技能可以由模型根据他们的名字和描述来选择，也可以由用户明确选择。 延长并不授权一个特定的用户互动模式。

<details class="mcp-en"><summary>英文对照</summary><p>Host applications determine how skills are exposed to the model and user. Skills can be selected by the model based on their names and descriptions, or explicitly by the user. The extension does not mandate a specific user interaction model.</p></details>

读 `SKILL.md` 至 `resources/read` 本身不会激活一个技能。 要加载技能，主机会通过它的技能加载路径来引导读取，该路径在加载到模型上下文之前，会验证内容并应用任何需要的用户批准。

<details class="mcp-en"><summary>英文对照</summary><p>Reading &#96;SKILL.md&#96; through &#96;resources/read&#96; does not itself activate a skill. To load the skill, the host routes the read through its skill-loading path, which verifies the content and applies any required user approval before loading it into model context.</p></details>

## 能力

支持Speechs 必须 的服务器同时声明 `resources` 能力和 `io.modelcontextprotocol/skills` 扩展在 `server/discover` 中：

[服务发现](/mcp/zh/specification/draft/server/discover)

<details class="mcp-en"><summary>英文对照</summary><p>Servers that support Skills MUST declare both the &#96;resources&#96; capability and the &#96;io.modelcontextprotocol/skills&#96; extension in &#96;server/discover&#96;:</p></details>

*json*

<pre v-pre><code>{&#10;  "capabilities": {&#10;    "resources": {},&#10;    "extensions": {&#10;      "io.modelcontextprotocol/skills": {&#10;        "directoryRead": true&#10;      }&#10;    }&#10;  }&#10;}</code></pre>

声明此扩展名的服务器 必须 执行 `skills/list` 和 `skills/get` . Skill文件通过 `resources/read` 提供。

<details class="mcp-en"><summary>英文对照</summary><p>Servers that declare this extension MUST implement &#96;skills/list&#96; and &#96;skills/get&#96;. Skill files are served through &#96;resources/read&#96;.</p></details>

可选 `directoryRead` 设置表示支持 `resources/directory/read` ，默认为 `false` . 一个空扩展对象表示支持，而不读取目录。 客户端在观察服务器的申报后才会发行 `skills/list` 和 `skills/get` .

<details class="mcp-en"><summary>英文对照</summary><p>The optional &#96;directoryRead&#96; setting indicates support for &#96;resources/directory/read&#96; and defaults to &#96;false&#96;. An empty extension object indicates support without directory reading. Clients issue &#96;skills/list&#96; and &#96;skills/get&#96; only after observing the server's declaration.</p></details>

**说明**

这些例子使用协议修订 `2026-07-28` 或以后使用。 为了简洁，请求中的例子省略 `_meta` . 每一份请求 必须 都包含要求的元数据。

[基础协议概览](/mcp/zh/specification/draft/basic/overview)

<details class="mcp-en"><summary>英文对照</summary><p>These examples use protocol revision &#96;2026-07-28&#96; or later. For brevity, the request examples omit &#96;_meta&#96;. Every request MUST include the required request metadata.</p></details>

## 协议消息

### 列出技能

为了发现可用的技能，客户端发送一个 `skills/list` 请求。 这个操作支持帕吉化和缓冲。

[分页](/mcp/zh/specification/draft/server/utilities/pagination) · [缓存](/mcp/zh/specification/draft/server/utilities/caching)

<details class="mcp-en"><summary>英文对照</summary><p>To discover available skills, clients send a &#96;skills/list&#96; request. This operation supports pagination and caching.</p></details>

请：

<details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "method": "skills/list",&#10;  "params": {}&#10;}</code></pre>

答复：

<details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 1,&#10;  "result": {&#10;    "resultType": "complete",&#10;    "skills": [&#10;      {&#10;        "uri": "skill://code-review/SKILL.md",&#10;        "frontmatter": {&#10;          "name": "code-review",&#10;          "description": "Review code using the team's checklist."&#10;        },&#10;        "resources": [&#10;          {&#10;            "uri": "skill://code-review/SKILL.md",&#10;            "digest": "sha256:d2489d6c182e8df9c178563ff9f2eac7998a0c1bb1278c52a7fd5306e4259160",&#10;            "size": 149&#10;          },&#10;          {&#10;            "uri": "skill://code-review/references/checklist.md",&#10;            "digest": "sha256:dbab2de7bf7db9cc95cb6ce681c3690b26184db39f75b958a0287ca6d9e24e20",&#10;            "size": 65&#10;          }&#10;        ]&#10;      }&#10;    ],&#10;    "ttlMs": 300000,&#10;    "cacheScope": "public"&#10;  }&#10;}</code></pre>

每个条目包含：

<details class="mcp-en"><summary>英文对照</summary><p>Each entry contains:</p></details>

| 字段<br><small>Field</small> | 含义<br><small>Meaning</small> |
| --- | --- |
| `uri` | 技能资源URI's `SKILL.md` .<br><small>The resource URI of the skill&#x27;s SKILL.md.</small> |
| `frontmatter` | 所有YAML前事字段，没有改变，包括 `name` 和 `description` .<br><small>All YAML frontmatter fields, unchanged, including name and description.</small> |
| `resources` | 完整的文件列表，或 `"dynamic"` 用于生成的内容。<br><small>The complete file manifest, or &quot;dynamic&quot; for generated content.</small> |

一份清单 必须 包括 `SKILL.md` 和每个支持文件，每个文件的URI,SHA-256摘要，以及字节大小。 `skills/list` 返回的每个条目都已完成;客户端不需要调用 `skills/get` 来获取额外的元数据。

<details class="mcp-en"><summary>英文对照</summary><p>A manifest MUST include &#96;SKILL.md&#96; and every supporting file, with each file's URI, SHA-256 digest, and byte size. Each entry returned by &#96;skills/list&#96; is complete; clients do not need to call &#96;skills/get&#96; for additional metadata.</p></details>

当一个响应包含 `nextCursor` 时，客户端以 `params.cursor` 的身分通过，以检索下一页。 列表和获得结果 必须 包括 `resultType: "complete"` , `ttlMs` ，以及 `cacheScope` . 缓存字段描述新鲜度和共享性;它们不提供内容完整性。

<details class="mcp-en"><summary>英文对照</summary><p>When a response includes &#96;nextCursor&#96;, clients pass it as &#96;params.cursor&#96; to retrieve the next page. List and get results MUST include &#96;resultType: "complete"&#96;, &#96;ttlMs&#96;, and &#96;cacheScope&#96;. The cache fields describe freshness and sharing; they do not provide content integrity.</p></details>

技能身份由原服务器的身份和技能URI组成。 名称是标签，不保证是独一无二的。 主机 必须 在注册，批准，和缓存中同时保留服务器身份和URI. 服务器 应该 使用 `skill://` 方案，但 可以 使用另一个方案。 hosts 不得 将资源认定为完全通过其URI方案的一种技能。

<details class="mcp-en"><summary>英文对照</summary><p>Skill identity consists of the originating server's identity and the skill URI. Names are labels and are not guaranteed to be unique. Hosts MUST preserve both server identity and URI in registries, approvals, and caches. Servers SHOULD use the &#96;skill://&#96; scheme, but MAY use another scheme. Hosts MUST NOT identify a resource as a skill solely by its URI scheme.</p></details>

### 获得技能

为了检索URI的技巧条目，客户端发送一个 `skills/get` 请求。 URI可能由用户，另一种技能，或服务器指令提供。

<details class="mcp-en"><summary>英文对照</summary><p>To retrieve a skill entry by URI, clients send a &#96;skills/get&#96; request. The URI may be supplied by a user, another skill, or server instructions.</p></details>

请：

<details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 2,&#10;  "method": "skills/get",&#10;  "params": {&#10;    "uri": "skill://code-review/SKILL.md"&#10;  }&#10;}</code></pre>

回应包含一个技能条目在 `result.skill` 下，形状与 `skills/list` 中的条目相同，与 `resultType: "complete"` , `ttlMs` , `cacheScope` 并列。 客户端也可以使用这种方法刷新已有的条目。

<details class="mcp-en"><summary>英文对照</summary><p>The response contains a skill entry under &#96;result.skill&#96;, with the same shape as an entry in &#96;skills/list&#96;, alongside &#96;resultType: "complete"&#96;, &#96;ttlMs&#96;, and &#96;cacheScope&#96;. Clients can also use this method to refresh an existing entry.</p></details>

服务器 可以 返回空或部分上市，但 必须 对其服务的每一技能都响应 `skills/get` . hosts 必须 支持URI加载，包括列表中不出现的技能。

<details class="mcp-en"><summary>英文对照</summary><p>Servers MAY return empty or partial listings, but MUST respond to &#96;skills/get&#96; for every skill they serve. Hosts MUST support loading by URI, including skills that do not appear in a listing.</p></details>

### 阅读技能内容

要检索技能指示或支持文件，客户端会发送 `resources/read` 请求。 此示例从上面的列表中获取 `SKILL.md` 。

[资源（Resources）](/mcp/zh/specification/draft/server/resources)

<details class="mcp-en"><summary>英文对照</summary><p>To retrieve skill instructions or supporting files, clients send a &#96;resources/read&#96; request. This example retrieves the &#96;SKILL.md&#96; from the listing above.</p></details>

请：

<details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 3,&#10;  "method": "resources/read",&#10;  "params": {&#10;    "uri": "skill://code-review/SKILL.md"&#10;  }&#10;}</code></pre>

答复：

<details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 3,&#10;  "result": {&#10;    "resultType": "complete",&#10;    "contents": [&#10;      {&#10;        "uri": "skill://code-review/SKILL.md",&#10;        "mimeType": "text/markdown",&#10;        "text": "---\nname: code-review\ndescription: Review code using the team's checklist.\n---\n\n# Code review\n\nRead `references/checklist.md`, then review the diff.\n"&#10;      }&#10;    ],&#10;    "ttlMs": 300000,&#10;    "cacheScope": "public"&#10;  }&#10;}</code></pre>

A `SKILL.md` 文件 必须 开头包含 `name` 和 `description` 的YAML前题。 其母目录路径的最后一段 必须 匹配 `name` .

<details class="mcp-en"><summary>英文对照</summary><p>A &#96;SKILL.md&#96; file MUST begin with YAML frontmatter containing &#96;name&#96; and &#96;description&#96;. The final segment of its parent directory's path MUST match &#96;name&#96;.</p></details>

客户端根据技能的根目录解决相对引用。 在这个例子中， `references/checklist.md` 解决了 `skill://code-review/references/checklist.md` . 辅助文件使用同一服务器检索 `resources/read` ，并包含：

<details class="mcp-en"><summary>英文对照</summary><p>Clients resolve relative references against the skill's root directory. In this example, &#96;references/checklist.md&#96; resolves to &#96;skill://code-review/references/checklist.md&#96;. The supporting file is retrieved from the same server using &#96;resources/read&#96; and contains:</p></details>

*markdown*

<pre v-pre><code># Review checklist&#10;&#10;Check correctness, tests, and compatibility.</code></pre>

这两个示例文件都以换行符结尾;其文摘和大小与表相符。 hosts 不得 提前检索文件，包括连接，上市，或批准等内容。 批准与清单有约束力，而不需要文件检索。

<details class="mcp-en"><summary>英文对照</summary><p>Both example files end with a newline; their digests and sizes match the manifest. Hosts MUST NOT retrieve files ahead of need, including on connection, listing, or approval. Approval binds to the manifest without requiring file retrieval.</p></details>

### 阅读目录

要列出目录的直接孩子，客户端发送一个 `resources/directory/read` 请求。 此法可选。 客户端 不得 称它，除非服务器声明 `directoryRead: true` .

<details class="mcp-en"><summary>英文对照</summary><p>To list a directory's direct children, clients send a &#96;resources/directory/read&#96; request. This method is optional. Clients MUST NOT call it unless the server declares &#96;directoryRead: true&#96;.</p></details>

请：

<details class="mcp-en"><summary>英文对照</summary><p>Request:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 4,&#10;  "method": "resources/directory/read",&#10;  "params": {&#10;    "uri": "skill://code-review/references"&#10;  }&#10;}</code></pre>

答复：

<details class="mcp-en"><summary>英文对照</summary><p>Response:</p></details>

*json*

<pre v-pre><code>{&#10;  "jsonrpc": "2.0",&#10;  "id": 4,&#10;  "result": {&#10;    "resultType": "complete",&#10;    "resources": [&#10;      {&#10;        "uri": "skill://code-review/references/checklist.md",&#10;        "name": "checklist.md",&#10;        "mimeType": "text/markdown"&#10;      }&#10;    ],&#10;    "ttlMs": 300000,&#10;    "cacheScope": "public"&#10;  }&#10;}</code></pre>

目录 URI没有尾端斜线。 儿童目录使用 `mimeType: "inode/directory"` . 客户端通过发布另一个儿童目录请求而降级。 结果支持 `cursor` / `nextCursor` 标注，只包含直接的孩子。

<details class="mcp-en"><summary>英文对照</summary><p>Directory URIs have no trailing slash. Child directories use &#96;mimeType: "inode/directory"&#96;. Clients descend by issuing another request for a child directory. Results support &#96;cursor&#96; / &#96;nextCursor&#96; pagination and contain direct children only.</p></details>

对于带有表的技能，主机 可以 从该表中解答目录查询。 目录读取也支持动态技能和其它资源树。 主机 不得 将活目录结果作为扩展保留表或曝光新列出文件作为技能的一部分。 查阅这些文件需要更新条目和任何需要用户批准的文件。

<details class="mcp-en"><summary>英文对照</summary><p>For skills with a manifest, hosts MAY answer directory queries from that manifest. Directory reading also supports dynamic skills and other resource trees. Hosts MUST NOT treat a live directory result as extending the retained manifest or expose newly listed files as part of the skill. Access to those files requires an entry refresh and any required user approval.</p></details>

## 消息流

此示例显示在服务器能力被发现后，将一个技能装入文件表。 主机的 MCP 客户端发送协议请求。 技能选择和用户批准是主机交互。

<details class="mcp-en"><summary>英文对照</summary><p>This example shows loading a skill with a file manifest, after server capabilities have been discovered. The host's MCP client sends the protocol requests. Skill selection and user approval are host interactions.</p></details>

*mermaid*

<pre v-pre><code>sequenceDiagram&#10;    actor User&#10;    participant Model&#10;    participant Host&#10;    participant Server&#10;&#10;    opt Discover a catalog&#10;        Host-&gt;&gt;Server: skills/list&#10;        Server--&gt;&gt;Host: Skill entries with frontmatter and manifests&#10;        Host-&gt;&gt;Model: Available skills and their origins&#10;        Host-&gt;&gt;User: Available skills and their origins&#10;    end&#10;&#10;    alt Model selects a skill&#10;        Model-&gt;&gt;Host: Load skill (server, URI)&#10;    else User selects a skill&#10;        User-&gt;&gt;Host: Load skill (server, URI)&#10;    end&#10;&#10;    opt Host has only a URI&#10;        Host-&gt;&gt;Server: skills/get (URI)&#10;        Server--&gt;&gt;Host: Skill entry or error&#10;    end&#10;    break Lookup failed&#10;        Note over Host,Server: Stop loading (unknown skill: -32602)&#10;    end&#10;    Note over Host: Retain entry (server, URI)&#10;&#10;    opt User approval required&#10;        Host-&gt;&gt;User: Request approval for this skill and manifest&#10;        User--&gt;&gt;Host: Approve&#10;    end&#10;&#10;    Host-&gt;&gt;Server: resources/read (SKILL.md URI)&#10;    Server--&gt;&gt;Host: SKILL.md content&#10;    Host-&gt;&gt;Host: Verify byte size, digest, and frontmatter&#10;    Host-&gt;&gt;Model: Load verified instructions with server origin&#10;&#10;    loop Supporting files requested while the skill is active&#10;        Model-&gt;&gt;Host: Read a supporting file&#10;        Host-&gt;&gt;Host: Resolve URI within the retained manifest&#10;        Host-&gt;&gt;Server: resources/read (file URI)&#10;        Server--&gt;&gt;Host: File content&#10;        Host-&gt;&gt;Host: Verify byte size and digest&#10;        Host-&gt;&gt;Model: Verified content with server origin&#10;    end</code></pre>

已知的 URI可以不列出而加载。 `skills/list` 返回的条目可以被重新使用;否则，主机调用 `skills/get` . 未列出的技巧可能仍然存在，但未知的URI返回 `-32602` (无效参数)并停止加载。 所有技能读取使用源服务器。

<details class="mcp-en"><summary>英文对照</summary><p>A known URI can be loaded without listing. An entry returned by &#96;skills/list&#96; can be reused; otherwise, the host calls &#96;skills/get&#96;. An unlisted skill may still exist, but an unknown URI returns &#96;-32602&#96; (Invalid params) and stops loading. All skill reads use the originating server.</p></details>

如果搜索失败，拒绝批准，或验证失败，主机不加载或使用内容。 重新填报变更后的明细表，需要刷新入帐内容，并再次获得任何必要的批准，如下文所述。

<details class="mcp-en"><summary>英文对照</summary><p>If lookup fails, approval is denied, or verification fails, the host does not load or use the content. Recovering from a changed manifest requires refreshing the entry and obtaining any required approval again, as described below.</p></details>

## 廉正和核查

在以技能行动的同时，主机保留了用来加载的条目。 这个时期至少延续到技能的 `SKILL.md` 离开模型上下文。 拥有身份证明的人才，主机 必须 :

<details class="mcp-en"><summary>英文对照</summary><p>While acting on a skill, the host retains the entry used to load it. This period extends at least until the skill's &#96;SKILL.md&#96; leaves model context. For skills with a manifest, hosts MUST:</p></details>

1. 限制文件在保留列表中读取到 URI。

<details class="mcp-en"><summary>英文对照</summary><p>1. Restrict file reads to URIs in the retained manifest.</p></details>

2. 在使用前验证每个文件的原始字节大小和SHA-256摘要。

<details class="mcp-en"><summary>英文对照</summary><p>2. Verify each file's raw byte size and SHA-256 digest before use.</p></details>

3. 剖析 `SKILL.md` 前题，将其逐字比作条目的 `frontmatter` .

<details class="mcp-en"><summary>英文对照</summary><p>3. Parse &#96;SKILL.md&#96; frontmatter and compare it field-by-field with the entry's &#96;frontmatter&#96;.</p></details>

主机 不得 使用失败校验的内容。 为了从陈旧的元数据中恢复，主机用 `skills/get` 刷新条目。 被扭曲的核准 必须 绑定在完整文件URI和摘要集的套装上。 更改、添加或删除的文件撤销了该批准;主机 必须 在装入或执行前再次获得批准。

<details class="mcp-en"><summary>英文对照</summary><p>Hosts MUST NOT use content that fails verification. To recover from stale metadata, the host refreshes the entry with &#96;skills/get&#96;. Persisted approval MUST bind to the complete set of file URIs and digests. A changed, added, or removed file revokes that approval; the host MUST obtain approval again before loading or executing.</p></details>

主机 应该 缓存按需核实内容。 磁盘缓存 必须 要么阻止模型，其工具，或其他用户修改，并保持文件不可变，要么在每个访问中验证缓存的字节。 hosts 必须 将缓存文件排除在文件系统技能发现路径之外，并保留其 MCP 来源，包括重启后。

<details class="mcp-en"><summary>英文对照</summary><p>Hosts SHOULD cache verified content on demand. Disk caches MUST either prevent modification by the model, its tools, or other users and keep files immutable, or verify cached bytes on every access. Hosts MUST exclude cached files from filesystem-skill discovery paths and preserve their MCP origin, including after a restart.</p></details>

**说明**

文摘与服务器的表单建立一致性，而不是信任其内容。 对于生成的内容没有稳定的文摘，一个条目使用 `"resources": "dynamic"` . Hosts 可以 拒绝了这些技能。 如果被接受，主机 必须 仍然验证前题， 不得 将坚持的认可视为涵盖任意的未来内容。

<details class="mcp-en"><summary>英文对照</summary><p>Digests establish consistency with the server's manifest, not trust in its content. For generated content without stable digests, an entry uses &#96;"resources": "dynamic"&#96;. Hosts MAY decline these skills. If accepted, hosts MUST still verify frontmatter and MUST NOT treat persisted approval as covering arbitrary future content.</p></details>

## 执行要求

### 服务器

服务器 必须 :

<details class="mcp-en"><summary>英文对照</summary><p>Servers MUST:</p></details>

- 提供有效的代理技能，并采用申报的方法，包括基地资源支助。

<details class="mcp-en"><summary>英文对照</summary><p>- Serve valid Agent Skills and implement the declared methods, including base Resources support.</p></details>

- 保存所有前题字段，并公布从所服务的字节计算出来的完整清单，除非技能的资源被宣布 `"dynamic"` 。

<details class="mcp-en"><summary>英文对照</summary><p>- Preserve all frontmatter fields and publish complete manifests computed from the bytes served, unless the skill's resources are declared &#96;"dynamic"&#96;.</p></details>

- 支持直接查询，不把名单列入名单。 每个技能条目都是原子;其表 不得 被分页。

<details class="mcp-en"><summary>英文对照</summary><p>- Support direct lookup independently of listing. Each skill entry is atomic; its manifest MUST NOT be split across pages.</p></details>

- 支持服务技能命名空间中每一个目录在声明时 `directoryRead: true` .

<details class="mcp-en"><summary>英文对照</summary><p>- Support every directory in the served skill namespaces when declaring &#96;directoryRead: true&#96;.</p></details>

服务器 不应 超过512个文件，或每个技能16个米B，包括 `SKILL.md` . 主机 必须 支持达到这些极限的技能， 可以 支持更大的技能。

<details class="mcp-en"><summary>英文对照</summary><p>Servers SHOULD NOT exceed 512 files or 16 MiB per skill, including &#96;SKILL.md&#96;. Hosts MUST support skills up to these limits and MAY support larger skills.</p></details>

### 安全注意事项

主持人 必须 :

<details class="mcp-en"><summary>英文对照</summary><p>Hosts MUST:</p></details>

- 防止同名技能无声地相互取代。

<details class="mcp-en"><summary>英文对照</summary><p>- Prevent skills with the same name from silently replacing one another.</p></details>

- 标记装入的内容，并带有其原服务器，并使用主机指定标签将资源绑定到服务器上。 交叉服务器读取需要明确按调用批准，为两个服务器命名。

<details class="mcp-en"><summary>英文对照</summary><p>- Tag loaded content with its originating server and bind resource reads to that server using a host-assigned label. Cross-server reads require explicit per-call approval naming both servers.</p></details>

- 将技能内容视为不信任的投入。 主机侧代码执行和许可授权等授权 `allowed-tools` 需要每个技能用户的明确批准。

<details class="mcp-en"><summary>英文对照</summary><p>- Treat skill content as untrusted input. Host-side code execution and permission grants such as &#96;allowed-tools&#96; require explicit per-skill user approval.</p></details>

-在激活巢技术前获得用户的新同意。 读其 `SKILL.md` 作为支持内容不会激活它或它的前题。

<details class="mcp-en"><summary>英文对照</summary><p>- Obtain fresh user consent before activating a nested skill. Reading its &#96;SKILL.md&#96; as supporting content does not activate it or its frontmatter.</p></details>

见关于全面批准、来源和缓存规则的安全要求。

[security requirements](https://github.com/modelcontextprotocol/ext-skills/blob/main/specification/beta/skills.mdx#security-considerations)

<details class="mcp-en"><summary>英文对照</summary><p>See the security requirements for the full approval, origin, and cache rules.</p></details>

## 错误处理

| 条件<br><small>Condition</small> | 处理<br><small>Handling</small> |
| --- | --- |
| 未知的技能/文件，或无效的目录 URI<br><small>Unknown skill/file, or invalid directory URI</small> | JSON-RPC `-32602` (无效params).<br><small>JSON-RPC -32602 (Invalid params).</small> |
| 内部服务器失败<br><small>Internal server failure</small> | JSON-RPC `-32603` (内存错误).<br><small>JSON-RPC -32603 (Internal error).</small> |
| 文摘、大小、前题或明显不匹配<br><small>Digest, size, frontmatter, or manifest mismatch</small> | 主机拒绝内容并刷新条目。<br><small>Host rejects content and refreshes the entry.</small> |

核查失败是主机侧条件，而不是协议错误。 这些问题按廉正和核查所述处理。

[Integrity and Verification](https://modelcontextprotocol.io/extensions/skills/overview#integrity-and-verification)

<details class="mcp-en"><summary>英文对照</summary><p>Verification failures are host-side conditions rather than protocol errors. They are handled as described in Integrity and Verification.</p></details>

## 客户支持

见技能支助客户表和执行文件链接。

[扩展支持矩阵](/mcp/zh/extensions/client-matrix)

<details class="mcp-en"><summary>英文对照</summary><p>See the client matrix for Skills support and links to implementation documentation.</p></details>

## 规范

完整的规范载于特技库。 发展由技能超越工作组负责协调 MCP 。

[ext-skills repository](https://github.com/modelcontextprotocol/ext-skills/blob/main/specification/beta/skills.mdx) · [通过 MCP 提供技能的工作组章程](/mcp/zh/community/working-groups/skills-over-mcp)

<details class="mcp-en"><summary>英文对照</summary><p>The full specification is in the ext-skills repository. Development is coordinated by the Skills Over MCP Working Group.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
