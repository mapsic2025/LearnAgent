---
title: "发布远程服务器"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 发布远程服务器

[译文目录](/mcp/official)　/　MCP 注册表　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/registry/remote-servers.mdx)

> Publishing Remote Servers
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

**说明**

MCP 书记官处目前处于预览阶段。 在普遍提供之前，可能发生中断的改变或数据重排。 遇到任何问题请在 GitHub 上报。

[GitHub](https://github.com/modelcontextprotocol/registry/issues)

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry is currently in preview. Breaking changes or data resets may occur before general availability. If you encounter any issues, please report them on GitHub.</p></details>

MCP 注册处通过 `server.json` 中的 `remotes` 属性支持远程 MCP 服务器：

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry supports remote MCP servers via the &#96;remotes&#96; property in &#96;server.json&#96;:</p></details>

*json server.json highlight7-12*

<pre v-pre><code>{&#10;  "$schema": "https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json",&#10;  "name": "com.example/acme-analytics",&#10;  "title": "ACME Analytics",&#10;  "description": "Real-time business intelligence and reporting platform",&#10;  "version": "2.0.0",&#10;  "remotes": [&#10;    {&#10;      "type": "streamable-http",&#10;      "url": "https://analytics.example.com/mcp"&#10;    }&#10;  ]&#10;}</code></pre>

一个远程服务器 必须 在其指定的URL上可以公开访问。

<details class="mcp-en"><summary>英文对照</summary><p>A remote server MUST be publicly accessible at its specified URL.</p></details>

仅拥有 `remotes` 的服务器不需要 `packages` 条目，因此软件包类型中描述的软件包所有权验证不适用。

<details class="mcp-en"><summary>英文对照</summary><p>A server with only &#96;remotes&#96; does not need a &#96;packages&#96; entry, so the package ownership verification described in Package Types does not apply.</p></details>

## 所有权核查

当您发布时，注册处会使用您的认证方法验证您控制服务器中的命名空间 `name` 。 它不验证您是否控制远程 URL，不论认证方法如何：

<details class="mcp-en"><summary>英文对照</summary><p>When you publish, the Registry verifies that you control the namespace in the server &#96;name&#96; using your authentication method. It does not verify that you control the remote URL, regardless of authentication method:</p></details>

- 有了 GitHub 认证，一个名为 `io.github.my-username/weather` 的服务器证明了对 `my-username` GitHub 账户的控制，而不是对服务远程URL的域的控制。

<details class="mcp-en"><summary>英文对照</summary><p>- With GitHub authentication, a server named &#96;io.github.my-username/weather&#96; proves control of the &#96;my-username&#96; GitHub account, not of the domain serving the remote URL.</p></details>

-通过DNS认证或HTTP认证，一个名为 `com.example/weather` 的服务器证明了对 `example.com` 的控制，但注册处没有检查远程URL是否在 `example.com` 上。

<details class="mcp-en"><summary>英文对照</summary><p>- With DNS authentication or HTTP authentication, a server named &#96;com.example/weather&#96; proves control of &#96;example.com&#96;, but the Registry does not check that the remote URL is on &#96;example.com&#96;.</p></details>

如果远程 URL在您控制的域上，请考虑使用 DNS 或 HTTP 认证，服务器名称会反映该域。 这样用户就可以看到服务器名称和远程URL属于同一个出版商。

<details class="mcp-en"><summary>英文对照</summary><p>If your remote URL is on a domain you control, consider using DNS or HTTP authentication so the server name reflects that domain. This lets users see that the server name and remote URL belong to the same publisher.</p></details>

多个服务器名称可以引用相同的远程URL. 现有的列表并不保留该URL，也不阻止其他出版商在它们控制的命名空间下将其列出。 共享一个URL不会给予发布，编辑或改变另一个出版商上市状态的许可。

<details class="mcp-en"><summary>英文对照</summary><p>Multiple server names can reference the same remote URL. An existing listing does not reserve that URL or prevent another publisher from listing it under a namespace they control. Sharing a URL does not grant permission to publish, edit, or change the status of another publisher's listing.</p></details>

消费者应当通过服务器名称和版本，而不是远程URL，识别注册记录。 URL查询可能匹配多个服务器名称，每个服务器名称都有自己的元数据，头，以及模板变量。 不得合并配置或推断发布者对共享URL的所有权或认可。

<details class="mcp-en"><summary>英文对照</summary><p>Consumers should identify registry records by server name and version, not by remote URL. A URL lookup may match multiple server names, each with its own metadata, headers, and template variables. Do not merge configurations or infer publisher ownership or endorsement from a shared URL.</p></details>

## 传输类型

远程服务器应使用 Streamable HTTP 传输机。 SSE传输被弃用，因此发布一个 `"sse"` 远程只用于支持现有的客户端。 远程服务器也可以在不同URL同时支持两种传输。

[已弃用与已移除的功能](/mcp/zh/specification/draft/deprecated)

<details class="mcp-en"><summary>英文对照</summary><p>Remote servers should use the Streamable HTTP transport. The SSE transport is deprecated, so publish an &#96;"sse"&#96; remote only to support existing clients. Remote servers can also support both transports simultaneously at different URLs.</p></details>

指定传输方式，将 `remotes` 项的 `type` 属性设置为 `"streamable-http"` 或 `"sse"` 项：

<details class="mcp-en"><summary>英文对照</summary><p>Specify the transport by setting the &#96;type&#96; property of the &#96;remotes&#96; entry to either &#96;"streamable-http"&#96; or &#96;"sse"&#96;:</p></details>

*json server.json highlight913*

<pre v-pre><code>{&#10;  "$schema": "https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json",&#10;  "name": "com.example/acme-analytics",&#10;  "title": "ACME Analytics",&#10;  "description": "Real-time business intelligence and reporting platform",&#10;  "version": "2.0.0",&#10;  "remotes": [&#10;    {&#10;      "type": "streamable-http",&#10;      "url": "https://analytics.example.com/mcp"&#10;    },&#10;    {&#10;      "type": "sse",&#10;      "url": "https://analytics.example.com/sse"&#10;    }&#10;  ]&#10;}</code></pre>

## URL 模板变量

远程服务器可以使用 `{curly_braces}` 注解定义URL模板变量。 这样可以进行多租户部署，在其中，单一服务器定义可以支持多个端点并具有可配置值：

<details class="mcp-en"><summary>英文对照</summary><p>Remote servers can define URL template variables using &#96;&#123;curly_braces&#125;&#96; notation. This enables multi-tenant deployments where a single server definition can support multiple endpoints with configurable values:</p></details>

*json server.json highlight10-17*

<pre v-pre><code>{&#10;  "$schema": "https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json",&#10;  "name": "com.example/acme-analytics",&#10;  "title": "ACME Analytics",&#10;  "description": "Real-time business intelligence and reporting platform",&#10;  "version": "2.0.0",&#10;  "remotes": [&#10;    {&#10;      "type": "streamable-http",&#10;      "url": "https://{tenant_id}.analytics.example.com/mcp",&#10;      "variables": {&#10;        "tenant_id": {&#10;          "description": "Your tenant identifier (e.g., 'us-cell1', 'emea-cell1')",&#10;          "isRequired": true&#10;        }&#10;      }&#10;    }&#10;  ]&#10;}</code></pre>

当配置此服务器时，用户会提供其 `tenant_id` 值，URL模板会解析到适当的端点(例如 `https://us-cell1.analytics.example.com/mcp` ).

<details class="mcp-en"><summary>英文对照</summary><p>When configuring this server, users provide their &#96;tenant_id&#96; value, and the URL template gets resolved to the appropriate endpoint (e.g., &#96;https://us-cell1.analytics.example.com/mcp&#96;).</p></details>

变量支持像 `default` , `choices` ，和 `isSecret` 这样的附加属性：

<details class="mcp-en"><summary>英文对照</summary><p>Variables support additional properties like &#96;default&#96;, &#96;choices&#96;, and &#96;isSecret&#96;:</p></details>

*json server.json highlight12-22*

<pre v-pre><code>{&#10;  "$schema": "https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json",&#10;  "name": "com.example/multi-region-mcp",&#10;  "title": "Multi-Region MCP",&#10;  "description": "MCP server with regional endpoints",&#10;  "version": "1.0.0",&#10;  "remotes": [&#10;    {&#10;      "type": "streamable-http",&#10;      "url": "https://api.example.com/{region}/mcp",&#10;      "variables": {&#10;        "region": {&#10;          "description": "Deployment region",&#10;          "isRequired": true,&#10;          "choices": [&#10;            "us-east-1",&#10;            "eu-west-1",&#10;            "ap-southeast-1"&#10;          ],&#10;          "default": "us-east-1"&#10;        }&#10;      }&#10;    }&#10;  ]&#10;}</code></pre>

## HTTP 请求头

MCP 可以指示客户端发送特定的HTTP头，方法是在 `remotes` 条目中添加 `headers` 属性：

<details class="mcp-en"><summary>英文对照</summary><p>MCP clients can be instructed to send specific HTTP headers by adding the &#96;headers&#96; property to the &#96;remotes&#96; entry:</p></details>

*json server.json highlight11-18*

<pre v-pre><code>{&#10;  "$schema": "https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json",&#10;  "name": "com.example/acme-analytics",&#10;  "title": "ACME Analytics",&#10;  "description": "Real-time business intelligence and reporting platform",&#10;  "version": "2.0.0",&#10;  "remotes": [&#10;    {&#10;      "type": "streamable-http",&#10;      "url": "https://analytics.example.com/mcp",&#10;      "headers": [&#10;        {&#10;          "name": "X-API-Key",&#10;          "description": "API key for authentication",&#10;          "isRequired": true,&#10;          "isSecret": true&#10;        }&#10;      ]&#10;    }&#10;  ]&#10;}</code></pre>

## 支持远程和非远程安装

`remotes` 属性可以与 `server.json` 中的 `packages` 属性共存，以便让 MCP 宿主应用选择首选的安装方法。

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;remotes&#96; property can coexist with the &#96;packages&#96; property in &#96;server.json&#96; in order to allow MCP host applications to choose the preferred method of installation.</p></details>

*json server.json highlight7-22*

<pre v-pre><code>{&#10;  "$schema": "https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json",&#10;  "name": "io.github.username/email-integration-mcp",&#10;  "title": "Email Integration",&#10;  "description": "Send emails and manage email accounts",&#10;  "version": "1.0.0",&#10;  "remotes": [&#10;    {&#10;      "type": "streamable-http",&#10;      "url": "https://email.example.com/mcp"&#10;    }&#10;  ],&#10;  "packages": [&#10;    {&#10;      "registryType": "npm",&#10;      "identifier": "@example/email-integration-mcp",&#10;      "version": "1.0.0",&#10;      "transport": {&#10;        "type": "stdio"&#10;      }&#10;    }&#10;  ]&#10;}</code></pre>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
