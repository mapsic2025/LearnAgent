import{_ as t,o,c as n,a2 as a}from"./chunks/framework.B3-UceDD.js";const m=JSON.parse('{"title":"理解 MCP 客户端","description":"","frontmatter":{"title":"理解 MCP 客户端","outline":2,"prev":false,"next":false,"editLink":false},"headers":[],"relativePath":"mcp/zh/docs/2026-07-28/learn/client-concepts.md","filePath":"mcp/zh/docs/2026-07-28/learn/client-concepts.md"}'),s={name:"mcp/zh/docs/2026-07-28/learn/client-concepts.md"};function r(i,e,u,c,l,p){return o(),n("div",null,[...e[0]||(e[0]=[a(`<h1 id="理解-mcp-客户端" tabindex="-1">理解 MCP 客户端 <a class="header-anchor" href="#理解-mcp-客户端" aria-label="Permalink to &quot;理解 MCP 客户端&quot;">​</a></h1><p><a href="/LearnAgent/mcp/official.html">译文目录</a>　/　2026-07-28 · 正式版　/　<a href="https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2026-07-28/learn/client-concepts.mdx" target="_blank" rel="noreferrer">英文源文件</a></p><blockquote><p>Understanding MCP clients</p><p>MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/official.html#license">许可与校订说明</a></p></blockquote><p>宿主应用创建 MCP 客户端，用于和特定的 MCP 服务器通信。Claude.ai、IDE 等宿主应用负责整体用户体验，并协调多个客户端。每个客户端负责与一台服务器直接通信。</p><details class="mcp-en"><summary>英文对照</summary><p>MCP clients are instantiated by host applications to communicate with particular MCP servers. The host application, like Claude.ai or an IDE, manages the overall user experience and coordinates multiple clients. Each client handles one direct communication with one server.</p></details><p>要分清两个角色。用户直接操作宿主应用，客户端则是负责连接服务器的协议组件。</p><details class="mcp-en"><summary>英文对照</summary><p>Understanding the distinction is important: the _host_ is the application users interact with, while _clients_ are the protocol-level components that enable server connections.</p></details><h2 id="客户端的核心能力" tabindex="-1">客户端的核心能力 <a class="header-anchor" href="#客户端的核心能力" aria-label="Permalink to &quot;客户端的核心能力&quot;">​</a></h2><p>除了利用服务器提供的上下文，客户端还可以向服务器提供能力，例如向用户征询信息。这些能力让服务开发者设计出更丰富的交互。</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/client/elicitation.html">向用户征询信息（Elicitation）</a></p><details class="mcp-en"><summary>英文对照</summary><p>In addition to making use of context provided by servers, clients can provide features to servers, such as elicitation. These allow server authors to build richer interactions.</p></details><h3 id="征询用户输入" tabindex="-1">征询用户输入 <a class="header-anchor" href="#征询用户输入" aria-label="Permalink to &quot;征询用户输入&quot;">​</a></h3><p>服务器可以在交互过程中向用户征询具体信息，根据回答继续处理。例如订旅行时，服务器可能需要询问座位偏好、房型或联系电话才能完成预订。</p><details class="mcp-en"><summary>英文对照</summary><p>Elicitation enables servers to request specific information from users during interactions, creating more dynamic and responsive workflows. For example, a server booking travel may ask for the user&#39;s preferences on airplane seats, room type or their contact number to finalize a booking.</p></details><h4 id="概览" tabindex="-1">概览 <a class="header-anchor" href="#概览" aria-label="Permalink to &quot;概览&quot;">​</a></h4><p>征询机制让服务器可以按需、有结构地收集必要信息。它可以在运行中暂停并请求特定输入，避免要求用户一开始就提供全部信息，或一遇到缺失数据便失败。这样，服务器就能根据用户需要调整流程。</p><details class="mcp-en"><summary>英文对照</summary><p>Elicitation provides a structured way for servers to gather necessary information on demand. Instead of requiring all information up front or failing when data is missing, servers can pause their operations to request specific inputs from users. This creates more flexible interactions where servers adapt to user needs rather than following rigid patterns.</p></details><p>征询信息支持两种模式。</p><details class="mcp-en"><summary>英文对照</summary><p>Elicitation supports two modes:</p></details><ul><li>表单模式。服务器请求客户端通过结构化表单收集用户输入。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Form mode: The server asks the client to collect structured data from the user. The request includes a schema that the client uses to build an input form and validate the response.</p></details><ul><li>URL 模式。服务器提供网址，用户前往相应网页完成交互。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- URL mode: The server provides a URL for the user to open. The interaction happens out of band and its data never passes through the client, which makes this mode suitable for sensitive flows such as credential entry or third-party OAuth authorization.</p></details><p>征询遵循多轮往返请求（MRTR）模式。服务器处理 <code>tools/call</code> 等请求时，如果需要用户输入，就返回 <code>InputRequiredResult</code>，其中的 <code>inputRequests</code> 携带一项或多项 <code>elicitation/create</code> 请求。客户端收集输入并重试原请求，同时附上 <code>inputResponses</code>，并原样回传服务器提供的 <code>requestState</code>。</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/basic/patterns/mrtr.html">多轮往返请求（MRTR）</a></p><details class="mcp-en"><summary>英文对照</summary><p>Elicitation follows the Multi Round-Trip Requests (MRTR) pattern. When a server needs user input while processing a request such as \`tools/call\`, it responds with an \`InputRequiredResult\` whose \`inputRequests\` field carries one or more \`elicitation/create\` requests. The client gathers the input and retries the original request, attaching the collected \`inputResponses\` and echoing back any \`requestState\` the server included.</p></details><p>客户端在每次请求的 <code>elicitation</code> 能力中声明支持的模式。服务器不得使用其他模式。<code>{}</code> 只声明支持表单，<code>{ &quot;form&quot;: {}, &quot;url&quot;: {} }</code> 则声明两种模式都支持。</p><details class="mcp-en"><summary>英文对照</summary><p>Clients declare the modes they support in the \`elicitation\` capability of each request, and servers must not use any other mode. An empty object (\`{}\`) declares form mode only, while \`{ &quot;form&quot;: {}, &quot;url&quot;: {} }\` declares both.</p></details><p>征询流程</p><details class="mcp-en"><summary>英文对照</summary><p>Elicitation flow:</p></details><p><em>mermaid</em></p><pre><code>sequenceDiagram
    participant User
    participant Client
    participant Server

    Client-&gt;&gt;Server: tools/call (id: 1)
    Note over Server: Server needs more information
    Server--&gt;&gt;Client: InputRequiredResult with elicitation/create request

    Note over Client,User: Human interaction
    Client-&gt;&gt;User: Present elicitation UI
    User--&gt;&gt;Client: Provide requested information

    Note over Client,Server: Retry request with user input
    Client-&gt;&gt;Server: tools/call (id: 2, inputResponses)

    Note over Server: Continue processing with new information
    Server--&gt;&gt;Client: Final result</code></pre><p>流动使得能够动态地收集信息。 服务器在需要时可以请求特定数据，用户通过适当的UI提供信息，服务器用新获得的上下文完成重审请求。</p><details class="mcp-en"><summary>英文对照</summary><p>The flow enables dynamic information gathering. Servers can request specific data when needed, users provide information through appropriate UI, and servers complete the retried request with the newly acquired context.</p></details><p>以词为例：</p><details class="mcp-en"><summary>英文对照</summary><p>Elicitation example:</p></details><p>以下信息继续以旅行规划设想为基础。 客户端称 <code>bookVacation</code> 工具：</p><p><a href="/LearnAgent/mcp/zh/docs/2026-07-28/learn/server-concepts.html">理解 MCP 服务器</a></p><details class="mcp-en"><summary>英文对照</summary><p>The following messages continue building on the travel planning scenario. The client calls the \`bookVacation\` tool:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;method&quot;: &quot;tools/call&quot;,
  &quot;params&quot;: {
    &quot;name&quot;: &quot;bookVacation&quot;,
    &quot;arguments&quot;: {
      &quot;outboundFlight&quot;: &quot;EX101&quot;,
      &quot;returnFlight&quot;: &quot;EX102&quot;,
      &quot;hotelId&quot;: &quot;beachfront-hotel&quot;
    },
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/protocolVersion&quot;: &quot;2026-07-28&quot;,
      &quot;io.modelcontextprotocol/clientInfo&quot;: {
        &quot;name&quot;: &quot;example-client&quot;,
        &quot;version&quot;: &quot;1.0.0&quot;
      },
      &quot;io.modelcontextprotocol/clientCapabilities&quot;: {
        &quot;elicitation&quot;: {}
      }
    }
  }
}</code></pre><p>服务器需要用户确认预订，因此它用一个 <code>InputRequiredResult</code> 回应。 <code>&quot;input_required&quot;</code> 的 <code>resultType</code> 表示客户端必须在服务器完成请求前提供额外输入：</p><details class="mcp-en"><summary>英文对照</summary><p>The server needs the user to confirm the booking, so it responds with an \`InputRequiredResult\`. Its \`resultType\` of \`&quot;input_required&quot;\` indicates that the client must provide additional input before the server can complete the request:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;input_required&quot;,
    &quot;inputRequests&quot;: {
      &quot;bookingConfirmation&quot;: {
        &quot;method&quot;: &quot;elicitation/create&quot;,
        &quot;params&quot;: {
          &quot;mode&quot;: &quot;form&quot;,
          &quot;message&quot;: &quot;Please confirm your Barcelona vacation booking: flights June 15-22, beachfront hotel, total $3,000.&quot;,
          &quot;requestedSchema&quot;: {
            &quot;type&quot;: &quot;object&quot;,
            &quot;properties&quot;: {
              &quot;confirmBooking&quot;: {
                &quot;type&quot;: &quot;boolean&quot;,
                &quot;description&quot;: &quot;Confirm the booking (Flights + Hotel = $3,000)&quot;
              },
              &quot;seatPreference&quot;: {
                &quot;type&quot;: &quot;string&quot;,
                &quot;enum&quot;: [&quot;window&quot;, &quot;aisle&quot;, &quot;no preference&quot;],
                &quot;description&quot;: &quot;Preferred seat type for flights&quot;
              },
              &quot;roomType&quot;: {
                &quot;type&quot;: &quot;string&quot;,
                &quot;enum&quot;: [&quot;sea view&quot;, &quot;city view&quot;, &quot;garden view&quot;],
                &quot;description&quot;: &quot;Preferred room type at hotel&quot;
              },
              &quot;travelInsurance&quot;: {
                &quot;type&quot;: &quot;boolean&quot;,
                &quot;default&quot;: false,
                &quot;description&quot;: &quot;Add travel insurance ($150)&quot;
              }
            },
            &quot;required&quot;: [&quot;confirmBooking&quot;]
          }
        }
      }
    },
    &quot;requestState&quot;: &quot;opaque-string-from-the-server&quot;,
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/serverInfo&quot;: {
        &quot;name&quot;: &quot;travel-server&quot;,
        &quot;version&quot;: &quot;1.0.0&quot;
      }
    }
  }
}</code></pre><p>用户填表后，客户端会用新单重新打通调用 <code>id</code> . 重试中包含用户在 <code>inputResponses</code> 中的答案，在与服务器请求相同的 <code>bookingConfirmation</code> 键下，以及结果中准确的 <code>requestState</code> 值：.</p><details class="mcp-en"><summary>英文对照</summary><p>After the user fills in the form, the client retries the call with a new \`id\`. The retry carries the user&#39;s answers in \`inputResponses\`, under the same \`bookingConfirmation\` key as the server&#39;s request, and the exact \`requestState\` value from the result:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 2,
  &quot;method&quot;: &quot;tools/call&quot;,
  &quot;params&quot;: {
    &quot;name&quot;: &quot;bookVacation&quot;,
    &quot;arguments&quot;: {
      &quot;outboundFlight&quot;: &quot;EX101&quot;,
      &quot;returnFlight&quot;: &quot;EX102&quot;,
      &quot;hotelId&quot;: &quot;beachfront-hotel&quot;
    },
    &quot;inputResponses&quot;: {
      &quot;bookingConfirmation&quot;: {
        &quot;action&quot;: &quot;accept&quot;,
        &quot;content&quot;: {
          &quot;confirmBooking&quot;: true,
          &quot;seatPreference&quot;: &quot;window&quot;,
          &quot;roomType&quot;: &quot;sea view&quot;,
          &quot;travelInsurance&quot;: false
        }
      }
    },
    &quot;requestState&quot;: &quot;opaque-string-from-the-server&quot;,
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/protocolVersion&quot;: &quot;2026-07-28&quot;,
      &quot;io.modelcontextprotocol/clientInfo&quot;: {
        &quot;name&quot;: &quot;example-client&quot;,
        &quot;version&quot;: &quot;1.0.0&quot;
      },
      &quot;io.modelcontextprotocol/clientCapabilities&quot;: {
        &quot;elicitation&quot;: {}
      }
    }
  }
}</code></pre><p>服务器完成预订并返回 a <code>CallToolResult</code> . <code>&quot;complete&quot;</code> 中 <code>resultType</code> 表示，请求已成功完成：</p><details class="mcp-en"><summary>英文对照</summary><p>The server completes the booking and returns a \`CallToolResult\`. Its \`resultType\` of \`&quot;complete&quot;\` indicates that the request completed successfully:</p></details><p><em>json</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 2,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;complete&quot;,
    &quot;content&quot;: [
      {
        &quot;type&quot;: &quot;text&quot;,
        &quot;text&quot;: &quot;Booked flights EX101 and EX102 and a sea view room at the beachfront hotel.&quot;
      }
    ],
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/serverInfo&quot;: {
        &quot;name&quot;: &quot;travel-server&quot;,
        &quot;version&quot;: &quot;1.0.0&quot;
      }
    }
  }
}</code></pre><h4 id="何时需要征询用户输入" tabindex="-1">何时需要征询用户输入 <a class="header-anchor" href="#何时需要征询用户输入" aria-label="Permalink to &quot;何时需要征询用户输入&quot;">​</a></h4><p>使用工具参数来输入模型可以从对话中获取的输入。 当用户在服务器处理请求时需要决定或提供某事时使用提示，例如确认删除，或在两个匹配客户之间选择。</p><details class="mcp-en"><summary>英文对照</summary><p>Use tool parameters for input that the model can take from the conversation. Use elicitation when the user has to decide or provide something while the server processes a request, such as confirming a deletion or choosing between two matching customers.</p></details><p>如果客户端没有声明服务器需要的模式，则返回一个 <code>MissingRequiredClientCapabilityError</code> . 如果用户拒绝，取消，或回答否，则不要执行动作。</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/schema.html">数据结构参考（Schema）</a></p><details class="mcp-en"><summary>英文对照</summary><p>If the client didn&#39;t declare the mode that the server needs, return a \`MissingRequiredClientCapabilityError\`. If the user declines, cancels, or answers no, don&#39;t carry out the action.</p></details><h4 id="示例-确认度假预订" tabindex="-1">示例：确认度假预订 <a class="header-anchor" href="#示例-确认度假预订" aria-label="Permalink to &quot;示例：确认度假预订&quot;">​</a></h4><p>旅行预订服务器通过最后预订确认程序显示引领力。 当一个用户选择了他们理想的度假包到巴塞罗那时，服务器需要收集最后批准和任何缺失的细节后才能进行。</p><details class="mcp-en"><summary>英文对照</summary><p>A travel booking server demonstrates elicitation&#39;s power through the final booking confirmation process. When a user has selected their ideal vacation package to Barcelona, the server needs to gather final approval and any missing details before proceeding.</p></details><p>服务器通过一项结构化的请求获得预订确认，其中包括旅行摘要(6月15日至22日的巴塞罗那航班、海滨旅馆，共计3 000美元)和任何额外偏好——如座位选择、房间类型或旅行保险选择等——的场地。</p><details class="mcp-en"><summary>英文对照</summary><p>The server elicits booking confirmation with a structured request that includes the trip summary (Barcelona flights June 15-22, beachfront hotel, total $3,000) and fields for any additional preferences—such as seat selection, room type, or travel insurance options.</p></details><p>随着预订的进行，服务器会获取完成预订所需的联系信息。 它可能要求旅行者提供预订航班、旅馆特别申请或紧急联系信息。</p><details class="mcp-en"><summary>英文对照</summary><p>As the booking progresses, the server elicits contact information needed to complete the reservation. It might ask for traveler details for flight bookings, special requests for the hotel, or emergency contact information.</p></details><h4 id="用户交互模式" tabindex="-1">用户交互模式 <a class="header-anchor" href="#用户交互模式" aria-label="Permalink to &quot;用户交互模式&quot;">​</a></h4><p>以利诱导方式进行互动的目的是要明确、符合具体情况和尊重用户的自主性：</p><details class="mcp-en"><summary>英文对照</summary><p>Elicitation interactions are designed to be clear, contextual, and respectful of user autonomy:</p></details><p>请求演示文稿：客户端显示的引出请求，其内容清晰地说明了服务器询问的哪个，为何需要信息，以及将如何使用信息。 请求消息在计划提供结构和验证的同时解释目的。</p><details class="mcp-en"><summary>英文对照</summary><p>Request presentation: Clients display elicitation requests with clear context about which server is asking, why the information is needed, and how it will be used. The request message explains the purpose while the schema provides structure and validation.</p></details><p>回应选项：用户可以通过适当的UI控制(文本字段，滴滴，复选框)提供所请求的信息，明确拒绝提供，或者不做选择就驳回请求。 这些地图可以到达 <code>accept</code> , <code>decline</code> ，以及 <code>cancel</code> 行动。 客户在返回服务器之前，根据所提供的计划验证答复。</p><details class="mcp-en"><summary>英文对照</summary><p>Response options: Users can provide the requested information through appropriate UI controls (text fields, dropdowns, checkboxes), explicitly decline to provide it, or dismiss the request without making a choice. These map to the \`accept\`, \`decline\`, and \`cancel\` actions. Clients validate responses against the provided schema before returning them to servers.</p></details><p>URL处理：对于URL模式，客户端显示完整的URL，并在打开前获取明确同意，从不自动获取URL. 客户端只知道用户是否同意。 交互本身在用户和目标站点之间保持。</p><details class="mcp-en"><summary>英文对照</summary><p>URL handling: For URL mode, clients show the full URL and gather explicit consent before opening it, and never fetch the URL automatically. The client only learns whether the user consented. The interaction itself stays between the user and the target site.</p></details><p>隐私考虑：服务器不得使用表单模式请求密码，API密钥，访问符，或支付凭证等敏感信息。 这些交互属于URL模式，它使数据不带宽，因此它从不通过客户端或LLM上下文。 客户端对可疑请求发出警告，让用户在发送前审查表单数据。</p><details class="mcp-en"><summary>英文对照</summary><p>Privacy considerations: Servers must not use form mode to request sensitive information such as passwords, API keys, access tokens, or payment credentials. Those interactions belong in URL mode, which keeps the data out of band so it never passes through the client or the LLM context. Clients warn about suspicious requests and let users review form data before sending.</p></details><h2 id="已弃用的功能" tabindex="-1">已弃用的功能 <a class="header-anchor" href="#已弃用的功能" aria-label="Permalink to &quot;已弃用的功能&quot;">​</a></h2><p><strong>警告</strong></p><p>根和采样按协议版本 <code>2026-07-28</code> 进行弃用，并安排去除。 新的实施应采用下列替代办法：</p><p><a href="/LearnAgent/mcp/zh/specification/2026-07-28/deprecated.html">已弃用与已移除的功能</a></p><details class="mcp-en"><summary>英文对照</summary><p>Roots and sampling are deprecated as of protocol version \`2026-07-28\` and scheduled for removal. New implementations should use the following alternatives:</p></details><ul><li>根：通过工具参数、资源URI或服务器配置，传递目录或文件。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Roots: Pass directories or files through tool parameters, resource URIs, or server configuration.</p></details><ul><li>抽样：直接与LLM供应商API进行整合。 协议没有定义通过客户端请求完成的替换。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Sampling: Integrate directly with LLM provider APIs. The protocol does not define a replacement for requesting completions through the client.</p></details><hr><p><a href="/LearnAgent/mcp/official.html">返回官方文档中文译本目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 专题</a></p>`,88)])])}const q=t(s,[["render",r]]);export{m as __pageData,q as default};
