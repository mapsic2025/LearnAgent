---
title: "注册表内容审核政策"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 注册表内容审核政策

[译文目录](/mcp/official)　/　MCP 注册表　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/registry/moderation-policy.mdx)

> The MCP Registry Moderation Policy
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

**说明**

MCP 书记官处目前处于预览阶段。 在普遍提供之前，可能发生中断的改变或数据重排。 遇到任何问题请在 GitHub 上报。

[GitHub](https://github.com/modelcontextprotocol/registry/issues)

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry is currently in preview. Breaking changes or data resets may occur before general availability. If you encounter any issues, please report them on GitHub.</p></details>

TL;DR: MCP 书记官处相当宽容! 我们只删除非法内容、恶意软件、垃圾邮件和完全破损的服务器。

<details class="mcp-en"><summary>英文对照</summary><p>TL;DR: The MCP Registry is quite permissive! We only remove illegal content, malware, spam, and completely broken servers.</p></details>

## 适用范围

这项政策适用于 `registry.modelcontextprotocol.io` 的官方 MCP 登记机构。

<details class="mcp-en"><summary>英文对照</summary><p>This policy applies to the official MCP Registry at &#96;registry.modelcontextprotocol.io&#96;.</p></details>

子公司可能有自己的温和政策。 如果您对特定子注册的内容有疑问，请直接联系他们。

<details class="mcp-en"><summary>英文对照</summary><p>Subregistries may have their own moderation policies. If you have questions about content on a specific subregistry, please contact them directly.</p></details>

## 免责声明

MCP 登记处不保证节制，消费者应承担最小到最小的节制。

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry does not make guarantees about moderation, and consumers should assume minimal-to-no moderation.</p></details>

MCP 登记册是一个社区支助的项目，我们的积极节制能力有限。 我们主要依靠上游一揽子登记册(如国家预防机制、PyPI和Docker)或下游次登记册(如 GitHub MCP 登记册)来进行更深入的节制。

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry is a community supported project, and we have limited active moderation capabilities. We largely rely on upstream package registries (like NPM, PyPI, and Docker) or downstream subregistries (like the GitHub MCP Registry) to do more in-depth moderation.</p></details>

这意味着 MCP 注册中可能存在内容，应该根据这项政策删除，但我们还没有删除。 消费者应当对报废数据进行相应的处理。

<details class="mcp-en"><summary>英文对照</summary><p>This means there may be content in the MCP Registry that should be removed under this policy, but which we haven't yet removed. Consumers should treat scraped data accordingly.</p></details>

## 我们删除的

我们将删除包含以下内容的服务器：

<details class="mcp-en"><summary>英文对照</summary><p>We will remove servers that contain:</p></details>

- 非法内容，包括淫秽内容、侵犯版权和黑客工具

<details class="mcp-en"><summary>英文对照</summary><p>- Illegal content, which includes obscene content, copyright violations, and hacking tools</p></details>

- 恶意，不管意图

<details class="mcp-en"><summary>英文对照</summary><p>- Malware, regardless of intentions</p></details>

- 垃圾邮件，特别是破坏登记册的大规模创建服务器。 实例：

<details class="mcp-en"><summary>英文对照</summary><p>- Spam, especially mass-created servers that disrupt the registry. Examples:</p></details>

- 同一服务器多次以不同名称提交

<details class="mcp-en"><summary>英文对照</summary><p>- The same server being submitted multiple times under different names</p></details>

- 服务器除了提供固定的响应还有一些营销副本

<details class="mcp-en"><summary>英文对照</summary><p>- A server that doesn't do anything but provide a fixed response with some marketing copy</p></details>

- 服务器，其描述包含销售副本和不相关的执行

<details class="mcp-en"><summary>英文对照</summary><p>- A server with a description stuffed with marketing copy and an unrelated implementation</p></details>

- 服务器无法运行

<details class="mcp-en"><summary>英文对照</summary><p>- Non-functioning servers</p></details>

## 我们不删除的

一般来说，我们相信登记册应保持开放，并促使温和地进行次登记。 因此，我们不会删除：

<details class="mcp-en"><summary>英文对照</summary><p>Generally, we believe in keeping the registry open and pushing moderation to subregistries. We therefore won't remove:</p></details>

- 低质量或buggy服务器

<details class="mcp-en"><summary>英文对照</summary><p>- Low-quality or buggy servers</p></details>

- 安全薄弱的服务器

<details class="mcp-en"><summary>英文对照</summary><p>- Servers with security vulnerabilities</p></details>

- 与其他服务器一样的服务器

<details class="mcp-en"><summary>英文对照</summary><p>- Servers that do the same thing as other servers</p></details>

- 提供或包含成人内容的服务器

<details class="mcp-en"><summary>英文对照</summary><p>- Servers that provide or contain adult content</p></details>

## 如何清除工作

当我们移除一个服务器时，我们设定服务器的 `status` 到 `"deleted"` ，但服务器的元数据仍然可以通过 MCP 注册API访问。 聚合器随后可以从它们的索引中移除服务器。

<details class="mcp-en"><summary>英文对照</summary><p>When we remove a server, we set the server's &#96;status&#96; to &#96;"deleted"&#96;, but the server's metadata remains accessible via the MCP Registry API. Aggregators may then remove the server from their indexes.</p></details>

在极端情况下，我们可能会覆盖或抹去服务器的元数据。 例如，如果元数据本身是非法的。

<details class="mcp-en"><summary>英文对照</summary><p>In extreme cases, we may overwrite or erase the server's metadata. For example, if the metadata itself is unlawful.</p></details>

## 上诉

你觉得我们犯了错误吗? 打开我们 GitHub 仓库的一期，内容是：

[GitHub repository](https://github.com/modelcontextprotocol/registry)

<details class="mcp-en"><summary>英文对照</summary><p>Think we made a mistake? Open an issue on our GitHub repository with:</p></details>

- 服务器的名称

<details class="mcp-en"><summary>英文对照</summary><p>- The name of the server</p></details>

-为什么你认为服务器不符合以上标准去除

<details class="mcp-en"><summary>英文对照</summary><p>- Why you believe the server doesn't meet the above criteria for removal</p></details>

## 修改本政策

我们还在学习如何最好地管理 MCP 登记! 因此，我们最终可能会改变这一政策。

<details class="mcp-en"><summary>英文对照</summary><p>We're still learning how best to run the MCP Registry! As such, we might end up changing this policy in the future.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
