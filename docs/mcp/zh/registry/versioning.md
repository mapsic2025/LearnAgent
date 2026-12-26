---
title: "已发布服务器的版本管理"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 已发布服务器的版本管理

[译文目录](/mcp/official)　/　MCP 注册表　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/registry/versioning.mdx)

> Versioning Published MCP Servers
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

**说明**

MCP 书记官处目前处于预览阶段。 在普遍提供之前，可能发生中断的改变或数据重排。 遇到任何问题请在 GitHub 上报。

[GitHub](https://github.com/modelcontextprotocol/registry/issues)

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry is currently in preview. Breaking changes or data resets may occur before general availability. If you encounter any issues, please report them on GitHub.</p></details>

MCP 服务器 必须 在 `server.json` 中定义一个版本字符串。 例如：

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers MUST define a version string in &#96;server.json&#96;. For example:</p></details>

*json server.json highlight6*

<pre v-pre><code>{&#10;  "$schema": "https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json",&#10;  "name": "io.github.username/email-integration-mcp",&#10;  "title": "Email Integration",&#10;  "description": "Send emails and manage email accounts",&#10;  "version": "1.0.0",&#10;  "packages": [&#10;    {&#10;      "registryType": "npm",&#10;      "identifier": "@username/email-integration-mcp",&#10;      "version": "1.0.0",&#10;      "transport": {&#10;        "type": "stdio"&#10;      }&#10;    }&#10;  ]&#10;}</code></pre>

版本字符串 必须 服务器的每个出版物都是独有的。 版本字符串(和其他元数据)一旦发布，就不能更改。

<details class="mcp-en"><summary>英文对照</summary><p>The version string MUST be unique for each publication of the server. Once published, the version string (and other metadata) cannot be changed.</p></details>

## 版本格式

MCP 注册员建议语义化版本，但支持任何版本字符串格式。 当服务器发布时， MCP 注册局将尝试将其版本解析为语义版本字符串，以进行排序，并在适当时将版本标为"最晚". 如果解析失败，该版本将永远标注为"最新".

[semantic versioning](https://semver.org/)

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry recommends semantic versioning, but supports any version string format. When a server is published, the MCP Registry will attempt to parse its version as a semantic version string for sorting purposes, and will mark the version as "latest" if appropriate. If parsing fails, the version will always be marked as "latest".</p></details>

**警告**

如果服务器使用语义版本字符串但发布一个符合\_not\_语义版本的新版本，即使它会在其他语义版本字符串之前排序，新版本也会被标记为"最晚".

<details class="mcp-en"><summary>英文对照</summary><p>If a server uses semantic version strings but publishes a new version that does _not_ conform to semantic versioning, the new version will be marked as "latest" even if it would otherwise be sorted before the semantic version strings.</p></details>

作为防止错误的机制， MCP 注册处禁止似乎指代版本范围的版本字符串。

<details class="mcp-en"><summary>英文对照</summary><p>As an error prevention mechanism, the MCP Registry prohibits version strings that appear to refer to ranges of versions.</p></details>

| 示例<br><small>Example</small> | 类型<br><small>Type</small> | 指导<br><small>Guidance</small> |
| --- | --- | --- |
| `1.0.0` | 语义版本<br><small>semantic version</small> | 建议<br><small>Recommended</small> |
| `2.1.3-alpha` | 语义预释<br><small>semantic prerelease</small> | 建议<br><small>Recommended</small> |
| `1.0.0-beta.1` | 语义预释<br><small>semantic prerelease</small> | 建议<br><small>Recommended</small> |
| `3.0.0-rc.2` | 语义预释<br><small>semantic prerelease</small> | 建议<br><small>Recommended</small> |
| `2025.11.25` | 语义日期<br><small>semantic date</small> | 建议<br><small>Recommended</small> |
| `2025.6.18` | 语义日期<br><small>semantic date</small> | 建议(QQCaution!) !<br><small>Recommended (⚠️Caution!⚠️)</small> |
| `2025.06.18` | 非语义日期<br><small>non-semantic date</small> | 允许( QQCaution !@%%%)<br><small>Allowed (⚠️Caution!⚠️)</small> |
| `2025-06-18` | 非语义日期<br><small>non-semantic date</small> | 允许<br><small>Allowed</small> |
| `v1.0` | 前缀版本<br><small>prefixed version</small> | 允许<br><small>Allowed</small> |
| `^1.2.3` | 版本范围<br><small>version range</small> | 禁止的<br><small>Prohibited</small> |
| `~1.2.3` | 版本范围<br><small>version range</small> | 禁止的<br><small>Prohibited</small> |
| `>=1.2.3` | 版本范围<br><small>version range</small> | 禁止的<br><small>Prohibited</small> |
| `<=1.2.3` | 版本范围<br><small>version range</small> | 禁止的<br><small>Prohibited</small> |
| `>1.2.3` | 版本范围<br><small>version range</small> | 禁止的<br><small>Prohibited</small> |
| `<1.2.3` | 版本范围<br><small>version range</small> | 禁止的<br><small>Prohibited</small> |
| `1.x` | 版本范围<br><small>version range</small> | 禁止的<br><small>Prohibited</small> |
| `1.2.*` | 版本范围<br><small>version range</small> | 禁止的<br><small>Prohibited</small> |
| `1 - 2` | 版本范围<br><small>version range</small> | 禁止的<br><small>Prohibited</small> |
| `1.2 &#124;&#124; 1.3` | 版本范围<br><small>version range</small> | 禁止的<br><small>Prohibited</small> |

## 最佳实践

### 使用语义版本

使用语义化版本字符串。

[semantic versioning](https://semver.org/)

<details class="mcp-en"><summary>英文对照</summary><p>Use semantic versioning for version strings.</p></details>

### 以软件包版本对齐服务器版本

对于本地服务器，将服务器版本与基础软件包版本一致，以防止混淆：

<details class="mcp-en"><summary>英文对照</summary><p>For local servers, align the server version with the underlying package version in order to prevent confusion:</p></details>

*json server.json highlight27*

<pre v-pre><code>{&#10;  "version": "1.2.3",&#10;  "packages": [&#10;    {&#10;      "registryType": "npm",&#10;      "identifier": "@my-username/my-server",&#10;      "version": "1.2.3",&#10;      "transport": {&#10;        "type": "stdio"&#10;      }&#10;    }&#10;  ]&#10;}</code></pre>

如果有多个内在包，请使用服务器版本来表示总体发行版本：

<details class="mcp-en"><summary>英文对照</summary><p>If there are multiple underlying packages, use the server version to indicate the overall release version:</p></details>

*json server.json highlight2715*

<pre v-pre><code>{&#10;  "version": "1.3.0",&#10;  "packages": [&#10;    {&#10;      "registryType": "npm",&#10;      "identifier": "@my-username/my-server",&#10;      "version": "1.3.0",&#10;      "transport": {&#10;        "type": "stdio"&#10;      }&#10;    },&#10;    {&#10;      "registryType": "nuget",&#10;      "identifier": "MyUsername.MyServer",&#10;      "version": "1.0.0",&#10;      "transport": {&#10;        "type": "stdio"&#10;      }&#10;    }&#10;  ]&#10;}</code></pre>

### 用远程 API 版本对齐服务器版本

对于带有API版本的远程服务器，服务器版本应当与API版本保持一致：

<details class="mcp-en"><summary>英文对照</summary><p>For remote servers with an API version, the server version should align with the API version:</p></details>

*json server.json highlight26*

<pre v-pre><code>{&#10;  "version": "2.1.0",&#10;  "remotes": [&#10;    {&#10;      "type": "streamable-http",&#10;      "url": "https://api.myservice.com/mcp/v2.1"&#10;    }&#10;  ]&#10;}</code></pre>

### 仅用于书记官处更新的预发版本

如果您预计会多次发布服务器\_不修改基础软件包或远程 URL ——例如，更新元数据的其他部分—— 使用语义预释版本：

<details class="mcp-en"><summary>英文对照</summary><p>If you anticipate publishing a server multiple times _without_ changing the underlying package or remote URL — for example, to update other parts of the metadata — use semantic prerelease versions:</p></details>

*json server.json highlight2*

<pre v-pre><code>{&#10;  "version": "1.2.3-1",&#10;  "packages": [&#10;    {&#10;      "registryType": "npm",&#10;      "identifier": "@my-username/my-server",&#10;      "version": "1.2.3",&#10;      "transport": {&#10;        "type": "stdio"&#10;      }&#10;    }&#10;  ]&#10;}</code></pre>

**警告**

根据语义版本，像 `1.2.3-1` 这样的预释版本在常规语义版本之前排序，比如 `1.2.3` . 因此，如果发布一个预释版本\_after\_其对应的正则版本，预释版本将不会被标记为"最新".

<details class="mcp-en"><summary>英文对照</summary><p>According to semantic versioning, prerelease versions such as &#96;1.2.3-1&#96; are sorted before regular semantic versions such as &#96;1.2.3&#96;. Therefore, if you publish a prerelease version _after_ its corresponding regular version, the prerelease version will not be marked as "latest".</p></details>

## 建议

MCP 登记汇总器 应该 :

<details class="mcp-en"><summary>英文对照</summary><p>MCP Registry aggregators SHOULD:</p></details>

1. 试图尽可能将版本解释为语义版本

<details class="mcp-en"><summary>英文对照</summary><p>1. Attempt to interpret versions as semantic versions when possible</p></details>

2. 使用以下版本的比较规则：

<details class="mcp-en"><summary>英文对照</summary><p>2. Use the following version comparison rules:</p></details>

-如果一个版本被标为"最晚"，就当是后来

<details class="mcp-en"><summary>英文对照</summary><p>- If one version is marked as "latest", treat it as later</p></details>

-如果两个版本都是有效的语义版本，则使用语义版本比较规则

<details class="mcp-en"><summary>英文对照</summary><p>- If both versions are valid semantic versions, use semantic versioning comparison rules</p></details>

-如果两个版本都不是有效的语义版本，则比较已公布的时间戳

<details class="mcp-en"><summary>英文对照</summary><p>- If neither versions are valid semantic versions, compare published timestamp</p></details>

-如果一个版本是有效的语义版本，而另一个版本不是，则将语义版本作为以后的处理

<details class="mcp-en"><summary>英文对照</summary><p>- If one version is a valid semantic version and the other is not, treat the semantic version as later</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
