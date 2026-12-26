import{_ as t,o as s,c as o,a2 as a}from"./chunks/framework.B3-UceDD.js";const m=JSON.parse('{"title":"SEP-2322 · 多轮往返请求","description":"","frontmatter":{"title":"SEP-2322 · 多轮往返请求","outline":2,"prev":false,"next":false,"editLink":false,"search":false},"headers":[],"relativePath":"mcp/zh/sep-2322.md","filePath":"mcp/zh/sep-2322.md"}'),n={name:"mcp/zh/sep-2322.md"};function r(i,e,u,l,c,d){return s(),o("div",null,[...e[0]||(e[0]=[a(`<h1 id="sep-2322-·-多轮往返请求" tabindex="-1">SEP-2322 · 多轮往返请求 <a class="header-anchor" href="#sep-2322-·-多轮往返请求" aria-label="Permalink to &quot;SEP-2322 · 多轮往返请求&quot;">​</a></h1><p><a href="/LearnAgent/mcp/official.html">译文目录</a>　/　规范改进提案 · 历史记录　/　<a href="https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/seps/2322-MRTR.mdx" target="_blank" rel="noreferrer">英文源文件</a></p><blockquote><p>SEP-2322: Multi Round-Trip Requests</p><p>MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/official.html#license">许可与校订说明</a></p></blockquote><p>多轮往返请求</p><details class="mcp-en"><summary>英文对照</summary><p>Multi Round-Trip Requests</p></details><p>定稿</p><details class="mcp-en"><summary>英文对照</summary><p>Final</p></details><p>标准类</p><details class="mcp-en"><summary>英文对照</summary><p>Standards Track</p></details><p><strong>说明</strong></p><p>SEP 已经达到最终地位，并被保留为被接受的设计的历史记录。 议定书定稿后所作的修改不反映于此处。 参考当前规范及其更改日志，以说明权威要求。</p><p><a href="https://modelcontextprotocol.io/specification/latest" target="_blank" rel="noreferrer">current specification</a></p><details class="mcp-en"><summary>英文对照</summary><p>This SEP has reached Final status and is preserved as a historical record of the design as accepted. Changes made to the protocol after finalization are not reflected here. Refer to the current specification and its changelog for authoritative requirements.</p></details><table tabindex="0"><thead><tr><th>字段<br><small>Field</small></th><th>值<br><small>Value</small></th></tr></thead><tbody><tr><td>SEP</td><td>2322</td></tr><tr><td>标题<br><small>Title</small></td><td>多轮往返请求<br><small>Multi Round-Trip Requests</small></td></tr><tr><td>状态<br><small>Status</small></td><td>定稿<br><small>Final</small></td></tr><tr><td>类型<br><small>Type</small></td><td>标准类<br><small>Standards Track</small></td></tr><tr><td>创建日期<br><small>Created</small></td><td>2026-02-03</td></tr><tr><td>作者<br><small>Author(s)</small></td><td>马克·D. 罗思 (@markdroth)，凯蒂·麦卡弗里 (@CaitieM20)，加布里埃尔·齐默曼 (@gjz22)<br><small>Mark D. Roth (@markdroth), Caitie McCaffrey (@CaitieM20), Gabriel Zimmerman (@gjz22)</small><br><a href="https://github.com/markdroth" target="_blank" rel="noreferrer">@markdroth</a> · <a href="https://github.com/CaitieM20" target="_blank" rel="noreferrer">@CaitieM20</a> · <a href="https://github.com/gjz22" target="_blank" rel="noreferrer">@gjz22</a></td></tr><tr><td>提案支持人<br><small>Sponsor</small></td><td>赛季·麦卡弗里(@CaitieM20)<br><small>Caitie McCaffrey (@CaitieM20)</small><br><a href="https://github.com/CaitieM20" target="_blank" rel="noreferrer">@CaitieM20</a></td></tr><tr><td>PR</td><td>#2322<br><a href="https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2322" target="_blank" rel="noreferrer">#2322</a></td></tr></tbody></table><h2 id="摘要" tabindex="-1">摘要 <a class="header-anchor" href="#摘要" aria-label="Permalink to &quot;摘要&quot;">​</a></h2><p>这项建议规定了一种简单的方式，在客户端请求(如在工具调用中请求)的情况下处理服务器所请求，而不需要服务器之间共享的共享存储层或负载平衡状态， 将大大降低普通情况下的运行成本 MCP 服务器的规模。 这也降低了HTTP传输对SSE流的依赖，这在许多无法支持长寿命连接的环境中造成了问题。</p><details class="mcp-en"><summary>英文对照</summary><p>This proposal specifies a simple way to handle server-initiated requests in the context of a client-initiated request (e.g., an elicitation request in the context of a tool call) without requiring a shared storage layer shared across server instances or statefulness in load balancing, which will significantly reduce the cost of operating MCP servers at scale in the common case. It also reduces the HTTP transport&#39;s dependence on SSE streams, which cause problems in a lot of environments that cannot support long-lived connections.</p></details><p>处理服务器所发出请求的这一拟议方式将取代目前发送服务器所发出请求的方法。 这是一次突破性的变化。</p><details class="mcp-en"><summary>英文对照</summary><p>This proposed way of handling server-initiated requests will replace the current approach of sending server-initiated requests. This is a breaking change.</p></details><p>此 SEP 还指定了服务器可以发送服务器启动请求的客户端请求子集。 与目前的谱系相比，这个范围缩小，也是突破性的改变。</p><details class="mcp-en"><summary>英文对照</summary><p>This SEP also specifies the subset of client requests that a server can send a server-initiated request on. This is a reduced scope compared to the current spec and is also a breaking change.</p></details><p>在此进行突破性更改是必要的，因为由于支持SSE流和服务器侧状态的操作复杂，许多远程 MCP 服务器或服务器主机客户端采用服务器启动的请求功能，如Eligaration，抽样和ListRoots等，都非常低或被屏蔽。</p><details class="mcp-en"><summary>英文对照</summary><p>Making a breaking change here is necessary since adoption of server-initiated request features like Elicitation, Sampling and ListRoots is very low or blocked for many Remote MCP servers or Server Hosted Clients due to the operational complextity of supporting the SSE streams and server-side state.</p></details><h2 id="提案动机" tabindex="-1">提案动机 <a class="header-anchor" href="#提案动机" aria-label="Permalink to &quot;提案动机&quot;">​</a></h2><p>注：此 SEP 旨在提供一个通用机制，用于处理任何服务器在客户端请求中启动的任何请求。 为了明确起见，我们将在整个文件中具体讨论作为任何客户端请求的代用工具调用，但应将其理解为同样适用于(例如)资源或即时请求;同样，我们将讨论将调用请求作为服务器所启动请求的代用， 但它应理解为同样适用于(例如)采样请求。</p><details class="mcp-en"><summary>英文对照</summary><p>Note: This SEP is intended to provide a generic mechanism for handling any server-initiated request in the context of any client-initiated request. For clarity, throughout this document, we will specifically discuss tool calls as a proxy for any client-initiated request, but it should be read as applying equally to (e.g.) resource or prompt requests; similarly, we will discuss elicitation requests as a proxy for any server-initiated request, but it should be read as applying equally to (e.g.) sampling requests.</p></details><p>我们首先指出，有两种 MCP 工具：</p><details class="mcp-en"><summary>英文对照</summary><p>We start with the observation that there are two types of MCP tools:</p></details><ol><li>易发：服务器侧没有累积状态。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Ephemeral: No state is accumulated on the server side.</p></details><p>-如果服务器需要更多的信息来处理工具调用，它可以从头开始，当它得到额外信息时。</p><details class="mcp-en"><summary>英文对照</summary><p>- If server needs more info to process the tool call, it can start from scratch when it gets that additional info.</p></details><ul><li>实例：天气应用、访问电子邮件</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Examples: weather app, accessing email</p></details><ol start="2"><li>持久性：状态在服务器侧累积。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Persistent: State is accumulated on the server side.</p></details><ul><li>服务器在请求客户端提供更多信息之前可能生成大量状态，它可能需要在从客户端收到信息后接取该状态继续处理。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Server may generate a large amount of state before requesting more info from the client, and it may need to pick up that state to continue processing after it receives the info from the client.</p></details><ul><li>服务器可能需要在背景中继续处理，同时等待客户端提供更多的信息，在这种情况下，需要服务器侧状态来跟踪正在进行的处理。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Server may need to continue processing in the background while waiting for more info from the client, in which case server-side state is needed to track that ongoing processing.</p></details><ul><li>实例：访问代理、旋转一个虚拟M，以及需要用户互动来操纵虚拟M</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Examples: accessing an agent, spinning up a VM and needing user interaction to manipulate the VM</p></details><p>绝大多数 MCP 工具将是麻黄的，在横向规模，负载均衡的服务中部署工具是极为常见的，因此我们需要优化这个案例。</p><details class="mcp-en"><summary>英文对照</summary><p>The vast majority of MCP tools will be ephemeral, and it is extremely common for tools to be deployed in a horizontally scaled, load balanced service, so we need to optimize for this case.</p></details><p>今日，如果一个工具需要发出一个引领请求才能取得进展，工作流程就像这样工作：</p><details class="mcp-en"><summary>英文对照</summary><p>Today, if a tool needs to send an elicitation request in order to make progress, the workflow works like this:</p></details><ol><li>客户端发送工具调用请求。 例如，让我们假设负载平衡器恰好将这个请求发送到服务器实例A.</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Client sends tool call request. For this example, let&#39;s assume that the load balancers happen to send this request to server instance A.</p></details><ol start="2"><li>服务器 A 打开 SSE 流，并在该流上发送引出请求。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Server A opens an SSE stream and sends the elicitation request on that stream.</p></details><ol start="3"><li>客户端将引出响应作为单独请求发送，负载平衡器会选择一个完全独立于他们在第1步中选择的服务器实例。 在这个例子中，让我们假设负载平衡器恰好将这个请求发送到服务器例B.</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Client sends the elicitation response as a separate request, for which the load balancers will choose a server instance completely independently of the one they chose in step 1. In this example, let&#39;s assume that the load balancers happen to send this request to server instance B.</p></details><ol start="4"><li>服务器 A必须不知何故地发现传送到服务器 B 的引出响应。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. Server A must somehow discover the elicitation response delivered to server B.</p></details><ol start="5"><li>服务器 A然后在步骤2打开的SSE流上发送工具调用结果。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>5. Server A then sends the tool call result on the SSE stream opened in step 2.</p></details><p><em>mermaid</em></p><pre><code>sequenceDiagram
    participant C as Client
    participant LB as Load Balancer
    participant SA as Server Instance A
    participant SB as Server Instance B
    Note over C,SA: 1. Initial Request
    C-&gt;&gt;LB: Tool Call (Start)
    LB-&gt;&gt;SA: Route to Instance A
    activate SA
    SA--&gt;&gt;C: Elicitation Request (SSE Stream Open)
    Note right of SA: Server A holds memory,&lt;br/&gt;waiting for response...

    Note over C,SB: 2. User Responds
    C-&gt;&gt;LB: Elicitation Result
    LB-&gt;&gt;SB: Route to Instance B (Stateless LB)
    activate SB

    Note over SA,SB:  A is waiting, but  B has the data.
    Note over SA,SB: Requires Shared Storage to bridge this gap.

    deactivate SA
    deactivate SB</code></pre><p>这里的困难部分是第四步，这需要服务器方面某种敏捷。 今天解决这个问题的主要途径是在所有服务器实例中共享一个存储层，这样多个服务器实例就可以在一个服务器实例上匹配引出响应，而另一个服务器实例上原有正在运行的工具调用。</p><details class="mcp-en"><summary>英文对照</summary><p>The difficult part here is step 4, which requires some sort of statefulness on the server side. The main way to solve this problem today is to have a storage layer shared across all server instances, so that multiple server instances can match up the elicitation response on one server instance with the original ongoing tool call on a different server instance.</p></details><p>今天，可以采用两种主要办法解决这一问题：</p><details class="mcp-en"><summary>英文对照</summary><p>There are two main approaches that can be used to solve this problem today:</p></details><ul><li>持久存储层共享跨服务器实例：服务器可以部署和管理一个持续存储层(如PostgreSQL,Redis,DynamoDB)，这使得多个服务器实例能够将一个服务器实例上的引出响应与另一个服务器实例上最初进行中的工具调用相匹配。 这种办法有一些缺点：</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Persistent Storage Layer Shared Across Server Instances: Servers can deploy and manage a persistent storage layer (e.g., PostgreSQL, Redis, DynamoDB), which allow multiple server instances to match up the elicitation response on one server instance with the original ongoing tool call on a different server instance. This approach has a number of drawbacks:</p></details><ul><li>持久性储存层极其昂贵，特别是对于可能还没有这种层的麻黄工具(例如天气工具)而言。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The persistent storage layer is extremely expensive, especially for ephemeral tools that may not already have such a layer (e.g., a weather tool).</p></details><ul><li>持续的储存层引起重大的可靠性关切：它成为一个关键的依赖，因此是一个潜在的单一故障点。 为了避免这种情况，它必须提供大量可用性、复制性和备份机制。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The persistent storage layer imposes significant reliability concerns: it becomes a critical dependency and therefore a potential single point of failure. To avoid that, it must provide high availability, replication, and backup mechanisms.</p></details><ul><li>持久性储存层成为瓶颈，限制了横向可伸缩性。 地理分布需要昂贵的全球复制或粘性路线。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The persistent storage layer becomes a bottleneck, limiting horizontal scalability. Geographic distribution requires either expensive global replication or sticky routing.</p></details><ul><li>持久性储存层也使操作工作变得十分复杂。 在横向规模部署中，它需要分布式锁定或共识协议。 清理状态会减少存储成本，但会限制用户的反应时间，而清理得不那么积极，却会增加存储成本。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The persistent storage layer also imposes significant operational complexity. In horizontally scaled deployments, it requires distributed locking or consensus protocols. It also requires special garbage collection logic to determine when shared can be cleaned up, which requires careful trade-offs: cleaning up state too aggressively can reduce storage costs but limit how long users have to respond, whereas cleaning up less aggressively accommodates slow users but increases storage costs.</p></details><ul><li>这种方法要求工具执行中的特殊行为与持久存储层融合。 MCP SDK今天没有这种存储层集成的特殊钩子，这意味着通过SDK来写线内代码非常困难。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- This approach requires special behavior in the tool implementation to integrate with the persistent storage layer. The MCP SDKs today do not have any special hooks for this sort of storage layer integration, which means that it&#39;s very hard to write in-line code via the SDKs.</p></details><ul><li>装入平衡中的特性：使用饼干后，负载平衡层可以确保步骤3中的引出请求被交付到同样服务器实例，即原请求在步骤1中被交付到同一服务器实例中。 这种办法虽然往往比持久性储存层便宜，但有以下缺点：</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Statefulness in Load Balancing: With the use of cookies, it is possible for the load balancing layer to ensure that the elicitation request in step 3 is delivered to the same server instance that the original request was delivered to in step 1. This approach, while often cheaper than a persistent storage layer, has the following drawbacks:</p></details><p>-它需要特殊配置和负载平衡器的行为，这往往难以管理。</p><details class="mcp-en"><summary>英文对照</summary><p>- It requires special configuration and behavior in the load balancers, which is often difficult to manage.</p></details><p>-它打破了正常的负载平衡模型，导致负载分布不均，从而增加了服务运行的成本。</p><details class="mcp-en"><summary>英文对照</summary><p>- It breaks normal load balancing models, resulting in uneven load distribution, thus increasing the cost of running the service.</p></details><ul><li>需要客户的特殊行为宣传用于状态的饼干。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- It requires special behavior in clients to propagate the cookies used for statefulness.</p></details><p>-它需要工具执行来匹配引申请求与正在进行的工具调用。( MCP SDKs有一些代码来处理这个，但这在HTTP世界中仍然是一个非常奇怪的模式。)</p><details class="mcp-en"><summary>英文对照</summary><p>- It requires the tool implementation to match up the elicitation request with the ongoing tool call. (The MCP SDKs have some code to handle this, but it&#39;s still a very strange pattern in the HTTP world.)</p></details><p>-这不是错的容忍。 如果服务器实例下降，全部状态都会丢失，工具调用需要从头开始。 (这对麻黄工具不一定重要，但对于持续的工具来说是一个问题。 )</p><details class="mcp-en"><summary>英文对照</summary><p>- It is not fault tolerant. If the server instance goes down, all state is lost, and the tool call would need to start over from scratch. (This doesn&#39;t necessarily matter for ephemeral tools, but it is an issue for persistent tools.)</p></details><p>另外，这两种方法都依赖于使用SSE流，这在无法支持长寿命连接的环境中造成了问题。 它们还需要工具实例，以便在特定的服务器实例中无限期地停留在内存中。 对于具体征求请求来说，这一点尤其成问题，因为结果可能不会来自用户，时间可能没有限制(例如，可能是天数或月份，甚至可能永远也不会)。</p><details class="mcp-en"><summary>英文对照</summary><p>Also, both of these approaches rely on the use of an SSE stream, which causes problems in environments that cannot support long-lived connections. They also require an instance of the tool to stay in memory in a particular server instance indefinitely. This is particularly problematic for elicitation requests specifically, since the result may not come from the user for an unbounded amount of time (e.g., it could be days or months, or maybe even never).</p></details><p>SEP 目的是提出一种更简单的方法，在客户端启动的请求中处理服务器启动请求的模式。 具体地说，我们需要使这种模式在横向、负载平衡部署中支持一种电流工具的常见情况中更便宜。 这意味着我们需要一个不依赖于SSE流，也不要求持续存储层或状态负载平衡的解决方案，这反过来意味着我们需要避免请求之间的依赖性： 服务器必须能够使用除该个别请求中的信息以外的任何信息处理每个请求。</p><details class="mcp-en"><summary>英文对照</summary><p>The goal of this SEP is to propose a simpler way to handle the pattern of server-initiated requests within the context of a client-initiated request. Specifically, we need to make it cheaper to support this pattern in the common case of an ephemeral tool in a horizontally scaled, load balanced deployment. This means that we need a solution that does not depend on an SSE stream and does not require either a persistent storage layer or stateful load balancing, which in turn means that we need to avoid dependencies between requests: servers must be able to process each individual request using no information other than what is present in that individual request.</p></details><p>请注意，虽然这里的目标是优化麻黄工具的常见案例，但我们确实希望继续支持持久性工具，因为一般来说，持久性工具已经要求有一个持久的存储层。</p><details class="mcp-en"><summary>英文对照</summary><p>Note that while the goal here is to optimize the common case of ephemeral tools, we do want to continue to support persistent tools, which generally already require a persistent storage layer.</p></details><h2 id="规范" tabindex="-1">规范 <a class="header-anchor" href="#规范" aria-label="Permalink to &quot;规范&quot;">​</a></h2><p>SEP 提议在客户端请求中处理服务器请求的新机制。 这种新机制对于麻黄工具和持久工具的工作流程略有不同，后者将发挥任务的作用。 然而，两个工作流程将使用相同的数据结构。</p><details class="mcp-en"><summary>英文对照</summary><p>This SEP proposes a new mechanism for handling server requests in the context of a client request. This new mechanism will have a slightly different workflow for ephemeral tools and persistent tools, the latter of which will leverage Tasks. However, both workflows will use the same data structures.</p></details><h3 id="形状变化" tabindex="-1">形状变化 <a class="header-anchor" href="#形状变化" aria-label="Permalink to &quot;形状变化&quot;">​</a></h3><p>首先，我们提出 <code>InputRequests</code> 的概念，代表着一套由服务器发起的一个或多个请求发送给客户端， <code>InputResponses</code> 代表客户端对这些请求的回应。 请求和回复都存储在带有字符串密钥的地图中。 对于 <code>InputRequests</code> ，地图值是服务器启动的请求(例如引申或采样请求)，而对于 <code>InputResponses</code> ，地图值是对这些请求的回应。 这样的字型看起来是这样 MCP 计划：</p><details class="mcp-en"><summary>英文对照</summary><p>First, we introduce the notion of \`InputRequests\`, which represents a set of one or more server-initiated request to be sent to the client, and \`InputResponses\`, which represents the client&#39;s responses to those requests. Both requests and responses are stored in a map with string keys. For \`InputRequests\`, the map values are server-initiated requests (e.g., elicitation or sampling requests), whereas for \`InputResponses\`, the map values are the responses to those requests. Here&#39;s how that would look in the typescript MCP schema:</p></details><p><em>typescript</em></p><pre><code>export type InputRequest =
  CreateMessageRequest | ElicitRequest | ListRootsRequest;

export interface InputRequests {
  [key: string]: InputRequest;
}

export type InputResponse =
  CreateMessageResult | ElicitResult | ListRootsResult;

export interface InputResponses {
  [key: string]: InputResponse;
}</code></pre><p>密钥由服务器在发布请求时指定。 客户端会使用相应的密钥发送对每个请求的回复。 例如，服务器可能发送以下输入请求：</p><details class="mcp-en"><summary>英文对照</summary><p>The keys are assigned by the server when issuing the requests. The client will send the response for each request using the corresponding key. For example, a server might send the following input requests:</p></details><p><em>json5</em></p><pre><code>&quot;inputRequests&quot;: {
  // Elicitation request.
  &quot;github_login&quot;: {
    &quot;method&quot;: &quot;elicitation/create&quot;,
    &quot;params&quot;: {
      &quot;mode&quot;: &quot;form&quot;,
      &quot;message&quot;: &quot;Please provide your GitHub username&quot;,
      &quot;requestedSchema&quot;: {
        &quot;type&quot;: &quot;object&quot;,
        &quot;properties&quot;: {
          &quot;name&quot;: {
            &quot;type&quot;: &quot;string&quot;
          }
        },
        &quot;required&quot;: [&quot;name&quot;]
      }
    }
  },
  // Sampling request.
  &quot;capital_of_france&quot; : {
    &quot;method&quot;: &quot;sampling/createMessage&quot;,
    &quot;params&quot;: {
      &quot;messages&quot;: [
        {
          &quot;role&quot;: &quot;user&quot;,
          &quot;content&quot;: {
            &quot;type&quot;: &quot;text&quot;,
            &quot;text&quot;: &quot;What is the capital of France?&quot;
          }
        }
      ],
      &quot;modelPreferences&quot;: {
        &quot;hints&quot;: [
          {
            &quot;name&quot;: &quot;claude-3-sonnet&quot;
          }
        ],
        &quot;intelligencePriority&quot;: 0.8,
        &quot;speedPriority&quot;: 0.5
      },
      &quot;systemPrompt&quot;: &quot;You are a helpful assistant.&quot;,
      &quot;maxTokens&quot;: 100
    }
  }
}</code></pre><p>客户随后将以下列形式送交答复：</p><details class="mcp-en"><summary>英文对照</summary><p>The client would then send the responses in the following form:</p></details><p><em>json5</em></p><pre><code>&quot;inputResponses&quot;: {
  // Elicitation response (ElicitResult).
  &quot;github_login&quot;: {
    &quot;action&quot;: &quot;accept&quot;,
    &quot;content&quot;: {
      &quot;name&quot;: &quot;octocat&quot;
    }
  },
  // Sampling response (CreateMessageResult).
  &quot;capital_of_france&quot;: {
    &quot;role&quot;: &quot;assistant&quot;,
    &quot;content&quot;: {
      &quot;type&quot;: &quot;text&quot;,
      &quot;text&quot;: &quot;The capital of France is Paris.&quot;
    },
    &quot;model&quot;: &quot;claude-3-sonnet-20240307&quot;,
    &quot;stopReason&quot;: &quot;endTurn&quot;
  }
}</code></pre><p>计划是这样的：</p><details class="mcp-en"><summary>英文对照</summary><p>The schema looks like this:</p></details><p><em>typescript</em></p><pre><code>export interface InputRequiredResult extends Result {
  // Requests issued by the server that must be complete before the
  // client can retry the original request.
  inputRequests?: InputRequests;
  // Request state to be passed back to the server when the client
  // retries the original request.
  // Note: The client must treat this as an opaque blob; it must not
  // interpret it in any way.
  requestState?: string;
}

// RequestParams type that includes input responses and request state.
// These parameters may be included in any client-initiated request.
export interface InputResponseRequestParams extends RequestParams {
  // New field to carry the responses for the server&#39;s requests from the
  // InputRequiredResult message. For each key in the response&#39;s inputRequests
  // field, the same key must appear here with the associated response.
  inputResponses?: InputResponses;
  // Request state passed back to the server from the client.
  requestState?: string;
}</code></pre><p>由于这一变化为方法调用(如 <code>tools/call</code> )创造了多态响应，我们正引入一个新的字段到 <code>Result</code> ，表示 <code>ResultType</code> . 客户端应当分析此字段以确定消息中包含的 <code>Result</code> 的类型。 如果未提供此字段，客户端应当假设 <code>ResultType</code> 的 <code>&quot;complete&quot;</code> 的向后兼容性。</p><details class="mcp-en"><summary>英文对照</summary><p>Since this change creates a polymorphic response for method calls like \`tools/call\`, we are introducing a new field to \`Result\` which indicate the \`ResultType\`. The client should parse this field to determine the type of the \`Result\` contained in the message. If this field is not provided, the Client should assume a \`ResultType\` of \`&quot;complete&quot;\` for backwards compatibility.</p></details><p>扩展 可以 添加了额外的 <code>ResultType</code> 值。 被支持的 <code>ResultType</code> 值集 必须 从核心协议定义的集中创建，并包含通过能力发布支持扩展的附加值。</p><details class="mcp-en"><summary>英文对照</summary><p>Extensions MAY add additional \`ResultType\` values. The set of supported \`ResultType\` values MUST be created from the set defined in the core protocol and include any additional values of supported extensions that are advertised via capabilities.</p></details><p>客户端 应该 将未识别值视为无效协议响应。</p><details class="mcp-en"><summary>英文对照</summary><p>The Client SHOULD treat unrecognized values as invalid protocol responses.</p></details><p>计划改变会是这样的：</p><details class="mcp-en"><summary>英文对照</summary><p>The schema change will look like this:</p></details><p><em>typescript</em></p><pre><code>/**
 * Common result fields.
 *
 * @category Common Types
 */
export interface Result {
  _meta?: MetaObject;
  // New field to indicate the type of the result, which allows the client to determine how to parse the result object. If no resultType is specified &quot;complete&quot; should be assumed.
  resultType: ResultType;
  [key: string]: unknown;
}

export type ResultType =
  | &quot;complete&quot; // the request completed successfully and the result contains the final content.
  | &quot;input_required&quot; // the request is incomplete and the result contains an {@link InputRequiredResult} object
  | string; // open to extensions</code></pre><p>我们预计，这一领域对未来的扩展性将是有益的，因为它使我们能够提出新的成果类型，并且也可以适用于 <code>tasks</code> 。</p><details class="mcp-en"><summary>英文对照</summary><p>We anticipate this field will be useful for future extensibility, as it allows us to introduce new types of results and can also apply to \`tasks\` as well.</p></details><p>这些类型将用于两种不同的工作流程，一种用于麻黄工具，另一种用于持久性工具。</p><details class="mcp-en"><summary>英文对照</summary><p>These types will be used in two different workflows, one for ephemeral tools and another for persistent tools.</p></details><h3 id="服务器启动客户端请求支持" tabindex="-1">服务器启动客户端请求支持 <a class="header-anchor" href="#服务器启动客户端请求支持" aria-label="Permalink to &quot;服务器启动客户端请求支持&quot;">​</a></h3><p>许多 <code>ClientRequest</code> 没有明确使用的案例，服务器需要向客户端索取更多信息。 SEP 以 SEP -2260为基础，并在服务器可以向客户端发送服务器启动请求时进一步限制。</p><p><a href="https://modelcontextprotocol.io/seps/2260-Require-Server-requests-to-be-associated-with-Client-requests" target="_blank" rel="noreferrer">SEP-2260</a></p><details class="mcp-en"><summary>英文对照</summary><p>Many \`ClientRequest\` don&#39;t have clear use cases where a Server would need to request more information from the Client. This SEP builds upon SEP-2260 and further restricts when a Server can send a Server-Initiated Request to the Client.</p></details><p>服务器 可以 就以下客户端请求发送回复 <code>InputRequiredResult</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>Servers MAY send \`InputRequiredResult\` responses on the following Client Requests:</p></details><table tabindex="0"><thead><tr><th>客户端请求<br><small>ClientRequest</small></th><th>服务器结果<br><small>ServerResult</small></th><th>输入需要支持<br><small>InputRequiredResult Supported</small></th></tr></thead><tbody><tr><td><code>GetPromptRequest</code></td><td><code>GetPromptResult</code></td><td>是<br><small>Yes</small></td></tr><tr><td><code>ReadResourceRequest</code></td><td><code>ReadResourceResult</code></td><td>是<br><small>Yes</small></td></tr><tr><td><code>CallToolRequest</code></td><td><code>CallToolResult</code></td><td>是<br><small>Yes</small></td></tr><tr><td><code>GetTaskPayloadRequest</code></td><td><code>GetTaskPayloadResult</code></td><td>是<br><small>Yes</small></td></tr></tbody></table><p>服务器 不得 发送对任何其他客户端请求的回复 <code>InputRequiredResult</code> . 下表是本文 SEP 中不包括的 <code>ClientRequest</code> 。</p><details class="mcp-en"><summary>英文对照</summary><p>Servers MUST NOT send \`InputRequiredResult\` responses on any other Client Requests. The below table represents what \`ClientRequest\`s this excludes at the writing of this SEP.</p></details><table tabindex="0"><thead><tr><th>客户端请求<br><small>ClientRequest</small></th><th>输入需要支持<br><small>InputRequiredResult Supported</small></th></tr></thead><tbody><tr><td><code>PingRequest</code></td><td>否<br><small>No</small></td></tr><tr><td><code>InitializeRequest</code></td><td>否<br><small>No</small></td></tr><tr><td><code>CompleteRequest</code></td><td>否<br><small>No</small></td></tr><tr><td><code>SetLevelRequest</code></td><td>否<br><small>No</small></td></tr><tr><td><code>ListPromptsRequest</code></td><td>否<br><small>No</small></td></tr><tr><td><code>ListResourcesRequest</code></td><td>否<br><small>No</small></td></tr><tr><td><code>ListResourceTemplatesRequest</code></td><td>否<br><small>No</small></td></tr><tr><td><code>SubscribeRequest</code></td><td>否<br><small>No</small></td></tr><tr><td><code>UnsubscribeRequest</code></td><td>否<br><small>No</small></td></tr><tr><td><code>ListToolsRequest</code></td><td>否<br><small>No</small></td></tr><tr><td><code>GetTaskRequest</code></td><td>否<br><small>No</small></td></tr><tr><td><code>ListTasksRequest</code></td><td>否<br><small>No</small></td></tr><tr><td><code>CancelTaskRequest</code></td><td>否<br><small>No</small></td></tr><tr><td><code>TaskInputResponseRequest</code></td><td>否<br><small>No</small></td></tr></tbody></table><h3 id="电子工具工作流程" tabindex="-1">电子工具工作流程 <a class="header-anchor" href="#电子工具工作流程" aria-label="Permalink to &quot;电子工具工作流程&quot;">​</a></h3><p>对于ephemeral using 案，除了输入请求外，我们引入了请求状态的概念。 在服务器需要更多信息的情况下，请求状态会发送给客户端，该客户端会回溯状态到服务器，使服务器能够保持无状态。</p><details class="mcp-en"><summary>英文对照</summary><p>For the ephemeral use case, in addition to input requests, we introduce the concept of request state. In cases where the server needs more information, the request state is sent to the client which echoes back the state to the server, allowing the server to remain stateless.</p></details><p>我们将采用以下工作流程来开发电子工具：</p><details class="mcp-en"><summary>英文对照</summary><p>We will adopt the following workflow for ephemeral tools:</p></details><ol><li>客户端发送工具调用请求。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Client sends tool call request.</p></details><ol start="2"><li>服务器发送回一个单一的回复，表示请求不完整。 答复可能包括客户必须完成的输入请求。 也可能包括一些请求状态，客户端必须返回服务器。 此响应终止了原请求。 通常它会作为单一的答复发送，而不是在SSE流上发送，尽管目前(这在未来可能改变 SEP )，在进展通知(例如)之后的SSE流上发送这一答复也是合法的。 如果在SSE流上发送了这个不完整的响应，那它必须是SSE流上最后一个消息，就像它是一个正常的响应一样。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Server sends back a single response indicating that the request is incomplete. The response may include input requests that the client must complete. It may also include some request state that the client must return back to the server. This response terminates the original request. It will normally be sent as a single response, not on an SSE stream, although for now (this may change in a future SEP) it is also legal to send this response on an SSE stream following (e.g.) progress notifications. If this incomplete response is sent on an SSE stream, it must be the last message on the SSE stream, just as if it were a normal response.</p></details><ol start="3"><li>客户端发送一个新的工具调用请求，完全独立于原始请求。 这项新工具呼吁包括回应步骤2提出的输入请求。 它还包括了服务器在步骤2中指定的请求状态。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Client sends a new tool call request, completely independent of the original one. This new tool call includes responses to the input requests from step 2. It also includes the request state specified by the server in step 2.</p></details><ol start="4"><li>服务器发送回调工具响应。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. Server sends back a CallToolResponse.</p></details><p><em>mermaid</em></p><pre><code>sequenceDiagram
    participant U as User
    participant C as Client
    participant S as Server (Stateless)
    C-&gt;&gt;S: tools/call (id: 1)
    note right of S: Server needs more info&lt;br/&gt;Generates requestState
    S--&gt;&gt;C: InputRequiredResult (id: 1, inputRequests, requestState)
    note over C,S: Initial Request Terminated

    C-&gt;&gt;U: Prompts user for input
    U--&gt;&gt;C: Provides responses

    C-&gt;&gt;S: tools/call (id: 2, inputResponses, requestState)
    note right of S: Server reconstitutes state&lt;br/&gt;Completes execution
    S--&gt;&gt;C: Result (id: 2, final content)</code></pre><p>注意步骤1和步骤3中的请求是完全独立的：处理步骤3中请求的服务器不需要任何请求中不直接显示的信息。 支持这种脱钩的JsonRPC Id 必须 不同于第1步和第3步中发出的请求。</p><details class="mcp-en"><summary>英文对照</summary><p>Note that the requests in steps 1 and 3 are completely independent: the server that processes the request in step 3 does not need any information that is not directly present in the request. To support this decoupling the JsonRPC Id MUST be different between the requests sent in step 1 and step 3.</p></details><p>注意，&quot;输入请求&quot;和&quot;请求状态&quot;字段都只影响客户端下一次对原始请求的重试。 它们不会被用于客户端可能并行发送的任何其他请求(例如工具列表甚至另一个工具调用).</p><details class="mcp-en"><summary>英文对照</summary><p>Note that both the &quot;inputRequests&quot; and &quot;requestState&quot; fields affect only the client&#39;s next retry of the original request. They will not be used for any other request that the client may be sending in parallel (e.g., a tool list or even another tool call).</p></details><p>点击以扩展 Ephemeral 工具的示例流程&lt;b&gt; Ephemeral 工具的示例流程&lt;/b&gt;</p><details class="mcp-en"><summary>英文对照</summary><p>Click to expand Example Flow for Ephemeral Tools &lt;b&gt;Example Flow for Ephemeral Tools&lt;/b&gt;</p></details><p>注：此为巧计之例，仅以示流。</p><details class="mcp-en"><summary>英文对照</summary><p>Note: This is a contrived example, just to illustrate the flow.</p></details><ol><li>客户端发送初始调用工具请求：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. The client sends the initial call tool request:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 2,
  &quot;method&quot;: &quot;tools/call&quot;,
  &quot;params&quot;: {
    &quot;name&quot;: &quot;get_weather&quot;,
    &quot;arguments&quot;: {
      &quot;location&quot;: &quot;New York&quot;
    }
  }
}</code></pre><ol start="2"><li>服务器以不完整的回复回应，表示客户端需要响应一个引出请求，以便完成工具调用，并包括请求状态要回传：用户端需要回复一个引出请求，以完成请求，包括请求状态。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. The server responds with an incomplete response, indicating that the client needs to respond to an elicitation request in order for the tool call to complete, and including request state to be passed back:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 2,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;input_required&quot;,
    &quot;inputRequests&quot;: {
      &quot;github_login&quot;: {
        &quot;method&quot;: &quot;elicitation/create&quot;,
        &quot;params&quot;: {
          &quot;mode&quot;: &quot;form&quot;,
          &quot;message&quot;: &quot;Please provide your GitHub username&quot;,
          &quot;requestedSchema&quot;: {
            &quot;type&quot;: &quot;object&quot;,
            &quot;properties&quot;: {
              &quot;name&quot;: {
                &quot;type&quot;: &quot;string&quot;
              }
            },
            &quot;required&quot;: [&quot;name&quot;]
          }
        }
      }
    },
    &quot;requestState&quot;: &quot;foo&quot;
  }
}</code></pre><ol start="3"><li>客户端然后重试原始工具调用，这次包括输入服务器请求的响应和请求状态：.</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. The client then retries the original tool call, this time including the responses to the input server request and the request state:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 3,
  &quot;method&quot;: &quot;tools/call&quot;,
  &quot;params&quot;: {
    &quot;name&quot;: &quot;get_weather&quot;,
    &quot;arguments&quot;: {
      &quot;location&quot;: &quot;New York&quot;
    },
    &quot;inputResponses&quot;: {
      &quot;github_login&quot;: {
        &quot;action&quot;: &quot;accept&quot;,
        &quot;content&quot;: {
          &quot;name&quot;: &quot;octocat&quot;
        }
      }
    },
    &quot;requestState&quot;: &quot;foo&quot;
  }
}</code></pre><ol start="4"><li>最后，服务器完成工具调用：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. Finally, the server completes the tool call:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 3,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;complete&quot;,
    &quot;content&quot;: [
      {
        &quot;type&quot;: &quot;text&quot;,
        &quot;text&quot;: &quot;Current weather in New York:\\nTemperature: 72°F\\nConditions: Partly cloudy&quot;
      }
    ],
    &quot;isError&quot;: false
  }
}</code></pre><h4 id="以弗工作流程的真世界实例" tabindex="-1">以弗工作流程的真世界实例 <a class="header-anchor" href="#以弗工作流程的真世界实例" aria-label="Permalink to &quot;以弗工作流程的真世界实例&quot;">​</a></h4><p>这个例子说明了 <code>requestState</code> 如何使Azure DevOps自定义规则驱动的多回合引流得以实现。 假想涉及一个 <code>update_work_item</code> 工具，将一个错误工作项目转换为&quot;解析&quot;. ADO自定义规则要求特定字段，当出现特定状态过渡时， 和服务器使用迭代引引引来收集它们——在 <code>requestState</code> 回合间累积上下文，这样最终更新就可以在没有任何服务器侧存储的情况下执行。</p><p><a href="https://learn.microsoft.com/en-us/azure/devops/organizations/settings/work/custom-rules?view=azure-devops" target="_blank" rel="noreferrer">Azure DevOps custom rules</a></p><details class="mcp-en"><summary>英文对照</summary><p>This example demonstrates how \`requestState\` enables a multi-round-trip elicitation flow driven by Azure DevOps custom rules. The scenario involves an \`update_work_item\` tool that transitions a Bug work item to &quot;Resolved.&quot; ADO custom rules require specific fields when certain state transitions occur, and the server uses iterative elicitation to gather them — accumulating context in \`requestState\` across rounds so that the final update can be executed without any server-side storage.</p></details><p>单击以扩展 ADO自定义规则示例</p><details class="mcp-en"><summary>英文对照</summary><p>Click to expand ADO Custom Rules Example</p></details><p>背景——现行ADO自定义规则：</p><details class="mcp-en"><summary>英文对照</summary><p>Background — ADO Custom Rules in effect:</p></details><p>-第1条：_当国家更改为&quot;解决&quot;时_需要&quot;决议&quot;字段(如固定，不固定，重复，按设计).</p><details class="mcp-en"><summary>英文对照</summary><p>- _Rule 1:_ When State changes to &quot;Resolved&quot; → require the &quot;Resolution&quot; field (e.g., Fixed, Won&#39;t Fix, Duplicate, By Design).</p></details><p>-第2条：_当解析为&quot;重复&quot;时_需要“重复”字段(与原始工作项目链接)。</p><details class="mcp-en"><summary>英文对照</summary><p>- _Rule 2:_ When Resolution is &quot;Duplicate&quot; → require the &quot;Duplicate Of&quot; field (a link to the original work item).</p></details><h5 id="第1轮—-工具调用触发状态变化-服务器引出分辨率" tabindex="-1">第1轮— 工具调用触发状态变化，服务器引出分辨率 <a class="header-anchor" href="#第1轮—-工具调用触发状态变化-服务器引出分辨率" aria-label="Permalink to &quot;第1轮— 工具调用触发状态变化，服务器引出分辨率&quot;">​</a></h5><ol><li>客户端引用了 <code>update_work_item</code> 解决 Bug#4522的工具：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. The client invokes the \`update_work_item\` tool to resolve Bug #4522:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;method&quot;: &quot;tools/call&quot;,
  &quot;params&quot;: {
    &quot;name&quot;: &quot;update_work_item&quot;,
    &quot;arguments&quot;: {
      &quot;workItemId&quot;: 4522,
      &quot;fields&quot;: { &quot;System.State&quot;: &quot;Resolved&quot; }
    }
  }
}</code></pre><ol start="2"><li>服务器承认设置状态为&quot;解析&quot;触发规则1，该规则需要解析值。 服务器不但没有失败，反而会以引出请求返回不完整的响应。 尚未需要 <code>requestState</code> ，因为原始工具的调用参数会在重试时重新得到同意：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. The server recognizes that setting State to &quot;Resolved&quot; triggers Rule 1, which requires a Resolution value. Rather than failing the call, the server returns an incomplete response with an elicitation request. No \`requestState\` is needed yet, since the original tool call arguments will be re-sent on retry:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;input_required&quot;,
    &quot;inputRequests&quot;: {
      &quot;resolution&quot;: {
        &quot;method&quot;: &quot;elicitation/create&quot;,
        &quot;params&quot;: {
          &quot;message&quot;: &quot;Resolving Bug #4522 requires a resolution. How was this bug resolved?&quot;,
          &quot;requestedSchema&quot;: {
            &quot;type&quot;: &quot;object&quot;,
            &quot;properties&quot;: {
              &quot;resolution&quot;: {
                &quot;type&quot;: &quot;string&quot;,
                &quot;enum&quot;: [&quot;Fixed&quot;, &quot;Won&#39;t Fix&quot;, &quot;Duplicate&quot;, &quot;By Design&quot;],
                &quot;description&quot;: &quot;Resolution type for this bug&quot;
              }
            },
            &quot;required&quot;: [&quot;resolution&quot;]
          }
        }
      }
    }
  }
}</code></pre><ol start="3"><li>用户选择&quot;重复&quot;. 客户端用引出的反应重试了原始工具调用：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. The user selects &quot;Duplicate&quot;. The client retries the original tool call with the elicitation response:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 2,
  &quot;method&quot;: &quot;tools/call&quot;,
  &quot;params&quot;: {
    &quot;name&quot;: &quot;update_work_item&quot;,
    &quot;arguments&quot;: {
      &quot;workItemId&quot;: 4522,
      &quot;fields&quot;: { &quot;System.State&quot;: &quot;Resolved&quot; }
    },
    &quot;inputResponses&quot;: {
      &quot;resolution&quot;: {
        &quot;action&quot;: &quot;accept&quot;,
        &quot;content&quot;: { &quot;resolution&quot;: &quot;Duplicate&quot; }
      }
    }
  }
}</code></pre><h5 id="第2轮—-分辨率触发了另一规则-服务器会触发重复" tabindex="-1">第2轮— 分辨率触发了另一规则，服务器会触发重复 <a class="header-anchor" href="#第2轮—-分辨率触发了另一规则-服务器会触发重复" aria-label="Permalink to &quot;第2轮— 分辨率触发了另一规则，服务器会触发重复&quot;">​</a></h5><ol start="4"><li>服务器将用户的响应合并，并看到分辨率=&quot;重复&quot;触发规则2，要求&quot;重复Of&quot;链接。 它返回另一个不完整的响应，这次编码了 <code>requestState</code> 中已经加到的分辨率，所以不管哪个服务器实例处理下一次重试，它都可以使用：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. The server merges the user&#39;s response and sees that Resolution = &quot;Duplicate&quot; triggers Rule 2, requiring a &quot;Duplicate Of&quot; link. It returns another incomplete response, this time encoding the already-gathered resolution in \`requestState\` so it is available regardless of which server instance handles the next retry:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 2,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;input_required&quot;,
    &quot;inputRequests&quot;: {
      &quot;duplicate_of&quot;: {
        &quot;method&quot;: &quot;elicitation/create&quot;,
        &quot;params&quot;: {
          &quot;message&quot;: &quot;Since this is a duplicate, which work item is the original?&quot;,
          &quot;requestedSchema&quot;: {
            &quot;type&quot;: &quot;object&quot;,
            &quot;properties&quot;: {
              &quot;duplicateOfId&quot;: {
                &quot;type&quot;: &quot;number&quot;,
                &quot;description&quot;: &quot;Work item ID of the original bug&quot;
              }
            },
            &quot;required&quot;: [&quot;duplicateOfId&quot;]
          }
        }
      }
    },
    &quot;requestState&quot;: &quot;eyJyZXNvbHV0aW9uIjoiRHVwbGljYXRlIn0...&quot;
  }
}</code></pre><ol start="5"><li>用户提供原始的工作项目ID. 客户端重覆工具调用，回声回响 <code>requestState</code> ，并包括新的引领响应：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>5. The user provides the original work item ID. The client retries the tool call, echoing back the \`requestState\` and including the new elicitation response:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 3,
  &quot;method&quot;: &quot;tools/call&quot;,
  &quot;params&quot;: {
    &quot;name&quot;: &quot;update_work_item&quot;,
    &quot;arguments&quot;: {
      &quot;workItemId&quot;: 4522,
      &quot;fields&quot;: { &quot;System.State&quot;: &quot;Resolved&quot; }
    },
    &quot;inputResponses&quot;: {
      &quot;duplicate_of&quot;: {
        &quot;action&quot;: &quot;accept&quot;,
        &quot;content&quot;: { &quot;duplicateOfId&quot;: 4301 }
      }
    },
    &quot;requestState&quot;: &quot;eyJyZXNvbHV0aW9uIjoiRHVwbGljYXRlIn0...&quot;
  }
}</code></pre><h5 id="最终—-服务器完成更新" tabindex="-1">最终— 服务器完成更新 <a class="header-anchor" href="#最终—-服务器完成更新" aria-label="Permalink to &quot;最终— 服务器完成更新&quot;">​</a></h5><ol start="6"><li>服务器解码 <code>requestState</code> (包含解析)，读取 <code>inputResponses</code> (包含重复的ID)，现在有所有需要的字段。 它完成工具调用：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>6. The server decodes the \`requestState\` (which contains the resolution), reads the \`inputResponses\` (which contains the duplicate ID), and now has all required fields. It completes the tool call:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 3,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;complete&quot;,
    &quot;content&quot;: [
      {
        &quot;type&quot;: &quot;text&quot;,
        &quot;text&quot;: &quot;Bug #4522 resolved as Duplicate of Bug #4301. State set to Resolved and duplicate link created.&quot;
      }
    ],
    &quot;isError&quot;: false
  }
}</code></pre><p>关键外卖：在两次诱导回合中，服务器没有出现记忆状态或持续状态。 <code>requestState</code> 字段通过客户端携带累积上下文，任何服务器实例都可以处理任何单个回合。</p><details class="mcp-en"><summary>英文对照</summary><p>Key takeaway: Across both elicitation rounds, the server held no in-memory or persisted state. The \`requestState\` field carried the accumulated context through the client, and any server instance could have handled any individual round.</p></details><h4 id="请求国使用案件" tabindex="-1">请求国使用案件 <a class="header-anchor" href="#请求国使用案件" aria-label="Permalink to &quot;请求国使用案件&quot;">​</a></h4><p>&quot;请求国&quot;机制为在同一逻辑请求下进行多次往返提供了机制。 有两个主要用途。</p><details class="mcp-en"><summary>英文对照</summary><p>The &quot;requestState&quot; mechanism provides a mechanism for doing multiple round trips on the same logical request. There are two main use-cases for this.</p></details><h5 id="使用例1-滚动升级" tabindex="-1">使用例1:滚动升级 <a class="header-anchor" href="#使用例1-滚动升级" aria-label="Permalink to &quot;使用例1:滚动升级&quot;">​</a></h5><p>假设你正在对横向缩放的服务器实例进行滚动升级，以部署新版本的工具执行。 旧版本有两条输入请求，分别有&quot;github_login&quot;和&quot;google_login&quot;两个键。 然而，在新版本的工具执行中，它仍然使用&quot;github_login&quot;的输入请求，但用新的&quot;microsoft_login&quot;的输入请求取代了&quot;google_login&quot;的输入请求。</p><details class="mcp-en"><summary>英文对照</summary><p>Let&#39;s say that you are doing a rolling upgrade of your horizontally scaled server instances to deploy a new version of a tool implementation. The old version had two input requests with keys &quot;github_login&quot; and &quot;google_login&quot;. However, in the new version of the tool implementation, it still uses the &quot;github_login&quot; input request, but it replaces the &quot;google_login&quot; input request with a new &quot;microsoft_login&quot; input request.</p></details><p>如果第一个请求转到服务器的旧版本，但第二个尝试(包括输入响应)转到服务器的新版本，那么服务器就会看到“github_login”的结果，它需要这个结果， 但不会看到“微软_login”的结果。 (它也会看到“google_login”的结果，但它不再需要这个结果，所以不重要。)此时，服务器需要发送一个新的输入请求，用于“微软_login”, 但它也不愿失去答案，它已经得到了&quot;github_login&quot;，所以它会使用1685年提出的那种状态来保留这些信息，而不必将状态存储在服务器一侧。</p><details class="mcp-en"><summary>英文对照</summary><p>If the first request goes to an old version of the server but the second attempt (that includes the input responses) goes to a new version of the server, then the server will see the result for &quot;github_login&quot;, which it needs, but it won&#39;t see the result for &quot;microsoft_login&quot;. (It will also see the result for &quot;google_login&quot;, but it no longer needs that, so it doesn&#39;t matter.) At this point, the server needs to send a new input request for &quot;microsoft_login&quot;, but it also doesn&#39;t want to lose the answer that it&#39;s already gotten for &quot;github_login&quot;, so it would use the kind of state proposed in 1685 to retain that information without having to store the state on the server side.</p></details><p>这里的工作流程会是这样的：</p><details class="mcp-en"><summary>英文对照</summary><p>The workflow here would look like this:</p></details><ol><li>客户端发送工具调用请求，点击运行旧版本的服务器实例。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Client sends tool call request that hits a server instance running the old version.</p></details><ol start="2"><li>服务器发送一个不完整的回复，表示&quot;github_login&quot;和&quot;google_login&quot;的输入请求。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Server sends back an incomplete response indicating the input requests for &quot;github_login&quot; and &quot;google_login&quot;.</p></details><ol start="3"><li>客户端发送一个新的工具调用请求，其中包括对&quot;github_login&quot;和&quot;google_login&quot;的输入请求的响应。 这次它击中运行新版本的服务器实例。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Client sends a new tool call request that includes the responses to the input requests for &quot;github_login&quot; and &quot;google_login&quot;. This time it hits a server instance running the new version.</p></details><ol start="4"><li>服务器发送另一个不完整的回复，表示&quot;microsoft_login&quot;的输入请求，客户端尚未提供。 然而，该回复还包括包含已经提供的&quot;github_login&quot;响应的请求状态，这样客户端就不需要再次提醒用户获取相同信息。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. Server sends back another incomplete response indicating the input request for &quot;microsoft_login&quot;, which the client has not already provided. However, the response also includes request state containing the already-provided &quot;github_login&quot; response, so that the client does not need to prompt the user for the same information a second time.</p></details><ol start="5"><li>客户端发送第三个工具调用请求，其中包括对&quot;microsoft_login&quot;输入请求的响应，以及回声服务器在第四步中提供的请求状态。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>5. Client sends a third tool call request that includes the response to the &quot;microsoft_login&quot; input request as well as echoing back the request state provided by the server in step 4.</p></details><ol start="6"><li>服务器现在看到请求状态中的&quot;github_login&quot;信息，以及输入回复中的&quot;microsoft_login&quot;状态，因此请求现在包含了服务器需要的用于执行工具调用和发送完整回复的所有内容。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>6. Server now sees the &quot;github_login&quot; info in the request state and the &quot;microsoft_login&quot; state in the input responses, so the request now contains everything the server needs to perform the tool call and send back a complete response.</p></details><h5 id="使用例2-装入谢丁" tabindex="-1">使用例2: 装入谢丁 <a class="header-anchor" href="#使用例2-装入谢丁" aria-label="Permalink to &quot;使用例2: 装入谢丁&quot;">​</a></h5><p>假设你有 MCP 服务器实例，正在处理一串工具调用和通知，它装得太重，所以它想将一个正在进行的工具调用移动到另一个服务器实例。 然而，它已经做了大量处理该工具调用，因此它不想简单地失败调用，让客户端从头开始在另一个服务器实例;相反，它想要保留它已经积累的状态， 以便任意服务器实例恢复处理可以从原始服务器实例所遗留的地方获取。 可以通过发送包含请求状态但并不包含任何输入请求的不完整请求来实现。</p><details class="mcp-en"><summary>英文对照</summary><p>Let&#39;s say that you have an MCP server instance that is processing a bunch of tool calls and notices that it&#39;s too heavily loaded, so it wants to move one of the ongoing tool calls to a different server instance. However, it has already done a significant amount of processing on that tool call, so it does not want to simply fail the call and have the client start over from scratch on another server instance; instead, it wants to preserve the state it has already accumulated, so that whichever server instance resumes processing can pick up from where the original server instance left off. This can be accomplished by sending an incomplete request that contains request state but does not contain any input requests.</p></details><p>这里的工作流程会是这样的：</p><details class="mcp-en"><summary>英文对照</summary><p>The workflow here would look like this:</p></details><ol><li>客户端发送原始请求，即负载平衡器路径到服务器实例 A。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Client sends the original request, which the load balancers route to server instance A.</p></details><ol start="2"><li>服务器实例 A在决定它需要卸载前进行一系列计算。 它发出一个不完整的回复，其累积状态在 <code>requestState</code> 字段，但没有 <code>inputRequests</code> 字段。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Server instance A does a bunch of computation before deciding that it needs to shed load. It sends an incomplete response with its accumulated state in the \`requestState\` field but without the \`inputRequests\` field.</p></details><ol start="3"><li>客户端用所附的 <code>requestState</code> 字段重试请求。 负载平衡器将此请求引导到服务器实例 B。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Client retries the request with the \`requestState\` field attached. The load balancers route this request to server instance B.</p></details><ol start="4"><li>服务器实例B从它所看到的 <code>requestState</code> 字段的状态开始，从而从服务器实例A的退出位置上接取计算结果，并最终返回完整的响应。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. Server instance B starts from the state it sees in the \`requestState\` field, thus picking up the computation from where server instance A left off, and eventually returning a complete response.</p></details><h4 id="ephemeral-工作流程的协议要求" tabindex="-1">ephemeral 工作流程的协议要求 <a class="header-anchor" href="#ephemeral-工作流程的协议要求" aria-label="Permalink to &quot;ephemeral 工作流程的协议要求&quot;">​</a></h4><ol><li>服务器行为：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Server Behavior:</p></details><ul><li>服务器 可以 对任何客户端提出的请求，以 <code>InputRequiredResult</code> 回应。 此消息 可以 要么作为单独响应，要么作为SSE流上的最后消息发送，尽管鼓励执行者更喜欢前者。 如果使用SSE流，服务器 不得 在响应不完全消息后会在流中发送任何消息。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Servers MAY respond to any client-initiated request with a \`InputRequiredResult\`. This message MAY be sent either as a standalone response or as the final message on an SSE stream, although implementations are encouraged to prefer the former. If using an SSE stream, servers MUST NOT send any message on the stream after the incomplete response message.</p></details><ul><li><code>InputRequiredResult</code> 可以 包括一个 <code>inputRequests</code> 字段。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The \`InputRequiredResult\` MAY include an \`inputRequests\` field.</p></details><ul><li><code>InputRequiredResult</code> 可以 包括一个 <code>requestState</code> 字段。 如果指定，此字段是一个不透明字符串，仅对服务器有意义。 服务器可以任意格式(如：plain JSON,base64-encoded JSON，加密JWT，序列化二进制等)编码状态。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- The \`InputRequiredResult\` MAY include a \`requestState\` field. If specified, this field is an opaque string that is meaningful only to the server. Servers are free to encode the state in any format (e.g., plain JSON, base64-encoded JSON, encrypted JWT, serialized binary, etc.).</p></details><p>-如果请求包含一个 <code>requestState</code> 字段，服务器 必须 总是验证该状态，因为客户端是不信任的中介。 如果篡改是一个问题，服务器 应该 使用自己选择的加密算法加密 <code>requestState</code> 字段(例如，它们可以使用AES-GCM或一个签名的JWT)，以确保保密性和完整性。 注意，也有重播/劫机攻击的风险，一个经过认证的攻击者重新发送原来发送到不同用户的状态。 因此，如果请求状态包含任何与原始用户特有的数据，服务器 必须 使用某种机制对数据与原始用户加密绑定， 必须 验证客户端发送的 <code>requestState</code> 数据与目前认证的用户相关。 使用纯文本状态的服务器 必须 将解码值视为不可信输入，并以验证任何客户端提供的数据的方式验证它们。</p><details class="mcp-en"><summary>英文对照</summary><p>- If a request contains a \`requestState\` field, servers MUST always validate that state, as the client is an untrusted intermediary. If tampering is a concern, servers SHOULD encrypt the \`requestState\` field using an encryption algorithm of their choice (e.g., they can use AES-GCM or a signed JWT) to ensure both confidentiality and integrity. Note that there is also a risk of replaying/hijacking attacks, where an authenticated attacker resends state that was originally sent to a different user. Therefore, if the request state contains any data that is specific to the original user, the server MUST use some mechanism to cryptographically bind the data to the original user and MUST verify that the \`requestState\` data sent by the client is associated with the currently authenticated user. Servers using plaintext state MUST treat the decoded values as untrusted input and validate them the same way they would validate any client-supplied data.</p></details><ol start="2"><li>客户行为：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Client Behavior:</p></details><p>-如果客户端收到 <code>InputRequiredResult</code> 个消息，如果消息包含 <code>inputRequests</code> 字段，那么客户端 必须 在重试原始请求之前构建所请求的输入。 相比之下，如果消息确实_not_包含 <code>inputRequests</code> 字段，那么客户端 可以 立即重试原请求。</p><details class="mcp-en"><summary>英文对照</summary><p>- If a client receives an \`InputRequiredResult\` message, if the message contains the \`inputRequests\` field, then the client MUST construct the requested input before retrying the original request. In contrast, if the message does _not_ contain the \`inputRequests\` field, then the client MAY retry the original request immediately.</p></details><p>-如果客户端收到包含 <code>requestState</code> 字段的 <code>InputRequiredResult</code> 信息，则 必须 在重试原请求时回溯该字段的确切值。 不得 客户端检查，分析，修改，或对 <code>requestState</code> 内容做出任何假设。 如果 <code>InputRequiredResult</code> 没有包含 <code>requestState</code> 字段，客户端 不得 在重试中包含一个字段。</p><details class="mcp-en"><summary>英文对照</summary><p>- If a client receives a \`InputRequiredResult\` message that contains the \`requestState\` field, it MUST echo back the exact value of that field when retrying the original request. Clients MUST NOT inspect, parse, modify, or make any assumptions about the \`requestState\` contents. If the \`InputRequiredResult\` does not contain a \`requestState\` field, the client MUST NOT include one in the retry.</p></details><h3 id="持续工具工作流程" tabindex="-1">持续工具工作流程 <a class="header-anchor" href="#持续工具工作流程" aria-label="Permalink to &quot;持续工具工作流程&quot;">​</a></h3><p>持续的工具工作流程将发挥任务的作用。 <code>Tasks</code> 已经提供了一个机制，以表明需要更多的信息来完成请求。 <code>input_required</code> 任务状态允许服务器表示需要额外信息来完成任务处理。</p><p><a href="https://modelcontextprotocol.io/specification/draft/basic/utilities/tasks" target="_blank" rel="noreferrer">Tasks</a></p><details class="mcp-en"><summary>英文对照</summary><p>The persistent tool workflow will leverage Tasks. \`Tasks\` already provide a mechanism to indicate that more information is needed to complete the request. The \`input_required\` Task Status allows the server to indicate that additional information is needed to complete processing the task.</p></details><p><code>Tasks</code> 工作流程如下：</p><details class="mcp-en"><summary>英文对照</summary><p>The workflow for \`Tasks\` is as follows:</p></details><ol><li>服务器设置任务状态为 <code>input_required</code> . 服务器此时可以暂停处理请求。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Server sets Task Status to \`input_required\`. The server can pause processing the request at this point.</p></details><ol start="2"><li>客户端通过拨打 <code>tasks/get</code> 检索任务状态，并看到需要更多信息。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Client retrieves the Task Status by calling \`tasks/get\` and sees that more information is needed.</p></details><ol start="3"><li>客户端调用 <code>tasks/result</code></li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Client calls \`tasks/result\`</p></details><ol start="4"><li>服务器返回 <code>InputRequests</code> 对象。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. Server returns the \`InputRequests\` object.</p></details><ol start="5"><li>客户端调用 <code>tasks/input_response</code> 请求包含一个 <code>InputResponses</code> 对象，连同 <code>Task</code> 元数据字段。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>5. Client calls \`tasks/input_response\` request that includes an \`InputResponses\` object along with \`Task\` metadata field.</p></details><ol start="6"><li>服务器恢复处理集 Task Status back to <code>working</code> .</li></ol><details class="mcp-en"><summary>英文对照</summary><p>6. Server resumes processing sets TaskStatus back to \`working\`.</p></details><p><em>mermaid</em></p><pre><code>sequenceDiagram
    participant U as User
    participant C as Client
    participant S as Server (Stateful)
    C-&gt;&gt;S: tools/call (id: 1, task config)
    S--&gt;&gt;C: Result (id: 1, taskId, status: working)

    note over C,S: Client polls for status
    C-&gt;&gt;S: tasks/get (id: 2, taskId)
    S--&gt;&gt;C: Result (id: 2, status: input_required)

    C-&gt;&gt;S: tasks/result (id: 3, taskId)
    S--&gt;&gt;C: Result (id: 3, inputRequests)

    C-&gt;&gt;U: Prompts user for input
    U--&gt;&gt;C: Provides responses

    C-&gt;&gt;S: tasks/input_response (id: 4, taskId, inputResponses)
    S--&gt;&gt;C: Result (id: 4, acknowledged)

    note over C,S: Processing resumes, Client polls
    C-&gt;&gt;S: tasks/get (id: 5, taskId)
    S--&gt;&gt;C: Result (id: 5, status: completed)

    C-&gt;&gt;S: tasks/result (id: 6, taskId)
    S--&gt;&gt;C: Result (id: 6, final content)</code></pre><p>由于 <code>Tasks</code> 可能运行时间更长，与它们有关系，计算成本可能更高，因此请求提供更多信息不会结束最初请求的操作(如工具调用). 相反，服务器一旦提供了必要的信息，就可以恢复处理。</p><details class="mcp-en"><summary>英文对照</summary><p>Since \`Tasks\` are likely longer running, have state associated with them, and are likely more costly to compute, the request for more information does not end the originally requested operation (e.g., the tool call). Instead, the server can resume processing once the necessary information is provided.</p></details><p>为了与MRTR语义一致，服务器会用一个 <code>InputRequests</code> 对象响应 <code>tasks/result</code> 请求。 两者将拥有相同的JsonRPC <code>id</code> . 当客户端用一个 <code>InputResponses</code> 对象回复时，这是一个新的客户端请求，并用一个新的JSONRPC <code>id</code> ，因此需要一个新的方法名称。 我们提议 <code>tasks/input_response</code> 。</p><details class="mcp-en"><summary>英文对照</summary><p>To align with MRTR semantics, the server will respond to the \`tasks/result\` request with a \`InputRequests\` object. Both of these will have the same JsonRPC \`id\`. When the client responds with a \`InputResponses\` object this is a new client request with a new JSONRPC \`id\` and therefore needs a new method name. We propose \`tasks/input_response\`.</p></details><p>上述工作流程和以下例子并不利用任何可选的任务状态通知，尽管 SEP 这并不排除使用这些通知。</p><details class="mcp-en"><summary>英文对照</summary><p>The above workflow and below example do not leverage any of the optional Task Status Notifications although this SEP does not preclude their use.</p></details><p>点击以扩展持久工具的示例</p><details class="mcp-en"><summary>英文对照</summary><p>Click to expand Example Flow for Persistent Tools</p></details><p>以下示例将贯穿整个任务消息流，用于一个回声工具，它可以通过 Eliaction 请求客户端提供更多信息。</p><details class="mcp-en"><summary>英文对照</summary><p>The below example walks through the entire Task Message flow for a Echo Tool which can request additional information from the client via Elicitation.</p></details><p>1.&lt;b&gt; 客户请求&lt;/b&gt; 引用EchoToo。</p><details class="mcp-en"><summary>英文对照</summary><p>1. &lt;b&gt;Client Request&lt;/b&gt; to invoke EchoTool.</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;method&quot;: &quot;tools/call&quot;,
  &quot;params&quot;: {
    &quot;name&quot;: &quot;echo&quot;,
    &quot;task&quot;: {
      &quot;ttl&quot;: 60000
    }
  }
}</code></pre><p>2.&lt;b&gt;服务员反应&lt;/b&gt;，带 <code>Task</code></p><details class="mcp-en"><summary>英文对照</summary><p>2. &lt;b&gt;Server Response&lt;/b&gt; with a \`Task\`</p></details><p><em>json</em></p><pre><code>{
  &quot;id&quot;: 1,
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;result&quot;: {
    &quot;task&quot;: {
      &quot;taskId&quot;: &quot;echo_dc792e24-01b5-4c0a-abcb-0559848ca3c5&quot;,
      &quot;status&quot;: &quot;working&quot;,
      &quot;statusMessage&quot;: &quot;Task has been created for echo tool invocation.&quot;,
      &quot;createdAt&quot;: &quot;2026-01-27T03:32:48.3148180Z&quot;,
      &quot;lastUpdatedAt&quot;: &quot;2026-01-27T03:32:48.3148180Z&quot;,
      &quot;ttl&quot;: 60000,
      &quot;pollInterval&quot;: 100
    }
  }
}</code></pre><p>3.&lt;b&gt; 客户请求&lt;/b&gt; 使用 <code>tasks/get</code> 定期检查 <code>Task</code> 的状态。</p><details class="mcp-en"><summary>英文对照</summary><p>3. &lt;b&gt;Client Request&lt;/b&gt; periodically checks the status of the \`Task\` using \`tasks/get\`.</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 2,
  &quot;method&quot;: &quot;tasks/get&quot;,
  &quot;params&quot;: {
    &quot;taskId&quot;: &quot;echo_dc792e24-01b5-4c0a-abcb-0559848ca3c5&quot;
  }
}</code></pre><ol start="4"><li>&quot; b&quot; 服务员反应&lt;/b&gt; 具有任务状态 <code>input_required</code></li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. &lt;b&gt;Server Response&lt;/b&gt; with Task status \`input_required\`</p></details><p><em>json</em></p><pre><code>{
  &quot;id&quot;: 2,
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;result&quot;: {
    &quot;taskId&quot;: &quot;echo_dc792e24-01b5-4c0a-abcb-0559848ca3c5&quot;,
    &quot;status&quot;: &quot;input_required&quot;,
    &quot;statusMessage&quot;: &quot;Input Required to Proceed call tasks/result&quot;,
    &quot;createdAt&quot;: &quot;2026-01-27T03:38:07.7534643Z&quot;,
    &quot;lastUpdatedAt&quot;: &quot;2026-01-27T03:38:07.7534643Z&quot;,
    &quot;ttl&quot;: 60000,
    &quot;pollInterval&quot;: 100
  }
}</code></pre><p>5.&lt;b&gt;客户请求&lt;/b&gt;发送消息 <code>tasks/result</code> ，以发现需要哪些输入才能继续。</p><details class="mcp-en"><summary>英文对照</summary><p>5. &lt;b&gt;Client Request&lt;/b&gt; sends message \`tasks/result\` to discover what input is required to proceed.</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 3,
  &quot;method&quot;: &quot;tasks/result&quot;,
  &quot;params&quot;: {
    &quot;taskId&quot;: &quot;echo_dc792e24-01b5-4c0a-abcb-0559848ca3c5&quot;
  }
}</code></pre><p>6.&lt;b&gt; Server Response&lt;/b&gt; 返回 <code>inputRequests</code> 以请求额外输入</p><details class="mcp-en"><summary>英文对照</summary><p>6. &lt;b&gt;Server Response&lt;/b&gt; returns \`inputRequests\` to request additional input</p></details><p><em>json</em></p><pre><code>{
  &quot;id&quot;: 3,
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;input_required&quot;,
    &quot;inputRequests&quot;: {
      &quot;echo_input&quot;: {
        &quot;method&quot;: &quot;elicitation/create&quot;,
        &quot;params&quot;: {
          &quot;mode&quot;: &quot;form&quot;,
          &quot;message&quot;: &quot;Please provide the input string to echo back&quot;,
          &quot;requestedSchema&quot;: {
            &quot;type&quot;: &quot;object&quot;,
            &quot;properties&quot;: {
              &quot;input&quot;: { &quot;type&quot;: &quot;string&quot; }
            },
            &quot;required&quot;: [&quot;input&quot;]
          }
        }
      }
    }
  },
  &quot;_meta&quot;: {
    &quot;io.modelcontextprotocol/related-task&quot;: {
      &quot;taskId&quot;: &quot;echo_dc792e24-01b5-4c0a-abcb-0559848ca3c5&quot;
    }
  }
}</code></pre><p>7.&lt;b&gt;客户请求&lt;/b&gt;向用户介绍Eligarition并收集输入，然后向服务器发送消息。</p><details class="mcp-en"><summary>英文对照</summary><p>7. &lt;b&gt;Client Request&lt;/b&gt; presents the Elicitation to the user and collects the input, then sends message to the server.</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 4,
  &quot;method&quot;: &quot;tasks/input_response&quot;,
  &quot;params&quot;: {
    &quot;inputResponses&quot;: {
      &quot;echo_input&quot;: {
        &quot;action&quot;: &quot;accept&quot;,
        &quot;content&quot;: {
          &quot;input&quot;: &quot;Hello World!&quot;
        }
      }
    },
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/related-task&quot;: {
        &quot;taskId&quot;: &quot;echo_dc792e24-01b5-4c0a-abcb-0559848ca3c5&quot;
      }
    }
  }
}</code></pre><p>8.&lt;b&gt;服务器响应&lt;/b&gt; 服务器应发送“JSONRPCResponse”，确认收到“任务/输入-响应”信息。 如果消息成功收到 <code>JSONRPCResultResponse</code> ，则发送包括 <code>taskId</code> . 如果发生错误，则发送一个 <code>JSONRPCErrorResponse</code> . 服务器现在可以使用所提供的输入来完成 <code>Task</code> , <code>Task</code> 状态更改为 <code>Working</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>8. &lt;b&gt;Server Response&lt;/b&gt; Server should acknowledge the receipt of the &#39;tasks/input_response&#39; message by sending a &#39;JSONRPCResponse&#39;. If the message was successfully received a \`JSONRPCResultResponse\` is sent including the \`taskId\`. If an error occurs, a \`JSONRPCErrorResponse\` is sent. The server can now proceed to complete the \`Task\` using the provided input, and the \`Task\` status changes to \`Working\`.</p></details><p><em>json</em></p><pre><code>{
  &quot;id&quot;: 4,
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;result&quot;: {
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/related-task&quot;: {
        &quot;taskId&quot;: &quot;echo_dc792e24-01b5-4c0a-abcb-0559848ca3c5&quot;
      }
    }
  }
}</code></pre><p>9.&lt;b&gt;客户端请求&lt;/b&gt;继续使用 <code>tasks/get</code> 对输入状态进行民意调查，直到服务器回复 <code>Completed</code> 的任务状态。</p><details class="mcp-en"><summary>英文对照</summary><p>9. &lt;b&gt;Client Request&lt;/b&gt; continues to poll the input status using \`tasks/get\` until server responds with Task Status of \`Completed\`</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 5,
  &quot;method&quot;: &quot;tasks/get&quot;,
  &quot;params&quot;: {
    &quot;taskId&quot;: &quot;echo_dc792e24-01b5-4c0a-abcb-0559848ca3c5&quot;
  }
}</code></pre><ol start="10"><li>&quot; b&quot; 服务员反应&lt;/b&gt; 具有任务状态 <code>completed</code></li></ol><details class="mcp-en"><summary>英文对照</summary><p>10. &lt;b&gt;Server Response&lt;/b&gt; with Task status \`completed\`</p></details><p><em>json</em></p><pre><code>{
  &quot;id&quot;: 5,
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;result&quot;: {
    &quot;taskId&quot;: &quot;echo_dc792e24-01b5-4c0a-abcb-0559848ca3c5&quot;,
    &quot;status&quot;: &quot;completed&quot;,
    &quot;statusMessage&quot;: &quot;Task has been completed successfully, call tasks/result&quot;,
    &quot;createdAt&quot;: &quot;2026-01-27T03:38:07.7534643Z&quot;,
    &quot;lastUpdatedAt&quot;: &quot;2026-01-27T03:38:08.1234567Z&quot;,
    &quot;ttl&quot;: 60000,
    &quot;pollInterval&quot;: 100
  }
}</code></pre><p>11.&lt;b&gt;客户端请求&lt;/b&gt;调用 <code>tasks/result</code> ，从服务器获取 <code>Task</code> 的最终结果。</p><details class="mcp-en"><summary>英文对照</summary><p>11. &lt;b&gt;Client Request&lt;/b&gt; calls \`tasks/result\` to get the final result of the \`Task\` from the server.</p></details><p><em>json</em></p><pre><code>{
  &quot;id&quot;: 6,
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;method&quot;: &quot;tasks/result&quot;,
  &quot;params&quot;: {
    &quot;taskId&quot;: &quot;echo_dc792e24-01b5-4c0a-abcb-0559848ca3c5&quot;
  }
}</code></pre><p>12.&lt;b&gt;服务员反应&lt;/b&gt;，最后结果 <code>Task</code></p><details class="mcp-en"><summary>英文对照</summary><p>12. &lt;b&gt;Server Response&lt;/b&gt; with the final result of the \`Task\`</p></details><p><em>json</em></p><pre><code>{
  &quot;id&quot;: 6,
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;complete&quot;,
    &quot;isError&quot;: false,
    &quot;content&quot;: [
      {
        &quot;type&quot;: &quot;text&quot;,
        &quot;text&quot;: &quot;Echo: Hello World!&quot;
      }
    ],
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/related-task&quot;: {
        &quot;taskId&quot;: &quot;echo_dc792e24-01b5-4c0a-abcb-0559848ca3c5&quot;
      }
    }
  }
}</code></pre><h4 id="持久性工作流量议定书要求" tabindex="-1">持久性工作流量议定书要求 <a class="header-anchor" href="#持久性工作流量议定书要求" aria-label="Permalink to &quot;持久性工作流量议定书要求&quot;">​</a></h4><ol><li>服务器行为：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Server Behavior:</p></details><ul><li>服务器 可以 回应 <code>tasks/get</code> 表示任务状态 <code>input_required</code> .</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Servers MAY respond to \`tasks/get\` by indicating that the task is in state \`input_required\`.</p></details><ul><li>服务器 必须 在任务状态 <code>input_required</code> 时，在 <code>tasks/result</code> 响应中包含一个 <code>inputRequests</code> 字段。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Servers MUST include an \`inputRequests\` field in the \`tasks/result\` response when the task is in state \`input_required\`.</p></details><ol start="2"><li>客户行为：</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Client Behavior:</p></details><p>-当 <code>tasks/get</code> 显示状态 <code>input_required</code> 时，客户 必须 打调用 <code>tasks/result</code> ，以获得输入请求。 客户 应该 构建这些请求的结果，然后用输入回复调用 <code>tasks/input_response</code> ，为任务提供所需的输入。</p><details class="mcp-en"><summary>英文对照</summary><p>- When \`tasks/get\` shows state \`input_required\`, clients MUST call \`tasks/result\` to get the input requests. Clients SHOULD construct the results of those requests, and then call \`tasks/input_response\` with the input responses to provide the required input for the task.</p></details><ul><li>客户端 可以 选择不满足输入请求，在这种情况下可以取消任务。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Clients MAY choose not to fulfill the input requests, in which case they can cancel the task.</p></details><h3 id="以弗利默尔与持续工作流之间的相互作用" tabindex="-1">以弗利默尔与持续工作流之间的相互作用 <a class="header-anchor" href="#以弗利默尔与持续工作流之间的相互作用" aria-label="Permalink to &quot;以弗利默尔与持续工作流之间的相互作用&quot;">​</a></h3><p>如果一个工具执行需要客户端在甚至可以开始处理之前对一组输入请求做出响应，但后来需要进行持续处理，那么它就可以开始使用电平工作流程，然后通过此时创建任务来切换到持续工作流程。 这样可以避免服务器在实际掌握开始处理请求所需的信息之前需要存储状态。 工作流程是这样的：</p><details class="mcp-en"><summary>英文对照</summary><p>If a tool implementation needs the client to respond to a set of input requests before it can even start processing but then later needs to do persistent processing, it can start using the ephemeral workflow and then switch to the persistent workflow by creating a task at that point. This avoids the need for the server to store state until it actually has the information needed to start processing the request. This workflow would look like this:</p></details><ol><li>客户端用任务元数据发送工具调用请求。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Client sends tool call request with task metadata.</p></details><ol start="2"><li>服务器发送回 <code>inputRequests</code> 回复表示需要更多信息来处理请求。 这终止了最初的请求。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Server sends back \`inputRequests\` response indicating that more information is needed to process the request. This terminates the original request.</p></details><ol start="3"><li>客户端发送一个新的工具调用请求，完全独立于原始的，它包括 <code>inputResponses</code> 对象与任务元数据。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Client sends a new tool call request, completely independent of the original one, which includes the \`inputResponses\` object along with the task metadata.</p></details><ol start="4"><li>服务器发送任务ID回，表示将在背景中处理请求。 之后的所有交互都会通过 Tasks API 完成。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. Server sends back a task ID, indicating that it will be processing the request in the background. All subsequent interaction will be done via the Tasks API.</p></details><p>注意相反：一旦一个工具执行返回一个任务，它就承诺在任务持续期间存储状态在服务器一侧，没有办法向ephemeral模型过渡。 之后的所有互动都必须通过 Tasks API 进行。</p><details class="mcp-en"><summary>英文对照</summary><p>Note that the opposite is not true: Once a tool implementation returns a task, it has committed to storing state on the server side for the duration of the task, and there is no way to transition back to the ephemeral model. All subsequent interactions must be performed via the Tasks API.</p></details><h3 id="错误处理指南" tabindex="-1">错误处理指南 <a class="header-anchor" href="#错误处理指南" aria-label="Permalink to &quot;错误处理指南&quot;">​</a></h3><p>本节为客户端在 <code>inputResponses</code> 对象中提供出乎意料或错误的数据的情景中的错误处理提供执行指导。</p><details class="mcp-en"><summary>英文对照</summary><p>This section provides implementation guidance for error handling in scenarios where the client provides unexpected or malformed data in the \`inputResponses\` object.</p></details><p>与任何收到的请求一样，服务器 应该 验证客户端提供的数据是有效的 <code>inputResponses</code> 对象，内部的信息可以正确解析。 协议错误，如JSON格式错误，无效的schema，或阻止处理请求的内部服务器错误，应当返回一个 <code>JSONRPCErrorResponse</code> ，并附有适当的错误代码和消息。</p><details class="mcp-en"><summary>英文对照</summary><p>As with any received request, the server SHOULD validate the data provided by the client is a valid \`inputResponses\` object and that the information inside can be correctly parsed. Protocol errors, like malformed JSON, invalid schema, or internal server errors which prevent the processing of the request should return a \`JSONRPCErrorResponse\` with an appropriate error code and message.</p></details><p>如果在 <code>inputResponses</code> 对象中提供了额外的参数，服务器 应该 将这些参数作为可选参数处理。 因此，它 应该 忽略了 <code>inputResponses</code> 对象中任何它不承认或需要的意想不到的信息。</p><details class="mcp-en"><summary>英文对照</summary><p>If additional parameters are provided in the \`inputResponses\` object The server SHOULD treat these as optional parameters. Therefore it SHOULD ignore any unexpected information in the \`inputResponses\` object that it does not recognize or need.</p></details><p>客户端也可能无法发送之前 <code>inputRequests</code> 中所要求的全部信息。 如果请求的缺失信息是服务器处理请求所必需，那么它 应该 以新的 <code>InputRequiredResult</code> 回应。</p><details class="mcp-en"><summary>英文对照</summary><p>The client may also fail to send all the information requested in previous \`inputRequests\`. If the missing information requested is necessary for the server to process the request, then it SHOULD respond with a new \`InputRequiredResult\`.</p></details><p>我们讨论了返回一个具体的应用级别错误代码，但是客户端可能没有足够的信息来恢复所有情景。 因此，我们决定依靠现有的机械方法通过 <code>InputRequiredResult</code> 请求更多的输入，以确保客户端能够通过让服务器再次请求必要的信息而永远恢复。</p><details class="mcp-en"><summary>英文对照</summary><p>We discussed having a specific application level error code returned, however the client may not have enough information to recover in all scenarios. Therefore, we decided to rely on the existing mechanics of requesting more input via \`InputRequiredResult\` to ensure a client can always recover by having the server request the necessary information again.</p></details><p>恶意客户端可以故意发送 <code>inputResponses</code> 对象中的不正确信息，通过导致服务器反复请求同样信息生成负载。 然而，这不是这个工作流程带来的新问题，因为恶意客户端已经可以通过发送错误的请求来生成负载。 服务器执行器可以使用诸如速率限制和节奏等标准技术来保护自己免受这种攻击。</p><details class="mcp-en"><summary>英文对照</summary><p>Malicious clients could intentionally send incorrect information in the \`inputResponses\` object, and generate load on the server by causing it to repeatedly request the same information. However, this is not a new concern introduced by this workflow, since malicious clients could already generate load by sending malformed requests. Server implementors can use standard techniques like rate limiting and throttling to protect themselves from such attacks.</p></details><p>在电流中，这看起来如下：</p><details class="mcp-en"><summary>英文对照</summary><p>In the ephemeral workflow, this would look like the following:</p></details><ol><li>客户端重试了原始工具调用，这次包括 <code>inputResponses</code> 对象，但缺少响应，需要服务器处理请求的信息。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. The client retries the original tool call, this time including the \`inputResponses\` object, but the response is missing required information that the server needs to process the request.</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 3,
  &quot;method&quot;: &quot;tools/call&quot;,
  &quot;params&quot;: {
    &quot;name&quot;: &quot;get_weather&quot;,
    &quot;arguments&quot;: {
      &quot;location&quot;: &quot;New York&quot;
    },
    &quot;inputResponses&quot;: {
      &quot;not_requested_info&quot;: {
        &quot;action&quot;: &quot;accept&quot;,
        &quot;content&quot;: {
          &quot;not_requested_param_name&quot;: &quot;Information the server did not request&quot;
        }
      }
    }
  }
}</code></pre><ol start="2"><li>服务器以不完整的回复回应，表示客户端需要响应一个引出请求，以便完成工具调用，并包括请求状态要回传：用户端需要回复一个引出请求，以完成请求，包括请求状态。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. The server responds with an incomplete response, indicating that the client needs to respond to an elicitation request in order for the tool call to complete, and including request state to be passed back:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 2,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;input_required&quot;,
    &quot;inputRequests&quot;: {
      &quot;github_login&quot;: {
        &quot;method&quot;: &quot;elicitation/create&quot;,
        &quot;params&quot;: {
          &quot;mode&quot;: &quot;form&quot;,
          &quot;message&quot;: &quot;Please provide your GitHub username&quot;,
          &quot;requestedSchema&quot;: {
            &quot;type&quot;: &quot;object&quot;,
            &quot;properties&quot;: {
              &quot;name&quot;: {
                &quot;type&quot;: &quot;string&quot;
              }
            },
            &quot;required&quot;: [&quot;name&quot;]
          }
        }
      }
    }
  }
}</code></pre><ol start="2"><li>服务器回复时给出了不完整的答复，表示客户端需要提供缺失的信息才能成功请求。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. The Server responds with an incomplete response, indicating that the client needs to provide missing information for the request to succeed.</p></details><p>在持续的工作流程中，这看起来会像以下：步骤7从上面：&lt;b&gt;Client Request&lt;/b&gt; 客户端错误或恶意地向服务器发送出乎意料的数据，但成型良好，以响应输入请求。</p><details class="mcp-en"><summary>英文对照</summary><p>In the persistent workflow, this would look like the following: Step 7 from above: &lt;b&gt;Client Request&lt;/b&gt; The client mistakenly or maliciously sends unexpected, but well-formed data to the server in response to the input request.</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 4,
  &quot;method&quot;: &quot;tasks/input_response&quot;,
  &quot;params&quot;: {
    &quot;inputResponses&quot;: {
      &quot;echo_input&quot;: {
        &quot;action&quot;: &quot;accept&quot;,
        &quot;content&quot;: {
          &quot;not_requested_parameter&quot;: &quot;Information the server did not request.&quot;
        }
      }
    },
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/related-task&quot;: {
        &quot;taskId&quot;: &quot;echo_dc792e24-01b5-4c0a-abcb-0559848ca3c5&quot;
      }
    }
  }
}</code></pre><p>步骤8从上面开始。&lt;b&gt;Server Response&lt;/b&gt; 服务器发送一个 <code>JSONRPCResultResponse</code> ，确认收到答复。 然而，由于缺少所需的信息响应，服务器不继续处理任务，而将任务状态留作 <code>input_required</code> . 客户端下次打调用 <code>tasks/result</code> ，服务器以新的 <code>inputRequest</code> 再次请求必要的信息响应。</p><details class="mcp-en"><summary>英文对照</summary><p>Step 8 from above. &lt;b&gt;Server Response&lt;/b&gt; Server acknowledges the receipt of the response by sending a \`JSONRPCResultResponse\`. However, since the response is missing required information, the server does not proceed with processing the task and leaves the Task status as \`input_required\`. The next time the client calls \`tasks/result\`, the server responds with a new \`inputRequest\` requesting the necessary information again.</p></details><p><em>json</em></p><pre><code>{
  &quot;id&quot;: 4,
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;result&quot;: {
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/related-task&quot;: {
        &quot;taskId&quot;: &quot;echo_dc792e24-01b5-4c0a-abcb-0559848ca3c5&quot;
      }
    }
  }
}</code></pre><h2 id="设计依据" tabindex="-1">设计依据 <a class="header-anchor" href="#设计依据" aria-label="Permalink to &quot;设计依据&quot;">​</a></h2><p>我们考虑采用双向流方法来取代SSE流。 然而，这种做法会使电线协议更加复杂(例如，它要求HTTP/2或HTTP/3)。 此外，它也不会消除无法支持长期联系的环境问题，也不会解决过错容忍问题。</p><details class="mcp-en"><summary>英文对照</summary><p>We considered a bidirectional stream approach to replace SSE streams. However, that approach would have made the wire protocol more complicated (e.g., it would have required HTTP/2 or HTTP/3). Also, it would not have eliminated problems for environments that cannot support long-lived connections, nor would it have addressed fault tolerance issues.</p></details><p>讨论的一个问题是，输入请求是应是一个地图还是只是一个对象，可能利用请求内的一些领域(例如，引出ID)来区分它们。 我们决定地图是有意义的，因为它在结构上保证了钥匙的独特性，这将避免在SDKs和应用程序中进行明确的检查以避免冲突。</p><details class="mcp-en"><summary>英文对照</summary><p>There was discussion about whether the input requests should be a map or just a single object, possibly leveraging some field inside of the requests (e.g., the elicitation ID) to differentiate between them. We decided that the map makes sense, since it structurally guarantees the uniqueness of keys, which will avoid the need for explicit checks in SDKs and applications to avoid conflicts.</p></details><p>在持续的工作流程中，我们考虑将输入请求直接纳入 <code>tasks/get</code> 响应，而不是要求客户端查看 <code>input_required</code> 状态，然后调用 <code>tasks/result</code> ，以获取输入请求。 我们决定，在尊重那些使用单独的基础设施来进行任务状态和实际工具执行的实施工作时，将这两件事分开;想法是 <code>tasks/get</code> 调用应该有一个一致的暂时性描述，无论任务状态实际是什么。 我们认识到这需要额外的往返服务器，但是如果成为问题，我们在未来可以优化这一点。</p><details class="mcp-en"><summary>英文对照</summary><p>In the persistent workflow, we considered including the input requests directly in the \`tasks/get\` response, rather than requiring the client to see the \`input_required\` status and then call \`tasks/result\` to get the input requests. We decided to keep those two things separate in deference to implementations that use separate infrastructure for task state and for the actual tool implementation; the idea is that the \`tasks/get\` call should have a consistent latency profile, regardless of what the task state actually is. We recognize that this requires an extra round-trip to the server, but we can optimize this in the future if becomes a problem.</p></details><h2 id="向后兼容" tabindex="-1">向后兼容 <a class="header-anchor" href="#向后兼容" aria-label="Permalink to &quot;向后兼容&quot;">​</a></h2><p>今天许多sdks支持通过线内但Async时尚的诱导，在将工具调用响应发送到最初的SSE流之前等待诱导响应，这为 MCP 服务器工作，这些服务器是一个单一进程，或者能够确保请求的粘性路由。</p><details class="mcp-en"><summary>英文对照</summary><p>Today many sdks support elicitation via an in-line but async fashion which waits for the elicitation response before sending the tool call response on the original SSE stream, this works for MCP Servers that are a single-process or can ensure sticky routing of requests.</p></details><p><em>python</em></p><pre><code>def my_tool():
  do_work()
  await elicit_more_info()
  do_more_work()
  return tool_result</code></pre><p>SDKs 可以 继续支持这种对现有工具和向后兼容性的引领风格，然而，它们 应该 将这种模式标为遗留/弃用。</p><details class="mcp-en"><summary>英文对照</summary><p>SDKs MAY continue to support this style of elicitation for existing tools and for backwards compatibility, however, they SHOULD mark this pattern as legacy/deprecated.</p></details><p>前进的例子和SDK需要支持新的引引风格，因为代码不能假设同一过程是处理两个工具调用。 这种编程模式不太有吸引力，然而它确保了 MCP 服务器可以从单一过程 Stdio MCP 服务器走向多过程远程 MCP 服务器没有大改写，并确保我们有一个单一的建议方法来进行引申前进。</p><details class="mcp-en"><summary>英文对照</summary><p>Moving forward examples and SDKs need to support the new style of elicitation where the code can not assume the same process is handling both tool calls. This programming model is less appealing, however it ensures that MCP Servers can go from a single process Stdio MCP server to a multi-process remote MCP Server without major rewrites, and ensures we have a single recommended way to do elicitation moving forward.</p></details><p><em>python</em></p><pre><code>def my_tool(request):
  if(request.requestState):
      state = decode(request.requestState)
  if(request.inputResponses):
      additionalInfo = decode(request.inputResponses)

  do_work(state, additionalInfo)
  if(more_info_needed):
    return IncompleteResponse();
  else
    do_more_work()
    return tool_result</code></pre><p>这里考虑的其他选择是有两个独立的编程模式，开发者可以根据他们的 MCP 服务器部署单进程或多进程来选择，以继续支持等待语义，然而这将会增加开发者的经验的复杂性， 并且会让开发者在单进程和多进程部署之间更难切换。</p><details class="mcp-en"><summary>英文对照</summary><p>Other options considered here were to have two separate programming models that developers could choose between based on their MCP Server deployment single-process or multi-process to continue to support the await semantics, however this would have added complexity to the developer experience, and would have made it more difficult for developers to switch between single-process and multi-process deployments.</p></details><h2 id="安全影响" tabindex="-1">安全影响 <a class="header-anchor" href="#安全影响" aria-label="Permalink to &quot;安全影响&quot;">​</a></h2><p>因为 <code>requestState</code> 通过客户端，恶意或失密客户端可能会试图修改它以改变服务器行为，绕行授权检查，或腐败服务器逻辑。 为了缓解这种情况，我们需要服务器验证上述协议要求中描述的这一状态。</p><details class="mcp-en"><summary>英文对照</summary><p>Because \`requestState\` passes through the client, malicious or compromised clients could attempt to modify it to alter server behavior, bypass authorization checks, or corrupt server logic. To mitigate this, we require servers to validate this state as described in the protocol requirements above.</p></details><h2 id="参考实现" tabindex="-1">参考实现 <a class="header-anchor" href="#参考实现" aria-label="Permalink to &quot;参考实现&quot;">​</a></h2><p>TBD</p><h3 id="承认" tabindex="-1">承认 <a class="header-anchor" href="#承认" aria-label="Permalink to &quot;承认&quot;">​</a></h3><p>感谢Luca Chang (@LucaButBoring)，感谢他就如何将输入请求整合到任务中提供了宝贵的投入。</p><details class="mcp-en"><summary>英文对照</summary><p>Thanks to Luca Chang (@LucaButBoring) for his valuable input on how to integrate input requests into Tasks.</p></details><hr><p><a href="/LearnAgent/mcp/official.html">返回官方文档中文译本目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 专题</a></p>`,435)])])}const q=t(n,[["render",r]]);export{m as __pageData,q as default};
