import{_ as t,a as o,b as n,c as r,d as a,e as s,f as i,g as u}from"./chunks/tools-vs-code-invoke.TXFAIlVS.js";import{_ as l,o as c,c as p,a2 as d}from"./chunks/framework.B3-UceDD.js";const _=JSON.parse('{"title":"理解 MCP 授权","description":"","frontmatter":{"title":"理解 MCP 授权","outline":2,"prev":false,"next":false,"editLink":false,"search":false},"headers":[],"relativePath":"mcp/zh/docs/2025-06-18/tutorials/security/authorization.md","filePath":"mcp/zh/docs/2025-06-18/tutorials/security/authorization.md"}'),m={name:"mcp/zh/docs/2025-06-18/tutorials/security/authorization.md"};function h(q,e,y,f,g,v){return c(),p("div",null,[...e[0]||(e[0]=[d(`<h1 id="理解-mcp-授权" tabindex="-1">理解 MCP 授权 <a class="header-anchor" href="#理解-mcp-授权" aria-label="Permalink to &quot;理解 MCP 授权&quot;">​</a></h1><p><a href="/LearnAgent/mcp/official.html">译文目录</a>　/　2025-06-18 · 历史版本　/　<a href="https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2025-06-18/tutorials/security/authorization.mdx" target="_blank" rel="noreferrer">英文源文件</a></p><blockquote><p>Understanding Authorization in MCP</p><p>MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/official.html#license">许可与校订说明</a></p></blockquote><p>学习如何执行安全授权 MCP 服务器使用 OAuth 2.1 保护敏感资源和操作</p><details class="mcp-en"><summary>英文对照</summary><p>Learn how to implement secure authorization for MCP servers using OAuth 2.1 to protect sensitive resources and operations</p></details><p>模型上下文协议 ( MCP )中的授权保证了对 MCP 服务器暴露的敏感资源和操作的获取。 如果您的 MCP 服务器处理用户数据或行政动作，授权只确保允许用户访问其端点。</p><details class="mcp-en"><summary>英文对照</summary><p>Authorization in the Model Context Protocol (MCP) secures access to sensitive resources and operations exposed by MCP servers. If your MCP server handles user data or administrative actions, authorization ensures only permitted users can access its endpoints.</p></details><p>MCP 使用标准化的授权流在 MCP 客户端和 MCP 服务器之间建立信任。 其设计并不注重于一个特定的授权或身份系统，而是遵循为 OAuth 2.1 所概述的公约。 详情见授权说明。</p><p><a href="https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-13" target="_blank" rel="noreferrer">OAuth 2.1</a> · <a href="/LearnAgent/mcp/zh/specification/2025-06-18/basic/authorization.html">授权</a></p><details class="mcp-en"><summary>英文对照</summary><p>MCP uses standardized authorization flows to build trust between MCP clients and MCP servers. Its design doesn&#39;t focus on one specific authorization or identity system, but rather follows the conventions outlined for OAuth 2.1. For detailed information, see the Authorization specification.</p></details><h2 id="你什么时候使用授权" tabindex="-1">你什么时候使用授权? <a class="header-anchor" href="#你什么时候使用授权" aria-label="Permalink to &quot;你什么时候使用授权?&quot;">​</a></h2><p>虽然 MCP 服务器的授权是可选的，但强烈建议在以下情况下：</p><details class="mcp-en"><summary>英文对照</summary><p>While authorization for MCP servers is optional, it is strongly recommended when:</p></details><p>-您的服务器访问用户特定数据( 电子邮件、 文档、 数据库)</p><details class="mcp-en"><summary>英文对照</summary><p>- Your server accesses user-specific data (emails, documents, databases)</p></details><p>-你需要审计谁做了哪些行动</p><details class="mcp-en"><summary>英文对照</summary><p>- You need to audit who performed which actions</p></details><p>-您的服务器允许访问需要用户同意的其API</p><details class="mcp-en"><summary>英文对照</summary><p>- Your server grants access to its APIs that require user consent</p></details><p>-你为企业环境而建严格进入控制</p><details class="mcp-en"><summary>英文对照</summary><p>- You&#39;re building for enterprise environments with strict access controls</p></details><p>-您想要执行每个用户的费率限制或使用跟踪</p><details class="mcp-en"><summary>英文对照</summary><p>- You want to implement rate limiting or usage tracking per user</p></details><p><strong>提示</strong></p><p>本地 MCP 服务器的授权</p><details class="mcp-en"><summary>英文对照</summary><p>Authorization for Local MCP Servers</p></details><p>对于 MCP 使用 STDIO 传输的服务器，您可以使用直接嵌入 MCP 服务器的第三方库提供的基于环境的证书或证书。 由于一个STDIO型的服务器运行于本地 MCP ，在获取用户证书时，它可以访问一系列灵活的选项，这些用户证书可能或可能不依赖于浏览器内认证和授权流。</p><p><a href="/LearnAgent/mcp/zh/specification/2025-06-18/basic/transports.html">传输协议</a></p><details class="mcp-en"><summary>英文对照</summary><p>For MCP servers using the STDIO transport, you can use environment-based credentials or credentials provided by third-party libraries embedded directly in the MCP server instead. Because a STDIO-built MCP server runs locally, it has access to a range of flexible options when it comes to acquiring user credentials that may or may not rely on in-browser authentication and authorization flows.</p></details><p>OAuth 流量反过来是针对基于HTTP的传输而设计的，其中 MCP 服务器是远程托管的，客户端使用 OAuth 来确定用户被授权访问所说的远程服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>OAuth flows, in turn, are designed for HTTP-based transports where the MCP server is remotely-hosted and the client uses OAuth to establish that a user is authorized to access said remote server.</p></details><h2 id="授权流程-一步一步" tabindex="-1">授权流程：一步一步 <a class="header-anchor" href="#授权流程-一步一步" aria-label="Permalink to &quot;授权流程：一步一步&quot;">​</a></h2><p>让我们来看看当客户端想要连接到您的受保护的 MCP 服务器时会发生什么：</p><details class="mcp-en"><summary>英文对照</summary><p>Let&#39;s walk through what happens when a client wants to connect to your protected MCP server:</p></details><h4 id="初握手势" tabindex="-1">初握手势 <a class="header-anchor" href="#初握手势" aria-label="Permalink to &quot;初握手势&quot;">​</a></h4><p>当您的 MCP 客户端首次尝试连接时，您的服务器会用一个 <code>401 Unauthorized</code> 回复，并告诉客户端在哪里找到授权信息，在保护资源元数据(PRM)文档中捕获到。 文档由 MCP 服务器托管，遵循可预测的路径模式，并在 <code>WWW-Authenticate</code> 页眉内的 <code>resource_metadata</code> 参数中提供给客户端。</p><p><a href="https://datatracker.ietf.org/doc/html/rfc9728" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>When your MCP client first tries to connect, your server responds with a \`401 Unauthorized\` and tells the client where to find authorization information, captured in a Protected Resource Metadata (PRM) document. The document is hosted by the MCP server, follows a predictable path pattern, and is provided to the client in the \`resource_metadata\` parameter within the \`WWW-Authenticate\` header.</p></details><p><em>http</em></p><pre><code>HTTP/1.1 401 Unauthorized
WWW-Authenticate: Bearer realm=&quot;mcp&quot;,
  resource_metadata=&quot;https://your-server.com/.well-known/oauth-protected-resource&quot;</code></pre><p>这告诉客户端，需要授权的 MCP 服务器，以及在哪里获得必要的信息以启动授权流。</p><details class="mcp-en"><summary>英文对照</summary><p>This tells the client that authorization is required for the MCP server and where to get the necessary information to kickstart the authorization flow.</p></details><h4 id="保护资源元数据发现" tabindex="-1">保护资源元数据发现 <a class="header-anchor" href="#保护资源元数据发现" aria-label="Permalink to &quot;保护资源元数据发现&quot;">​</a></h4><p>使用URI指向PRM文档，客户端会获取元数据来了解授权服务器，支持范围，以及其它资源信息。 数据一般被封装在JSON blob中，类似于下面的blob.</p><details class="mcp-en"><summary>英文对照</summary><p>With the URI pointer to the PRM document, the client will fetch the metadata to learn about the authorization server, supported scopes, and other resource information. The data is typically encapsulated in a JSON blob, similar to the one below.</p></details><p><em>json</em></p><pre><code>{
  &quot;resource&quot;: &quot;https://your-server.com/mcp&quot;,
  &quot;authorization_servers&quot;: [&quot;https://auth.your-server.com&quot;],
  &quot;scopes_supported&quot;: [&quot;mcp:tools&quot;, &quot;mcp:resources&quot;]
}</code></pre><p>在 RFC 9728 第3.2节中可以看到一个更全面的例子。</p><p><a href="https://datatracker.ietf.org/doc/html/rfc9728#name-protected-resource-metadata-r" target="_blank" rel="noreferrer">RFC 9728 Section 3.2</a></p><details class="mcp-en"><summary>英文对照</summary><p>You can see a more comprehensive example in RFC 9728 Section 3.2.</p></details><h4 id="授权服务器发现" tabindex="-1">授权服务器发现 <a class="header-anchor" href="#授权服务器发现" aria-label="Permalink to &quot;授权服务器发现&quot;">​</a></h4><p>接下来，客户端通过获取其元数据来发现授权服务器所能做的。 如果PRM文档列出多个授权服务器，客户端可以决定使用哪个。</p><details class="mcp-en"><summary>英文对照</summary><p>Next, the client discovers what the authorization server can do by fetching its metadata. If the PRM document lists more than one authorization server, the client can decide which one to use.</p></details><p>选择授权服务器后，客户端将构建一个标准元数据 URI，并向 OpenID Connect (OIDC) 发现或 OAuth 2.0 Auth 服务器元数据端点发布请求(取决于授权服务器支持)，并检索另一组元数据属性 让它知道完成授权流程所需的终点。</p><p><a href="https://openid.net/specs/openid-connect-discovery-1_0.html" target="_blank" rel="noreferrer">参考链接</a> · <a href="https://datatracker.ietf.org/doc/html/rfc8414" target="_blank" rel="noreferrer">OAuth 2.0 Auth Server Metadata</a></p><details class="mcp-en"><summary>英文对照</summary><p>With an authorization server selected, the client will then construct a standard metadata URI and issue a request to the OpenID Connect (OIDC) Discovery or OAuth 2.0 Auth Server Metadata endpoints (depending on authorization server support) and retrieve another set of metadata properties that will allow it to know the endpoints it needs to complete the authorization flow.</p></details><p><em>json</em></p><pre><code>{
  &quot;issuer&quot;: &quot;https://auth.your-server.com&quot;,
  &quot;authorization_endpoint&quot;: &quot;https://auth.your-server.com/authorize&quot;,
  &quot;token_endpoint&quot;: &quot;https://auth.your-server.com/token&quot;,
  &quot;registration_endpoint&quot;: &quot;https://auth.your-server.com/register&quot;
}</code></pre><h4 id="客户端注册" tabindex="-1">客户端注册 <a class="header-anchor" href="#客户端注册" aria-label="Permalink to &quot;客户端注册&quot;">​</a></h4><p>由于所有的元数据都无法通过，客户端现在需要确保它注册在授权服务器上。 此一法可有二义。</p><details class="mcp-en"><summary>英文对照</summary><p>With all the metadata out of the way, the client now needs to make sure that it&#39;s registered with the authorization server. This can be done in two ways.</p></details><p>首先，客户端可以使用给定的授权服务器进行预先注册，在这种情况下，可以拥有它用来完成授权流的嵌入式客户端注册信息。</p><details class="mcp-en"><summary>英文对照</summary><p>First, the client can be pre-registered with a given authorization server, in which case it can have embedded client registration information that it uses to complete the authorization flow.</p></details><p>或者，客户端可以使用动态客户端注册(DCR)在授权服务器中动态注册自己。 后一种情景要求授权服务器支持DCR. 如果授权服务器确实支持 DCR，客户端会向 <code>registration_endpoint</code> 发送请求，并附带其信息：</p><details class="mcp-en"><summary>英文对照</summary><p>Alternatively, the client can use Dynamic Client Registration (DCR) to dynamically register itself with the authorization server. The latter scenario requires the authorization server to support DCR. If the authorization server does support DCR, the client will send a request to the \`registration_endpoint\` with its information:</p></details><p><em>json</em></p><pre><code>{
  &quot;client_name&quot;: &quot;My MCP Client&quot;,
  &quot;redirect_uris&quot;: [&quot;http://localhost:3000/callback&quot;],
  &quot;grant_types&quot;: [&quot;authorization_code&quot;, &quot;refresh_token&quot;],
  &quot;response_types&quot;: [&quot;code&quot;]
}</code></pre><p>如果注册成功，授权服务器将返回带有客户注册信息的 JSON blob。</p><details class="mcp-en"><summary>英文对照</summary><p>If the registration succeeds, the authorization server will return a JSON blob with client registration information.</p></details><p><strong>提示</strong></p><p>无 DCR 或预先注册</p><details class="mcp-en"><summary>英文对照</summary><p>No DCR or Pre-Registration</p></details><p>如果一个 MCP 客户端连接到一个 MCP 服务器，而该服务器不使用支持DCR的授权服务器，且客户端没有预先注册到上述的授权服务器，则客户端开发者有责任为最终用户提供人工输入客户端信息的支付能力。</p><details class="mcp-en"><summary>英文对照</summary><p>In case an MCP client connects to an MCP server that doesn&#39;t use an authorization server that supports DCR and the client is not pre-registered with said authorization server, it&#39;s the responsibility of the client developer to provide an affordance for the end-user to enter client information manually.</p></details><h4 id="用户授权" tabindex="-1">用户授权 <a class="header-anchor" href="#用户授权" aria-label="Permalink to &quot;用户授权&quot;">​</a></h4><p>客户端现在需要打开浏览器到 <code>/authorize</code> 端点，用户可以登录并授予所需的权限。 授权服务器会重新定向回客户端，并带有客户端交换符号的授权码：</p><details class="mcp-en"><summary>英文对照</summary><p>The client will now need to open a browser to the \`/authorize\` endpoint, where the user can log in and grant the required permissions. The authorization server will then redirect back to the client with an authorization code that the client exchanges for tokens:</p></details><p><em>json</em></p><pre><code>{
  &quot;access_token&quot;: &quot;eyJhbGciOiJSUzI1NiIs...&quot;,
  &quot;refresh_token&quot;: &quot;def502...&quot;,
  &quot;token_type&quot;: &quot;Bearer&quot;,
  &quot;expires_in&quot;: 3600
}</code></pre><p>访问符是客户端用来认证请求给 MCP 服务器的功能。 这一步骤遵循了标准 OAuth 2.1 的授权码与PCE公约。</p><p><a href="https://oauth.net/2/grant-types/authorization-code/" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>The access token is what the client will use to authenticate requests to the MCP server. This step follows standard OAuth 2.1 authorization code with PKCE conventions.</p></details><h4 id="正在提出认证请求" tabindex="-1">正在提出认证请求 <a class="header-anchor" href="#正在提出认证请求" aria-label="Permalink to &quot;正在提出认证请求&quot;">​</a></h4><p>最后，客户端可以通过 <code>Authorization</code> 请求头携带访问令牌，向你的 MCP 服务器发起请求。</p><details class="mcp-en"><summary>英文对照</summary><p>Finally, the client can make requests to your MCP server using the access token embedded in the \`Authorization\` header:</p></details><p><em>http</em></p><pre><code>GET /mcp HTTP/1.1
Host: your-server.com
Authorization: Bearer eyJhbGciOiJSUzI1NiIs...</code></pre><p>MCP 服务器需要验证该符，如果该符是有效的，并拥有所需的权限，则处理请求。</p><details class="mcp-en"><summary>英文对照</summary><p>The MCP server will need to validate the token and process the request if the token is valid and has the required permissions.</p></details><h2 id="执行实例" tabindex="-1">执行实例 <a class="header-anchor" href="#执行实例" aria-label="Permalink to &quot;执行实例&quot;">​</a></h2><p>为了从实际实施开始，我们将使用一个在Docker容器内托管的Keycloak授权服务器。 Keycloak是一个开源授权服务器，可以方便地在当地部署，用于测试和实验。</p><p><a href="https://www.keycloak.org/" target="_blank" rel="noreferrer">Keycloak</a></p><details class="mcp-en"><summary>英文对照</summary><p>To get started with a practical implementation, we will use a Keycloak authorization server hosted in a Docker container. Keycloak is an open-source authorization server that can be easily deployed locally for testing and experimentation.</p></details><p>确保您下载并安装 Docker 桌面。 我们需要它来部署 Keycloak在我们的开发机器上。</p><p><a href="https://www.docker.com/products/docker-desktop/" target="_blank" rel="noreferrer">Docker Desktop</a></p><details class="mcp-en"><summary>英文对照</summary><p>Make sure that you download and install Docker Desktop. We will need it to deploy Keycloak on our development machine.</p></details><h3 id="keycloak-设置" tabindex="-1">Keycloak 设置 <a class="header-anchor" href="#keycloak-设置" aria-label="Permalink to &quot;Keycloak 设置&quot;">​</a></h3><p>从您的终端应用程序中运行以下命令以启动 Keycloak 容器：</p><details class="mcp-en"><summary>英文对照</summary><p>From your terminal application, run the following command to start the Keycloak container:</p></details><p><em>bash</em></p><pre><code>docker run -p 127.0.0.1:8080:8080 -e KC_BOOTSTRAP_ADMIN_USERNAME=admin -e KC_BOOTSTRAP_ADMIN_PASSWORD=admin quay.io/keycloak/keycloak start-dev</code></pre><p>此命令将本地拉 Keycloak 容器图像，并拖动基本配置。 它将在端口运行 <code>8080</code> ，并有一个有 <code>admin</code> 密码的 <code>admin</code> 用户。</p><details class="mcp-en"><summary>英文对照</summary><p>This command will pull the Keycloak container image locally and bootstrap the basic configuration. It will run on port \`8080\` and have an \`admin\` user with \`admin\` password.</p></details><p><strong>警告</strong></p><p>不用于生产</p><details class="mcp-en"><summary>英文对照</summary><p>Not for Production</p></details><p>以上配置可能适合测试和实验;然而，你不应该在生产中使用。 参考配置 Keycloak 制作指南，以了解如何在需要可靠性、安全和高可用性的情况下部署授权服务器的更多细节。</p><p><a href="https://www.keycloak.org/server/configuration-production" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>The configuration above may be suitable for testing and experimentation; however, you should never use it in production. Refer to the Configuring Keycloak for production guide for additional details on how to deploy the authorization server for scenarios that require reliability, security, and high availability.</p></details><p>您可以从浏览器访问 Keycloak 授权服务器 <code>http://localhost:8080</code> 。</p><details class="mcp-en"><summary>英文对照</summary><p>You will be able to access the Keycloak authorization server from your browser at \`http://localhost:8080\`.</p></details><p><img src="`+t+'" alt="示意图"></p><p>在使用默认配置运行时，Keycloak已经支持了我们需要的许多能力 MCP 服务器，包括动态客户端注册。 您可以通过查看 OIDC 配置来检查此功能，可用时间为：</p><details class="mcp-en"><summary>英文对照</summary><p>When running with the default configuration, Keycloak will already support many of the capabilities that we need for MCP servers, including Dynamic Client Registration. You can check this by looking at the OIDC configuration, available at:</p></details><p><em>http</em></p><pre><code>http://localhost:8080/realms/master/.well-known/openid-configuration</code></pre><p>我们还需要建立Keycloak，以支持我们的范围，并允许我们的东道主(本地机器)动态地注册客户，因为默认政策限制了匿名动态客户注册。</p><details class="mcp-en"><summary>英文对照</summary><p>We will also need to set up Keycloak to support our scopes and allow our host (local machine) to dynamically register clients, as the default policies restrict anonymous dynamic client registration.</p></details><p>前往Keycloak仪表板中的客户范围，并创建一个新的 <code>mcp:tools</code> 范围。 我们将利用这个来访问我们 MCP 服务器上的所有工具。</p><details class="mcp-en"><summary>英文对照</summary><p>Go to Client scopes in the Keycloak dashboard and create a new `mcp:tools` scope. We will use this to access all of the tools on our MCP server.</p></details><p><img src="'+o+'" alt="示意图"></p><p>创建范围后，请确保您指定它的类型为默认，并在符号范围切换中翻转了“ 包含”，因为此是用于符号验证。</p><details class="mcp-en"><summary>英文对照</summary><p>After creating the scope, make sure that you assign its type to Default and have flipped the Include in token scope switch, as this will be needed for token validation.</p></details><p>现在，我们还要为我们发行的Keycloak的纪念品安排一个观众。 观众对配置很重要，因为它将预定目的地直接嵌入已发行的访问符中。 这有助于您的 MCP 服务器验证它得到的符号其实是用于它的，而不是一些其他的API. 这是避免象征性通过假想的关键。</p><details class="mcp-en"><summary>英文对照</summary><p>Let&#39;s now also set up an audience for our Keycloak-issued tokens. An audience is important to configure because it embeds the intended destination directly into the issued access token. This helps your MCP server to verify that the token it got was actually meant for it rather than some other API. This is key to help avoid token passthrough scenarios.</p></details><p>要做到这一点，请打开您的客户端范围 <code>mcp:tools</code> 并点击 Mappers，然后配置一个新的映射器。 选择观众。</p><details class="mcp-en"><summary>英文对照</summary><p>To do this, open your `mcp:tools` client scope and click on Mappers, followed by Configure a new mapper. Select Audience.</p></details><p><img src="'+n+'" alt="示意图"></p><p>用于名称，使用 <code>audience-config</code> . 添加包含自定义的观众的值，设置为 <code>http://localhost:3000</code> 。 这将是我们的测试服务器的URI.</p><details class="mcp-en"><summary>英文对照</summary><p>For Name, use `audience-config`. Add a value for Included Custom Audience, set to `http://localhost:3000`. This will be the URI of our test server.</p></details><p><strong>警告</strong></p><p>不用于生产</p><details class="mcp-en"><summary>英文对照</summary><p>Not for Production</p></details><p>以上观众配置是用于测试的。 对于制作设想方案，需要额外的设置和配置，以确保受众对已发行的代币受到适当的限制。 具体而言，受众需要基于客户端传递的资源参数，而不是固定值。</p><details class="mcp-en"><summary>英文对照</summary><p>The audience configuration above is meant for testing. For production scenarios, additional set-up and configuration will be required to ensure that audiences are properly constrained for issued tokens. Specifically, the audience needs to be based on the resource parameter passed from the client, not a fixed value.</p></details><p>现在，导航到客户端，然后客户端注册，然后托管主机。 禁用客户端 URIs 必需匹配设置，并添加您正在测试的主机。 您可以通过运行 Linux 或 macOS 上的 <code>ifconfig</code> 命令，或者在 Windows 上的 <code>ipconfig</code> 获得当前主机IP. 您可以通过查看键盘日志来查看您需要添加的IP地址，以表示一条看起来像 <code>Failed to verify remote host : 192.168.215.1</code> 的行。 请检查date=中的日期值 (帮助) IP地址与您的主机相关。 这可能是一个桥梁网络根据你的插座设置。</p><details class="mcp-en"><summary>英文对照</summary><p>Now, navigate to Clients, then Client registration, and then Trusted Hosts. Disable the Client URIs Must Match setting and add the hosts from which you&#39;re testing. You can get your current host IP by running the `ifconfig` command on Linux or macOS, or `ipconfig` on Windows. You can see the IP address you need to add by looking at the keycloak logs for a line that looks like `Failed to verify remote host : 192.168.215.1`. Check that the IP address is associated with your host. This may be for a bridge network depending on your docker setup.</p></details><p><img src="'+r+'" alt="示意图"></p><p><strong>警告</strong></p><p>获取主机</p><details class="mcp-en"><summary>英文对照</summary><p>Getting the Host</p></details><p>如果您正在从容器运行 Keycloak，您也可以在容器日志中看到终端的IP。</p><details class="mcp-en"><summary>英文对照</summary><p>If you are running Keycloak from a container, you will also be able to see the host IP from the Terminal in the container logs.</p></details><p>最后，我们需要注册一个新的客户端，我们可以与 MCP 服务器本身一起与Keycloak交谈，以进行像象征性的内向检查。 这样做：</p><p><a href="https://oauth.net/2/token-introspection/" target="_blank" rel="noreferrer">token introspection</a></p><details class="mcp-en"><summary>英文对照</summary><p>Lastly, we need to register a new client that we can use with the MCP server itself to talk to Keycloak for things like token introspection. To do that:</p></details><ol><li>转到客户端。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Go to Clients.</p></details><ol><li>点击创建客户端。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Click Create client.</p></details><ol><li>给您的客户端一个唯一的客户端ID，然后点击 Next。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Give your client a unique Client ID and click Next.</p></details><ol><li>启用客户端认证并单击下一个。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Enable Client authentication and click Next.</p></details><ol><li>点击保存。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Click Save.</p></details><p>值得指出的是，象征性的回顾只是验证器号的现有方法之一。 也可以在独立图书馆的帮助下完成这项工作，这些图书馆是针对每种语言和平台的。</p><details class="mcp-en"><summary>英文对照</summary><p>Worth noting that token introspection is just _one of_ the available approaches to validate tokens. This can also be done with the help of standalone libraries, specific to each language and platform.</p></details><p>打开客户端细节后，前往Census并注意客户端机密。</p><details class="mcp-en"><summary>英文对照</summary><p>When you open the client details, go to Credentials and take note of the Client Secret.</p></details><p><img src="'+a+`" alt="示意图"></p><p><strong>警告</strong></p><p>处理机密</p><details class="mcp-en"><summary>英文对照</summary><p>Handling Secrets</p></details><p>绝不直接将客户资格嵌入到您的代码中。 我们建议使用环境变量或专门解决方案进行秘密存储。</p><details class="mcp-en"><summary>英文对照</summary><p>Never embed client credentials directly in your code. We recommend using environment variables or specialized solutions for secret storage.</p></details><p>配置了 Keycloak，每次授权流被触发，您的 MCP 服务器都会收到这样的一个符号：</p><details class="mcp-en"><summary>英文对照</summary><p>With Keycloak configured, every time the authorization flow is triggered, your MCP server will receive a token like this:</p></details><p><em>text</em></p><pre><code>eyJhbGciOiJSUzI1NiIsInR5cCIgOiAiSldUIiwia2lkIiA6ICI1TjcxMGw1WW5MWk13WGZ1VlJKWGtCS3ZZMzZzb3JnRG5scmlyZ2tlTHlzIn0.eyJleHAiOjE3NTU1NDA4MTcsImlhdCI6MTc1NTU0MDc1NywiYXV0aF90aW1lIjoxNzU1NTM4ODg4LCJqdGkiOiJvbnJ0YWM6YjM0MDgwZmYtODQwNC02ODY3LTgxYmUtMTIzMWI1MDU5M2E4IiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo4MDgwL3JlYWxtcy9tYXN0ZXIiLCJhdWQiOiJodHRwOi8vbG9jYWxob3N0OjMwMDAiLCJzdWIiOiIzM2VkNmM2Yi1jNmUwLTQ5MjgtYTE2MS1mMmY2OWM3YTAzYjkiLCJ0eXAiOiJCZWFyZXIiLCJhenAiOiI3OTc1YTViNi04YjU5LTRhODUtOWNiYS04ZmFlYmRhYjg5NzQiLCJzaWQiOiI4ZjdlYzI3Ni0zNThmLTRjY2MtYjMxMy1kYjA4MjkwZjM3NmYiLCJzY29wZSI6Im1jcDp0b29scyJ9.P5xCRtXORly0R0EXjyqRCUx-z3J4uAOWNAvYtLPXroykZuVCCJ-K1haiQSwbURqfsVOMbL7jiV-sD6miuPzI1tmKOkN_Yct0Vp-azvj7U5rEj7U6tvPfMkg2Uj_jrIX0KOskyU2pVvGZ-5BgqaSvwTEdsGu_V3_E0xDuSBq2uj_wmhqiyTFm5lJ1WkM3Hnxxx1_AAnTj7iOKMFZ4VCwMmk8hhSC7clnDauORc0sutxiJuYUZzxNiNPkmNeQtMCGqWdP1igcbWbrfnNXhJ6NswBOuRbh97_QraET3hl-CNmyS6C72Xc0aOwR_uJ7xVSBTD02OaQ1JA6kjCATz30kGYg</code></pre><p>解码器，它会看起来像这样：</p><details class="mcp-en"><summary>英文对照</summary><p>Decoded, it will look like this:</p></details><p><em>json</em></p><pre><code>{
  &quot;alg&quot;: &quot;RS256&quot;,
  &quot;typ&quot;: &quot;JWT&quot;,
  &quot;kid&quot;: &quot;5N710l5YnLZMwXfuVRJXkBKvY36sorgDnlrirgkeLys&quot;
}.{
  &quot;exp&quot;: 1755540817,
  &quot;iat&quot;: 1755540757,
  &quot;auth_time&quot;: 1755538888,
  &quot;jti&quot;: &quot;onrtac:b34080ff-8404-6867-81be-1231b50593a8&quot;,
  &quot;iss&quot;: &quot;http://localhost:8080/realms/master&quot;,
  &quot;aud&quot;: &quot;http://localhost:3000&quot;,
  &quot;sub&quot;: &quot;33ed6c6b-c6e0-4928-a161-f2f69c7a03b9&quot;,
  &quot;typ&quot;: &quot;Bearer&quot;,
  &quot;azp&quot;: &quot;7975a5b6-8b59-4a85-9cba-8faebdab8974&quot;,
  &quot;sid&quot;: &quot;8f7ec276-358f-4ccc-b313-db08290f376f&quot;,
  &quot;scope&quot;: &quot;mcp:tools&quot;
}.[Signature]</code></pre><p><strong>警告</strong></p><p>内置观众</p><details class="mcp-en"><summary>英文对照</summary><p>Embedded Audience</p></details><p>注意嵌入在符文中的 <code>aud</code> 权利主张——目前设定为测试服务器的URI MCP ，从我们之前配置的范围推断出来。 这对于我们实施以验证这一点将具有重要意义。</p><details class="mcp-en"><summary>英文对照</summary><p>Notice the \`aud\` claim embedded in the token - it&#39;s currently set to be the URI of the test MCP server and it&#39;s inferred from the scope that we&#39;ve previously configured. This will be important in our implementation to validate.</p></details><h3 id="mcp-服务器设置" tabindex="-1">MCP 服务器设置 <a class="header-anchor" href="#mcp-服务器设置" aria-label="Permalink to &quot;MCP 服务器设置&quot;">​</a></h3><p>我们现在将建立我们的 MCP 服务器，使用本地运行的Keycloak授权服务器。 根据你编程语言偏好，可以使用其中之一支持 MCP SDKs.</p><p><a href="/LearnAgent/mcp/zh/docs/2025-06-18/sdk.html">官方 SDK</a></p><details class="mcp-en"><summary>英文对照</summary><p>We will now set up our MCP server to use the locally-running Keycloak authorization server. Depending on your programming language preference, you can use one of the supported MCP SDKs.</p></details><p>为了测试的目的，我们将创建一个极其简单的 MCP 服务器，它暴露出两个工具——一个用于添加，另一个用于乘法。 服务器需要授权才能访问这些设备。</p><details class="mcp-en"><summary>英文对照</summary><p>For our testing purposes, we will create an extremely simple MCP server that exposes two tools - one for addition and another for multiplication. The server will require authorization to access these.</p></details><h4 id="typescript" tabindex="-1">TypeScript <a class="header-anchor" href="#typescript" aria-label="Permalink to &quot;TypeScript&quot;">​</a></h4><p>在样本库中可以看到完整的 TypeScript 项目。</p><p><a href="https://github.com/localden/min-ts-mcp-auth" target="_blank" rel="noreferrer">sample repository</a></p><details class="mcp-en"><summary>英文对照</summary><p>You can see the complete TypeScript project in the sample repository.</p></details><p>在运行下面的代码之前，确保您有一个 <code>.env</code> 文件，其内容如下：</p><details class="mcp-en"><summary>英文对照</summary><p>Prior to running the code below, ensure that you have a \`.env\` file with the following content:</p></details><p><em>env</em></p><pre><code># Server host/port
HOST=localhost
PORT=3000

# Auth server location
AUTH_HOST=localhost
AUTH_PORT=8080
AUTH_REALM=master

# Keycloak OAuth client credentials
OAUTH_CLIENT_ID=&lt;YOUR_SERVER_CLIENT_ID&gt;
OAUTH_CLIENT_SECRET=&lt;YOUR_SERVER_CLIENT_SECRET&gt;</code></pre><p><code>OAUTH_CLIENT_ID</code> 和 <code>OAUTH_CLIENT_SECRET</code> 与我们早些时候创建的 MCP 服务器客户端相关联。</p><details class="mcp-en"><summary>英文对照</summary><p>\`OAUTH_CLIENT_ID\` and \`OAUTH_CLIENT_SECRET\` are associated with the MCP server client we created earlier.</p></details><p>除了执行 MCP 授权规范外，下面的服务器还通过Keycloak进行符号内置检查，以确保它从客户端收到的符号是有效的。 亦可进行基本记录，方便您判断任何问题。</p><details class="mcp-en"><summary>英文对照</summary><p>In addition to implementing the MCP authorization specification, the server below also does token introspection via Keycloak to make sure that the token it receives from the client is valid. It also implements basic logging to allow you to easily diagnose any issues.</p></details><p><em>typescript</em></p><pre><code>import &quot;dotenv/config&quot;;
import express from &quot;express&quot;;
import { randomUUID } from &quot;node:crypto&quot;;
import { McpServer } from &quot;@modelcontextprotocol/sdk/server/mcp.js&quot;;
import { StreamableHTTPServerTransport } from &quot;@modelcontextprotocol/sdk/server/streamableHttp.js&quot;;
import { isInitializeRequest } from &quot;@modelcontextprotocol/sdk/types.js&quot;;
import { z } from &quot;zod&quot;;
import cors from &quot;cors&quot;;
import {
  mcpAuthMetadataRouter,
  getOAuthProtectedResourceMetadataUrl,
} from &quot;@modelcontextprotocol/sdk/server/auth/router.js&quot;;
import { requireBearerAuth } from &quot;@modelcontextprotocol/sdk/server/auth/middleware/bearerAuth.js&quot;;
import { OAuthMetadata } from &quot;@modelcontextprotocol/sdk/shared/auth.js&quot;;
import { checkResourceAllowed } from &quot;@modelcontextprotocol/sdk/shared/auth-utils.js&quot;;
const CONFIG = {
  host: process.env.HOST || &quot;localhost&quot;,
  port: Number(process.env.PORT) || 3000,
  auth: {
    host: process.env.AUTH_HOST || process.env.HOST || &quot;localhost&quot;,
    port: Number(process.env.AUTH_PORT) || 8080,
    realm: process.env.AUTH_REALM || &quot;master&quot;,
    clientId: process.env.OAUTH_CLIENT_ID || &quot;mcp-server&quot;,
    clientSecret: process.env.OAUTH_CLIENT_SECRET || &quot;&quot;,
  },
};

function createOAuthUrls() {
  const authBaseUrl = new URL(
    \`http://\${CONFIG.auth.host}:\${CONFIG.auth.port}/realms/\${CONFIG.auth.realm}/\`,
  );
  return {
    issuer: authBaseUrl.toString(),
    introspection_endpoint: new URL(
      &quot;protocol/openid-connect/token/introspect&quot;,
      authBaseUrl,
    ).toString(),
    authorization_endpoint: new URL(
      &quot;protocol/openid-connect/auth&quot;,
      authBaseUrl,
    ).toString(),
    token_endpoint: new URL(
      &quot;protocol/openid-connect/token&quot;,
      authBaseUrl,
    ).toString(),
  };
}

function createRequestLogger() {
  return (req: any, res: any, next: any) =&gt; {
    const start = Date.now();
    res.on(&quot;finish&quot;, () =&gt; {
      const ms = Date.now() - start;
      console.log(
        \`\${req.method} \${req.originalUrl} -&gt; \${res.statusCode} \${ms}ms\`,
      );
    });
    next();
  };
}

const app = express();

app.use(
  express.json({
    verify: (req: any, _res, buf) =&gt; {
      req.rawBody = buf?.toString() ?? &quot;&quot;;
    },
  }),
);

app.use(
  cors({
    origin: &quot;*&quot;,
    exposedHeaders: [&quot;Mcp-Session-Id&quot;],
  }),
);

app.use(createRequestLogger());

const mcpServerUrl = new URL(\`http://\${CONFIG.host}:\${CONFIG.port}\`);
const oauthUrls = createOAuthUrls();

const oauthMetadata: OAuthMetadata = {
  ...oauthUrls,
  response_types_supported: [&quot;code&quot;],
};

const tokenVerifier = {
  verifyAccessToken: async (token: string) =&gt; {
    const endpoint = oauthMetadata.introspection_endpoint;

    if (!endpoint) {
      console.error(&quot;[auth] no introspection endpoint in metadata&quot;);
      throw new Error(&quot;No token verification endpoint available in metadata&quot;);
    }

    const params = new URLSearchParams({
      token: token,
      client_id: CONFIG.auth.clientId,
    });

    if (CONFIG.auth.clientSecret) {
      params.set(&quot;client_secret&quot;, CONFIG.auth.clientSecret);
    }

    let response: Response;
    try {
      response = await fetch(endpoint, {
        method: &quot;POST&quot;,
        headers: {
          &quot;Content-Type&quot;: &quot;application/x-www-form-urlencoded&quot;,
        },
        body: params.toString(),
      });
    } catch (e) {
      console.error(&quot;[auth] introspection fetch threw&quot;, e);
      throw e;
    }

    if (!response.ok) {
      const txt = await response.text();
      console.error(&quot;[auth] introspection non-OK&quot;, { status: response.status });

      try {
        const obj = JSON.parse(txt);
        console.log(JSON.stringify(obj, null, 2));
      } catch {
        console.error(txt);
      }
      throw new Error(\`Invalid or expired token: \${txt}\`);
    }

    let data: any;
    try {
      data = await response.json();
    } catch (e) {
      const txt = await response.text();
      console.error(&quot;[auth] failed to parse introspection JSON&quot;, {
        error: String(e),
        body: txt,
      });
      throw e;
    }

    if (data.active === false) {
      throw new Error(&quot;Inactive token&quot;);
    }

    if (!data.aud) {
      throw new Error(&quot;Resource indicator (aud) missing&quot;);
    }

    const audiences: string[] = Array.isArray(data.aud) ? data.aud : [data.aud];
    const allowed = audiences.some((a) =&gt;
      checkResourceAllowed({
        requestedResource: a,
        configuredResource: mcpServerUrl,
      }),
    );
    if (!allowed) {
      throw new Error(
        \`None of the provided audiences are allowed. Expected \${mcpServerUrl}, got: \${audiences.join(&quot;, &quot;)}\`,
      );
    }

    return {
      token,
      clientId: data.client_id,
      scopes: data.scope ? data.scope.split(&quot; &quot;) : [],
      expiresAt: data.exp,
    };
  },
};
app.use(
  mcpAuthMetadataRouter({
    oauthMetadata,
    resourceServerUrl: mcpServerUrl,
    scopesSupported: [&quot;mcp:tools&quot;],
    resourceName: &quot;MCP Demo Server&quot;,
  }),
);

const authMiddleware = requireBearerAuth({
  verifier: tokenVerifier,
  requiredScopes: [],
  resourceMetadataUrl: getOAuthProtectedResourceMetadataUrl(mcpServerUrl),
});

const transports: { [sessionId: string]: StreamableHTTPServerTransport } = {};

function createMcpServer() {
  const server = new McpServer({
    name: &quot;example-server&quot;,
    version: &quot;1.0.0&quot;,
  });

  server.registerTool(
    &quot;add&quot;,
    {
      title: &quot;Addition Tool&quot;,
      description: &quot;Add two numbers together&quot;,
      inputSchema: {
        a: z.number().describe(&quot;First number to add&quot;),
        b: z.number().describe(&quot;Second number to add&quot;),
      },
    },
    async ({ a, b }) =&gt; ({
      content: [{ type: &quot;text&quot;, text: \`\${a} + \${b} = \${a + b}\` }],
    }),
  );

  server.registerTool(
    &quot;multiply&quot;,
    {
      title: &quot;Multiplication Tool&quot;,
      description: &quot;Multiply two numbers together&quot;,
      inputSchema: {
        x: z.number().describe(&quot;First number to multiply&quot;),
        y: z.number().describe(&quot;Second number to multiply&quot;),
      },
    },
    async ({ x, y }) =&gt; ({
      content: [{ type: &quot;text&quot;, text: \`\${x} × \${y} = \${x * y}\` }],
    }),
  );

  return server;
}

const mcpPostHandler = async (req: express.Request, res: express.Response) =&gt; {
  const sessionId = req.headers[&quot;mcp-session-id&quot;] as string | undefined;
  let transport: StreamableHTTPServerTransport;

  if (sessionId &amp;&amp; transports[sessionId]) {
    transport = transports[sessionId];
  } else if (!sessionId &amp;&amp; isInitializeRequest(req.body)) {
    transport = new StreamableHTTPServerTransport({
      sessionIdGenerator: () =&gt; randomUUID(),
      onsessioninitialized: (sessionId) =&gt; {
        transports[sessionId] = transport;
      },
    });

    transport.onclose = () =&gt; {
      if (transport.sessionId) {
        delete transports[transport.sessionId];
      }
    };

    const server = createMcpServer();
    await server.connect(transport);
  } else {
    res.status(400).json({
      jsonrpc: &quot;2.0&quot;,
      error: {
        code: -32000,
        message: &quot;Bad Request: No valid session ID provided&quot;,
      },
      id: null,
    });
    return;
  }

  await transport.handleRequest(req, res, req.body);
};

const handleSessionRequest = async (
  req: express.Request,
  res: express.Response,
) =&gt; {
  const sessionId = req.headers[&quot;mcp-session-id&quot;] as string | undefined;
  if (!sessionId || !transports[sessionId]) {
    res.status(400).send(&quot;Invalid or missing session ID&quot;);
    return;
  }

  const transport = transports[sessionId];
  await transport.handleRequest(req, res);
};

app.post(&quot;/&quot;, authMiddleware, mcpPostHandler);
app.get(&quot;/&quot;, authMiddleware, handleSessionRequest);
app.delete(&quot;/&quot;, authMiddleware, handleSessionRequest);

app.listen(CONFIG.port, CONFIG.host, () =&gt; {
  console.log(\`🚀 MCP Server running on \${mcpServerUrl.origin}\`);
  console.log(\`📡 MCP endpoint available at \${mcpServerUrl.origin}\`);
  console.log(
    \`🔐 OAuth metadata available at \${getOAuthProtectedResourceMetadataUrl(mcpServerUrl)}\`,
  );
});</code></pre><p>启动服务器后，可通过提供 MCP 服务端点，将它添加到 Visual Studio Code 等 MCP 客户端中。</p><details class="mcp-en"><summary>英文对照</summary><p>When you run the server, you can add it to your MCP client, such as Visual Studio Code, by providing the MCP server endpoint.</p></details><p>关于 TypeScript 中实施 MCP 服务器的更多细节，参见 TypeScript SDK文档。</p><p><a href="https://github.com/modelcontextprotocol/typescript-sdk" target="_blank" rel="noreferrer">TypeScript SDK documentation</a></p><details class="mcp-en"><summary>英文对照</summary><p>For more details about implementing MCP servers in TypeScript, refer to the TypeScript SDK documentation.</p></details><h4 id="python" tabindex="-1">Python <a class="header-anchor" href="#python" aria-label="Permalink to &quot;Python&quot;">​</a></h4><p>在样本库中可以看到完整的 Python 项目。</p><p><a href="https://github.com/modelcontextprotocol/python-sdk/tree/main/examples/servers/simple-auth" target="_blank" rel="noreferrer">sample repository</a></p><details class="mcp-en"><summary>英文对照</summary><p>You can see the complete Python project in the sample repository.</p></details><p>为了简化授权交互，在 Python 情景中，我们依赖 FastMCP . 围绕授权的许多公约，如端点和符号验证逻辑，在语言上是一致的，但有些提供了将它们纳入生产设想的更简单的方法。</p><p><a href="https://gofastmcp.com/getting-started/welcome" target="_blank" rel="noreferrer">FastMCP</a></p><details class="mcp-en"><summary>英文对照</summary><p>To simplify our authorization interaction, in Python scenarios we rely on FastMCP. Many of the conventions around authorization, like the endpoints and token validation logic, are consistent across languages, but some offer simpler ways of integrating them in production scenarios.</p></details><p>在写入实际服务器之前，我们需要在 <code>config.py</code> 中设置配置——内容完全基于您的本地服务器设置：</p><details class="mcp-en"><summary>英文对照</summary><p>Prior to writing the actual server, we need to set up our configuration in \`config.py\` - the contents are entirely based on your local server setup:</p></details><p><em>python</em></p><pre><code>&quot;&quot;&quot;Configuration settings for the MCP auth server.&quot;&quot;&quot;

import os
from typing import Optional


class Config:
    &quot;&quot;&quot;Configuration class that loads from environment variables with sensible defaults.&quot;&quot;&quot;

    # Server settings
    HOST: str = os.getenv(&quot;HOST&quot;, &quot;localhost&quot;)
    PORT: int = int(os.getenv(&quot;PORT&quot;, &quot;3000&quot;))

    # Auth server settings
    AUTH_HOST: str = os.getenv(&quot;AUTH_HOST&quot;, &quot;localhost&quot;)
    AUTH_PORT: int = int(os.getenv(&quot;AUTH_PORT&quot;, &quot;8080&quot;))
    AUTH_REALM: str = os.getenv(&quot;AUTH_REALM&quot;, &quot;master&quot;)

    # OAuth client settings
    OAUTH_CLIENT_ID: str = os.getenv(&quot;OAUTH_CLIENT_ID&quot;, &quot;mcp-server&quot;)
    OAUTH_CLIENT_SECRET: str = os.getenv(&quot;OAUTH_CLIENT_SECRET&quot;, &quot;UO3rmozkFFkXr0QxPTkzZ0LMXDidIikB&quot;)

    # Server settings
    MCP_SCOPE: str = os.getenv(&quot;MCP_SCOPE&quot;, &quot;mcp:tools&quot;)
    OAUTH_STRICT: bool = os.getenv(&quot;OAUTH_STRICT&quot;, &quot;false&quot;).lower() in (&quot;true&quot;, &quot;1&quot;, &quot;yes&quot;)
    TRANSPORT: str = os.getenv(&quot;TRANSPORT&quot;, &quot;streamable-http&quot;)

    @property
    def server_url(self) -&gt; str:
        &quot;&quot;&quot;Build the server URL.&quot;&quot;&quot;
        return f&quot;http://{self.HOST}:{self.PORT}&quot;

    @property
    def auth_base_url(self) -&gt; str:
        &quot;&quot;&quot;Build the auth server base URL.&quot;&quot;&quot;
        return f&quot;http://{self.AUTH_HOST}:{self.AUTH_PORT}/realms/{self.AUTH_REALM}/&quot;

    def validate(self) -&gt; None:
        &quot;&quot;&quot;Validate configuration.&quot;&quot;&quot;
        if self.TRANSPORT not in [&quot;sse&quot;, &quot;streamable-http&quot;]:
            raise ValueError(f&quot;Invalid transport: {self.TRANSPORT}. Must be &#39;sse&#39; or &#39;streamable-http&#39;&quot;)


# Global configuration instance
config = Config()</code></pre><p>服务器的操作如下：</p><details class="mcp-en"><summary>英文对照</summary><p>The server implementation is as follows:</p></details><p><em>python</em></p><pre><code>import datetime
import logging
from typing import Any

from pydantic import AnyHttpUrl

from mcp.server.auth.settings import AuthSettings
from mcp.server.fastmcp.server import FastMCP

from .config import config
from .token_verifier import IntrospectionTokenVerifier

logger = logging.getLogger(__name__)


def create_oauth_urls() -&gt; dict[str, str]:
    &quot;&quot;&quot;Create OAuth URLs based on configuration (Keycloak-style).&quot;&quot;&quot;
    from urllib.parse import urljoin

    auth_base_url = config.auth_base_url

    return {
        &quot;issuer&quot;: auth_base_url,
        &quot;introspection_endpoint&quot;: urljoin(auth_base_url, &quot;protocol/openid-connect/token/introspect&quot;),
        &quot;authorization_endpoint&quot;: urljoin(auth_base_url, &quot;protocol/openid-connect/auth&quot;),
        &quot;token_endpoint&quot;: urljoin(auth_base_url, &quot;protocol/openid-connect/token&quot;),
    }


def create_server() -&gt; FastMCP:
    &quot;&quot;&quot;Create and configure the FastMCP server.&quot;&quot;&quot;

    config.validate()

    oauth_urls = create_oauth_urls()

    token_verifier = IntrospectionTokenVerifier(
        introspection_endpoint=oauth_urls[&quot;introspection_endpoint&quot;],
        server_url=config.server_url,
        client_id=config.OAUTH_CLIENT_ID,
        client_secret=config.OAUTH_CLIENT_SECRET,
    )

    app = FastMCP(
        name=&quot;MCP Resource Server&quot;,
        instructions=&quot;Resource Server that validates tokens via Authorization Server introspection&quot;,
        host=config.HOST,
        port=config.PORT,
        debug=True,
        streamable_http_path=&quot;/&quot;,
        token_verifier=token_verifier,
        auth=AuthSettings(
            issuer_url=AnyHttpUrl(oauth_urls[&quot;issuer&quot;]),
            required_scopes=[config.MCP_SCOPE],
            resource_server_url=AnyHttpUrl(config.server_url),
        ),
    )

    @app.tool()
    async def add_numbers(a: float, b: float) -&gt; dict[str, Any]:
        &quot;&quot;&quot;
        Add two numbers together.
        This tool demonstrates basic arithmetic operations with OAuth authentication.

        Args:
            a: The first number to add
            b: The second number to add
        &quot;&quot;&quot;
        result = a + b
        return {
            &quot;operation&quot;: &quot;addition&quot;,
            &quot;operand_a&quot;: a,
            &quot;operand_b&quot;: b,
            &quot;result&quot;: result,
            &quot;timestamp&quot;: datetime.datetime.now().isoformat()
        }

    @app.tool()
    async def multiply_numbers(x: float, y: float) -&gt; dict[str, Any]:
        &quot;&quot;&quot;
        Multiply two numbers together.
        This tool demonstrates basic arithmetic operations with OAuth authentication.

        Args:
            x: The first number to multiply
            y: The second number to multiply
        &quot;&quot;&quot;
        result = x * y
        return {
            &quot;operation&quot;: &quot;multiplication&quot;,
            &quot;operand_x&quot;: x,
            &quot;operand_y&quot;: y,
            &quot;result&quot;: result,
            &quot;timestamp&quot;: datetime.datetime.now().isoformat()
        }

    return app


def main() -&gt; int:
    &quot;&quot;&quot;
    Run the MCP Resource Server.

    This server:
    - Provides RFC 9728 Protected Resource Metadata
    - Validates tokens via Authorization Server introspection
    - Serves MCP tools requiring authentication

    Configuration is loaded from config.py and environment variables.
    &quot;&quot;&quot;
    logging.basicConfig(level=logging.INFO)

    try:
        config.validate()
        oauth_urls = create_oauth_urls()

    except ValueError as e:
        logger.error(&quot;Configuration error: %s&quot;, e)
        return 1

    try:
        mcp_server = create_server()

        logger.info(&quot;Starting MCP Server on %s:%s&quot;, config.HOST, config.PORT)
        logger.info(&quot;Authorization Server: %s&quot;, oauth_urls[&quot;issuer&quot;])
        logger.info(&quot;Transport: %s&quot;, config.TRANSPORT)

        mcp_server.run(transport=config.TRANSPORT)
        return 0

    except Exception:
        logger.exception(&quot;Server error&quot;)
        return 1


if __name__ == &quot;__main__&quot;:
    exit(main())</code></pre><p>最后，符号验证逻辑完全委托给 <code>token_verifier.py</code> ，确保我们能使用Keycloak内检终点来验证任何证书文物的有效性。</p><details class="mcp-en"><summary>英文对照</summary><p>Lastly, the token verification logic is delegated entirely to \`token_verifier.py\`, ensuring that we can use the Keycloak introspection endpoint to verify the validity of any credential artifacts</p></details><p><em>python</em></p><pre><code>&quot;&quot;&quot;Token verifier implementation using OAuth 2.0 Token Introspection (RFC 7662).&quot;&quot;&quot;

import logging
from typing import Any

from mcp.server.auth.provider import AccessToken, TokenVerifier
from mcp.shared.auth_utils import check_resource_allowed, resource_url_from_server_url

logger = logging.getLogger(__name__)


class IntrospectionTokenVerifier(TokenVerifier):
    &quot;&quot;&quot;Token verifier that uses OAuth 2.0 Token Introspection (RFC 7662).
    &quot;&quot;&quot;

    def __init__(
        self,
        introspection_endpoint: str,
        server_url: str,
        client_id: str,
        client_secret: str,
    ):
        self.introspection_endpoint = introspection_endpoint
        self.server_url = server_url
        self.client_id = client_id
        self.client_secret = client_secret
        self.resource_url = resource_url_from_server_url(server_url)

    async def verify_token(self, token: str) -&gt; AccessToken | None:
        &quot;&quot;&quot;Verify token via introspection endpoint.&quot;&quot;&quot;
        import httpx

        if not self.introspection_endpoint.startswith((&quot;https://&quot;, &quot;http://localhost&quot;, &quot;http://127.0.0.1&quot;)):
            return None

        timeout = httpx.Timeout(10.0, connect=5.0)
        limits = httpx.Limits(max_connections=10, max_keepalive_connections=5)

        async with httpx.AsyncClient(
            timeout=timeout,
            limits=limits,
            verify=True,
        ) as client:
            try:
                form_data = {
                    &quot;token&quot;: token,
                    &quot;client_id&quot;: self.client_id,
                    &quot;client_secret&quot;: self.client_secret,
                }
                headers = {&quot;Content-Type&quot;: &quot;application/x-www-form-urlencoded&quot;}

                response = await client.post(
                    self.introspection_endpoint,
                    data=form_data,
                    headers=headers,
                )

                if response.status_code != 200:
                    return None

                data = response.json()
                if not data.get(&quot;active&quot;, False):
                    return None

                if not self._validate_resource(data):
                    return None

                return AccessToken(
                    token=token,
                    client_id=data.get(&quot;client_id&quot;, &quot;unknown&quot;),
                    scopes=data.get(&quot;scope&quot;, &quot;&quot;).split() if data.get(&quot;scope&quot;) else [],
                    expires_at=data.get(&quot;exp&quot;),
                    resource=data.get(&quot;aud&quot;),  # Include resource in token
                )

            except Exception as e:
                return None

    def _validate_resource(self, token_data: dict[str, Any]) -&gt; bool:
        &quot;&quot;&quot;Validate token was issued for this resource server.

        Rules:
        - Reject if &#39;aud&#39; missing.
        - Accept if any audience entry matches the derived resource URL.
        - Supports string or list forms per JWT spec.
        &quot;&quot;&quot;
        if not self.server_url or not self.resource_url:
            return False

        aud: list[str] | str | None = token_data.get(&quot;aud&quot;)
        if isinstance(aud, list):
            return any(self._is_valid_resource(a) for a in aud)
        if isinstance(aud, str):
            return self._is_valid_resource(aud)
        return False

    def _is_valid_resource(self, resource: str) -&gt; bool:
        &quot;&quot;&quot;Check if the given resource matches our server.&quot;&quot;&quot;
        return check_resource_allowed(self.resource_url, resource)</code></pre><p>详见 Python SDK文档。</p><p><a href="https://github.com/modelcontextprotocol/python-sdk" target="_blank" rel="noreferrer">Python SDK documentation</a></p><details class="mcp-en"><summary>英文对照</summary><p>For more details, see the Python SDK documentation.</p></details><h4 id="c" tabindex="-1">C# <a class="header-anchor" href="#c" aria-label="Permalink to &quot;C\\#&quot;">​</a></h4><p>您可以在样本库中看到完整的C#项目。</p><p><a href="https://github.com/localden/min-cs-mcp-auth" target="_blank" rel="noreferrer">sample repository</a></p><details class="mcp-en"><summary>英文对照</summary><p>You can see the complete C# project in the sample repository.</p></details><p>要在您的 MCP 服务器中使用 MCP C# SDK设置授权，可以依靠标准的ASP.NET Core构建器模式。 与其使用Keycloak提供的内置端点，不如使用内置的ASP.NET核心能力进行符号验证。</p><details class="mcp-en"><summary>英文对照</summary><p>To set up authorization in your MCP server using the MCP C# SDK, you can lean on the standard ASP.NET Core builder pattern. Instead of using the introspection endpoint provided by Keycloak, we will use built-in ASP.NET Core capabilities for token validation.</p></details><p><em>csharp</em></p><pre><code>using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using ModelContextProtocol.AspNetCore.Authentication;
using ProtectedMcpServer.Tools;
using System.Security.Claims;

var builder = WebApplication.CreateBuilder(args);

var serverUrl = &quot;http://localhost:3000/&quot;;
var authorizationServerUrl = &quot;http://localhost:8080/realms/master/&quot;;

builder.Services.AddAuthentication(options =&gt;
{
    options.DefaultChallengeScheme = McpAuthenticationDefaults.AuthenticationScheme;
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =&gt;
{
    options.Authority = authorizationServerUrl;
    var normalizedServerAudience = serverUrl.TrimEnd(&#39;/&#39;);
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidIssuer = authorizationServerUrl,
        ValidAudiences = new[] { normalizedServerAudience, serverUrl },
        AudienceValidator = (audiences, securityToken, validationParameters) =&gt;
        {
            if (audiences == null) return false;
            foreach (var aud in audiences)
            {
                if (string.Equals(aud.TrimEnd(&#39;/&#39;), normalizedServerAudience, StringComparison.OrdinalIgnoreCase))
                {
                    return true;
                }
            }
            return false;
        }
    };

    options.RequireHttpsMetadata = false; // Set to true in production

    options.Events = new JwtBearerEvents
    {
        OnTokenValidated = context =&gt;
        {
            var name = context.Principal?.Identity?.Name ?? &quot;unknown&quot;;
            var email = context.Principal?.FindFirstValue(&quot;preferred_username&quot;) ?? &quot;unknown&quot;;
            Console.WriteLine($&quot;Token validated for: {name} ({email})&quot;);
            return Task.CompletedTask;
        },
        OnAuthenticationFailed = context =&gt;
        {
            Console.WriteLine($&quot;Authentication failed: {context.Exception.Message}&quot;);
            return Task.CompletedTask;
        },
    };
})
.AddMcp(options =&gt;
{
    options.ResourceMetadata = new()
    {
        Resource = new Uri(serverUrl),
        ResourceDocumentation = new Uri(&quot;https://docs.example.com/api/math&quot;),
        AuthorizationServers = { new Uri(authorizationServerUrl) },
        ScopesSupported = [&quot;mcp:tools&quot;]
    };
});

builder.Services.AddAuthorization();

builder.Services.AddHttpContextAccessor();
builder.Services.AddMcpServer()
    .WithTools&lt;MathTools&gt;()
    .WithHttpTransport();

var app = builder.Build();

app.UseAuthentication();
app.UseAuthorization();

app.MapMcp().RequireAuthorization();

Console.WriteLine($&quot;Starting MCP server with authorization at {serverUrl}&quot;);
Console.WriteLine($&quot;Using Keycloak server at {authorizationServerUrl}&quot;);
Console.WriteLine($&quot;Protected Resource Metadata URL: {serverUrl}.well-known/oauth-protected-resource&quot;);
Console.WriteLine(&quot;Exposed Math tools: Add, Multiply&quot;);
Console.WriteLine(&quot;Press Ctrl+C to stop the server&quot;);

app.Run(serverUrl);</code></pre><p>更多详情请参见C# SDK文档。</p><p><a href="https://github.com/modelcontextprotocol/csharp-sdk" target="_blank" rel="noreferrer">C# SDK documentation</a></p><details class="mcp-en"><summary>英文对照</summary><p>For more details, see the C# SDK documentation.</p></details><h2 id="测试-mcp-服务器" tabindex="-1">测试 MCP 服务器 <a class="header-anchor" href="#测试-mcp-服务器" aria-label="Permalink to &quot;测试 MCP 服务器&quot;">​</a></h2><p>为了测试目的，我们将使用Visual Studio代码，但任何支持 MCP 的客户端和新的授权规范都将符合。</p><p><a href="https://code.visualstudio.com" target="_blank" rel="noreferrer">Visual Studio Code</a></p><details class="mcp-en"><summary>英文对照</summary><p>For testing purposes, we will be using Visual Studio Code, but any client that supports MCP and the new authorization specification will fit.</p></details><p>按&lt;kbd&gt;Cmd&lt;/kbd&gt;+&lt;kbd&gt;Shift&lt;/kbd&gt;+&lt;kbd&gt;P&lt;/kbd&gt;并选择 MCP :添加服务器。. 选择 HTTP 并输入 <code>http://localhost:3000</code> . 给服务器一个在Visual Studio代码内使用的独特名称。 <code>mcp.json</code> 这样的条目你现在应该看到：</p><details class="mcp-en"><summary>英文对照</summary><p>Press &lt;kbd&gt;Cmd&lt;/kbd&gt; + &lt;kbd&gt;Shift&lt;/kbd&gt; + &lt;kbd&gt;P&lt;/kbd&gt; and select MCP: Add server.... Select HTTP and enter \`http://localhost:3000\`. Give the server a unique name to be used inside Visual Studio Code. In \`mcp.json\` you should now see an entry like this:</p></details><p><em>json</em></p><pre><code>&quot;my-mcp-server-18676652&quot;: {
  &quot;url&quot;: &quot;http://localhost:3000&quot;,
  &quot;type&quot;: &quot;http&quot;
}</code></pre><p>连接时，将带您到浏览器，在那里，您将被提示同意Visual Studio代码，并可以访问 <code>mcp:tools</code> 范围。</p><details class="mcp-en"><summary>英文对照</summary><p>On connection, you will be taken to the browser, where you will be prompted to consent to Visual Studio Code having access to the \`mcp:tools\` scope.</p></details><p><img src="`+s+'" alt="示意图"></p><p>同意后，您将会看到服务器条目上方所列工具 <code>mcp.json</code> 。</p><details class="mcp-en"><summary>英文对照</summary><p>After consenting, you will see the tools listed right above the server entry in `mcp.json`.</p></details><p><img src="'+i+'" alt="示意图"></p><p>您可以在聊天视图中以 <code>#</code> 签名帮助下，引用单个工具。</p><details class="mcp-en"><summary>英文对照</summary><p>You will be able to invoke individual tools with the help of the `#` sign in the chat view.</p></details><p><img src="'+u+'" alt="示意图"></p><h2 id="常见的陷阱和如何避免它们" tabindex="-1">常见的陷阱和如何避免它们 <a class="header-anchor" href="#常见的陷阱和如何避免它们" aria-label="Permalink to &quot;常见的陷阱和如何避免它们&quot;">​</a></h2><p>综合安全指导，包括攻击媒介、减缓战略以及执行最佳做法，确保通过安全最佳做法加以解读。 下文列举了几个关键问题。</p><p><a href="/LearnAgent/mcp/zh/docs/2025-06-18/tutorials/security/security_best_practices.html">安全最佳实践</a></p><details class="mcp-en"><summary>英文对照</summary><p>For comprehensive security guidance, including attack vectors, mitigation strategies, and implementation best practices, make sure to read through Security Best Practices. A few key issues are called out below.</p></details><p>-不要自己执行符号验证或授权逻辑。 使用现成的，经过充分测试的，安全的图书馆来进行像象征性的验证或授权决定之类的事情。 做一切从头到尾，意味着你更有可能不正确地执行一些事情，除非你是一个安全专家。</p><details class="mcp-en"><summary>英文对照</summary><p>- Do not implement token validation or authorization logic by yourself. Use off-the-shelf, well-tested, and secure libraries for things like token validation or authorization decisions. Doing everything from scratch means that you&#39;re more likely to implement things incorrectly unless you are a security expert.</p></details><ul><li>使用短寿命的进入符。 根据使用的授权服务器，此设置可能适合自定义。 我们建议不要使用长寿的代币——如果恶意演员偷盗，他们就能维持更长的接触时间。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Use short-lived access tokens. Depending on the authorization server used, this setting might be customizable. We recommend to not use long-lived tokens - if a malicious actor steals them, they will be able to maintain their access for longer periods.</p></details><ul><li>总是验证器号。 只是因为你的服务器收到一个令牌，并不意味着令牌是有效的，或它是为了你的服务器。 总是验证您的 MCP 服务器从客户端得到的匹配所需限制的功能。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Always validate tokens. Just because your server received a token does not mean that the token is valid or that it&#39;s meant for your server. Always verify that what your MCP server is getting from the client matches the required constraints.</p></details><ul><li>将信物存放在安全加密的存储室里 在某些情况下，可能需要缓存服务器侧的符号。 如果情况如此，请确保存储有正确的访问控制，并且不能轻易被进入您的服务器的恶意方从中过滤出来。 您还应执行强力缓存拆迁政策，以确保您的 MCP 服务器不会重新使用过期或无效的代币。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Store tokens in secure, encrypted storage. In certain scenarios, you might need to cache tokens server-side. If that is the case, ensure that the storage has the right access controls and cannot be easily exfiltrated by malicious parties with access to your server. You should also implement robust cache eviction policies to ensure that your MCP server is not re-using expired or otherwise invalid tokens.</p></details><ul><li>生产中执行HTTPS。 开发期间除了 <code>localhost</code> 之外，不要接受符号或将回调重定向于普通HTTP上。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Enforce HTTPS in production. Do not accept tokens or redirect callbacks over plain HTTP except for `localhost` during development.</p></details><ul><li>最小的镜片。 别用所有瞄准镜 在可能情况下将每个工具或能力分成一个接入，并验证资源服务器上每个路由/工具所需的范围。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Least-privilege scopes. Don&#39;t use catch‑all scopes. Split access per tool or capability where possible and verify required scopes per route/tool on the resource server.</p></details><p>-别查证 永远不要日志 <code>Authorization</code> 请求头，信使，代码，或秘密。 刷新查询字符串和请求头。 结构化日志中重排敏感字段。</p><details class="mcp-en"><summary>英文对照</summary><p>- Don&#39;t log credentials. Never log `Authorization` headers, tokens, codes, or secrets. Scrub query strings and headers. Redact sensitive fields in structured logs.</p></details><ul><li>单独的应用软件对资源服务器证书。 切勿重复您的 MCP 服务器的客户端机密，用于终端用户流。 把所有的秘密都藏在适当的秘密管理者，而不是源头控制。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Separate app vs. resource server credentials. Don&#39;t reuse your MCP server&#39;s client secret for end‑user flows. Store all secrets in a proper secret manager, not in source control.</p></details><ul><li>返回适当的挑战。 401年，包括 <code>WWW-Authenticate</code> 与 <code>Bearer</code> , <code>realm</code> ，以及 <code>resource_metadata</code> ，这样客户端就可以发现如何认证。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Return proper challenges. On 401, include `WWW-Authenticate` with `Bearer`, `realm`, and `resource_metadata` so clients can discover how to authenticate.</p></details><ul><li>DCR(动态客户注册)控制。 如果启用，请了解贵组织特有的制约因素，例如信任的东道主，需要进行审核和审计登记。 未认证的 DCR 意味着任何人都可以在您的授权服务器上注册任何客户端。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- DCR (Dynamic Client Registration) controls. If enabled, be aware of constraints specific to your organization, such as trusted hosts, required vetting, and audited registrations. Unauthenticated DCR means that anyone can register any client with your authorization server.</p></details><ul><li>多重租户/真人混杂。 仅限发行方/租户，除非明确为多租户。 即使由同一授权服务器签名，也拒绝其它域的令牌。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Multi‑tenant/realm mix-ups. Pin to a single issuer/tenant unless explicitly multi‑tenant. Reject tokens from other realms even if signed by the same authorization server.</p></details><ul><li>滥用观众/资源指标。 不要配置或接受通用的受众(如 <code>api</code> )或无关的资源。 需要受众/资源来匹配您配置的服务器。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Audience/resource indicator misuse. Don&#39;t configure or accept generic audiences (like `api`) or unrelated resources. Require the audience/resource to match your configured server.</p></details><ul><li>错误的细节泄漏。 将通用消息返回客户端，但登录内部相关ID的详细原因，以协助排除故障而不暴露内部。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Error detail leakage. Return generic messages to clients, but log detailed reasons with correlation IDs internally to aid troubleshooting without exposing internals.</p></details><p>-会话标识器加固。 将 <code>Mcp-Session-Id</code> 视为不可信输入;从不将授权与其绑定。 重生于认证更改并验证生命周期服务器% side。</p><details class="mcp-en"><summary>英文对照</summary><p>- Session identifier hardening. Treat `Mcp-Session-Id` as untrusted input; never tie authorization to it. Regenerate on auth changes and validate lifecycle server‑side.</p></details><h2 id="相关标准和文件" tabindex="-1">相关标准和文件 <a class="header-anchor" href="#相关标准和文件" aria-label="Permalink to &quot;相关标准和文件&quot;">​</a></h2><p>MCP 授权基于这些既定标准：</p><details class="mcp-en"><summary>英文对照</summary><p>MCP authorization builds on these well-established standards:</p></details><ul><li>OAuth 2.1 :核心授权框架</li></ul><p><a href="https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-13" target="_blank" rel="noreferrer">OAuth 2.1</a></p><details class="mcp-en"><summary>英文对照</summary><p>- OAuth 2.1: The core authorization framework</p></details><ul><li>RFC 8414 :授权服务器元数据发现</li></ul><p><a href="https://datatracker.ietf.org/doc/html/rfc8414" target="_blank" rel="noreferrer">RFC 8414</a></p><details class="mcp-en"><summary>英文对照</summary><p>- RFC 8414: Authorization Server Metadata discovery</p></details><ul><li>RFC 7591 :动态客户注册</li></ul><p><a href="https://datatracker.ietf.org/doc/html/rfc7591" target="_blank" rel="noreferrer">RFC 7591</a></p><details class="mcp-en"><summary>英文对照</summary><p>- RFC 7591: Dynamic Client Registration</p></details><ul><li>RFC 9728 :保护资源元数据</li></ul><p><a href="https://datatracker.ietf.org/doc/html/rfc9728" target="_blank" rel="noreferrer">RFC 9728</a></p><details class="mcp-en"><summary>英文对照</summary><p>- RFC 9728: Protected Resource Metadata</p></details><ul><li>RFC 8707 :资源指标</li></ul><p><a href="https://datatracker.ietf.org/doc/html/rfc8707" target="_blank" rel="noreferrer">RFC 8707</a></p><details class="mcp-en"><summary>英文对照</summary><p>- RFC 8707: Resource Indicators</p></details><p>详情请见：</p><details class="mcp-en"><summary>英文对照</summary><p>For additional details, refer to:</p></details><ul><li>授权规范</li></ul><p><a href="/LearnAgent/mcp/zh/specification/2025-06-18/basic/authorization.html">授权</a></p><details class="mcp-en"><summary>英文对照</summary><p>- Authorization Specification</p></details><ul><li>安全最佳做法</li></ul><p><a href="/LearnAgent/mcp/zh/docs/2025-06-18/tutorials/security/security_best_practices.html">安全最佳实践</a></p><details class="mcp-en"><summary>英文对照</summary><p>- Security Best Practices</p></details><ul><li>可用 MCP SDKs</li></ul><p><a href="/LearnAgent/mcp/zh/docs/2025-06-18/sdk.html">官方 SDK</a></p><details class="mcp-en"><summary>英文对照</summary><p>- Available MCP SDKs</p></details><p>了解这些标准将有助于正确执行授权，并在出现问题时解决问题。</p><details class="mcp-en"><summary>英文对照</summary><p>Understanding these standards will help you implement authorization correctly and troubleshoot issues when they arise.</p></details><hr><p><a href="/LearnAgent/mcp/official.html">返回官方文档中文译本目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 专题</a></p>',319)])])}const C=l(m,[["render",h]]);export{_ as __pageData,C as default};
