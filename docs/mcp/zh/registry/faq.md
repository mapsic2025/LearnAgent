---
title: "常见问题"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 常见问题

[译文目录](/mcp/official)　/　MCP 注册表　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/registry/faq.mdx)

> Frequently Asked Questions
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

**说明**

MCP 书记官处目前处于预览阶段。 在普遍提供之前，可能发生中断的改变或数据重排。 遇到任何问题请在 GitHub 上报。

[GitHub](https://github.com/modelcontextprotocol/registry/issues)

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry is currently in preview. Breaking changes or data resets may occur before general availability. If you encounter any issues, please report them on GitHub.</p></details>

## 常规

### "官方 MCP 登记"," MCP 登记"," MCP 登记"," MCP 登记API"等有什么区别?

- " MCP 注册API"——一个执行 MCP 注册所定义的OpenAPI光谱的API.

[OpenAPI spec](https://github.com/modelcontextprotocol/registry/blob/main/docs/reference/api/openapi.yaml)

<details class="mcp-en"><summary>英文对照</summary><p>- "MCP Registry API" — An API that implements the OpenAPI spec defined by the MCP Registry.</p></details>

-"官方 MCP 注册API"——RESTAPI服务于 `https://registry.modelcontextprotocol.io` ，这是 MCP 注册API的超集。 其OpenAPI spec可下载自 https://registry.modelcontextprotocol.io/openapi.yaml.

[参考链接](https://registry.modelcontextprotocol.io/openapi.yaml)

<details class="mcp-en"><summary>英文对照</summary><p>- "Official MCP Registry API" — The REST API served at &#96;https://registry.modelcontextprotocol.io&#96;, which is a superset of the MCP Registry API. Its OpenAPI spec can be downloaded from https://registry.modelcontextprotocol.io/openapi.yaml.</p></details>

- " MCP 登记"——提供 MCP 登记API的第三方服务。

<details class="mcp-en"><summary>英文对照</summary><p>- "MCP registry" — A third-party service that provides an MCP Registry API.</p></details>

-"官方 MCP 登记"(或" MCP 登记")——服务生活 `https://registry.modelcontextprotocol.io` .

<details class="mcp-en"><summary>英文对照</summary><p>- "Official MCP Registry" (or "The MCP Registry") — The service that lives at &#96;https://registry.modelcontextprotocol.io&#96;.</p></details>

### 我可以删除/ 取消我的服务器吗 ?

是的，你可以使用 `mcp-publisher status` 命令，将服务器状态更改为 `deleted` :

<details class="mcp-en"><summary>英文对照</summary><p>Yes, you can change your server's status to &#96;deleted&#96; using the &#96;mcp-publisher status&#96; command:</p></details>

*bash*

<pre v-pre><code># Delete a specific version&#10;mcp-publisher status --status deleted --message "No longer maintained" \&#10;  io.github.my-username/my-server 1.0.0&#10;&#10;# Delete all versions&#10;mcp-publisher status --status deleted --all-versions --message "Project archived" \&#10;  io.github.my-username/my-server</code></pre>

已删除的服务器被隐藏在默认的API列表中，但仍可以以 `include_deleted=true` 检索。 您可以通过将其状态设置为 `active` 来恢复已删除的服务器。

<details class="mcp-en"><summary>英文对照</summary><p>Deleted servers are hidden from default API listings but can still be retrieved with &#96;include_deleted=true&#96;. You can restore a deleted server by setting its status back to &#96;active&#96;.</p></details>

注意：服务器元数据永远不会被永久从注册中移除。 `deleted` 状态隐藏服务器不被发现，但保留了历史记录。

<details class="mcp-en"><summary>英文对照</summary><p>Note: Server metadata is never permanently removed from the registry. The &#96;deleted&#96; status hides the server from discovery but preserves the historical record.</p></details>

### 我该怎么更新我的服务器元数据?

提交新 `server.json` ，并带有独特的版本字符串。 一旦发布，版本元数据是不可改变的(类似于npm).

<details class="mcp-en"><summary>英文对照</summary><p>Submit a new &#96;server.json&#96; with a unique version string. Once published, version metadata is immutable (similar to npm).</p></details>

### 出版时我能添加自定义元数据吗?

是的，在向登记册发布时， `_meta.io.modelcontextprotocol.registry/publisher-provided` 下的自定义元数据被保留。 这使得您可以包含您出版过程中特有的自定义元数据。

<details class="mcp-en"><summary>英文对照</summary><p>Yes, custom metadata under &#96;_meta.io.modelcontextprotocol.registry/publisher-provided&#96; is preserved when publishing to the registry. This allows you to include custom metadata specific to your publishing process.</p></details>

**警告**

设有4KB尺寸限制(4096字节JSON). 如果超过这个限制，出版将失败。

<details class="mcp-en"><summary>英文对照</summary><p>There is a 4KB size limit (4096 bytes of JSON). Publishing will fail if this limit is exceeded.</p></details>

## 报告问题

### 如果我需要报告垃圾邮件或恶意服务器呢?

1. 将滥用情况报告给基本包登记册(例如： 国家预防机制、PyPI、DockerHub等);

<details class="mcp-en"><summary>英文对照</summary><p>1. Report it as abuse to the underlying package registry (e.g. NPM, PyPI, DockerHub, etc.); and</p></details>

2. 在登记簿上提出 GitHub 个问题，并开始标题 `Abuse report: `

<details class="mcp-en"><summary>英文对照</summary><p>2. Raise a GitHub issue on the registry repo with a title beginning &#96;Abuse report: &#96;</p></details>

### 如果我需要报告登记处本身的安全弱点呢?

跟着 MCP 社区安全。md.

[the MCP community SECURITY.md](https://github.com/modelcontextprotocol/.github/blob/main/SECURITY.md)

<details class="mcp-en"><summary>英文对照</summary><p>Follow the MCP community SECURITY.md.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
