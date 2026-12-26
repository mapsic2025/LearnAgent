---
title: "Inspector 授权流程"
outline: 2
prev: false
next: false
editLink: false
---

# Inspector 授权流程

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2026-07-28/tools/inspector/authorization.mdx)

> Authorization
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

MCP Inspector 如何执行 OAuth ，重新授权会中，并在客户之间分享符号

<details class="mcp-en"><summary>英文对照</summary><p>How the MCP Inspector performs OAuth, re-authorizes mid-session, and shares tokens between its clients</p></details>

远程 MCP 服务器通常需要授权。 Inspector 在所有三个客户端中执行全授权流，共享磁盘上产生的符号，这样一次完成的登录就可以在任何地方使用。

[授权](/mcp/zh/specification/2026-07-28/basic/authorization/overview)

<details class="mcp-en"><summary>英文对照</summary><p>Remote MCP servers usually require authorization. The Inspector implements the full authorization flow in all three clients, sharing the resulting tokens on disk so a login done once is usable everywhere.</p></details>

## 流，终至终

#### 连接，被拒绝。

Inspector 连接到服务器URL. 服务器回答 `401` . 当响应带有 `WWW-Authenticate` 头时，它指向保护资源元数据URL( `resource_metadata` )，并且，可选地指向请求所要求的范围。

<details class="mcp-en"><summary>英文对照</summary><p>The Inspector connects to the server URL. The server answers &#96;401&#96;. When the response carries a &#96;WWW-Authenticate&#96; header, it points at the protected-resource metadata URL (&#96;resource_metadata&#96;) and, optionally, the scopes the request requires.</p></details>

#### 发现授权服务器

Inspector 获取服务器的保护资源与授权服务器元数据，以学习端点及支持的赠款。

[授权服务器发现](/mcp/zh/specification/2026-07-28/basic/authorization/authorization-server-discovery)

<details class="mcp-en"><summary>英文对照</summary><p>The Inspector fetches the server's protected-resource and authorization-server metadata to learn the endpoints and the supported grants.</p></details>

#### 注册或识别客户端

Inspector 通过任意配置的机制向授权服务器表示自己：动态客户端注册，预先注册的静态客户端( `--client-id` / `--client-secret` )，客户端ID元数据文件( `--client-metadata-url` )，或企业管理的IDP.

[客户端注册](/mcp/zh/specification/2026-07-28/basic/authorization/client-registration) · [企业托管授权](/mcp/zh/extensions/auth/enterprise-managed-authorization)

<details class="mcp-en"><summary>英文对照</summary><p>The Inspector identifies itself to the authorization server through whichever mechanism is configured: dynamic client registration, a pre-registered static client (&#96;--client-id&#96; / &#96;--client-secret&#96;), a Client ID Metadata Document (&#96;--client-metadata-url&#96;), or an enterprise-managed IdP.</p></details>

#### 在浏览器中授权

Inspector 打开授权 URL. 你签了协议

<details class="mcp-en"><summary>英文对照</summary><p>The Inspector opens the authorization URL. You sign in and consent.</p></details>

#### 接收回调

授权服务器重定向到 Inspector 的回调URL，携带授权码。

<details class="mcp-en"><summary>英文对照</summary><p>The authorization server redirects to the Inspector's callback URL, carrying the authorization code.</p></details>

#### 交换和重试

代码交换为符，符持续，原连接重试。 对于中场挑战，CLI自动重试被拒绝的请求，网络客户端要求您重试动作。

[mid-session challenge](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/authorization#mid-session-re-authorization)

<details class="mcp-en"><summary>英文对照</summary><p>The code is exchanged for tokens, the tokens are persisted, and the original connect is retried. For a mid-session challenge, the CLI retries the refused request automatically, and the web client asks you to retry the action.</p></details>

![示意图](/mcp-images/inspector/auth-connection-info.png)

## 回调 URL

网络应用在自己的URL上监听 OAuth 回调，而CLI和TUI则有意分享第二个：

<details class="mcp-en"><summary>英文对照</summary><p>The web app listens for the OAuth callback on its own URL, while the CLI and TUI deliberately share a second one:</p></details>

| 表面<br><small>Surface</small> | 默认回调<br><small>Default callback</small> | 为什么<br><small>Why</small> |
| --- | --- | --- |
| 网页<br><small>Web</small> | `<origin you opened the Inspector at>/oauth/callback` ，默认 `http://127.0.0.1:6274/oauth/callback`<br><small>&lt;origin you opened the Inspector at&gt;/oauth/callback, by default http://127.0.0.1:6274/oauth/callback</small> | 主应用程序服务器已经有一个 HTTP 的听器。 复制服务器设置中Redirect URI字段的精确值。 路径可以改变(见下文)。<br><small>The main app server already has an HTTP listener. Copy the exact value from the Redirect URI field in Server Settings. The path can be changed (see below).</small> |
| CLI | `http://127.0.0.1:6276/oauth/callback` | 专用回回回听器，因此不会与运行中的网络相撞 Inspector .<br><small>A dedicated loopback listener, so it doesn&#x27;t collide with a running web Inspector.</small> |
| TUI | `http://127.0.0.1:6276/oauth/callback` | 和CLI一样的听众。<br><small>The same listener as the CLI.</small> |

注册 `http://127.0.0.1:6276/oauth/callback` 任何需要预先注册的重新定向URI后再使用CLI或TUI的IDP. 一个可预测的默认是关键：您注册一次并重新使用它。

<details class="mcp-en"><summary>英文对照</summary><p>Register &#96;http://127.0.0.1:6276/oauth/callback&#96; on any IdP that requires pre-registered redirect URIs before using the CLI or TUI. A predictable default is the point: you register once and reuse it.</p></details>

对于CLI和TUI，用 `--callback-url` 或 `MCP_OAUTH_CALLBACK_URL` 来覆盖它。 网页回调总是跟随页面的起源，因此 `localhost` 和 `127.0.0.1` 在那里也产生不同的重定向URI. 它的路径可以配置：当您注册时列出不同的同源路径(一个客户ID元数据文档，它注册 `/callback` ，比如)，设置客户端设置 → OAuth 重新定向 →回调路径，网络客户端发送和监听在 `<origin><path>` 上代替。 它保存为 `oauthCallbackPath` 在 `client.json` 中，必须是一个从 `/` 开始的平坦路径，它本身不是 `/` ，不会在文件名中以扩展词结尾，不会从 `/api` 开始，也不是 `/healthz` .

<details class="mcp-en"><summary>英文对照</summary><p>For the CLI and TUI, override it with &#96;--callback-url&#96; or &#96;MCP_OAUTH_CALLBACK_URL&#96;. The web callback always follows the page's origin, so &#96;localhost&#96; and &#96;127.0.0.1&#96; produce different redirect URIs there too. Its path is configurable: when your registration lists a different same-origin path (a Client ID Metadata Document that registers &#96;/callback&#96;, say), set Client Settings → OAuth Redirect → Callback path, and the web client sends and listens on &#96;&lt;origin&gt;&lt;path&gt;&#96; instead. It is saved as &#96;oauthCallbackPath&#96; in &#96;client.json&#96;, and must be a plain path starting with &#96;/&#96; that is not &#96;/&#96; itself, does not end in a file name with an extension, does not start with &#96;/api&#96;, and is not &#96;/healthz&#96;.</p></details>

中央国际研究所和TUI的听众只根据进行中的流动采取行动。 其 `state` 属于另一流的回调，重复回调，或请求错误路径被忽略，浏览器得到的页面表示登录没有完成，而不是一个声称它已经完成。

<details class="mcp-en"><summary>英文对照</summary><p>The CLI and TUI listener acts only on the flow in progress. A callback whose &#96;state&#96; belongs to another flow, a repeat callback, or a request to the wrong path is ignored, and the browser gets a page saying sign-in has not finished rather than one claiming it did.</p></details>

**警告**

回调 URL必须绑定一个回调主机： `localhost` , `127.0.0.0/8` ，或 `[::1]` . 收听者在Plaintext上获得授权码 `http` ，因此一个非loopback主机被错误拒绝，没有参数可以覆盖这个。 如果浏览器运行在不同的机器上，将回调端口转发到它，或者在网页中完成登录 Inspector : `--print-handoff` (以下)打印一个 `portForwardCmd` ，用于网页 Inspector 的端口。

<details class="mcp-en"><summary>英文对照</summary><p>The callback URL must bind a loopback host: &#96;localhost&#96;, &#96;127.0.0.0/8&#96;, or &#96;[::1]&#96;. The listener receives the authorization code over plaintext &#96;http&#96;, so a non-loopback host is rejected with an error and there is no flag to override that. If your browser runs on a different machine, forward the callback port to it, or complete the login in a web Inspector instead: &#96;--print-handoff&#96; (below) prints a &#96;portForwardCmd&#96; for the web Inspector's ports.</p></details>

**说明**

重新定向的核磁共振必须和您的注册完全一致。 `http://localhost:6276/...` 和 `http://127.0.0.1:6276/...` 是不同的URI到一个授权服务器，尽管它们到达同一个听器。

<details class="mcp-en"><summary>英文对照</summary><p>Redirect URIs must match your registration exactly. &#96;http://localhost:6276/...&#96; and &#96;http://127.0.0.1:6276/...&#96; are different URIs to an authorization server, even though they reach the same listener.</p></details>

只有一个进程可以一次持有默认端口;第二个同时流与 `EADDRINUSE` 失败。 每个实例使用不同的固定端口，或者在您的授权服务器支持动态重定向-URI注册时，对OS指定ephemeral端口使用不同的固定端口，或者 `http://127.0.0.1:0/oauth/callback` .

<details class="mcp-en"><summary>英文对照</summary><p>Only one process can hold the default port at a time; a second concurrent flow fails with &#96;EADDRINUSE&#96;. Use a different fixed port per instance, or &#96;http://127.0.0.1:0/oauth/callback&#96; for an OS-assigned ephemeral port when your authorization server supports dynamic redirect-URI registration.</p></details>

## 证书所在

| 文件<br><small>File</small> | 目录<br><small>Contents</small> |
| --- | --- |
| `~/.mcp-inspector/storage/oauth.json` | 非机密 OAuth 状态(发现元数据，PKCE验证器，授予范围，公共客户端ID)，由cononicalic化服务器URL键入。 仅限书面所有者。<br><small>Non-secret OAuth state (discovery metadata, PKCE verifiers, granted scope, public client ids), keyed by canonicalized server URL. Written owner-only.</small> |
| `~/.mcp-inspector/storage/client.json` | 安装层次客户端设置(客户端元数据URL，企业IDP，网络回调路径). 网络客户端客户端设置对话框所写的相同文件。<br><small>Install-level client settings (client metadata URL, enterprise IdP, web callback path). The same file the web client&#x27;s Client Settings dialog writes.</small> |
| 服务器的 `oauth` 块在目录文件中<br><small>The server&#x27;s oauth block in the catalog file</small><br>[Inspector 配置与参数](/mcp/zh/docs/2026-07-28/tools/inspector/configuration) | 服务员客户端的ID/机密，范围，企业管理旗，DPoP，以及升级政策。<br><small>Per-server client id/secret, scopes, the enterprise-managed flag, DPoP, and the step-up policy.</small><br>[DPoP](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/authorization#dpop-sender-constrained-tokens) · [step-up](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/authorization#mid-session-re-authorization) |

`oauth.json` 路径按以下顺序解决： `MCP_INSPECTOR_OAUTH_STATE_PATH` ，然后 `<MCP_STORAGE_DIR>/oauth.json` (参见环境变量)，然后是上面的默认。 三个客户都以同样的方式解决了这个问题。 命令行 `--client-id` / `--client-secret` / `--client-metadata-url` 超载 `client.json` .

[Inspector 配置与参数](/mcp/zh/docs/2026-07-28/tools/inspector/configuration)

<details class="mcp-en"><summary>英文对照</summary><p>The path to &#96;oauth.json&#96; is resolved in order: &#96;MCP_INSPECTOR_OAUTH_STATE_PATH&#96;, then &#96;&lt;MCP_STORAGE_DIR&gt;/oauth.json&#96; (see Environment variables), then the default above. All three clients resolve it the same way. Command-line &#96;--client-id&#96; / &#96;--client-secret&#96; / &#96;--client-metadata-url&#96; override &#96;client.json&#96;.</p></details>

秘密本身(访问和刷新令牌，客户端秘密和私人密钥，注册访问令牌，IDP会话令牌，以及DPoP密钥)不在 `oauth.json` 中。 他们去秘密商店，这是OS键链当一个可以到达。 `MCP_INSPECTOR_PERSIST_TOKENS` 获取的令牌的限度保存： `all` (默认), `access` (没有刷新令牌)，或 `none` (重新授权每跑一次). 见密库变量。

[Inspector 配置与参数](/mcp/zh/docs/2026-07-28/tools/inspector/configuration)

<details class="mcp-en"><summary>英文对照</summary><p>The secrets themselves (access and refresh tokens, client secrets and private keys, registration access tokens, IdP session tokens, and DPoP keys) are not in &#96;oauth.json&#96;. They go to the secret store, which is the OS keychain when one is reachable. &#96;MCP_INSPECTOR_PERSIST_TOKENS&#96; limits which acquired tokens are kept: &#96;all&#96; (default), &#96;access&#96; (no refresh tokens), or &#96;none&#96; (re-authorize every run). See Secret store variables.</p></details>

## 中期重新授权

服务器可以拒绝使用 `401` 或 `403 insufficient_scope` 请求中段的\_ single\_，而 Inspector 处理两者而不放弃连接：

<details class="mcp-en"><summary>英文对照</summary><p>A server can refuse a _single_ request mid-session with a &#96;401&#96; or a &#96;403 insufficient_scope&#96;, and the Inspector handles both without dropping the connection:</p></details>

- 重新授权：该标志过期或被撤销。 Inspector 剖析 `WWW-Authenticate` 挑战(a `DPoP` -scheme 挑战读法与 `Bearer` 一样，并重排流，然后重审失败的请求。

<details class="mcp-en"><summary>英文对照</summary><p>- Re-authorization: the token expired or was revoked. The Inspector parses the &#96;WWW-Authenticate&#96; challenge (a &#96;DPoP&#96;-scheme challenge is read the same way as a &#96;Bearer&#96; one) and re-runs the flow, then retries the failed request.</p></details>

- 步骤：请求需要瞄准当前符号不携带的瞄准镜。 Inspector 重新授权了被持有者和需要的范畴的结合，所以新符章涵盖了旧符章所做的一切，加上新需要的范畴。

<details class="mcp-en"><summary>英文对照</summary><p>- Step-up: the request needs scopes the current token doesn't carry. The Inspector re-authorizes for the union of the held and required scopes, so the new token covers everything the old one did plus the newly required scopes.</p></details>

在网络客户端中，重新授权显示一个重新认证所需的横幅，而升级打开一个附加权限需要的对话框，列出范围，您与授权确认此内容。 每个服务器的镜面不足响应设置可以使步调变退，因此 `403` 表象是一个错误，而代之以。 在CLI中，步骤提示在stderr:

<details class="mcp-en"><summary>英文对照</summary><p>In the web client, re-authorization shows a Re-authentication required banner, and step-up opens an Additional permissions required dialog listing the scopes, which you confirm with Authorize. Each server's Insufficient-scope response setting can turn step-up off so the &#96;403&#96; surfaces as an error instead. In the CLI, step-up prompts on stderr:</p></details>

<pre v-pre><code>Proceed with step-up authorization? [y/N]</code></pre>

回答y继续。 管道输入工作( `echo y | ...` )，只要它被换行符终止或stdin关闭。 或无答案的欧洲法语国家，下降。 5秒内发送无任何信号的非TTYstdin与 `auth_required` 失效，这与明显的衰减不同。 企业管理级升降层静默重新沉淀，不急。

<details class="mcp-en"><summary>英文对照</summary><p>Answer y to continue. Piped input works (&#96;echo y | ...&#96;), as long as it's newline-terminated or stdin closes. N, or EOF with no answer, declines. A non-TTY stdin that sends nothing within 5 seconds fails with &#96;auth_required&#96;, which is distinct from an explicit decline. Enterprise-managed step-up re-mints silently, with no prompt.</p></details>

## DPoP( 受限标牌)

Inspector 可以请求DPoP-捆绑的符号，由实验性的DPoP扩展定义为 MCP . 它默认关闭，并设定每个服务器：

[DPoP](https://datatracker.ietf.org/doc/html/rfc9449) · [DPoP extension](https://github.com/modelcontextprotocol/ext-auth/blob/main/specification/experimental/dpop.mdx)

<details class="mcp-en"><summary>英文对照</summary><p>The Inspector can request DPoP-bound tokens, as defined for MCP by the experimental DPoP extension. It is off by default and set per server:</p></details>

| 客户端<br><small>Client</small> | 如何打开它<br><small>How to turn it on</small> |
| --- | --- |
| 网页<br><small>Web</small> | 在服务器设置中使用 DPop( 受约束的符号) – OAuth 设置<br><small>Use DPoP (sender-constrained tokens) in Server Settings → OAuth Settings</small> |
| CLI | `--dpop` |
| 微缩语<br><small>mcpdo</small> | `mcpdo connect --dpop` |
| TUI | Auth 标签上的X<br><small>X on the Auth tab</small> |
| 文件<br><small>File</small> | `"oauth": { "dpop": true }` 在目录文件中<br><small>&quot;oauth&quot;: &#123; &quot;dpop&quot;: true &#125; in the catalog file</small><br>[Inspector 配置与参数](/mcp/zh/docs/2026-07-28/tools/inspector/configuration) |

有了它， Inspector 每个服务器生成一个ES256密钥，并在每个符号请求上签名一个DPop证明。 当授权服务器以 `token_type: DPoP` 回答时，该符符在 `DPoP` 方案下被给出，每向 MCP 服务器提出请求时，都会有新的证明，一个 `use_dpop_nonce` 挑战被一次回答。 忽略证明并返回Bearer 令牌的授权服务器不受影响。

<details class="mcp-en"><summary>英文对照</summary><p>With it on, the Inspector generates one ES256 key per server and signs a DPoP proof on every token request. When the authorization server answers with &#96;token_type: DPoP&#96;, the token is presented under the &#96;DPoP&#96; scheme with a fresh proof on every request to the MCP server, and a &#96;use_dpop_nonce&#96; challenge is answered once. An authorization server that ignores the proof and returns Bearer tokens is unaffected.</p></details>

钥匙用符文存放，并用符文清空：其私半去密店，永不至 `oauth.json` ，在 `MCP_INSPECTOR_PERSIST_TOKENS=none` 之下，根本未坚持。 `DPoP` 请求头像 `Authorization` 一样在网络日志中被编辑。

<details class="mcp-en"><summary>英文对照</summary><p>The key is stored with the tokens and cleared with them: its private half goes to the secret store, never to &#96;oauth.json&#96;, and under &#96;MCP_INSPECTOR_PERSIST_TOKENS=none&#96; it is not persisted at all. The &#96;DPoP&#96; request header is redacted in the Network log like &#96;Authorization&#96;.</p></details>

## OAuth 请求上的自定义头

服务器的自定义 `headers` 也在 OAuth 请求上发送 Inspector 给服务器的自产地：保护资源和授权服务器的发现，客户端注册，代码交换，刷新，以及撤销。 这使得航线通过头(一个 `X-Environment: staging` 在同一个主机名上选择一个租户)的部署在它的 MCP 端点和旁边的 OAuth 端点之间保持一致。

<details class="mcp-en"><summary>英文对照</summary><p>A server's custom &#96;headers&#96; are also sent on the OAuth requests the Inspector makes to that server's own origin: protected-resource and authorization-server discovery, client registration, the code exchange, refresh, and revocation. This keeps a deployment that routes by header (an &#96;X-Environment: staging&#96; selecting a tenant on one hostname) consistent between its MCP endpoint and the OAuth endpoints beside it.</p></details>

从未将他们送往任何其他来源。 其他地方的某个授权服务器是由测试中的服务器命名的，而不是由您命名的，自定义头条经常携带证书。 请求设置的标头从未被替换，并且 `Authorization` , `Cookie` 和框架和内容-谈判标头从未被复制。

<details class="mcp-en"><summary>英文对照</summary><p>They are never sent to any other origin. An authorization server elsewhere was named by the server under test, not by you, and custom headers often carry credentials. A header the request already sets is never replaced, and &#96;Authorization&#96;, &#96;Cookie&#96; and the framing and content-negotiation headers are never copied.</p></details>

## 发行方检查

授权服务器元数据必须携带一个 `issuer` 等于它被获取的URL ( RFC 8414 §3.3)，而发现时则不包含 `Issuer mismatch in authorization server metadata` . 一些供应商故意发布非匹配发行商：Microsoft Entra ID的多租借方 `organizations` 和 `common` 端点命名为 `{tenantid}` 模板。 对于您信任的授权服务器，请检查 Skip 发行者在 Server 设置 → OAuth 设置 ( `oauth.skipIssuerMetadataValidation` 文件中的设置) 中验证。 它每个服务器，从未为你打开，并且放松元数据发现只： RFC 9207 `iss` 检查授权响应是否还在运行。

[RFC 8414 §3.3](https://datatracker.ietf.org/doc/html/rfc8414#section-3.3) · [RFC 9207](https://datatracker.ietf.org/doc/html/rfc9207)

<details class="mcp-en"><summary>英文对照</summary><p>Authorization-server metadata must carry an &#96;issuer&#96; equal to the URL it was fetched for (RFC 8414 §3.3), and discovery fails with &#96;Issuer mismatch in authorization server metadata&#96; when it does not. Some providers publish a non-matching issuer on purpose: Microsoft Entra ID's multi-tenant &#96;organizations&#96; and &#96;common&#96; endpoints name a &#96;&#123;tenantid&#125;&#96; template. For an authorization server you trust, check Skip issuer metadata validation in Server Settings → OAuth Settings (&#96;oauth.skipIssuerMetadataValidation&#96; in the file). It is per server, never turned on for you, and relaxes metadata discovery only: the RFC 9207 &#96;iss&#96; check on the authorization response still runs.</p></details>

## 企业管理授权

由企业管理服务器的授权( `oauth.enterpriseManaged` ), Inspector 在客户端设置配置的企业IDP中表示您加入，交换器是ID-JAG的签名，其受众是资源授权服务器的广告发行方， 并赎回资源授权服务器上的ID-JAG. 参见协议的扩展。

[企业托管授权](/mcp/zh/extensions/auth/enterprise-managed-authorization)

<details class="mcp-en"><summary>英文对照</summary><p>With enterprise-managed authorization on for a server (&#96;oauth.enterpriseManaged&#96;), the Inspector signs you in at the enterprise IdP configured in Client Settings, exchanges that sign-in for an ID-JAG whose audience is the resource authorization server's advertised issuer, and redeems the ID-JAG at the resource authorization server. See the extension for the protocol.</p></details>

- 资源授权服务器上的客户端认证。 使用资源 AS 客户端私人密钥 ( `oauth.clientPrivateKey` , PKCS\#8 PEM 或私人 JWK) 赎回使用 `private_key_jwt` ( RFC 7523 )，并且不发送客户端秘密。 否则会使用一个配置的客户端秘密，而且客户端都不公开。 钥匙是秘密，像客户秘密一样保存在秘密商店里。

[RFC 7523](https://datatracker.ietf.org/doc/html/rfc7523)

<details class="mcp-en"><summary>英文对照</summary><p>- Client authentication at the resource authorization server. With a Resource AS Client Private Key (&#96;oauth.clientPrivateKey&#96;, a PKCS#8 PEM or a private JWK) the redemption uses &#96;private_key_jwt&#96; (RFC 7523) and sends no client secret. Otherwise a configured client secret is used, and with neither the client is public. The key is a secret, kept in the secret store like a client secret.</p></details>

- 固定资源授权服务器。 资源 AS 期望发行商 ( `oauth.expectedIssuer` ) 将客户端的证书限制在您命名的授权服务器上。 在不匹配 Inspector 中，ID-JAG交换前停止，所以没有ID-JAG的刻制，也没有发送客户端证书。 在设定时，Skip 发行器元数据验证会被忽略给服务器。

<details class="mcp-en"><summary>英文对照</summary><p>- Pinning the resource authorization server. Resource AS Expected Issuer (&#96;oauth.expectedIssuer&#96;) limits those client credentials to the authorization server you name. On a mismatch the Inspector stops before the ID-JAG exchange, so no ID-JAG is minted and no client credential is sent. While it is set, Skip issuer metadata validation is ignored for the server.</p></details>

-传输规则 除非其符号端点为 `https` (一个回转主机可能使用 `http` )，否则每个企业管理的符号请求都会被拒绝，并且只有在它停留在符号端点本身的源头时，才会遵循方向。

<details class="mcp-en"><summary>英文对照</summary><p>- Transport rules. Every enterprise-managed token request is refused unless its token endpoint is &#96;https&#96; (a loopback host may use &#96;http&#96;), and follows a redirect only when it stays on the token endpoint's own origin.</p></details>

- DPOP(英语：Pop). 有了DPoP,ID-JAG赎回书就签名，并给出了由此产生的代币的证明。 IdP签入和ID-JAG交换没有签名。

[DPoP](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/authorization#dpop-sender-constrained-tokens)

<details class="mcp-en"><summary>英文对照</summary><p>- DPoP. With DPoP on, the ID-JAG redemption is signed and the resulting token is presented with proofs. The IdP sign-in and the ID-JAG exchange are not signed.</p></details>

## 非互动和CI运行

Interactive OAuth 需要在stdin或stderr上使用TTY，或 `MCP_AUTO_OPEN_ENABLED=true` . 将 Stderr 重新导向一个管子，如 `2>&1 | tee` ，仍然有效，因为stdin 保留一个 TTY。 当两者都不是真实的，而这是正常的CI形状时，CLI会以 `auth_required` 迅速失败，而不是等待长达15分钟的回调，没有人会完成。

[Inspector 配置与参数](/mcp/zh/docs/2026-07-28/tools/inspector/configuration)

<details class="mcp-en"><summary>英文对照</summary><p>Interactive OAuth requires a TTY on stdin or stderr, or &#96;MCP_AUTO_OPEN_ENABLED=true&#96;. Redirecting stderr into a pipe, as in &#96;2&gt;&amp;1 | tee&#96;, still works because stdin stays a TTY. When neither is true, which is the normal CI shape, the CLI fails fast with &#96;auth_required&#96; rather than waiting up to fifteen minutes for a callback nobody will complete.</p></details>

说明：

<details class="mcp-en"><summary>英文对照</summary><p>For CI, be explicit:</p></details>

*bash*

<pre v-pre><code>mcp-inspector --cli "$URL" --transport http --stored-auth-only --method tools/list</code></pre>

`--stored-auth-only` 从未开始交互 OAuth 或步进，从未打开浏览器，如果有符号存在则使用共享商店，否则立即失败。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;--stored-auth-only&#96; never starts interactive OAuth or step-up, never opens a browser, uses the shared store if a token is there, and fails immediately otherwise.</p></details>

欲辨一流之误，加 `--oauth-debug` (CLI，或 `mcpdo connect` ). 每一步 OAuth 都会在出现时打印为stderr，甚至下 `--quiet` :元数据URL及其状态，客户端注册请求和响应，授权URL，以及符号请求和响应。 手提箱，密码，核查员和客户秘密被编辑。

<details class="mcp-en"><summary>英文对照</summary><p>To see where a flow goes wrong, add &#96;--oauth-debug&#96; (the CLI, or &#96;mcpdo connect&#96;). Each OAuth step is printed to stderr as it happens, even under &#96;--quiet&#96;: the metadata URLs and their statuses, the client registration request and response, the authorization URL, and the token request and response. Tokens, codes, verifiers and client secrets are redacted.</p></details>

## 从网络客户端向 CLI 移交

常见案例：在网络上 Inspector 这个机器上一个人类完成了 OAuth ，现在一个脚本想要使用那个符号。

<details class="mcp-en"><summary>英文对照</summary><p>The common case: a human completed OAuth in the web Inspector on this machine, and now a script wants to use that token.</p></details>

| 参数<br><small>Flag</small> | 行为<br><small>Behavior</small> |
| --- | --- |
| `--use-stored-auth` | 读取存储的 Auth for `--server-url` 并注入 `Authorization: Bearer` . 当保存一个刷新令牌时，先运行刷新赠与并注入新的令牌，坚持旋转。 退出 `3` ( `no_stored_token` ，在无匹配时列出存储的服务器 URL).<br><small>Read the stored auth for --server-url and inject Authorization: Bearer. When a refresh token is stored, run the refresh grant first and inject the fresh token, persisting the rotation. Exits 3 (no_stored_token, listing the stored server URLs) when nothing matches.</small> |
| `--wait-for-auth <sec>` | 将状态文件投放到一个符号出现 `--server-url` ，然后注入。 时间流出于 `<sec>` ，带有出口 `3` ( `auth_wait_timeout` ). 将登录文件交给人类后使用。<br><small>Poll the state file until a token for --server-url appears, then inject it. Times out at &lt;sec&gt; with exit 3 (auth_wait_timeout). Use after handing a login off to a human.</small> |
| `--list-stored-auth` | 打印 `{ oauthStatePath, storedServerUrls }` 并退出而不连接。<br><small>Print &#123; oauthStatePath, storedServerUrls &#125; and exit without connecting.</small> |
| `--print-handoff` | 打印一个JSON块( `deepLink` , `portForwardCmd` , `oauthStatePath` , `apiToken` )用于 `--server-url` ，并退出;这是远程脚本驱动浏览器侧面所需的一切。<br><small>Print a JSON block (deepLink, portForwardCmd, oauthStatePath, apiToken) for --server-url and exit; this is everything a remote script needs to drive the browser side.</small> |
| `--relogin` | 在连接前删除此服务器 URL 所存储 OAuth ，并取消授权服务器的授權( skip with `--no-revoke` )。 仅限HTTP/SSE.<br><small>Delete the stored OAuth for this server URL before connecting, and revoke the grant at the authorization server (skip with --no-revoke). HTTP/SSE only.</small> |

典型的远程VM序列。 它假设一个网络 Inspector 正在VM上运行，已知 `MCP_INSPECTOR_API_TOKEN` ，在下面的 shell中输出同样值;没有它，交割的 `deepLink` 携带没有 `autoConnect` 的符号，网络客户端拒绝。

<details class="mcp-en"><summary>英文对照</summary><p>A typical remote-VM sequence. It assumes a web Inspector is running on the VM with a known &#96;MCP_INSPECTOR_API_TOKEN&#96;, and the same value is exported in the shell below; without it, the handoff's &#96;deepLink&#96; carries no &#96;autoConnect&#96; token and the web client rejects it.</p></details>

*bash*

<pre v-pre><code># On the VM: print what the human needs in order to complete OAuth in their browser&#10;mcp-inspector --cli --server-url https://api.example/mcp --print-handoff&#10;&#10;# Then block until the token lands, and run the call with it&#10;mcp-inspector --cli --transport http --server-url https://api.example/mcp \&#10;  --wait-for-auth 120 --method tools/list</code></pre>

`deepLink` 在交接块中，浏览器直通\_连接\_ Inspector ;参见深链接。

[Inspector 网页客户端](/mcp/zh/docs/2026-07-28/tools/inspector/web)

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;deepLink&#96; in the handoff block navigates a browser straight to a _connected_ Inspector; see Deep links.</p></details>

**说明**

由于存储的条目记录没有过期，因此每次运行 `--use-stored-auth` 时都会行使存储的刷新符。 旋转(单用)刷新符会打开两个窄的失败窗口：两个同时引用到同一状态文件可以进行对符的比赛，成功刷新和回写之间的崩溃会让旋转符未保存。 两者都不太可能;在网络客户端中重新授权以恢复。

<details class="mcp-en"><summary>英文对照</summary><p>Because the stored entry records no expiry, a stored refresh token is exercised on every &#96;--use-stored-auth&#96; run. With rotating (single-use) refresh tokens that opens two narrow failure windows: two concurrent invocations against the same state file can race for the token, and a crash between a successful refresh and the write-back leaves the rotated token unsaved. Both are unlikely; re-authorize in the web client to recover.</p></details>

## 检查认证状态

- Web:连接信息面板显示授权状态，客户端注册类型，客户端ID，授予范围，访问符，并为活动服务器提供Clear OAuth 状态和断开。 存储了证书的服务器，无论是否连接，在服务器列表的卡片上也有一个Clear OAuth 按钮，在Disconnect旁边的页眉中有一个Clear OAuth 图标。 每个人要求确认，表示是否也将取消赠款。

<details class="mcp-en"><summary>英文对照</summary><p>- Web: the Connection Info panel shows the authorization status, the client registration type, the client ID, granted scopes, and the access token, and offers Clear OAuth state and disconnect for the active server. A server with stored credentials, connected or not, also has a Clear OAuth button on its card in the server list, and a Clear OAuth icon in the header beside Disconnect. Each asks for confirmation, saying whether the grant will be revoked too.</p></details>

- TUI: Auth tab ( `a` ) 显示相同的字段，加上访问符的解码(未核实) 主张：发行者，受众，对象，范围，以及发行和过期相对于现在。 其清则言之同。

<details class="mcp-en"><summary>英文对照</summary><p>- TUI: the Auth tab (&#96;a&#96;) shows the same fields, plus the access token's decoded (unverified) claims: issuer, audience, subject, scopes, and issued-at and expiry relative to now. It clears state the same way.</p></details>

- CLI: `--list-stored-auth` 显示磁盘上的内容， `--relogin` 撤销并丢弃，重新开始。

<details class="mcp-en"><summary>英文对照</summary><p>- CLI: &#96;--list-stored-auth&#96; shows what's on disk, and &#96;--relogin&#96; revokes and discards it and starts over.</p></details>

-mcpdo: `mcpdo auth/show <url>` 打印解码的存取脚本索赔(从不表示符号), `mcpdo auth/clear` 清除存储状态。

<details class="mcp-en"><summary>英文对照</summary><p>- mcpdo: &#96;mcpdo auth/show &lt;url&gt;&#96; prints the decoded access-token claims (never the token), and &#96;mcpdo auth/clear&#96; clears stored state.</p></details>

在网络客户端或TUI中清空也会取消授权服务器的授權( RFC 7009 )，除非服务器在清晰设置上的退位令牌被关闭。 撤销使用授权服务器元数据存储 OAuth ，包括来自发现的元数据，只有在显示端点属于发售它的发行者时，才取消赠款。 绑定到不同发行方的标志被清除而不会被撤销，并报告为这样，而不是被发送到从未发行过它的一个服务器。

[RFC 7009](https://datatracker.ietf.org/doc/html/rfc7009)

<details class="mcp-en"><summary>英文对照</summary><p>Clearing in the web client or TUI also revokes the grant at the authorization server (RFC 7009) unless the server's Revoke tokens on clear setting is off. Revocation uses the authorization-server metadata the OAuth flow stored, including metadata that came from discovery, and a grant is revoked only where the endpoint can be shown to belong to the issuer that minted it. A token bound to a different issuer is cleared without being revoked, and reported as such, rather than sent to a server that never issued it.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
