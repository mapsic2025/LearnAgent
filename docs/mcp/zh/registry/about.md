---
title: "MCP 注册表"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# MCP 注册表

[译文目录](/mcp/official)　/　MCP 注册表　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/registry/about.mdx)

> The MCP Registry
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

**说明**

MCP 书记官处目前处于预览阶段。 在普遍提供之前，可能发生中断的改变或数据重排。 遇到任何问题请在 GitHub 上报。

[GitHub](https://github.com/modelcontextprotocol/registry/issues)

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry is currently in preview. Breaking changes or data resets may occur before general availability. If you encounter any issues, please report them on GitHub.</p></details>

MCP Registry 是面向公开可访问的 MCP 服务器的官方集中式元数据仓库，得到 Anthropic、GitHub、PulseMCP、Microsoft 等 MCP 生态主要贡献者的支持。

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry is the official centralized metadata repository for publicly accessible MCP servers, backed by major trusted contributors to the MCP ecosystem such as Anthropic, GitHub, PulseMCP, and Microsoft.</p></details>

MCP 书记官处规定：

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry provides:</p></details>

- 服务器创建者发布其服务器元数据的一个单一地点

<details class="mcp-en"><summary>英文对照</summary><p>- A single place for server creators to publish metadata about their servers</p></details>

-通过DNS核查进行命名空间管理

<details class="mcp-en"><summary>英文对照</summary><p>- Namespace management through DNS verification</p></details>

- 用于 MCP 客户端和聚合器的REST API，以发现可用的服务器

<details class="mcp-en"><summary>英文对照</summary><p>- A REST API for MCP clients and aggregators to discover available servers</p></details>

- 标准化安装和配置信息

<details class="mcp-en"><summary>英文对照</summary><p>- Standardized installation and configuration information</p></details>

服务器元数据以标准化 `server.json` 格式存储，包含：

[server.json format](https://github.com/modelcontextprotocol/registry/blob/main/docs/reference/server-json/draft/server.schema.json)

<details class="mcp-en"><summary>英文对照</summary><p>Server metadata is stored in a standardized &#96;server.json&#96; format, which contains:</p></details>

- 服务器独有的名称(例如 `io.github.user/server-name` )

<details class="mcp-en"><summary>英文对照</summary><p>- The server's unique name (e.g., &#96;io.github.user/server-name&#96;)</p></details>

- 服务器的位置(例如 npm 包名称、远程服务器 URL)

<details class="mcp-en"><summary>英文对照</summary><p>- Where to locate the server (e.g., npm package name, remote server URL)</p></details>

- 执行指示(例如，命令线参数，env vars)

<details class="mcp-en"><summary>英文对照</summary><p>- Execution instructions (e.g., command-line args, env vars)</p></details>

-其他发现数据(例如描述、服务器能力)

<details class="mcp-en"><summary>英文对照</summary><p>- Other discovery data (e.g., description, server capabilities)</p></details>

## MCP 登记册生态系统

MCP 登记册是生态系统的一部分，它看起来类似：

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry is part of an ecosystem that looks something like:</p></details>

MCP 登记生态系统

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry ecosystem</p></details>

### 与软件包注册的关系

包注册——如npm,PyPI，和Docker Hub——包含代码和二进制的寄主包。

<details class="mcp-en"><summary>英文对照</summary><p>Package registries — such as npm, PyPI, and Docker Hub — host packages with code and binaries.</p></details>

MCP 登记册中载有指向这些软件包的元数据。

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry hosts metadata that points to those packages.</p></details>

例如，一个 `weather-mcp` 包可以在npm上托管， MCP 注册处的元数据可以将"weather v1.2.0"服务器映射到 `npm:weather-mcp` .

<details class="mcp-en"><summary>英文对照</summary><p>For example, a &#96;weather-mcp&#96; package could be hosted on npm, and metadata in the MCP Registry could map the "weather v1.2.0" server to &#96;npm:weather-mcp&#96;.</p></details>

软件包类型指南列出了所支持的软件包类型和注册。 今后可根据社区需求支持更多的一揽子登记。 如果您想为软件包注册建立支持，请打开一个问题。

[open an issue](https://github.com/modelcontextprotocol/registry)

<details class="mcp-en"><summary>英文对照</summary><p>The Package Types guide lists the supported package types and registries. More package registries may be supported in the future based on community demand. If you are interested in building support for a package registry, please open an issue.</p></details>

### 与服务器开发者的关系

MCP 注册处既支持开源服务器，也支持开源服务器。 服务器开发者只要服务器的安装方法公开(如在公共注册处的npm包或Docker图像)，就可以向注册处公布他们的服务器元数据\_或\_服务器本身是公开的(如不局限于私人网络的远程服务器).

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry supports both open-source and closed-source servers. Server developers can publish their server's metadata to the registry as long as the server's installation method is publicly available (e.g., an npm package or a Docker image on a public registry) _or_ the server itself is publicly accessible (e.g., a remote server that is not restricted to private networks).</p></details>

MCP 注册处不支持私人服务器。 私人服务器是那些仅供狭义用户访问的服务器。 例如，在私人网络(如 `mcp.acme-corp.internal` )或私人软件包注册处(如。 `npx -y @acme/mcp --registry https://artifactory.acme-corp.internal/npm`). 如果你想发布私人服务器，我们建议您托管自己的私人 MCP 注册，并在那里添加。

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry does not support private servers. Private servers are those that are only accessible to a narrow set of users. For example, servers published on a private network (like &#96;mcp.acme-corp.internal&#96;) or on private package registries (e.g. &#96;npx -y @acme/mcp --registry https://artifactory.acme-corp.internal/npm&#96;). If you want to publish private servers, we recommend that you host your own private MCP registry and add them there.</p></details>

### 与下游综合体的关系

MCP 登记册主要用于下游聚合器，如 MCP 服务器市场。

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry is intended to be consumed primarily by downstream aggregators, such as MCP server marketplaces.</p></details>

MCP 书记官处主机元数据被故意置之不理。 下游聚合器可以提供校准或额外的元数据，如社区评级。

<details class="mcp-en"><summary>英文对照</summary><p>The metadata hosted by the MCP Registry is deliberately unopinionated. Downstream aggregators can provide curation or additional metadata such as community ratings.</p></details>

我们期望下游聚合器会使用 MCP 登记API定期但不经常地(例如每小时一次)调取新的元数据。 更多信息见 MCP 登记汇总指南。

<details class="mcp-en"><summary>英文对照</summary><p>We expect that downstream aggregators will use the MCP Registry API to pull new metadata on a regular but infrequent basis (for example, once per hour). See the MCP Registry Aggregators guide for more information.</p></details>

### 与其他 MCP 登记机构的关系

除了一个公共的REST API, MCP 注册处定义了一个OpenAPI的规范，其他 MCP 注册处可以执行，以便为 MCP 宿主应用提供标准化的接口。

[OpenAPI spec](https://github.com/modelcontextprotocol/registry/blob/main/docs/reference/api/openapi.yaml)

<details class="mcp-en"><summary>英文对照</summary><p>In addition to a public REST API, the MCP Registry defines an OpenAPI spec that other MCP registries can implement in order to provide a standardized interface for MCP host applications.</p></details>

我们期望许多下游聚合器会实施这一接口。 私人 MCP 登记册也可以加以实施，以便从现有的宿主应用支持中受益。

<details class="mcp-en"><summary>英文对照</summary><p>We expect that many downstream aggregators will implement this interface. Private MCP registries can implement it as well to benefit from existing host application support.</p></details>

注意官方 MCP 注册码库并非为自宿而设计，注册维护者无法为这个使用案例提供支持。 如果你选择叉子，你需要独立维护和操作它。

<details class="mcp-en"><summary>英文对照</summary><p>Note that the official MCP Registry codebase is not designed for self-hosting, and the registry maintainers cannot provide support for this use case. If you choose to fork it, you would need to maintain and operate it independently.</p></details>

### 与 MCP 宿主应用的关系

MCP 登记册无意直接为宿主应用所消耗。 相反，宿主应用应通过符合官方 MCP 注册的OpenAPI规范的REST API，消耗其他 MCP 个登记册，如下游市场。

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry is not intended to be directly consumed by host applications. Instead, host applications should consume other MCP registries, such as downstream marketplaces, via a REST API conforming to the official MCP Registry's OpenAPI spec.</p></details>

## 信任和安全

### 正在验证服务器认证

MCP 注册处使用命名空间认证来确保服务器来自其声称的来源。 服务器名称遵循一个反向DNS格式(如 `io.github.username/server` 或 `com.example/server` )，将其与已核实的 GitHub 账户或域链接。

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry uses namespace authentication to ensure that servers come from their claimed sources. Server names follow a reverse DNS format (like &#96;io.github.username/server&#96; or &#96;com.example/server&#96;) that ties them to verified GitHub accounts or domains.</p></details>

这个命名空间系统确保只有一个 GitHub 账户或域的合法拥有者才能在该命名空间下发布服务器，在生态系统中提供信任和问责。 认证方法详情，请参见认证指南。

<details class="mcp-en"><summary>英文对照</summary><p>This namespace system ensures that only the legitimate owner of a GitHub account or domain can publish servers under that namespace, providing trust and accountability in the ecosystem. For details on authentication methods, see the Authentication guide.</p></details>

### 安全扫描

MCP 书记官处将安保扫描工作下放至：

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry delegates security scanning to:</p></details>

- 基础软件包登记册——npm、PyPI、Docker Hub和其他软件包登记册进行自己的安全扫描和脆弱性检测。

<details class="mcp-en"><summary>英文对照</summary><p>- Underlying package registries — npm, PyPI, Docker Hub, and other package registries perform their own security scanning and vulnerability detection.</p></details>

- 下游聚合器—— MCP 登记聚合器和市场可以实施额外的安全检查，评级，或管理。

<details class="mcp-en"><summary>英文对照</summary><p>- Downstream aggregators — MCP Registry aggregators and marketplaces can implement additional security checks, ratings, or curation.</p></details>

MCP 登记册侧重于命名空间认证和元数据托管，同时依靠更广泛的生态系统对实际服务器代码进行安全扫描。

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry focuses on namespace authentication and metadata hosting, while relying on the broader ecosystem for security scanning of actual server code.</p></details>

### 垃圾邮件预防

MCP 书记官处使用多种机制防止垃圾邮件：

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry uses multiple mechanisms to prevent spam:</p></details>

- 命名空间认证要求 —— 出版商必须通过 GitHub ,DNS，或HTTP挑战来验证其命名空间的所有权，防止任意的垃圾邮件提交。

<details class="mcp-en"><summary>英文对照</summary><p>- Namespace authentication requirements — Publishers must verify ownership of their namespace through GitHub, DNS, or HTTP challenges, preventing arbitrary spam submissions.</p></details>

-字符限制和验证——自由形式字段有严格的字符限制和regex验证以防止滥用。

<details class="mcp-en"><summary>英文对照</summary><p>- Character limits and validation — Free-form fields have strict character limits and regex validation to prevent abuse.</p></details>

- 手动拆卸——注册维护者可以手动移除垃圾邮件或恶意服务器。 有关删除的内容，详见“温和政策”。

<details class="mcp-en"><summary>英文对照</summary><p>- Manual takedown — The registry maintainers can manually remove spam or malicious servers. See the Moderation Policy for details on what content is removed.</p></details>

正在考虑的未来垃圾邮件预防措施包括更严格的限制费率、基于AI的垃圾邮件检测以及社区报告能力。

<details class="mcp-en"><summary>英文对照</summary><p>Future spam prevention measures under consideration include stricter rate limiting, AI-based spam detection, and community reporting capabilities.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
