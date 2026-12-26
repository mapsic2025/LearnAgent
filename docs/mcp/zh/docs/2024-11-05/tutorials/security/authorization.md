---
title: "理解 MCP 授权"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 理解 MCP 授权

[译文目录](/mcp/official)　/　2024-11-05 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2024-11-05/tutorials/security/authorization.mdx)

> Understanding Authorization in MCP
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

学习如何执行安全授权 MCP 服务器使用 OAuth 2.1 保护敏感资源和操作

<details class="mcp-en"><summary>英文对照</summary><p>Learn how to implement secure authorization for MCP servers using OAuth 2.1 to protect sensitive resources and operations</p></details>

模型上下文协议 ( MCP )中的授权保证了对 MCP 服务器暴露的敏感资源和操作的获取。 如果您的 MCP 服务器处理用户数据或行政动作，授权只确保允许用户访问其端点。

<details class="mcp-en"><summary>英文对照</summary><p>Authorization in the Model Context Protocol (MCP) secures access to sensitive resources and operations exposed by MCP servers. If your MCP server handles user data or administrative actions, authorization ensures only permitted users can access its endpoints.</p></details>

MCP 使用标准化的授权流在 MCP 客户端和 MCP 服务器之间建立信任。 其设计并不注重于一个特定的授权或身份系统，而是遵循为 OAuth 2.1 所概述的公约。 详情见授权说明。

[OAuth 2.1](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-13) · [授权](/mcp/zh/specification/2025-03-26/basic/authorization)

<details class="mcp-en"><summary>英文对照</summary><p>MCP uses standardized authorization flows to build trust between MCP clients and MCP servers. Its design doesn't focus on one specific authorization or identity system, but rather follows the conventions outlined for OAuth 2.1. For detailed information, see the Authorization specification.</p></details>

## 你什么时候使用授权?

虽然 MCP 服务器的授权是可选的，但强烈建议在以下情况下：

<details class="mcp-en"><summary>英文对照</summary><p>While authorization for MCP servers is optional, it is strongly recommended when:</p></details>

-您的服务器访问用户特定数据( 电子邮件、 文档、 数据库)

<details class="mcp-en"><summary>英文对照</summary><p>- Your server accesses user-specific data (emails, documents, databases)</p></details>

-你需要审计谁做了哪些行动

<details class="mcp-en"><summary>英文对照</summary><p>- You need to audit who performed which actions</p></details>

-您的服务器允许访问需要用户同意的其API

<details class="mcp-en"><summary>英文对照</summary><p>- Your server grants access to its APIs that require user consent</p></details>

-你为企业环境而建严格进入控制

<details class="mcp-en"><summary>英文对照</summary><p>- You're building for enterprise environments with strict access controls</p></details>

-您想要执行每个用户的费率限制或使用跟踪

<details class="mcp-en"><summary>英文对照</summary><p>- You want to implement rate limiting or usage tracking per user</p></details>

**提示**

本地 MCP 服务器的授权

<details class="mcp-en"><summary>英文对照</summary><p>Authorization for Local MCP Servers</p></details>

对于 MCP 使用 STDIO 传输的服务器，您可以使用直接嵌入 MCP 服务器的第三方库提供的基于环境的证书或证书。 由于一个STDIO型的服务器运行于本地 MCP ，在获取用户证书时，它可以访问一系列灵活的选项，这些用户证书可能或可能不依赖于浏览器内认证和授权流。

[传输协议](/mcp/zh/specification/2024-11-05/basic/transports)

<details class="mcp-en"><summary>英文对照</summary><p>For MCP servers using the STDIO transport, you can use environment-based credentials or credentials provided by third-party libraries embedded directly in the MCP server instead. Because a STDIO-built MCP server runs locally, it has access to a range of flexible options when it comes to acquiring user credentials that may or may not rely on in-browser authentication and authorization flows.</p></details>

OAuth 流量反过来是针对基于HTTP的传输而设计的，其中 MCP 服务器是远程托管的，客户端使用 OAuth 来确定用户被授权访问所说的远程服务器。

<details class="mcp-en"><summary>英文对照</summary><p>OAuth flows, in turn, are designed for HTTP-based transports where the MCP server is remotely-hosted and the client uses OAuth to establish that a user is authorized to access said remote server.</p></details>

## 授权流程：一步一步

让我们来看看当客户端想要连接到您的受保护的 MCP 服务器时会发生什么：

<details class="mcp-en"><summary>英文对照</summary><p>Let's walk through what happens when a client wants to connect to your protected MCP server:</p></details>

#### 初握手势

当您的 MCP 客户端首次尝试连接时，您的服务器会用一个 `401 Unauthorized` 回复，并告诉客户端在哪里找到授权信息，在保护资源元数据(PRM)文档中捕获到。 文档由 MCP 服务器托管，遵循可预测的路径模式，并在 `WWW-Authenticate` 页眉内的 `resource_metadata` 参数中提供给客户端。

[参考链接](https://datatracker.ietf.org/doc/html/rfc9728)

<details class="mcp-en"><summary>英文对照</summary><p>When your MCP client first tries to connect, your server responds with a &#96;401 Unauthorized&#96; and tells the client where to find authorization information, captured in a Protected Resource Metadata (PRM) document. The document is hosted by the MCP server, follows a predictable path pattern, and is provided to the client in the &#96;resource_metadata&#96; parameter within the &#96;WWW-Authenticate&#96; header.</p></details>

*http*

<pre v-pre><code>HTTP/1.1 401 Unauthorized&#10;WWW-Authenticate: Bearer realm="mcp",&#10;  resource_metadata="https://your-server.com/.well-known/oauth-protected-resource"</code></pre>

这告诉客户端，需要授权的 MCP 服务器，以及在哪里获得必要的信息以启动授权流。

<details class="mcp-en"><summary>英文对照</summary><p>This tells the client that authorization is required for the MCP server and where to get the necessary information to kickstart the authorization flow.</p></details>

#### 保护资源元数据发现

使用URI指向PRM文档，客户端会获取元数据来了解授权服务器，支持范围，以及其它资源信息。 数据一般被封装在JSON blob中，类似于下面的blob.

<details class="mcp-en"><summary>英文对照</summary><p>With the URI pointer to the PRM document, the client will fetch the metadata to learn about the authorization server, supported scopes, and other resource information. The data is typically encapsulated in a JSON blob, similar to the one below.</p></details>

*json*

<pre v-pre><code>{&#10;  "resource": "https://your-server.com/mcp",&#10;  "authorization_servers": ["https://auth.your-server.com"],&#10;  "scopes_supported": ["mcp:tools", "mcp:resources"]&#10;}</code></pre>

在 RFC 9728 第3.2节中可以看到一个更全面的例子。

[RFC 9728 Section 3.2](https://datatracker.ietf.org/doc/html/rfc9728#name-protected-resource-metadata-r)

<details class="mcp-en"><summary>英文对照</summary><p>You can see a more comprehensive example in RFC 9728 Section 3.2.</p></details>

#### 授权服务器发现

接下来，客户端通过获取其元数据来发现授权服务器所能做的。 如果PRM文档列出多个授权服务器，客户端可以决定使用哪个。

<details class="mcp-en"><summary>英文对照</summary><p>Next, the client discovers what the authorization server can do by fetching its metadata. If the PRM document lists more than one authorization server, the client can decide which one to use.</p></details>

选择授权服务器后，客户端将构建一个标准元数据 URI，并向 OpenID Connect (OIDC) 发现或 OAuth 2.0 Auth 服务器元数据端点发布请求(取决于授权服务器支持)，并检索另一组元数据属性 让它知道完成授权流程所需的终点。

[参考链接](https://openid.net/specs/openid-connect-discovery-1_0.html) · [OAuth 2.0 Auth Server Metadata](https://datatracker.ietf.org/doc/html/rfc8414)

<details class="mcp-en"><summary>英文对照</summary><p>With an authorization server selected, the client will then construct a standard metadata URI and issue a request to the OpenID Connect (OIDC) Discovery or OAuth 2.0 Auth Server Metadata endpoints (depending on authorization server support) and retrieve another set of metadata properties that will allow it to know the endpoints it needs to complete the authorization flow.</p></details>

*json*

<pre v-pre><code>{&#10;  "issuer": "https://auth.your-server.com",&#10;  "authorization_endpoint": "https://auth.your-server.com/authorize",&#10;  "token_endpoint": "https://auth.your-server.com/token",&#10;  "registration_endpoint": "https://auth.your-server.com/register"&#10;}</code></pre>

#### 客户端注册

由于所有的元数据都无法通过，客户端现在需要确保它注册在授权服务器上。 此一法可有二义。

<details class="mcp-en"><summary>英文对照</summary><p>With all the metadata out of the way, the client now needs to make sure that it's registered with the authorization server. This can be done in two ways.</p></details>

首先，客户端可以使用给定的授权服务器进行预先注册，在这种情况下，可以拥有它用来完成授权流的嵌入式客户端注册信息。

<details class="mcp-en"><summary>英文对照</summary><p>First, the client can be pre-registered with a given authorization server, in which case it can have embedded client registration information that it uses to complete the authorization flow.</p></details>

或者，客户端可以使用动态客户端注册(DCR)在授权服务器中动态注册自己。 后一种情景要求授权服务器支持DCR. 如果授权服务器确实支持 DCR，客户端会向 `registration_endpoint` 发送请求，并附带其信息：

<details class="mcp-en"><summary>英文对照</summary><p>Alternatively, the client can use Dynamic Client Registration (DCR) to dynamically register itself with the authorization server. The latter scenario requires the authorization server to support DCR. If the authorization server does support DCR, the client will send a request to the &#96;registration_endpoint&#96; with its information:</p></details>

*json*

<pre v-pre><code>{&#10;  "client_name": "My MCP Client",&#10;  "redirect_uris": ["http://localhost:3000/callback"],&#10;  "grant_types": ["authorization_code", "refresh_token"],&#10;  "response_types": ["code"]&#10;}</code></pre>

如果注册成功，授权服务器将返回带有客户注册信息的 JSON blob。

<details class="mcp-en"><summary>英文对照</summary><p>If the registration succeeds, the authorization server will return a JSON blob with client registration information.</p></details>

**提示**

无 DCR 或预先注册

<details class="mcp-en"><summary>英文对照</summary><p>No DCR or Pre-Registration</p></details>

如果一个 MCP 客户端连接到一个 MCP 服务器，而该服务器不使用支持DCR的授权服务器，且客户端没有预先注册到上述的授权服务器，则客户端开发者有责任为最终用户提供人工输入客户端信息的支付能力。

<details class="mcp-en"><summary>英文对照</summary><p>In case an MCP client connects to an MCP server that doesn't use an authorization server that supports DCR and the client is not pre-registered with said authorization server, it's the responsibility of the client developer to provide an affordance for the end-user to enter client information manually.</p></details>

#### 用户授权

客户端现在需要打开浏览器到 `/authorize` 端点，用户可以登录并授予所需的权限。 授权服务器会重新定向回客户端，并带有客户端交换符号的授权码：

<details class="mcp-en"><summary>英文对照</summary><p>The client will now need to open a browser to the &#96;/authorize&#96; endpoint, where the user can log in and grant the required permissions. The authorization server will then redirect back to the client with an authorization code that the client exchanges for tokens:</p></details>

*json*

<pre v-pre><code>{&#10;  "access_token": "eyJhbGciOiJSUzI1NiIs...",&#10;  "refresh_token": "def502...",&#10;  "token_type": "Bearer",&#10;  "expires_in": 3600&#10;}</code></pre>

访问符是客户端用来认证请求给 MCP 服务器的功能。 这一步骤遵循了标准 OAuth 2.1 的授权码与PCE公约。

[参考链接](https://oauth.net/2/grant-types/authorization-code/)

<details class="mcp-en"><summary>英文对照</summary><p>The access token is what the client will use to authenticate requests to the MCP server. This step follows standard OAuth 2.1 authorization code with PKCE conventions.</p></details>

#### 正在提出认证请求

最后，客户端可以通过 `Authorization` 请求头携带访问令牌，向你的 MCP 服务器发起请求。

<details class="mcp-en"><summary>英文对照</summary><p>Finally, the client can make requests to your MCP server using the access token embedded in the &#96;Authorization&#96; header:</p></details>

*http*

<pre v-pre><code>GET /mcp HTTP/1.1&#10;Host: your-server.com&#10;Authorization: Bearer eyJhbGciOiJSUzI1NiIs...</code></pre>

MCP 服务器需要验证该符，如果该符是有效的，并拥有所需的权限，则处理请求。

<details class="mcp-en"><summary>英文对照</summary><p>The MCP server will need to validate the token and process the request if the token is valid and has the required permissions.</p></details>

## 执行实例

为了从实际实施开始，我们将使用一个在Docker容器内托管的Keycloak授权服务器。 Keycloak是一个开源授权服务器，可以方便地在当地部署，用于测试和实验。

[Keycloak](https://www.keycloak.org/)

<details class="mcp-en"><summary>英文对照</summary><p>To get started with a practical implementation, we will use a Keycloak authorization server hosted in a Docker container. Keycloak is an open-source authorization server that can be easily deployed locally for testing and experimentation.</p></details>

确保您下载并安装 Docker 桌面。 我们需要它来部署 Keycloak在我们的开发机器上。

[Docker Desktop](https://www.docker.com/products/docker-desktop/)

<details class="mcp-en"><summary>英文对照</summary><p>Make sure that you download and install Docker Desktop. We will need it to deploy Keycloak on our development machine.</p></details>

### Keycloak 设置

从您的终端应用程序中运行以下命令以启动 Keycloak 容器：

<details class="mcp-en"><summary>英文对照</summary><p>From your terminal application, run the following command to start the Keycloak container:</p></details>

*bash*

<pre v-pre><code>docker run -p 127.0.0.1:8080:8080 -e KC_BOOTSTRAP_ADMIN_USERNAME=admin -e KC_BOOTSTRAP_ADMIN_PASSWORD=admin quay.io/keycloak/keycloak start-dev</code></pre>

此命令将本地拉 Keycloak 容器图像，并拖动基本配置。 它将在端口运行 `8080` ，并有一个有 `admin` 密码的 `admin` 用户。

<details class="mcp-en"><summary>英文对照</summary><p>This command will pull the Keycloak container image locally and bootstrap the basic configuration. It will run on port &#96;8080&#96; and have an &#96;admin&#96; user with &#96;admin&#96; password.</p></details>

**警告**

不用于生产

<details class="mcp-en"><summary>英文对照</summary><p>Not for Production</p></details>

以上配置可能适合测试和实验;然而，你不应该在生产中使用。 参考配置 Keycloak 制作指南，以了解如何在需要可靠性、安全和高可用性的情况下部署授权服务器的更多细节。

[参考链接](https://www.keycloak.org/server/configuration-production)

<details class="mcp-en"><summary>英文对照</summary><p>The configuration above may be suitable for testing and experimentation; however, you should never use it in production. Refer to the Configuring Keycloak for production guide for additional details on how to deploy the authorization server for scenarios that require reliability, security, and high availability.</p></details>

您可以从浏览器访问 Keycloak 授权服务器 `http://localhost:8080` 。

<details class="mcp-en"><summary>英文对照</summary><p>You will be able to access the Keycloak authorization server from your browser at &#96;http://localhost:8080&#96;.</p></details>

![示意图](/mcp-images/tutorial-authorization/keycloak-browser.png)

在使用默认配置运行时，Keycloak已经支持了我们需要的许多能力 MCP 服务器，包括动态客户端注册。 您可以通过查看 OIDC 配置来检查此功能，可用时间为：

<details class="mcp-en"><summary>英文对照</summary><p>When running with the default configuration, Keycloak will already support many of the capabilities that we need for MCP servers, including Dynamic Client Registration. You can check this by looking at the OIDC configuration, available at:</p></details>

*http*

<pre v-pre><code>http://localhost:8080/realms/master/.well-known/openid-configuration</code></pre>

我们还需要建立Keycloak，以支持我们的范围，并允许我们的东道主(本地机器)动态地注册客户，因为默认政策限制了匿名动态客户注册。

<details class="mcp-en"><summary>英文对照</summary><p>We will also need to set up Keycloak to support our scopes and allow our host (local machine) to dynamically register clients, as the default policies restrict anonymous dynamic client registration.</p></details>

前往Keycloak仪表板中的客户范围，并创建一个新的 `mcp:tools` 范围。 我们将利用这个来访问我们 MCP 服务器上的所有工具。

<details class="mcp-en"><summary>英文对照</summary><p>Go to Client scopes in the Keycloak dashboard and create a new &#96;mcp:tools&#96; scope. We will use this to access all of the tools on our MCP server.</p></details>

![示意图](/mcp-images/tutorial-authorization/keycloak-scopes.png)

创建范围后，请确保您指定它的类型为默认，并在符号范围切换中翻转了“ 包含”，因为此是用于符号验证。

<details class="mcp-en"><summary>英文对照</summary><p>After creating the scope, make sure that you assign its type to Default and have flipped the Include in token scope switch, as this will be needed for token validation.</p></details>

现在，我们还要为我们发行的Keycloak的纪念品安排一个观众。 观众对配置很重要，因为它将预定目的地直接嵌入已发行的访问符中。 这有助于您的 MCP 服务器验证它得到的符号其实是用于它的，而不是一些其他的API. 这是避免象征性通过假想的关键。

<details class="mcp-en"><summary>英文对照</summary><p>Let's now also set up an audience for our Keycloak-issued tokens. An audience is important to configure because it embeds the intended destination directly into the issued access token. This helps your MCP server to verify that the token it got was actually meant for it rather than some other API. This is key to help avoid token passthrough scenarios.</p></details>

要做到这一点，请打开您的客户端范围 `mcp:tools` 并点击 Mappers，然后配置一个新的映射器。 选择观众。

<details class="mcp-en"><summary>英文对照</summary><p>To do this, open your &#96;mcp:tools&#96; client scope and click on Mappers, followed by Configure a new mapper. Select Audience.</p></details>

![示意图](/mcp-images/tutorial-authorization/scope-add-audience.gif)

用于名称，使用 `audience-config` . 添加包含自定义的观众的值，设置为 `http://localhost:3000` 。 这将是我们的测试服务器的URI.

<details class="mcp-en"><summary>英文对照</summary><p>For Name, use &#96;audience-config&#96;. Add a value for Included Custom Audience, set to &#96;http://localhost:3000&#96;. This will be the URI of our test server.</p></details>

**警告**

不用于生产

<details class="mcp-en"><summary>英文对照</summary><p>Not for Production</p></details>

以上观众配置是用于测试的。 对于制作设想方案，需要额外的设置和配置，以确保受众对已发行的代币受到适当的限制。 具体而言，受众需要基于客户端传递的资源参数，而不是固定值。

<details class="mcp-en"><summary>英文对照</summary><p>The audience configuration above is meant for testing. For production scenarios, additional set-up and configuration will be required to ensure that audiences are properly constrained for issued tokens. Specifically, the audience needs to be based on the resource parameter passed from the client, not a fixed value.</p></details>

现在，导航到客户端，然后客户端注册，然后托管主机。 禁用客户端 URIs 必需匹配设置，并添加您正在测试的主机。 您可以通过运行 Linux 或 macOS 上的 `ifconfig` 命令，或者在 Windows 上的 `ipconfig` 获得当前主机IP. 您可以通过查看键盘日志来查看您需要添加的IP地址，以表示一条看起来像 `Failed to verify remote host : 192.168.215.1` 的行。 请检查date=中的日期值 (帮助) IP地址与您的主机相关。 这可能是一个桥梁网络根据你的插座设置。

<details class="mcp-en"><summary>英文对照</summary><p>Now, navigate to Clients, then Client registration, and then Trusted Hosts. Disable the Client URIs Must Match setting and add the hosts from which you're testing. You can get your current host IP by running the &#96;ifconfig&#96; command on Linux or macOS, or &#96;ipconfig&#96; on Windows. You can see the IP address you need to add by looking at the keycloak logs for a line that looks like &#96;Failed to verify remote host : 192.168.215.1&#96;. Check that the IP address is associated with your host. This may be for a bridge network depending on your docker setup.</p></details>

![示意图](/mcp-images/tutorial-authorization/keycloak-client.gif)

**警告**

获取主机

<details class="mcp-en"><summary>英文对照</summary><p>Getting the Host</p></details>

如果您正在从容器运行 Keycloak，您也可以在容器日志中看到终端的IP。

<details class="mcp-en"><summary>英文对照</summary><p>If you are running Keycloak from a container, you will also be able to see the host IP from the Terminal in the container logs.</p></details>

最后，我们需要注册一个新的客户端，我们可以与 MCP 服务器本身一起与Keycloak交谈，以进行像象征性的内向检查。 这样做：

[token introspection](https://oauth.net/2/token-introspection/)

<details class="mcp-en"><summary>英文对照</summary><p>Lastly, we need to register a new client that we can use with the MCP server itself to talk to Keycloak for things like token introspection. To do that:</p></details>

1. 转到客户端。

<details class="mcp-en"><summary>英文对照</summary><p>1. Go to Clients.</p></details>

1. 点击创建客户端。

<details class="mcp-en"><summary>英文对照</summary><p>1. Click Create client.</p></details>

1. 给您的客户端一个唯一的客户端ID，然后点击 Next。

<details class="mcp-en"><summary>英文对照</summary><p>1. Give your client a unique Client ID and click Next.</p></details>

1. 启用客户端认证并单击下一个。

<details class="mcp-en"><summary>英文对照</summary><p>1. Enable Client authentication and click Next.</p></details>

1. 点击保存。

<details class="mcp-en"><summary>英文对照</summary><p>1. Click Save.</p></details>

值得指出的是，象征性的回顾只是验证器号的现有方法之一。 也可以在独立图书馆的帮助下完成这项工作，这些图书馆是针对每种语言和平台的。

<details class="mcp-en"><summary>英文对照</summary><p>Worth noting that token introspection is just _one of_ the available approaches to validate tokens. This can also be done with the help of standalone libraries, specific to each language and platform.</p></details>

打开客户端细节后，前往Census并注意客户端机密。

<details class="mcp-en"><summary>英文对照</summary><p>When you open the client details, go to Credentials and take note of the Client Secret.</p></details>

![示意图](/mcp-images/tutorial-authorization/keycloak-client-auth.gif)

**警告**

处理机密

<details class="mcp-en"><summary>英文对照</summary><p>Handling Secrets</p></details>

绝不直接将客户资格嵌入到您的代码中。 我们建议使用环境变量或专门解决方案进行秘密存储。

<details class="mcp-en"><summary>英文对照</summary><p>Never embed client credentials directly in your code. We recommend using environment variables or specialized solutions for secret storage.</p></details>

配置了 Keycloak，每次授权流被触发，您的 MCP 服务器都会收到这样的一个符号：

<details class="mcp-en"><summary>英文对照</summary><p>With Keycloak configured, every time the authorization flow is triggered, your MCP server will receive a token like this:</p></details>

*text*

<pre v-pre><code>eyJhbGciOiJSUzI1NiIsInR5cCIgOiAiSldUIiwia2lkIiA6ICI1TjcxMGw1WW5MWk13WGZ1VlJKWGtCS3ZZMzZzb3JnRG5scmlyZ2tlTHlzIn0.eyJleHAiOjE3NTU1NDA4MTcsImlhdCI6MTc1NTU0MDc1NywiYXV0aF90aW1lIjoxNzU1NTM4ODg4LCJqdGkiOiJvbnJ0YWM6YjM0MDgwZmYtODQwNC02ODY3LTgxYmUtMTIzMWI1MDU5M2E4IiwiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDo4MDgwL3JlYWxtcy9tYXN0ZXIiLCJhdWQiOiJodHRwOi8vbG9jYWxob3N0OjMwMDAiLCJzdWIiOiIzM2VkNmM2Yi1jNmUwLTQ5MjgtYTE2MS1mMmY2OWM3YTAzYjkiLCJ0eXAiOiJCZWFyZXIiLCJhenAiOiI3OTc1YTViNi04YjU5LTRhODUtOWNiYS04ZmFlYmRhYjg5NzQiLCJzaWQiOiI4ZjdlYzI3Ni0zNThmLTRjY2MtYjMxMy1kYjA4MjkwZjM3NmYiLCJzY29wZSI6Im1jcDp0b29scyJ9.P5xCRtXORly0R0EXjyqRCUx-z3J4uAOWNAvYtLPXroykZuVCCJ-K1haiQSwbURqfsVOMbL7jiV-sD6miuPzI1tmKOkN_Yct0Vp-azvj7U5rEj7U6tvPfMkg2Uj_jrIX0KOskyU2pVvGZ-5BgqaSvwTEdsGu_V3_E0xDuSBq2uj_wmhqiyTFm5lJ1WkM3Hnxxx1_AAnTj7iOKMFZ4VCwMmk8hhSC7clnDauORc0sutxiJuYUZzxNiNPkmNeQtMCGqWdP1igcbWbrfnNXhJ6NswBOuRbh97_QraET3hl-CNmyS6C72Xc0aOwR_uJ7xVSBTD02OaQ1JA6kjCATz30kGYg</code></pre>

解码器，它会看起来像这样：

<details class="mcp-en"><summary>英文对照</summary><p>Decoded, it will look like this:</p></details>

*json*

<pre v-pre><code>{&#10;  "alg": "RS256",&#10;  "typ": "JWT",&#10;  "kid": "5N710l5YnLZMwXfuVRJXkBKvY36sorgDnlrirgkeLys"&#10;}.{&#10;  "exp": 1755540817,&#10;  "iat": 1755540757,&#10;  "auth_time": 1755538888,&#10;  "jti": "onrtac:b34080ff-8404-6867-81be-1231b50593a8",&#10;  "iss": "http://localhost:8080/realms/master",&#10;  "aud": "http://localhost:3000",&#10;  "sub": "33ed6c6b-c6e0-4928-a161-f2f69c7a03b9",&#10;  "typ": "Bearer",&#10;  "azp": "7975a5b6-8b59-4a85-9cba-8faebdab8974",&#10;  "sid": "8f7ec276-358f-4ccc-b313-db08290f376f",&#10;  "scope": "mcp:tools"&#10;}.[Signature]</code></pre>

**警告**

内置观众

<details class="mcp-en"><summary>英文对照</summary><p>Embedded Audience</p></details>

注意嵌入在符文中的 `aud` 权利主张——目前设定为测试服务器的URI MCP ，从我们之前配置的范围推断出来。 这对于我们实施以验证这一点将具有重要意义。

<details class="mcp-en"><summary>英文对照</summary><p>Notice the &#96;aud&#96; claim embedded in the token - it's currently set to be the URI of the test MCP server and it's inferred from the scope that we've previously configured. This will be important in our implementation to validate.</p></details>

### MCP 服务器设置

我们现在将建立我们的 MCP 服务器，使用本地运行的Keycloak授权服务器。 根据你编程语言偏好，可以使用其中之一支持 MCP SDKs.

[官方 SDK](/mcp/zh/docs/2024-11-05/sdk)

<details class="mcp-en"><summary>英文对照</summary><p>We will now set up our MCP server to use the locally-running Keycloak authorization server. Depending on your programming language preference, you can use one of the supported MCP SDKs.</p></details>

为了测试的目的，我们将创建一个极其简单的 MCP 服务器，它暴露出两个工具——一个用于添加，另一个用于乘法。 服务器需要授权才能访问这些设备。

<details class="mcp-en"><summary>英文对照</summary><p>For our testing purposes, we will create an extremely simple MCP server that exposes two tools - one for addition and another for multiplication. The server will require authorization to access these.</p></details>

#### TypeScript

在样本库中可以看到完整的 TypeScript 项目。

[sample repository](https://github.com/localden/min-ts-mcp-auth)

<details class="mcp-en"><summary>英文对照</summary><p>You can see the complete TypeScript project in the sample repository.</p></details>

在运行下面的代码之前，确保您有一个 `.env` 文件，其内容如下：

<details class="mcp-en"><summary>英文对照</summary><p>Prior to running the code below, ensure that you have a &#96;.env&#96; file with the following content:</p></details>

*env*

<pre v-pre><code># Server host/port&#10;HOST=localhost&#10;PORT=3000&#10;&#10;# Auth server location&#10;AUTH_HOST=localhost&#10;AUTH_PORT=8080&#10;AUTH_REALM=master&#10;&#10;# Keycloak OAuth client credentials&#10;OAUTH_CLIENT_ID=&lt;YOUR_SERVER_CLIENT_ID&gt;&#10;OAUTH_CLIENT_SECRET=&lt;YOUR_SERVER_CLIENT_SECRET&gt;</code></pre>

`OAUTH_CLIENT_ID` 和 `OAUTH_CLIENT_SECRET` 与我们早些时候创建的 MCP 服务器客户端相关联。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;OAUTH_CLIENT_ID&#96; and &#96;OAUTH_CLIENT_SECRET&#96; are associated with the MCP server client we created earlier.</p></details>

除了执行 MCP 授权规范外，下面的服务器还通过Keycloak进行符号内置检查，以确保它从客户端收到的符号是有效的。 亦可进行基本记录，方便您判断任何问题。

<details class="mcp-en"><summary>英文对照</summary><p>In addition to implementing the MCP authorization specification, the server below also does token introspection via Keycloak to make sure that the token it receives from the client is valid. It also implements basic logging to allow you to easily diagnose any issues.</p></details>

*typescript*

<pre v-pre><code>import "dotenv/config";&#10;import express from "express";&#10;import { randomUUID } from "node:crypto";&#10;import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";&#10;import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";&#10;import { isInitializeRequest } from "@modelcontextprotocol/sdk/types.js";&#10;import { z } from "zod";&#10;import cors from "cors";&#10;import {&#10;  mcpAuthMetadataRouter,&#10;  getOAuthProtectedResourceMetadataUrl,&#10;} from "@modelcontextprotocol/sdk/server/auth/router.js";&#10;import { requireBearerAuth } from "@modelcontextprotocol/sdk/server/auth/middleware/bearerAuth.js";&#10;import { OAuthMetadata } from "@modelcontextprotocol/sdk/shared/auth.js";&#10;import { checkResourceAllowed } from "@modelcontextprotocol/sdk/shared/auth-utils.js";&#10;const CONFIG = {&#10;  host: process.env.HOST || "localhost",&#10;  port: Number(process.env.PORT) || 3000,&#10;  auth: {&#10;    host: process.env.AUTH_HOST || process.env.HOST || "localhost",&#10;    port: Number(process.env.AUTH_PORT) || 8080,&#10;    realm: process.env.AUTH_REALM || "master",&#10;    clientId: process.env.OAUTH_CLIENT_ID || "mcp-server",&#10;    clientSecret: process.env.OAUTH_CLIENT_SECRET || "",&#10;  },&#10;};&#10;&#10;function createOAuthUrls() {&#10;  const authBaseUrl = new URL(&#10;    `http://${CONFIG.auth.host}:${CONFIG.auth.port}/realms/${CONFIG.auth.realm}/`,&#10;  );&#10;  return {&#10;    issuer: authBaseUrl.toString(),&#10;    introspection_endpoint: new URL(&#10;      "protocol/openid-connect/token/introspect",&#10;      authBaseUrl,&#10;    ).toString(),&#10;    authorization_endpoint: new URL(&#10;      "protocol/openid-connect/auth",&#10;      authBaseUrl,&#10;    ).toString(),&#10;    token_endpoint: new URL(&#10;      "protocol/openid-connect/token",&#10;      authBaseUrl,&#10;    ).toString(),&#10;  };&#10;}&#10;&#10;function createRequestLogger() {&#10;  return (req: any, res: any, next: any) =&gt; {&#10;    const start = Date.now();&#10;    res.on("finish", () =&gt; {&#10;      const ms = Date.now() - start;&#10;      console.log(&#10;        `${req.method} ${req.originalUrl} -&gt; ${res.statusCode} ${ms}ms`,&#10;      );&#10;    });&#10;    next();&#10;  };&#10;}&#10;&#10;const app = express();&#10;&#10;app.use(&#10;  express.json({&#10;    verify: (req: any, _res, buf) =&gt; {&#10;      req.rawBody = buf?.toString() ?? "";&#10;    },&#10;  }),&#10;);&#10;&#10;app.use(&#10;  cors({&#10;    origin: "*",&#10;    exposedHeaders: ["Mcp-Session-Id"],&#10;  }),&#10;);&#10;&#10;app.use(createRequestLogger());&#10;&#10;const mcpServerUrl = new URL(`http://${CONFIG.host}:${CONFIG.port}`);&#10;const oauthUrls = createOAuthUrls();&#10;&#10;const oauthMetadata: OAuthMetadata = {&#10;  ...oauthUrls,&#10;  response_types_supported: ["code"],&#10;};&#10;&#10;const tokenVerifier = {&#10;  verifyAccessToken: async (token: string) =&gt; {&#10;    const endpoint = oauthMetadata.introspection_endpoint;&#10;&#10;    if (!endpoint) {&#10;      console.error("[auth] no introspection endpoint in metadata");&#10;      throw new Error("No token verification endpoint available in metadata");&#10;    }&#10;&#10;    const params = new URLSearchParams({&#10;      token: token,&#10;      client_id: CONFIG.auth.clientId,&#10;    });&#10;&#10;    if (CONFIG.auth.clientSecret) {&#10;      params.set("client_secret", CONFIG.auth.clientSecret);&#10;    }&#10;&#10;    let response: Response;&#10;    try {&#10;      response = await fetch(endpoint, {&#10;        method: "POST",&#10;        headers: {&#10;          "Content-Type": "application/x-www-form-urlencoded",&#10;        },&#10;        body: params.toString(),&#10;      });&#10;    } catch (e) {&#10;      console.error("[auth] introspection fetch threw", e);&#10;      throw e;&#10;    }&#10;&#10;    if (!response.ok) {&#10;      const txt = await response.text();&#10;      console.error("[auth] introspection non-OK", { status: response.status });&#10;&#10;      try {&#10;        const obj = JSON.parse(txt);&#10;        console.log(JSON.stringify(obj, null, 2));&#10;      } catch {&#10;        console.error(txt);&#10;      }&#10;      throw new Error(`Invalid or expired token: ${txt}`);&#10;    }&#10;&#10;    let data: any;&#10;    try {&#10;      data = await response.json();&#10;    } catch (e) {&#10;      const txt = await response.text();&#10;      console.error("[auth] failed to parse introspection JSON", {&#10;        error: String(e),&#10;        body: txt,&#10;      });&#10;      throw e;&#10;    }&#10;&#10;    if (data.active === false) {&#10;      throw new Error("Inactive token");&#10;    }&#10;&#10;    if (!data.aud) {&#10;      throw new Error("Resource indicator (aud) missing");&#10;    }&#10;&#10;    const audiences: string[] = Array.isArray(data.aud) ? data.aud : [data.aud];&#10;    const allowed = audiences.some((a) =&gt;&#10;      checkResourceAllowed({&#10;        requestedResource: a,&#10;        configuredResource: mcpServerUrl,&#10;      }),&#10;    );&#10;    if (!allowed) {&#10;      throw new Error(&#10;        `None of the provided audiences are allowed. Expected ${mcpServerUrl}, got: ${audiences.join(", ")}`,&#10;      );&#10;    }&#10;&#10;    return {&#10;      token,&#10;      clientId: data.client_id,&#10;      scopes: data.scope ? data.scope.split(" ") : [],&#10;      expiresAt: data.exp,&#10;    };&#10;  },&#10;};&#10;app.use(&#10;  mcpAuthMetadataRouter({&#10;    oauthMetadata,&#10;    resourceServerUrl: mcpServerUrl,&#10;    scopesSupported: ["mcp:tools"],&#10;    resourceName: "MCP Demo Server",&#10;  }),&#10;);&#10;&#10;const authMiddleware = requireBearerAuth({&#10;  verifier: tokenVerifier,&#10;  requiredScopes: [],&#10;  resourceMetadataUrl: getOAuthProtectedResourceMetadataUrl(mcpServerUrl),&#10;});&#10;&#10;const transports: { [sessionId: string]: StreamableHTTPServerTransport } = {};&#10;&#10;function createMcpServer() {&#10;  const server = new McpServer({&#10;    name: "example-server",&#10;    version: "1.0.0",&#10;  });&#10;&#10;  server.registerTool(&#10;    "add",&#10;    {&#10;      title: "Addition Tool",&#10;      description: "Add two numbers together",&#10;      inputSchema: {&#10;        a: z.number().describe("First number to add"),&#10;        b: z.number().describe("Second number to add"),&#10;      },&#10;    },&#10;    async ({ a, b }) =&gt; ({&#10;      content: [{ type: "text", text: `${a} + ${b} = ${a + b}` }],&#10;    }),&#10;  );&#10;&#10;  server.registerTool(&#10;    "multiply",&#10;    {&#10;      title: "Multiplication Tool",&#10;      description: "Multiply two numbers together",&#10;      inputSchema: {&#10;        x: z.number().describe("First number to multiply"),&#10;        y: z.number().describe("Second number to multiply"),&#10;      },&#10;    },&#10;    async ({ x, y }) =&gt; ({&#10;      content: [{ type: "text", text: `${x} × ${y} = ${x * y}` }],&#10;    }),&#10;  );&#10;&#10;  return server;&#10;}&#10;&#10;const mcpPostHandler = async (req: express.Request, res: express.Response) =&gt; {&#10;  const sessionId = req.headers["mcp-session-id"] as string | undefined;&#10;  let transport: StreamableHTTPServerTransport;&#10;&#10;  if (sessionId &amp;&amp; transports[sessionId]) {&#10;    transport = transports[sessionId];&#10;  } else if (!sessionId &amp;&amp; isInitializeRequest(req.body)) {&#10;    transport = new StreamableHTTPServerTransport({&#10;      sessionIdGenerator: () =&gt; randomUUID(),&#10;      onsessioninitialized: (sessionId) =&gt; {&#10;        transports[sessionId] = transport;&#10;      },&#10;    });&#10;&#10;    transport.onclose = () =&gt; {&#10;      if (transport.sessionId) {&#10;        delete transports[transport.sessionId];&#10;      }&#10;    };&#10;&#10;    const server = createMcpServer();&#10;    await server.connect(transport);&#10;  } else {&#10;    res.status(400).json({&#10;      jsonrpc: "2.0",&#10;      error: {&#10;        code: -32000,&#10;        message: "Bad Request: No valid session ID provided",&#10;      },&#10;      id: null,&#10;    });&#10;    return;&#10;  }&#10;&#10;  await transport.handleRequest(req, res, req.body);&#10;};&#10;&#10;const handleSessionRequest = async (&#10;  req: express.Request,&#10;  res: express.Response,&#10;) =&gt; {&#10;  const sessionId = req.headers["mcp-session-id"] as string | undefined;&#10;  if (!sessionId || !transports[sessionId]) {&#10;    res.status(400).send("Invalid or missing session ID");&#10;    return;&#10;  }&#10;&#10;  const transport = transports[sessionId];&#10;  await transport.handleRequest(req, res);&#10;};&#10;&#10;app.post("/", authMiddleware, mcpPostHandler);&#10;app.get("/", authMiddleware, handleSessionRequest);&#10;app.delete("/", authMiddleware, handleSessionRequest);&#10;&#10;app.listen(CONFIG.port, CONFIG.host, () =&gt; {&#10;  console.log(`🚀 MCP Server running on ${mcpServerUrl.origin}`);&#10;  console.log(`📡 MCP endpoint available at ${mcpServerUrl.origin}`);&#10;  console.log(&#10;    `🔐 OAuth metadata available at ${getOAuthProtectedResourceMetadataUrl(mcpServerUrl)}`,&#10;  );&#10;});</code></pre>

启动服务器后，可通过提供 MCP 服务端点，将它添加到 Visual Studio Code 等 MCP 客户端中。

<details class="mcp-en"><summary>英文对照</summary><p>When you run the server, you can add it to your MCP client, such as Visual Studio Code, by providing the MCP server endpoint.</p></details>

关于 TypeScript 中实施 MCP 服务器的更多细节，参见 TypeScript SDK文档。

[TypeScript SDK documentation](https://github.com/modelcontextprotocol/typescript-sdk)

<details class="mcp-en"><summary>英文对照</summary><p>For more details about implementing MCP servers in TypeScript, refer to the TypeScript SDK documentation.</p></details>

#### Python

在样本库中可以看到完整的 Python 项目。

[sample repository](https://github.com/modelcontextprotocol/python-sdk/tree/main/examples/servers/simple-auth)

<details class="mcp-en"><summary>英文对照</summary><p>You can see the complete Python project in the sample repository.</p></details>

为了简化授权交互，在 Python 情景中，我们依赖 FastMCP . 围绕授权的许多公约，如端点和符号验证逻辑，在语言上是一致的，但有些提供了将它们纳入生产设想的更简单的方法。

[FastMCP](https://gofastmcp.com/getting-started/welcome)

<details class="mcp-en"><summary>英文对照</summary><p>To simplify our authorization interaction, in Python scenarios we rely on FastMCP. Many of the conventions around authorization, like the endpoints and token validation logic, are consistent across languages, but some offer simpler ways of integrating them in production scenarios.</p></details>

在写入实际服务器之前，我们需要在 `config.py` 中设置配置——内容完全基于您的本地服务器设置：

<details class="mcp-en"><summary>英文对照</summary><p>Prior to writing the actual server, we need to set up our configuration in &#96;config.py&#96; - the contents are entirely based on your local server setup:</p></details>

*python*

<pre v-pre><code>"""Configuration settings for the MCP auth server."""&#10;&#10;import os&#10;from typing import Optional&#10;&#10;&#10;class Config:&#10;    """Configuration class that loads from environment variables with sensible defaults."""&#10;&#10;    # Server settings&#10;    HOST: str = os.getenv("HOST", "localhost")&#10;    PORT: int = int(os.getenv("PORT", "3000"))&#10;&#10;    # Auth server settings&#10;    AUTH_HOST: str = os.getenv("AUTH_HOST", "localhost")&#10;    AUTH_PORT: int = int(os.getenv("AUTH_PORT", "8080"))&#10;    AUTH_REALM: str = os.getenv("AUTH_REALM", "master")&#10;&#10;    # OAuth client settings&#10;    OAUTH_CLIENT_ID: str = os.getenv("OAUTH_CLIENT_ID", "mcp-server")&#10;    OAUTH_CLIENT_SECRET: str = os.getenv("OAUTH_CLIENT_SECRET", "UO3rmozkFFkXr0QxPTkzZ0LMXDidIikB")&#10;&#10;    # Server settings&#10;    MCP_SCOPE: str = os.getenv("MCP_SCOPE", "mcp:tools")&#10;    OAUTH_STRICT: bool = os.getenv("OAUTH_STRICT", "false").lower() in ("true", "1", "yes")&#10;    TRANSPORT: str = os.getenv("TRANSPORT", "streamable-http")&#10;&#10;    @property&#10;    def server_url(self) -&gt; str:&#10;        """Build the server URL."""&#10;        return f"http://{self.HOST}:{self.PORT}"&#10;&#10;    @property&#10;    def auth_base_url(self) -&gt; str:&#10;        """Build the auth server base URL."""&#10;        return f"http://{self.AUTH_HOST}:{self.AUTH_PORT}/realms/{self.AUTH_REALM}/"&#10;&#10;    def validate(self) -&gt; None:&#10;        """Validate configuration."""&#10;        if self.TRANSPORT not in ["sse", "streamable-http"]:&#10;            raise ValueError(f"Invalid transport: {self.TRANSPORT}. Must be 'sse' or 'streamable-http'")&#10;&#10;&#10;# Global configuration instance&#10;config = Config()</code></pre>

服务器的操作如下：

<details class="mcp-en"><summary>英文对照</summary><p>The server implementation is as follows:</p></details>

*python*

<pre v-pre><code>import datetime&#10;import logging&#10;from typing import Any&#10;&#10;from pydantic import AnyHttpUrl&#10;&#10;from mcp.server.auth.settings import AuthSettings&#10;from mcp.server.fastmcp.server import FastMCP&#10;&#10;from .config import config&#10;from .token_verifier import IntrospectionTokenVerifier&#10;&#10;logger = logging.getLogger(__name__)&#10;&#10;&#10;def create_oauth_urls() -&gt; dict[str, str]:&#10;    """Create OAuth URLs based on configuration (Keycloak-style)."""&#10;    from urllib.parse import urljoin&#10;&#10;    auth_base_url = config.auth_base_url&#10;&#10;    return {&#10;        "issuer": auth_base_url,&#10;        "introspection_endpoint": urljoin(auth_base_url, "protocol/openid-connect/token/introspect"),&#10;        "authorization_endpoint": urljoin(auth_base_url, "protocol/openid-connect/auth"),&#10;        "token_endpoint": urljoin(auth_base_url, "protocol/openid-connect/token"),&#10;    }&#10;&#10;&#10;def create_server() -&gt; FastMCP:&#10;    """Create and configure the FastMCP server."""&#10;&#10;    config.validate()&#10;&#10;    oauth_urls = create_oauth_urls()&#10;&#10;    token_verifier = IntrospectionTokenVerifier(&#10;        introspection_endpoint=oauth_urls["introspection_endpoint"],&#10;        server_url=config.server_url,&#10;        client_id=config.OAUTH_CLIENT_ID,&#10;        client_secret=config.OAUTH_CLIENT_SECRET,&#10;    )&#10;&#10;    app = FastMCP(&#10;        name="MCP Resource Server",&#10;        instructions="Resource Server that validates tokens via Authorization Server introspection",&#10;        host=config.HOST,&#10;        port=config.PORT,&#10;        debug=True,&#10;        streamable_http_path="/",&#10;        token_verifier=token_verifier,&#10;        auth=AuthSettings(&#10;            issuer_url=AnyHttpUrl(oauth_urls["issuer"]),&#10;            required_scopes=[config.MCP_SCOPE],&#10;            resource_server_url=AnyHttpUrl(config.server_url),&#10;        ),&#10;    )&#10;&#10;    @app.tool()&#10;    async def add_numbers(a: float, b: float) -&gt; dict[str, Any]:&#10;        """&#10;        Add two numbers together.&#10;        This tool demonstrates basic arithmetic operations with OAuth authentication.&#10;&#10;        Args:&#10;            a: The first number to add&#10;            b: The second number to add&#10;        """&#10;        result = a + b&#10;        return {&#10;            "operation": "addition",&#10;            "operand_a": a,&#10;            "operand_b": b,&#10;            "result": result,&#10;            "timestamp": datetime.datetime.now().isoformat()&#10;        }&#10;&#10;    @app.tool()&#10;    async def multiply_numbers(x: float, y: float) -&gt; dict[str, Any]:&#10;        """&#10;        Multiply two numbers together.&#10;        This tool demonstrates basic arithmetic operations with OAuth authentication.&#10;&#10;        Args:&#10;            x: The first number to multiply&#10;            y: The second number to multiply&#10;        """&#10;        result = x * y&#10;        return {&#10;            "operation": "multiplication",&#10;            "operand_x": x,&#10;            "operand_y": y,&#10;            "result": result,&#10;            "timestamp": datetime.datetime.now().isoformat()&#10;        }&#10;&#10;    return app&#10;&#10;&#10;def main() -&gt; int:&#10;    """&#10;    Run the MCP Resource Server.&#10;&#10;    This server:&#10;    - Provides RFC 9728 Protected Resource Metadata&#10;    - Validates tokens via Authorization Server introspection&#10;    - Serves MCP tools requiring authentication&#10;&#10;    Configuration is loaded from config.py and environment variables.&#10;    """&#10;    logging.basicConfig(level=logging.INFO)&#10;&#10;    try:&#10;        config.validate()&#10;        oauth_urls = create_oauth_urls()&#10;&#10;    except ValueError as e:&#10;        logger.error("Configuration error: %s", e)&#10;        return 1&#10;&#10;    try:&#10;        mcp_server = create_server()&#10;&#10;        logger.info("Starting MCP Server on %s:%s", config.HOST, config.PORT)&#10;        logger.info("Authorization Server: %s", oauth_urls["issuer"])&#10;        logger.info("Transport: %s", config.TRANSPORT)&#10;&#10;        mcp_server.run(transport=config.TRANSPORT)&#10;        return 0&#10;&#10;    except Exception:&#10;        logger.exception("Server error")&#10;        return 1&#10;&#10;&#10;if __name__ == "__main__":&#10;    exit(main())</code></pre>

最后，符号验证逻辑完全委托给 `token_verifier.py` ，确保我们能使用Keycloak内检终点来验证任何证书文物的有效性。

<details class="mcp-en"><summary>英文对照</summary><p>Lastly, the token verification logic is delegated entirely to &#96;token_verifier.py&#96;, ensuring that we can use the Keycloak introspection endpoint to verify the validity of any credential artifacts</p></details>

*python*

<pre v-pre><code>"""Token verifier implementation using OAuth 2.0 Token Introspection (RFC 7662)."""&#10;&#10;import logging&#10;from typing import Any&#10;&#10;from mcp.server.auth.provider import AccessToken, TokenVerifier&#10;from mcp.shared.auth_utils import check_resource_allowed, resource_url_from_server_url&#10;&#10;logger = logging.getLogger(__name__)&#10;&#10;&#10;class IntrospectionTokenVerifier(TokenVerifier):&#10;    """Token verifier that uses OAuth 2.0 Token Introspection (RFC 7662).&#10;    """&#10;&#10;    def __init__(&#10;        self,&#10;        introspection_endpoint: str,&#10;        server_url: str,&#10;        client_id: str,&#10;        client_secret: str,&#10;    ):&#10;        self.introspection_endpoint = introspection_endpoint&#10;        self.server_url = server_url&#10;        self.client_id = client_id&#10;        self.client_secret = client_secret&#10;        self.resource_url = resource_url_from_server_url(server_url)&#10;&#10;    async def verify_token(self, token: str) -&gt; AccessToken | None:&#10;        """Verify token via introspection endpoint."""&#10;        import httpx&#10;&#10;        if not self.introspection_endpoint.startswith(("https://", "http://localhost", "http://127.0.0.1")):&#10;            return None&#10;&#10;        timeout = httpx.Timeout(10.0, connect=5.0)&#10;        limits = httpx.Limits(max_connections=10, max_keepalive_connections=5)&#10;&#10;        async with httpx.AsyncClient(&#10;            timeout=timeout,&#10;            limits=limits,&#10;            verify=True,&#10;        ) as client:&#10;            try:&#10;                form_data = {&#10;                    "token": token,&#10;                    "client_id": self.client_id,&#10;                    "client_secret": self.client_secret,&#10;                }&#10;                headers = {"Content-Type": "application/x-www-form-urlencoded"}&#10;&#10;                response = await client.post(&#10;                    self.introspection_endpoint,&#10;                    data=form_data,&#10;                    headers=headers,&#10;                )&#10;&#10;                if response.status_code != 200:&#10;                    return None&#10;&#10;                data = response.json()&#10;                if not data.get("active", False):&#10;                    return None&#10;&#10;                if not self._validate_resource(data):&#10;                    return None&#10;&#10;                return AccessToken(&#10;                    token=token,&#10;                    client_id=data.get("client_id", "unknown"),&#10;                    scopes=data.get("scope", "").split() if data.get("scope") else [],&#10;                    expires_at=data.get("exp"),&#10;                    resource=data.get("aud"),  # Include resource in token&#10;                )&#10;&#10;            except Exception as e:&#10;                return None&#10;&#10;    def _validate_resource(self, token_data: dict[str, Any]) -&gt; bool:&#10;        """Validate token was issued for this resource server.&#10;&#10;        Rules:&#10;        - Reject if 'aud' missing.&#10;        - Accept if any audience entry matches the derived resource URL.&#10;        - Supports string or list forms per JWT spec.&#10;        """&#10;        if not self.server_url or not self.resource_url:&#10;            return False&#10;&#10;        aud: list[str] | str | None = token_data.get("aud")&#10;        if isinstance(aud, list):&#10;            return any(self._is_valid_resource(a) for a in aud)&#10;        if isinstance(aud, str):&#10;            return self._is_valid_resource(aud)&#10;        return False&#10;&#10;    def _is_valid_resource(self, resource: str) -&gt; bool:&#10;        """Check if the given resource matches our server."""&#10;        return check_resource_allowed(self.resource_url, resource)</code></pre>

详见 Python SDK文档。

[Python SDK documentation](https://github.com/modelcontextprotocol/python-sdk)

<details class="mcp-en"><summary>英文对照</summary><p>For more details, see the Python SDK documentation.</p></details>

#### C\#

您可以在样本库中看到完整的C\#项目。

[sample repository](https://github.com/localden/min-cs-mcp-auth)

<details class="mcp-en"><summary>英文对照</summary><p>You can see the complete C# project in the sample repository.</p></details>

要在您的 MCP 服务器中使用 MCP C\# SDK设置授权，可以依靠标准的ASP.NET Core构建器模式。 与其使用Keycloak提供的内置端点，不如使用内置的ASP.NET核心能力进行符号验证。

<details class="mcp-en"><summary>英文对照</summary><p>To set up authorization in your MCP server using the MCP C# SDK, you can lean on the standard ASP.NET Core builder pattern. Instead of using the introspection endpoint provided by Keycloak, we will use built-in ASP.NET Core capabilities for token validation.</p></details>

*csharp*

<pre v-pre><code>using Microsoft.AspNetCore.Authentication.JwtBearer;&#10;using Microsoft.IdentityModel.Tokens;&#10;using ModelContextProtocol.AspNetCore.Authentication;&#10;using ProtectedMcpServer.Tools;&#10;using System.Security.Claims;&#10;&#10;var builder = WebApplication.CreateBuilder(args);&#10;&#10;var serverUrl = "http://localhost:3000/";&#10;var authorizationServerUrl = "http://localhost:8080/realms/master/";&#10;&#10;builder.Services.AddAuthentication(options =&gt;&#10;{&#10;    options.DefaultChallengeScheme = McpAuthenticationDefaults.AuthenticationScheme;&#10;    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;&#10;})&#10;.AddJwtBearer(options =&gt;&#10;{&#10;    options.Authority = authorizationServerUrl;&#10;    var normalizedServerAudience = serverUrl.TrimEnd('/');&#10;    options.TokenValidationParameters = new TokenValidationParameters&#10;    {&#10;        ValidIssuer = authorizationServerUrl,&#10;        ValidAudiences = new[] { normalizedServerAudience, serverUrl },&#10;        AudienceValidator = (audiences, securityToken, validationParameters) =&gt;&#10;        {&#10;            if (audiences == null) return false;&#10;            foreach (var aud in audiences)&#10;            {&#10;                if (string.Equals(aud.TrimEnd('/'), normalizedServerAudience, StringComparison.OrdinalIgnoreCase))&#10;                {&#10;                    return true;&#10;                }&#10;            }&#10;            return false;&#10;        }&#10;    };&#10;&#10;    options.RequireHttpsMetadata = false; // Set to true in production&#10;&#10;    options.Events = new JwtBearerEvents&#10;    {&#10;        OnTokenValidated = context =&gt;&#10;        {&#10;            var name = context.Principal?.Identity?.Name ?? "unknown";&#10;            var email = context.Principal?.FindFirstValue("preferred_username") ?? "unknown";&#10;            Console.WriteLine($"Token validated for: {name} ({email})");&#10;            return Task.CompletedTask;&#10;        },&#10;        OnAuthenticationFailed = context =&gt;&#10;        {&#10;            Console.WriteLine($"Authentication failed: {context.Exception.Message}");&#10;            return Task.CompletedTask;&#10;        },&#10;    };&#10;})&#10;.AddMcp(options =&gt;&#10;{&#10;    options.ResourceMetadata = new()&#10;    {&#10;        Resource = new Uri(serverUrl),&#10;        ResourceDocumentation = new Uri("https://docs.example.com/api/math"),&#10;        AuthorizationServers = { new Uri(authorizationServerUrl) },&#10;        ScopesSupported = ["mcp:tools"]&#10;    };&#10;});&#10;&#10;builder.Services.AddAuthorization();&#10;&#10;builder.Services.AddHttpContextAccessor();&#10;builder.Services.AddMcpServer()&#10;    .WithTools&lt;MathTools&gt;()&#10;    .WithHttpTransport();&#10;&#10;var app = builder.Build();&#10;&#10;app.UseAuthentication();&#10;app.UseAuthorization();&#10;&#10;app.MapMcp().RequireAuthorization();&#10;&#10;Console.WriteLine($"Starting MCP server with authorization at {serverUrl}");&#10;Console.WriteLine($"Using Keycloak server at {authorizationServerUrl}");&#10;Console.WriteLine($"Protected Resource Metadata URL: {serverUrl}.well-known/oauth-protected-resource");&#10;Console.WriteLine("Exposed Math tools: Add, Multiply");&#10;Console.WriteLine("Press Ctrl+C to stop the server");&#10;&#10;app.Run(serverUrl);</code></pre>

更多详情请参见C\# SDK文档。

[C\# SDK documentation](https://github.com/modelcontextprotocol/csharp-sdk)

<details class="mcp-en"><summary>英文对照</summary><p>For more details, see the C# SDK documentation.</p></details>

## 测试 MCP 服务器

为了测试目的，我们将使用Visual Studio代码，但任何支持 MCP 的客户端和新的授权规范都将符合。

[Visual Studio Code](https://code.visualstudio.com)

<details class="mcp-en"><summary>英文对照</summary><p>For testing purposes, we will be using Visual Studio Code, but any client that supports MCP and the new authorization specification will fit.</p></details>

按&lt;kbd&gt;Cmd&lt;/kbd&gt;+&lt;kbd&gt;Shift&lt;/kbd&gt;+&lt;kbd&gt;P&lt;/kbd&gt;并选择 MCP :添加服务器。. 选择 HTTP 并输入 `http://localhost:3000` . 给服务器一个在Visual Studio代码内使用的独特名称。 `mcp.json` 这样的条目你现在应该看到：

<details class="mcp-en"><summary>英文对照</summary><p>Press &lt;kbd&gt;Cmd&lt;/kbd&gt; + &lt;kbd&gt;Shift&lt;/kbd&gt; + &lt;kbd&gt;P&lt;/kbd&gt; and select MCP: Add server.... Select HTTP and enter &#96;http://localhost:3000&#96;. Give the server a unique name to be used inside Visual Studio Code. In &#96;mcp.json&#96; you should now see an entry like this:</p></details>

*json*

<pre v-pre><code>"my-mcp-server-18676652": {&#10;  "url": "http://localhost:3000",&#10;  "type": "http"&#10;}</code></pre>

连接时，将带您到浏览器，在那里，您将被提示同意Visual Studio代码，并可以访问 `mcp:tools` 范围。

<details class="mcp-en"><summary>英文对照</summary><p>On connection, you will be taken to the browser, where you will be prompted to consent to Visual Studio Code having access to the &#96;mcp:tools&#96; scope.</p></details>

![示意图](/mcp-images/tutorial-authorization/keycloak-vscode.png)

同意后，您将会看到服务器条目上方所列工具 `mcp.json` 。

<details class="mcp-en"><summary>英文对照</summary><p>After consenting, you will see the tools listed right above the server entry in &#96;mcp.json&#96;.</p></details>

![示意图](/mcp-images/tutorial-authorization/tools-vs-code.png)

您可以在聊天视图中以 `#` 签名帮助下，引用单个工具。

<details class="mcp-en"><summary>英文对照</summary><p>You will be able to invoke individual tools with the help of the &#96;#&#96; sign in the chat view.</p></details>

![示意图](/mcp-images/tutorial-authorization/tools-vs-code-invoke.png)

## 常见的陷阱和如何避免它们

综合安全指导，包括攻击媒介、减缓战略以及执行最佳做法，确保通过安全最佳做法加以解读。 下文列举了几个关键问题。

[安全最佳实践](/mcp/zh/docs/2024-11-05/tutorials/security/security_best_practices)

<details class="mcp-en"><summary>英文对照</summary><p>For comprehensive security guidance, including attack vectors, mitigation strategies, and implementation best practices, make sure to read through Security Best Practices. A few key issues are called out below.</p></details>

-不要自己执行符号验证或授权逻辑。 使用现成的，经过充分测试的，安全的图书馆来进行像象征性的验证或授权决定之类的事情。 做一切从头到尾，意味着你更有可能不正确地执行一些事情，除非你是一个安全专家。

<details class="mcp-en"><summary>英文对照</summary><p>- Do not implement token validation or authorization logic by yourself. Use off-the-shelf, well-tested, and secure libraries for things like token validation or authorization decisions. Doing everything from scratch means that you're more likely to implement things incorrectly unless you are a security expert.</p></details>

- 使用短寿命的进入符。 根据使用的授权服务器，此设置可能适合自定义。 我们建议不要使用长寿的代币——如果恶意演员偷盗，他们就能维持更长的接触时间。

<details class="mcp-en"><summary>英文对照</summary><p>- Use short-lived access tokens. Depending on the authorization server used, this setting might be customizable. We recommend to not use long-lived tokens - if a malicious actor steals them, they will be able to maintain their access for longer periods.</p></details>

- 总是验证器号。 只是因为你的服务器收到一个令牌，并不意味着令牌是有效的，或它是为了你的服务器。 总是验证您的 MCP 服务器从客户端得到的匹配所需限制的功能。

<details class="mcp-en"><summary>英文对照</summary><p>- Always validate tokens. Just because your server received a token does not mean that the token is valid or that it's meant for your server. Always verify that what your MCP server is getting from the client matches the required constraints.</p></details>

- 将信物存放在安全加密的存储室里 在某些情况下，可能需要缓存服务器侧的符号。 如果情况如此，请确保存储有正确的访问控制，并且不能轻易被进入您的服务器的恶意方从中过滤出来。 您还应执行强力缓存拆迁政策，以确保您的 MCP 服务器不会重新使用过期或无效的代币。

<details class="mcp-en"><summary>英文对照</summary><p>- Store tokens in secure, encrypted storage. In certain scenarios, you might need to cache tokens server-side. If that is the case, ensure that the storage has the right access controls and cannot be easily exfiltrated by malicious parties with access to your server. You should also implement robust cache eviction policies to ensure that your MCP server is not re-using expired or otherwise invalid tokens.</p></details>

- 生产中执行HTTPS。 开发期间除了 `localhost` 之外，不要接受符号或将回调重定向于普通HTTP上。

<details class="mcp-en"><summary>英文对照</summary><p>- Enforce HTTPS in production. Do not accept tokens or redirect callbacks over plain HTTP except for &#96;localhost&#96; during development.</p></details>

- 最小的镜片。 别用所有瞄准镜 在可能情况下将每个工具或能力分成一个接入，并验证资源服务器上每个路由/工具所需的范围。

<details class="mcp-en"><summary>英文对照</summary><p>- Least-privilege scopes. Don't use catch‑all scopes. Split access per tool or capability where possible and verify required scopes per route/tool on the resource server.</p></details>

-别查证 永远不要日志 `Authorization` 请求头，信使，代码，或秘密。 刷新查询字符串和请求头。 结构化日志中重排敏感字段。

<details class="mcp-en"><summary>英文对照</summary><p>- Don't log credentials. Never log &#96;Authorization&#96; headers, tokens, codes, or secrets. Scrub query strings and headers. Redact sensitive fields in structured logs.</p></details>

- 单独的应用软件对资源服务器证书。 切勿重复您的 MCP 服务器的客户端机密，用于终端用户流。 把所有的秘密都藏在适当的秘密管理者，而不是源头控制。

<details class="mcp-en"><summary>英文对照</summary><p>- Separate app vs. resource server credentials. Don't reuse your MCP server's client secret for end‑user flows. Store all secrets in a proper secret manager, not in source control.</p></details>

- 返回适当的挑战。 401年，包括 `WWW-Authenticate` 与 `Bearer` , `realm` ，以及 `resource_metadata` ，这样客户端就可以发现如何认证。

<details class="mcp-en"><summary>英文对照</summary><p>- Return proper challenges. On 401, include &#96;WWW-Authenticate&#96; with &#96;Bearer&#96;, &#96;realm&#96;, and &#96;resource_metadata&#96; so clients can discover how to authenticate.</p></details>

- DCR(动态客户注册)控制。 如果启用，请了解贵组织特有的制约因素，例如信任的东道主，需要进行审核和审计登记。 未认证的 DCR 意味着任何人都可以在您的授权服务器上注册任何客户端。

<details class="mcp-en"><summary>英文对照</summary><p>- DCR (Dynamic Client Registration) controls. If enabled, be aware of constraints specific to your organization, such as trusted hosts, required vetting, and audited registrations. Unauthenticated DCR means that anyone can register any client with your authorization server.</p></details>

- 多重租户/真人混杂。 仅限发行方/租户，除非明确为多租户。 即使由同一授权服务器签名，也拒绝其它域的令牌。

<details class="mcp-en"><summary>英文对照</summary><p>- Multi‑tenant/realm mix-ups. Pin to a single issuer/tenant unless explicitly multi‑tenant. Reject tokens from other realms even if signed by the same authorization server.</p></details>

- 滥用观众/资源指标。 不要配置或接受通用的受众(如 `api` )或无关的资源。 需要受众/资源来匹配您配置的服务器。

<details class="mcp-en"><summary>英文对照</summary><p>- Audience/resource indicator misuse. Don't configure or accept generic audiences (like &#96;api&#96;) or unrelated resources. Require the audience/resource to match your configured server.</p></details>

- 错误的细节泄漏。 将通用消息返回客户端，但登录内部相关ID的详细原因，以协助排除故障而不暴露内部。

<details class="mcp-en"><summary>英文对照</summary><p>- Error detail leakage. Return generic messages to clients, but log detailed reasons with correlation IDs internally to aid troubleshooting without exposing internals.</p></details>

-会话标识器加固。 将 `Mcp-Session-Id` 视为不可信输入;从不将授权与其绑定。 重生于认证更改并验证生命周期服务器% side。

<details class="mcp-en"><summary>英文对照</summary><p>- Session identifier hardening. Treat &#96;Mcp-Session-Id&#96; as untrusted input; never tie authorization to it. Regenerate on auth changes and validate lifecycle server‑side.</p></details>

## 相关标准和文件

MCP 授权基于这些既定标准：

<details class="mcp-en"><summary>英文对照</summary><p>MCP authorization builds on these well-established standards:</p></details>

- OAuth 2.1 :核心授权框架

[OAuth 2.1](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-13)

<details class="mcp-en"><summary>英文对照</summary><p>- OAuth 2.1: The core authorization framework</p></details>

- RFC 8414 :授权服务器元数据发现

[RFC 8414](https://datatracker.ietf.org/doc/html/rfc8414)

<details class="mcp-en"><summary>英文对照</summary><p>- RFC 8414: Authorization Server Metadata discovery</p></details>

- RFC 7591 :动态客户注册

[RFC 7591](https://datatracker.ietf.org/doc/html/rfc7591)

<details class="mcp-en"><summary>英文对照</summary><p>- RFC 7591: Dynamic Client Registration</p></details>

- RFC 9728 :保护资源元数据

[RFC 9728](https://datatracker.ietf.org/doc/html/rfc9728)

<details class="mcp-en"><summary>英文对照</summary><p>- RFC 9728: Protected Resource Metadata</p></details>

- RFC 8707 :资源指标

[RFC 8707](https://datatracker.ietf.org/doc/html/rfc8707)

<details class="mcp-en"><summary>英文对照</summary><p>- RFC 8707: Resource Indicators</p></details>

详情请见：

<details class="mcp-en"><summary>英文对照</summary><p>For additional details, refer to:</p></details>

- 授权规范

[授权](/mcp/zh/specification/2025-03-26/basic/authorization)

<details class="mcp-en"><summary>英文对照</summary><p>- Authorization Specification</p></details>

- 安全最佳做法

[安全最佳实践](/mcp/zh/docs/2024-11-05/tutorials/security/security_best_practices)

<details class="mcp-en"><summary>英文对照</summary><p>- Security Best Practices</p></details>

- 可用 MCP SDKs

[官方 SDK](/mcp/zh/docs/2024-11-05/sdk)

<details class="mcp-en"><summary>英文对照</summary><p>- Available MCP SDKs</p></details>

了解这些标准将有助于正确执行授权，并在出现问题时解决问题。

<details class="mcp-en"><summary>英文对照</summary><p>Understanding these standards will help you implement authorization correctly and troubleshoot issues when they arise.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
