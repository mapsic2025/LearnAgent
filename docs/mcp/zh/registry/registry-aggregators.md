---
title: "注册表聚合器"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 注册表聚合器

[译文目录](/mcp/official)　/　MCP 注册表　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/registry/registry-aggregators.mdx)

> MCP Registry Aggregators
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

**说明**

MCP 书记官处目前处于预览阶段。 在普遍提供之前，可能发生中断的改变或数据重排。 遇到任何问题请在 GitHub 上报。

[GitHub](https://github.com/modelcontextprotocol/registry/issues)

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry is currently in preview. Breaking changes or data resets may occur before general availability. If you encounter any issues, please report them on GitHub.</p></details>

聚合物是 MCP 登记簿的下游消费者，提供了额外的价值。 例如，一个提供用户评级和安全扫描的服务器市场。

<details class="mcp-en"><summary>英文对照</summary><p>Aggregators are downstream consumers of the MCP Registry that provide additional value. For example, a server marketplace that provides user ratings and security scanning.</p></details>

MCP 注册提供一种未经认证的只读的REST API，聚合器可以用来充充充其数据存储。 汇总器预计将定期但不经常地刮去数据(例如每小时一次)，并将数据粘贴在自己的数据库中。 MCP 书记官处不提供时间更新或数据耐久性保障。

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry provides an unauthenticated read-only REST API that aggregators can use to populate their data stores. Aggregators are expected to scrape data on a regular but infrequent basis (e.g., once per hour), and persist the data in their own data store. The MCP Registry does not provide uptime or data durability guarantees.</p></details>

## 拥有 MCP 登记 REST API

MCP 注册 REST API的基础URL是 `https://registry.modelcontextprotocol.io` . 支持以下终点：

<details class="mcp-en"><summary>英文对照</summary><p>The base URL for the MCP Registry REST API is &#96;https://registry.modelcontextprotocol.io&#96;. It supports the following endpoints:</p></details>

- `GET /v0.1/servers` - 列出所有服务器。

[GET /v0.1/servers](https://registry.modelcontextprotocol.io/docs#/operations/list-servers-v0.1)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;GET /v0.1/servers&#96; — List all servers.</p></details>

- `GET /v0.1/servers/{serverName}/versions` — 列出服务器的所有版本。

[参考链接](https://registry.modelcontextprotocol.io/docs#/operations/get-server-versions-v0.1)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;GET /v0.1/servers/&#123;serverName&#125;/versions&#96; — List all versions of a server.</p></details>

- `GET /v0.1/servers/{serverName}/versions/{version}` ——获得服务器的特定版本。 使用特殊版本 `latest` 获取服务器最新版本。

[参考链接](https://registry.modelcontextprotocol.io/docs#/operations/get-server-version-v0.1)

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;GET /v0.1/servers/&#123;serverName&#125;/versions/&#123;version&#125;&#96; — Get a specific version of a server. Use the special version &#96;latest&#96; to get the latest version of the server.</p></details>

**警告**

URL路径参数如 `serverName` 和 `version` 必须被编码为URL-encode. 例如， `io.modelcontextprotocol/everything` 必须编码为 `io.modelcontextprotocol%2Feverything` .

<details class="mcp-en"><summary>英文对照</summary><p>URL path parameters such as &#96;serverName&#96; and &#96;version&#96; must be URL-encoded. For example, &#96;io.modelcontextprotocol/everything&#96; must be encoded as &#96;io.modelcontextprotocol%2Feverything&#96;.</p></details>

聚合器极有可能刮掉 `GET /v0.1/servers` 终点。

<details class="mcp-en"><summary>英文对照</summary><p>Aggregators will most likely scrape the &#96;GET /v0.1/servers&#96; endpoint.</p></details>

### 分页

`GET /v0.1/servers` 端点支持基于光标的 pagination.

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;GET /v0.1/servers&#96; endpoint supports cursor-based pagination.</p></details>

例如，第一页可以使用 `limit` 查询参数获取：

<details class="mcp-en"><summary>英文对照</summary><p>For example, the first page can be fetched using a &#96;limit&#96; query parameter:</p></details>

*bash*

<pre v-pre><code>curl "https://registry.modelcontextprotocol.io/v0.1/servers?limit=100"</code></pre>

*jsonc Output highlight5*

<pre v-pre><code>{&#10;  "servers": [&#10;    /* ... */&#10;  ],&#10;  "metadata": {&#10;    "count": 100,&#10;    "nextCursor": "com.example/my-server:1.0.0",&#10;  },&#10;}</code></pre>

然后，后续的页面可以通过传递 `nextCursor` 值作为 `cursor` 查询参数来获取：

<details class="mcp-en"><summary>英文对照</summary><p>Then subsequent pages can be fetched by passing the &#96;nextCursor&#96; value as the &#96;cursor&#96; query parameter:</p></details>

*bash*

<pre v-pre><code>curl "https://registry.modelcontextprotocol.io/v0.1/servers?limit=100&amp;cursor=com.example/my-server:1.0.0"</code></pre>

### 过滤自

`GET /v0.1/servers` 端点支持自给定时间戳后更新的过滤服务器。

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;GET /v0.1/servers&#96; endpoint supports filtering servers that have been updated since a given timestamp.</p></details>

例如，自 2025-10-23 以来更新的服务器可以用 RFC 3339 日期-时间格式的 `updated_since` 查询参数来获取：

[RFC 3339](https://datatracker.ietf.org/doc/html/rfc3339)

<details class="mcp-en"><summary>英文对照</summary><p>For example, servers that have been updated since 2025-10-23 can be fetched using an &#96;updated_since&#96; query parameter in RFC 3339 date-time format:</p></details>

*bash*

<pre v-pre><code>curl "https://registry.modelcontextprotocol.io/v0.1/servers?updated_since=2025-10-23T00:00:00.000Z"</code></pre>

### 高效同步

初始的paged下载后，使用 `updated_since` 进行后续同步，而不是再次下载整个注册。 遵循每 `nextCursor` 时保持相同的时间戳，仅在所有页面成功应用后保存新的检查站。 同步窗口和服务器名称及版本的调试之间保持小的重叠，因此重试和时间戳边界不会丢失更新。 递增结果包括删除的服务器; 将这些状态更改也应用到本地副本中。

<details class="mcp-en"><summary>英文对照</summary><p>After the initial paginated download, use &#96;updated_since&#96; for subsequent syncs instead of downloading the entire registry again. Keep the same timestamp while following every &#96;nextCursor&#96;, and save a new checkpoint only after all pages have been applied successfully. Keep a small overlap between sync windows and deduplicate by server name and version so retries and timestamp boundaries do not lose updates. Incremental results include deleted servers; apply those status changes to your local copy too.</p></details>

使用一个会商和解码HTTP压缩的客户端，例如 `curl --compressed` . 坚持在当地取得结果，避免为每个用户请求重复一个完整的爬行。 如果请求失败或速率有限，请使用备份重试，而不是同时重启全部下载。

<details class="mcp-en"><summary>英文对照</summary><p>Use a client that negotiates and decodes HTTP compression, for example &#96;curl --compressed&#96;. Persist results locally and avoid repeating a full crawl for each user request. If a request fails or is rate limited, retry with backoff rather than restarting concurrent full downloads.</p></details>

## 服务器状态

服务器元数据一般是不可变的，除了 `status` 字段可以更新到，例如 `"deprecated"` 或 `"deleted"` . 我们建议聚合器保持每个服务器的复制 `status` 更新。

<details class="mcp-en"><summary>英文对照</summary><p>Server metadata is generally immutable, except for the &#96;status&#96; field which may be updated to, e.g., &#96;"deprecated"&#96; or &#96;"deleted"&#96;. We recommend that aggregators keep their copy of each server's &#96;status&#96; up to date.</p></details>

`"deleted"` 状态通常表明服务器违反了我们的宽容温和政策，暗示服务器可能是垃圾邮件，恶意软件，或者非法的。 聚合器可能更倾向于从它们的索引中删除这些服务器。

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;"deleted"&#96; status typically indicates that a server has violated our permissive moderation policy, suggesting the server might be spam, malware, or illegal. Aggregators may prefer to remove these servers from their index.</p></details>

## 担任子注册

子注册是聚合器，它也执行由 MCP 注册处定义的OpenAPI光谱。 这使得客户端，如 MCP 宿主应用，通过标准化接口消耗服务器元数据。

[OpenAPI spec](https://github.com/modelcontextprotocol/registry/blob/main/docs/reference/api/openapi.yaml)

<details class="mcp-en"><summary>英文对照</summary><p>A subregistry is an aggregator that also implements the OpenAPI spec defined by the MCP Registry. This allows clients, such as MCP host applications, to consume server metadata via a standardized interface.</p></details>

子注册Try OpenAPI spec允许子注册通过 `_meta` 字段注入自定义元数据。 例如，子注册可以输入用户的评级，下载计数，以及安全扫描结果：

<details class="mcp-en"><summary>英文对照</summary><p>The subregistry OpenAPI spec allows subregistries to inject custom metadata via the &#96;_meta&#96; field. For example, a subregistry could inject user ratings, download counts, and security scan results:</p></details>

*json server.json highlight17-26*

<pre v-pre><code>{&#10;  "$schema": "https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json",&#10;  "name": "io.github.username/email-integration-mcp",&#10;  "title": "Email Integration",&#10;  "description": "Send emails and manage email accounts",&#10;  "version": "1.0.0",&#10;  "packages": [&#10;    {&#10;      "registryType": "npm",&#10;      "identifier": "@username/email-integration-mcp",&#10;      "version": "1.0.0",&#10;      "transport": {&#10;        "type": "stdio"&#10;      }&#10;    }&#10;  ],&#10;  "_meta": {&#10;    "com.example.subregistry/custom": {&#10;      "user_rating": 4.5,&#10;      "download_count": 12345,&#10;      "security_scan": {&#10;        "last_scanned": "2025-10-23T12:00:00Z",&#10;        "vulnerabilities_found": 0&#10;      }&#10;    }&#10;  }&#10;}</code></pre>

我们建议将自定义元数据置于一个反映子注册的密钥下(如以上例子中的 `"com.example.subregistry/custom"` ).

<details class="mcp-en"><summary>英文对照</summary><p>We recommend that custom metadata be put under a key that reflects the subregistry (e.g., &#96;"com.example.subregistry/custom"&#96; in the above example).</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
