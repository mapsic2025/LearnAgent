---
title: "FastMCP 4 新特性"
editLink: false
prev: false
next: false
outline: 2
---

# FastMCP 4 新特性

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/getting-started/whats-new.mdx) · [中文站对照](https://fastmcp.cn/getting-started/whats-new)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>FastMCP 4使状态 MCP 应用程序在无会话协议上工作，而一个服务器服务于每个协议时代。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP 4 makes stateful MCP applications work on the sessionless protocol while one server serves every protocol era.</p></details>

<p v-pre>FastMCP 4使状态 MCP 应用程序在 MCP 的无会话协议上发挥作用。 工具可以跨请求询问后续问题，保存认证的用户状态，并将长期的工作转移到后台任务中，而无需粘贴会话或持续连接的客户端。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP 4 makes stateful MCP applications work on MCP's sessionless protocol. Tools can ask follow-up questions across requests, preserve authenticated user state, and move long-running work into background tasks without sticky sessions or a continuously connected client.</p></details>

<p v-pre>协议完全改变在这些API 之下。 您的应用程序通常不会：1 FastMCP 服务器每连接一次就两个协议时代进行谈判，大多数 FastMCP 3 服务器升级不变。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The protocol changed completely underneath those APIs. Your application usually does not: one FastMCP server negotiates both protocol eras per connection, and most FastMCP 3 servers upgrade unchanged.</p></details>

<p v-pre>这是第4版的主题：没有无状态申请代码的无状态传输。 发行还使得协议扩展为一流的表面，增加了代理用户代理的企业身份，并加强了跨缓存，路由，安全的生产默认。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>That is the theme of version 4: stateless transport without stateless application code. The release also makes protocol extensions a first-class surface, adds enterprise identity for agents acting on behalf of users, and strengthens production defaults across caching, routing, and security.</p></details>

**说明**

<p v-pre>安装与 <code>pip install fastmcp -U</code> . 从 FastMCP 3 升级? 从升级指南开始。 来源于4.1，参见升级自 FastMCP 4.1. 发布公告 FastMCP 4是GA，在 FastMCP 博客上，此后的每一份发布都在更改日志中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Install with <code>pip install fastmcp -U</code>. Upgrading from FastMCP 3? Start with the upgrade guide. Coming from 4.1, see Upgrading from FastMCP 4.1. The release announcement, FastMCP 4 is GA, is on the FastMCP blog, and every release since is in the changelog.</p></details>

[从 FastMCP 3 迁移](/mcp/fastmcp/getting-started/upgrading/from-fastmcp-3) · [从 FastMCP 4.1 迁移](/mcp/fastmcp/getting-started/upgrading/from-fastmcp-4-1) · [FastMCP 4 is GA](https://blog.gofastmcp.com/3mufbh2vcv22o) · [FastMCP blog](https://blog.gofastmcp.com) · [4.2.11 变更日志](/mcp/fastmcp/changelog)

## 4.2中的新：技能超过 MCP

<p v-pre>技能是 <code>SKILL.md</code> 指令加上它指向的文件。 大部分特工从本地文件夹中装入技能，所以每台机器都携带自己的副本，然后它们就飘散了。 FastMCP 4.2 将技能放在服务器上：每个代理都读取一份，部署时更新。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A skill is a <code>SKILL.md</code> of instructions plus the files it points to. Most agents load skills from a local folder, so every machine carries its own copy and they drift apart. FastMCP 4.2 puts skills on the server: one copy that every agent reads, updated when you deploy.</p></details>

<p v-pre>A <code>Skill</code> 是一个平面值，带有名称，描述，说明，和文件，在构建时验证一次。 建造一个 Python ，装上一个 <code>Skill.from_directory()</code> 或 <code>Skill.from_package()</code> ，并用一个提供者提供：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A <code>Skill</code> is a plain value with a name, a description, instructions, and files, validated once when you build it. Build one in Python, load one with <code>Skill.from_directory()</code> or <code>Skill.from_package()</code>, and serve it with a provider:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP, Skill&#10;from fastmcp.skills.provider import SkillCatalogProvider&#10;&#10;release_notes = Skill(&#10;    name="release-notes",&#10;    description="Write release notes from merged pull requests.",&#10;    instructions="# Release notes\n\nGroup changes by theme. Follow template.md.\n",&#10;    files={"template.md": "## Highlights\n\n## Fixes\n"},&#10;)&#10;&#10;mcp = FastMCP("Team Skills")&#10;mcp.add_provider(SkillCatalogProvider([release_notes]))</code></pre>

<p v-pre>每个客户端都可以读 <code>skill://release-notes/SKILL.md</code> 和 <code>template.md</code> 作为普通资源。 说技能扩展的客户端也可以拨 <code>skills/list</code> ，并获得每个技能的描述和其文件的散列表。 <code>SkillsDirectoryProvider</code> 服务于技能的文件夹，如编码代理商自己的技能文件夹， <code>SkillManifestProvider</code> 服务于保存在对象存储或数据库中的技能，只有在客户端要求时才读取文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Every client can read <code>skill://release-notes/SKILL.md</code> and <code>template.md</code> as ordinary resources. Clients that speak the Skills extension can also call <code>skills/list</code> and get each skill's description and a hashed manifest of its files. <code>SkillsDirectoryProvider</code> serves a folder of skills, such as a coding agent's own skills folder, and <code>SkillManifestProvider</code> serves skills kept in object storage or a database, reading a file only when a client asks for it.</p></details>

[Skills extension](https://modelcontextprotocol.io/seps/2640-skills-extension)

<p v-pre>客户端对扩展的支持仍然不均衡，因此 FastMCP 客户端覆盖了缺口。 <code>client.read_skill()</code> 下载一个技能，并检查每个文件的大小和SHA-256摘要对照其表单， <code>skill.to_directory()</code> 将其安装到任何代理技能文件夹中。 技能也遵循 FastMCP 的其余组成：它们以挂载方式命名空间，通过代理方式与 <code>skills=True</code> ，通过服务器列表与 <code>ClientGroup.list_skills()</code> ，当 <code>AuthMiddleware</code> 隐藏任何文件时退出发现。 运行 <code>fastmcp list server.py --skills</code> 查看服务器发布的内容。 见技能over MCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Client support for the extension is still uneven, so FastMCP's client covers the gap. <code>client.read_skill()</code> downloads a skill and checks every file's size and SHA-256 digest against its manifest, and <code>skill.to_directory()</code> installs it into any agent's skills folder. Skills also follow the rest of FastMCP's composition: they namespace under mounts, pass through proxies with <code>skills=True</code>, list across servers with <code>ClientGroup.list_skills()</code>, and drop out of discovery when <code>AuthMiddleware</code> hides any of their files. Run <code>fastmcp list server.py --skills</code> to see what a server publishes. See Skills over MCP.</p></details>

[授权](/mcp/fastmcp/servers/authorization) · [通过 MCP 分发 Skills](/mcp/fastmcp/servers/skills)

### 附加说明的依赖关系

<p v-pre>依赖性现在可以生活在类型注释中，因此一个参数保留其真实类型用于类型检查器，一个别名宣布每个工具，资源，以及使用它的提示的依赖性：使用时，一个参数可以使用一个参数，以表示对类型检查器的依赖。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A dependency can now live in the type annotation, so a parameter keeps its real type for type checkers and one alias declares the dependency for every tool, resource, and prompt that uses it:</p></details>

`python`

<pre v-pre><code>from typing import Annotated&#10;&#10;from fastmcp import FastMCP&#10;from fastmcp.dependencies import Depends&#10;&#10;mcp = FastMCP("Demo")&#10;&#10;&#10;def get_config() -&gt; dict:&#10;    return {"api_url": "https://api.example.com"}&#10;&#10;&#10;Config = Annotated[dict, Depends(get_config)]&#10;&#10;&#10;@mcp.tool&#10;async def fetch(query: str, config: Config) -&gt; str:&#10;    return f"Fetching '{query}' from {config['api_url']}"</code></pre>

<p v-pre>一个依赖也可以拥有它通过 <code>CallArgument</code> 读取的工具参数。 见附加说明的依赖和调用参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A dependency can also own the tool argument it reads through <code>CallArgument</code>. See Annotated dependencies and Call arguments.</p></details>

[依赖注入](/mcp/fastmcp/servers/dependency-injection)

### 升级到4.2

<p v-pre>FastMCP 4.2 要求 Python 3.11或更新;一个必须停留在 Python 3.10上的项目持续溶解到4.1.x. 4.1技能的API在 <code>fastmcp.server.providers.skills</code> 和 <code>fastmcp.utilities.skills</code> 中一直使用去腐化警告，每个替换者都命名，并在4.3中被移除。 <code>Skill</code> 现为作者类，使用该名称的线条模型为 <code>MCPSkill</code> . 从 FastMCP 每个调用地图升级到替换，4.2.0更改log列出发布中的其他所有内容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP 4.2 requires Python 3.11 or newer; a project that has to stay on Python 3.10 keeps resolving to 4.1.x. The 4.1 skills API in <code>fastmcp.server.providers.skills</code> and <code>fastmcp.utilities.skills</code> keeps working with deprecation warnings that name each replacement, and it is removed in 4.3. <code>Skill</code> is now the authoring class, and the wire model that used that name is <code>MCPSkill</code>. Upgrading from FastMCP 4.1 maps each call to its replacement, and the 4.2.0 changelog lists everything else in the release.</p></details>

[从 FastMCP 4.1 迁移](/mcp/fastmcp/getting-started/upgrading/from-fastmcp-4-1) · [4.2.11 变更日志](/mcp/fastmcp/changelog)

<p v-pre>本页的其余部分涵盖 FastMCP 4.0变化。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The rest of this page covers what FastMCP 4.0 changed.</p></details>

## 协议兼容性

<p v-pre>协议迁移通常会迫使尚未移动的断开客户端和将服务器与它们一起拖回之间做出选择。 FastMCP 4服务于两个时代，从一个部署，谈判每个连接的最佳互换版本。 现代客户端获得无会话协议，而握手时代客户端则继续工作不变。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A protocol migration usually forces a choice between breaking clients that have not moved yet and holding the server back with them. FastMCP 4 serves both eras from one deployment, negotiating the best mutual version for each connection. Modern clients get the sessionless protocol while handshake-era clients continue working unchanged.</p></details>

<p v-pre>无状态会改变部署规模。 每个现代请求都包含所有需要的答案，因此普通负载平衡器后面的任何复制都能够满足任何请求，会话亲和性停止也成为要求。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Statelessness changes how that deployment scales. Each modern request carries everything needed to answer it, so any replica behind an ordinary load balancer can serve any request and session affinity stops being a requirement.</p></details>

<p v-pre>客户端默认遵循相同的规则。 <code>Client(url)</code> 现代协议的探测器，必要时会回到握手状态。 Pin <code>mode="legacy"</code> 只有当您的应用程序特别需要会话后通道时才使用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The client default follows the same rule. <code>Client(url)</code> probes for the modern protocol and falls back to the handshake when necessary. Pin <code>mode="legacy"</code> only when your application specifically needs the session back-channel.</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;&#10;# Negotiate the best mutual protocol&#10;client = Client("https://example.com/mcp")&#10;&#10;# Require the handshake-era protocol&#10;legacy = Client("https://example.com/mcp", mode="legacy")</code></pre>

<p v-pre>一旦连接， <code>client.protocol_version</code> , <code>client.server_info</code> , <code>client.server_capabilities</code> , <code>client.instructions</code> 将同一界面暴露在无论哪个时代的谈判之中。 检查服务器的应用程序代码不需要协议版本分支。 见《议定书》谈判。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Once connected, <code>client.protocol_version</code>, <code>client.server_info</code>, <code>client.server_capabilities</code>, and <code>client.instructions</code> expose the same interface whichever era was negotiated. Application code that inspects a server does not need a protocol-version branch. See Protocol negotiation.</p></details>

[FastMCP 客户端](/mcp/fastmcp/clients/client)

<p v-pre>在现代连接上， FastMCP 还附加了方法，目标名称，以及选择的-in参数值作为HTTP头。 网关和负载平衡器可以不分析 JSON-RPC 机构就路径请求。 参见网关路由头。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>On modern connections, FastMCP also attaches the method, target name, and opted-in argument values as HTTP headers. Gateways and load balancers can route requests without parsing JSON-RPC bodies. See Gateway routing headers.</p></details>

[HTTP 部署](/mcp/fastmcp/deployment/http)

<p v-pre>对于一次与多个服务器交谈的应用程序， <code>ClientGroup</code> 管理单个工具目录后面每个服务器一个客户端——碰撞检查 <code>&#123;server&#125;_&#123;tool&#125;</code> 命名间隔，调用路由，中间没有代理。 每个成员会谈判自己的协议版本，因此一个组可以跨越一个现代服务器，握手时代服务器，以及本地子进程。 见客户端组。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For applications that talk to several servers at once, <code>ClientGroup</code> manages one client per server behind a single tool catalog — collision-checked <code>&#123;server&#125;_&#123;tool&#125;</code> namespacing, call routing, and no proxy in the middle. Each member negotiates its own protocol version, so one group can span a modern server, a handshake-era server, and a local subprocess. See Client groups.</p></details>

[客户端组](/mcp/fastmcp/clients/client-groups)

## 状态应用

<p v-pre>现代协议删除了传输级会话，但应用程序仍然需要对话，用户状态，以及长期运行的工作。 FastMCP 将这些担忧转移到了在新连接中幸存下来的明确的应用原始。 共享商店和请求状态密钥将它们扩展到复制品和工作进程重启。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The modern protocol removes transport-level sessions, but applications still need conversations, user state, and long-running work. FastMCP moves those concerns into explicit application primitives that survive fresh connections. Shared stores and request-state keys extend them across replicas and worker restarts.</p></details>

### 交互式工具

<p v-pre>许多有用的工具需要不止一次的交换。 预订工具要求目的地，然后是日期，然后确认。 破坏行动要求用户在继续前批准。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Many useful tools need more than one exchange. A booking tool asks for a destination, then a date, then confirmation. A destructive operation asks the user to approve it before continuing.</p></details>

<p v-pre>在现代协议上，工具返回需要的输入描述。 通常，这一结果将完成请求。 客户端满足请求，并用所附的答案再次调用工具;工具从顶端运行，读取 <code>ctx.input_responses</code> ，或者再问一个问题，或者返回最终结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>On the modern protocol, the tool returns a description of the input it needs. That result completes the request normally. The client fulfils the request and calls the tool again with the answer attached; the tool runs from the top, reads <code>ctx.input_responses</code>, and either asks another question or returns its final result.</p></details>

<p v-pre>每次请求在用户回复时都会完成。 单进程服务器使用自动进程本地键来保护回合之间所携带的状态;负载均衡部署配置一个共享的密钥，这样任何复制都可以验证和恢复下一轮：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each request completes while the user responds. Single-process servers use an automatic process-local key to protect the state carried between rounds; load-balanced deployments configure one shared key so any replica can validate and resume the next round:</p></details>

`python`

<pre v-pre><code>import os&#10;&#10;from fastmcp import Context, FastMCP&#10;from mcp.server.request_state import RequestStateSecurity&#10;from mcp.types import ElicitRequest, ElicitRequestFormParams, InputRequiredResult&#10;&#10;mcp = FastMCP(&#10;    "Booking",&#10;    request_state_security=RequestStateSecurity(&#10;        keys=[os.environ["REQUEST_STATE_KEY"].encode()]&#10;    ),&#10;)&#10;&#10;&#10;@mcp.tool&#10;async def book_flight(ctx: Context) -&gt; str | InputRequiredResult:&#10;    answers = ctx.input_responses&#10;    if answers is None:&#10;        params = ElicitRequestFormParams(&#10;            message="Where would you like to fly?",&#10;            requested_schema={&#10;                "type": "object",&#10;                "properties": {"destination": {"type": "string"}},&#10;                "required": ["destination"],&#10;            },&#10;        )&#10;        return InputRequiredResult(&#10;            result_type="input_required",&#10;            input_requests={&#10;                "destination": ElicitRequest(&#10;                    method="elicitation/create",&#10;                    params=params,&#10;                )&#10;            },&#10;        )&#10;&#10;    response = answers["destination"]&#10;    if response.action != "accept" or response.content is None:&#10;        return "Booking cancelled."&#10;&#10;    destination = response.content["destination"]&#10;    return f"Booked a flight to {destination}."</code></pre>

<p v-pre>每份复制品必须收到相同的 <code>REQUEST_STATE_KEY</code> ，包含至少32字节的秘密关键材料。 A FastMCP 客户端通过它现有的引线处理器驱动循环，因此客户端代码接收终端结果时不管理中间回合。 见现代协议上的征询输入。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Every replica must receive the same <code>REQUEST_STATE_KEY</code>, containing at least 32 bytes of secret key material. A FastMCP client drives the loop through its existing elicitation handler, so client code receives the terminal result without managing the intermediate rounds. See Elicitation on the modern protocol.</p></details>

[向用户征询输入](/mcp/fastmcp/servers/elicitation)

### 会话状态

<p v-pre>应用状态遵循相同的显式模式。 FastMCP 存储状态服务器侧并绑定它给认证的用户，因此一个会话控件在另一个用户的手中是惰性的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Application state follows the same explicit model. FastMCP stores state server-side and binds it to the authenticated user, so a session handle is inert in another user's hands.</p></details>

<p v-pre>大多数工具需要每个用户一个状态桶。 宣告一个 <code>UserSession</code> 参数和 FastMCP 注入像 <code>Context</code> :它从未出现在工具的图案中，而调用者不会通过任何信息，因为其认证身份选择了桶。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Most tools want one state bucket per user. Declare a <code>UserSession</code> parameter and FastMCP injects it like <code>Context</code>: it never appears in the tool schema, and the caller passes nothing because their authenticated identity selects the bucket.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.sessions import UserSession&#10;&#10;mcp = FastMCP("Assistant")&#10;&#10;&#10;@mcp.tool&#10;async def remember(fact: str, session: UserSession) -&gt; str:&#10;    facts = await session.get("facts", default=[])&#10;    facts.append(fact)&#10;    await session.set("facts", facts)&#10;    return f"Remembered {len(facts)} facts."</code></pre>

<p v-pre><code>UserSession</code> 需要认证，因为一个未经认证的请求没有用户可以按键。 当一个用户需要几个独立的桶，例如单独的推车或对话时 <code>SessionId</code> 将手柄暴露为明显的弦参数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>UserSession</code> requires authentication, since an unauthenticated request has no user to key on. When one user needs several independent buckets, such as separate carts or conversations, <code>SessionId</code> exposes the handle as an explicit string argument.</p></details>

[身份认证](/mcp/fastmcp/servers/auth/authentication)

<p v-pre>默认的默默状态商店是进程- local。 为了在重启时保持状态或将其共享于复制品中，通过共享持久 <code>session_state_store</code> . 见会话状态。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The default in-memory state store is process-local. To preserve state across restarts or share it among replicas, pass a shared persistent <code>session_state_store</code>. See Session state.</p></details>

[会话状态](/mcp/fastmcp/servers/sessions)

### 背景资料

<p v-pre>长跑工具会形成另一种状态问题：将请求打开几分钟邀请超时，使用户无法判断工作是否在进展。 后台任务接受调用并立即返回一个手柄，然后让客户民意调查同时同步进行工作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Long-running tools create a different kind of state problem: holding a request open for several minutes invites timeouts and leaves the user unable to tell whether work is progressing. Background tasks accept the call and return a handle immediately, then let the client poll while work proceeds asynchronously.</p></details>

<p v-pre>FastMCP 在可选的 <code>fastmcp-tasks</code> 包中执行 <code>io.modelcontextprotocol/tasks</code> 扩展，安装为 <code>pip install "fastmcp[tasks]"</code> . 作者API仍 <code>@mcp.tool(task=True)</code> ，由 Docket 支持：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP implements the <code>io.modelcontextprotocol/tasks</code> extension in the optional <code>fastmcp-tasks</code> package, installed with <code>pip install "fastmcp[tasks]"</code>. The authoring API remains <code>@mcp.tool(task=True)</code>, backed by Docket:</p></details>

[Docket](https://github.com/chrisguidry/docket)

`python`

<pre v-pre><code>import asyncio&#10;&#10;from fastmcp import FastMCP&#10;from fastmcp_tasks import TasksExtension&#10;&#10;mcp = FastMCP("MyServer")&#10;mcp.add_extension(TasksExtension())&#10;&#10;&#10;@mcp.tool(task=True)&#10;async def slow_computation(duration: int) -&gt; str:&#10;    """Run a long computation."""&#10;    await asyncio.sleep(duration)&#10;    return f"Completed in {duration} seconds"</code></pre>

<p v-pre><code>fastmcp.Client</code> 处理任务处理和投票周期，因此 <code>client.call_tool(...)</code> 返回的方式与工具运行在内线或背景中的方式相同。 见后台任务。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>fastmcp.Client</code> handles the task handle and polling cycle, so <code>client.call_tool(...)</code> returns the same way whether the tool ran inline or in the background. See Background tasks.</p></details>

[后台任务](/mcp/fastmcp/servers/tasks)

<p v-pre><code>TasksExtension()</code> 默认使用内模，单进程后端。 配置一个 Redis 或Valkey后端，用于耐久的工作，这些工作能存活下来重启并贯穿于不同的工作进程之间。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>TasksExtension()</code> uses an in-memory, single-process backend by default. Configure a Redis or Valkey backend for durable work that survives restarts and runs across separate workers.</p></details>

## 广泛协议

<p v-pre>后台任务建立在一般扩展面上。 MCP 扩展在逆向DNS标识符下发布一个能力广告，可以添加服务器和客户端之间协商的行为。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Background tasks are built on a general extension surface. An MCP extension advertises a capability under a reverse-DNS identifier and can add behavior negotiated between a server and client.</p></details>

### 服务器扩展

<p v-pre><code>FastMCP.add_extension()</code> 允许扩展广告能力，添加请求方法，截取 <code>tools/call</code> ，并拥有访问组件注册的生命周期行为， <code>Context</code> ，以及认证。 客户端扩展使用匹配 <code>Client(extensions=...)</code> 接口。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>FastMCP.add_extension()</code> lets an extension advertise capabilities, add request methods, intercept <code>tools/call</code>, and own lifespan behavior with access to the component registry, <code>Context</code>, and authentication. Client extensions use the matching <code>Client(extensions=...)</code> interface.</p></details>

<p v-pre>因此交叉协议行为可以生活在一个支持的插件中，而不是要求更改 FastMCP 核心。 <code>TasksExtension</code> 是界面的完整实例。 参见服务器扩展名。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Cross-cutting protocol behavior can therefore live in a supported plugin instead of requiring changes to FastMCP core. <code>TasksExtension</code> is a complete example of the interface. See Server extensions.</p></details>

[服务器扩展](/mcp/fastmcp/servers/extensions)

### 参数完成

<p v-pre>FastMCP 4 也让服务器回答 MCP 参数-补全请求。 完成处理器看到即时或资源调制的参数，其部分价值，以及已经提供的值，因此建议可以依赖于早期的选择。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP 4 also lets servers answer MCP argument-completion requests. A completion handler sees the prompt or resource-template argument, its partial value, and values already supplied, so suggestions can depend on earlier choices.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from mcp.types import PromptReference&#10;&#10;mcp = FastMCP("Docs")&#10;&#10;&#10;@mcp.prompt&#10;def write_poem(theme: str) -&gt; str:&#10;    return f"Write a poem about {theme}"&#10;&#10;&#10;@mcp.completion&#10;def complete(ref, argument, context):&#10;    if isinstance(ref, PromptReference) and argument.name == "theme":&#10;        options = ["nature", "love", "adventure"]&#10;        return [option for option in options if option.startswith(argument.value)]&#10;    return None</code></pre>

<p v-pre>注册处理器在谈判期间会广告完成能力，因此客户端只向支持他们的服务器发送请求。 见辩才完成。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Registering the handler advertises the completion capability during negotiation, so clients only send requests to servers that support them. See Argument completion.</p></details>

[参数补全](/mcp/fastmcp/servers/completions)

## 企业身份

<p v-pre>Interactive OAuth 授权假设一个人可以完成浏览器流。 内部特工经常为员工代理，而没有人在键盘上等待，而服务器仍然需要员工的身份才能获得授权和审计。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Interactive OAuth authorization assumes a person can complete a browser flow. Internal agents often act for employees without a person waiting at a keyboard, while the server still needs the employee's identity for authorization and audit.</p></details>

<p v-pre>身份证明通过代理人来证明。 公司身份提供者在断言上签名，代理商给出，服务器将其交换为短命的代币，而不使用交互式登录或同意屏幕。 FastMCP 通过您已经使用的认证提供者进行签名验证，装订检查，重播拒绝，以及范围化的代号签发。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Identity assertion carries that identity through the agent. A corporate identity provider signs an assertion, the agent presents it, and the server exchanges it for a short-lived token without an interactive login or consent screen. FastMCP performs signature verification, binding checks, replay rejection, and scoped token issuance through the authentication providers you already use.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth import IdentityAssertion, OAuthProxy&#10;&#10;auth = OAuthProxy(&#10;    # ... your existing upstream configuration (required kwargs elided) ...&#10;    identity_assertion=IdentityAssertion(&#10;        trusted_issuers=["https://login.acme-corp.com"]&#10;    ),&#10;)&#10;mcp = FastMCP("Internal API", auth=auth)</code></pre>

<p v-pre>被断言的主体进入了正常的认证上下文，因此工具读取通过 <code>get_access_token()</code> ，与其他任何身份一样。 身份断言在β中;API可能在小释放中有所改变。 见身份断言。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The asserted subject enters the normal authentication context, so tools read it through <code>get_access_token()</code> like any other identity. Identity assertion is in beta; the API may change in a minor release. See Identity assertion.</p></details>

[OAuth 代理](/mcp/fastmcp/servers/auth/oauth-proxy)

<p v-pre>授权还获得了提供者中立的角色检查。 <code>require_roles</code> 需要一个 <code>extract</code> 函数，所以提供商特有的要求形状( <code>realm_access.roles</code> , <code>cognito:groups</code> )停留在调用站点;角色拒绝是纯粹的授权错误。 另外，范围升级的挑战告诉客户究竟要求什么范围。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Authorization gained a provider-neutral role check as well. <code>require_roles</code> takes a required <code>extract</code> function so provider-specific claim shapes (<code>realm_access.roles</code>, <code>cognito:groups</code>) stay at the call site; a role denial is a plain authorization error. Separately, scope step-up challenges tell a client exactly which scopes to request.</p></details>

[授权](/mcp/fastmcp/servers/authorization)

<p v-pre>对于没有用户的客户端，如后端服务和预定任务， <code>ClientCredentialsOAuthProvider</code> 执行 OAuth 2.0 客户端-证书授予，没有浏览器或方向调整。 见机对机认证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For clients with no user behind them, such as backend services and scheduled jobs, <code>ClientCredentialsOAuthProvider</code> implements the OAuth 2.0 client-credentials grant with no browser or redirect. See Machine-to-machine authentication.</p></details>

[机器间认证](/mcp/fastmcp/clients/auth/client-credentials)

## 生产默认值

<p v-pre>服务器现在可以附加新鲜度提示它的结果，一个缓存客户端可以重复使用这些结果而无需再次往返。 在服务器上设置默认的启用时间和范围：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A server can now attach freshness hints to its results, and a caching client can reuse those results without another round trip. Set a default time-to-live and scope on the server:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("Weather", cache_ttl=300, cache_scope="public")</code></pre>

<p v-pre><code>KeyValueResponseCacheStore</code> 可以将客户端缓存放在 Redis 或另一个密钥价值商店，这样一队客户端或代理股票就可以填充。 缓存条目被请求的组件版本分割，因此一个明文 <code>version=</code> 请求永远不返回另一个版本的缓存结果，中间软件响应限制现在与宣布的输出计划一致。 见反应缓存。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>KeyValueResponseCacheStore</code> can place the client cache in Redis or another key-value store so a fleet of clients or proxies shares fills. Cache entries are partitioned by the requested component version, so an explicit <code>version=</code> request never returns another version's cached result, and middleware response limits now align with declared output schemas. See Response caching.</p></details>

[FastMCP 客户端](/mcp/fastmcp/clients/client)

<p v-pre>资源模板现在拒绝路径的转弯，绝对路径，以及处理器运行前在参数中的无效字节。 默认启用了保护，并适用于挂载和代理模板。 见路径安全。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resource templates now reject path traversal, absolute paths, and null bytes in their parameters before the handler runs. The protection is enabled by default and applies to mounted and proxied templates. See Path security.</p></details>

[资源与资源模板](/mcp/fastmcp/servers/resources)

<p v-pre>OAuth 默认在动态客户端注册期间也会区分本地客户端与网络应用程序，缺失的瞄准镜现在会产生一个 <code>InsufficientScopeError</code> ，命名继续所需的瞄准镜。 见应用程序类型和范围不足。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OAuth defaults also distinguish native clients from web applications during Dynamic Client Registration, and missing scopes now produce an <code>InsufficientScopeError</code> that names the scopes required to continue. See Application type and scope shortfalls.</p></details>

[OAuth 代理](/mcp/fastmcp/servers/auth/oauth-proxy) · [授权](/mcp/fastmcp/servers/authorization)

## 升级注释

<p v-pre>无会话协议没有服务器在执行期间调用回的活连接。 FastMCP 因此4从每个协议时代中删除 <code>ctx.sample()</code> , <code>ctx.sample_step()</code> , <code>ctx.list_roots()</code> 如此不兼容的代码在升级时立即失效。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The sessionless protocol has no live connection for a server to call back into during execution. FastMCP 4 therefore removes <code>ctx.sample()</code>, <code>ctx.sample_step()</code>, and <code>ctx.list_roots()</code> from every protocol era so incompatible code fails immediately during an upgrade.</p></details>

<p v-pre>对于生成，当应用程序拥有该模型时，直接从服务器中调用 LLM。 当借用调用者模型为点时，返回一个 <code>InputRequiredResult</code> ，携带一个采样请求，并在下一轮阅读答案。 根使用相同的回转模式。 见采样及护身图案。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For generation, call an LLM directly from the server when your application owns the model. When borrowing the caller's model is the point, return an <code>InputRequiredResult</code> carrying a sampling request and read the answer on the next round. Roots use the same return-and-resume pattern. See Sampling and the guard pattern.</p></details>

[采样](/mcp/fastmcp/servers/sampling) · [向用户征询输入](/mcp/fastmcp/servers/elicitation)

<p v-pre><code>ctx.elicit()</code> 仍然可用在握手时代的连接上;现代连接使用上述多回合模式。 直接构造 MCP 协议模型的代码也必须使用蛇_ case Python 字段名称与SDK v2.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>ctx.elicit()</code> remains available on handshake-era connections; modern connections use the multi-round pattern described above. Code that constructs MCP protocol models directly must also use snake_case Python field names with SDK v2.</p></details>

<p v-pre>一种贬义为注： <code>Client("server.py")</code> ——从赤绳推断出 stdio 传输——现在警告。 通过 a <code>Path</code> 运行本地代码，并保留URL的字符串; 字符串形式将在 FastMCP 5 中删除。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>One deprecation to note: <code>Client("server.py")</code> — inferring a stdio transport from a bare string — now warns. Pass a <code>Path</code> to run local code and keep strings for URLs; the string form will be removed in FastMCP 5.</p></details>

<p v-pre>从 FastMCP 3升级，覆盖这些变化和所有其他兼容中断。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Upgrading from FastMCP 3 covers these changes and every other compatibility break.</p></details>

[从 FastMCP 3 迁移](/mcp/fastmcp/getting-started/upgrading/from-fastmcp-3)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
