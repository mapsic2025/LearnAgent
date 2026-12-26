---
title: "连接远程 MCP 服务器"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 连接远程 MCP 服务器

[译文目录](/mcp/official)　/　2024-11-05 · 历史版本　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2024-11-05/develop/connect-remote-servers.mdx)

> Connect to remote MCP Servers
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

学习如何将Claude与远程 MCP 服务器连接起来，并扩展其使用互联网托管工具和数据源的能力

<details class="mcp-en"><summary>英文对照</summary><p>Learn how to connect Claude to remote MCP servers and extend its capabilities with internet-hosted tools and data sources</p></details>

远程 MCP 服务器将AI应用程序的能力扩展至您本地环境之外，提供互联网托管工具，服务和数据源的获取。 通过连接远程 MCP 服务器，将AI助手从有用的工具转变为能够处理复杂，多步骤项目的知情队友，并可以实时访问外部资源。

<details class="mcp-en"><summary>英文对照</summary><p>Remote MCP servers extend AI applications' capabilities beyond your local environment, providing access to internet-hosted tools, services, and data sources. By connecting to remote MCP servers, you transform AI assistants from helpful tools into informed teammates capable of handling complex, multi-step projects with real-time access to external resources.</p></details>

现在许多客户端支持远程 MCP 服务器，使得各种集成的可能性得以实现。 本指南以Claude为例，演示了如何连接到远程 MCP 服务器，是众多支持 MCP 的客户端之一。 虽然我们通过Custom Connectors专注于Claude的实施，但概念广泛适用于其他 MCP - 兼容客户端。

[Claude](https://claude.ai/)

<details class="mcp-en"><summary>英文对照</summary><p>Many clients now support remote MCP servers, enabling a wide range of integration possibilities. This guide demonstrates how to connect to remote MCP servers using Claude as an example, one of the many clients that support MCP. While we focus on Claude's implementation through Custom Connectors, the concepts apply broadly to other MCP-compatible clients.</p></details>

## 了解远程 MCP 服务器

远程 MCP 服务器的功能与本地 MCP 服务器相似，但被托管在互联网上，而不是您的本地机器。 他们揭露了Claude可以用来代表你执行任务的工具，提示和资源。 这些服务器可以与项目管理工具，文件系统，代码寄存器，以及任何其他API启用的服务等各种服务融合。

<details class="mcp-en"><summary>英文对照</summary><p>Remote MCP servers function similarly to local MCP servers but are hosted on the internet rather than your local machine. They expose tools, prompts, and resources that Claude can use to perform tasks on your behalf. These servers can integrate with various services such as project management tools, documentation systems, code repositories, and any other API-enabled service.</p></details>

远程 MCP 服务器的关键优势在于其可访问性。 与需要在每个设备上安装和配置的本地服务器不同，远程服务器可以从任何 MCP 客户端中获取，并有互联网连接。 这使得它们成为网络AI应用程序的理想，强调易用性的集成，以及需要服务器侧处理或认证的服务。

<details class="mcp-en"><summary>英文对照</summary><p>The key advantage of remote MCP servers is their accessibility. Unlike local servers that require installation and configuration on each device, remote servers are available from any MCP client with an internet connection. This makes them ideal for web-based AI applications, integrations that emphasize ease of use, and services that require server-side processing or authentication.</p></details>

## 是什么自定义连接器?

自定义连接器充当Claude和远程 MCP 服务器之间的桥梁。 这使得你能够直接连接Claude与对工作流程最重要的工具和数据源，使Claude能够在你最喜欢的软件内运行，并从外部工具的完整背景中吸取洞察力。

<details class="mcp-en"><summary>英文对照</summary><p>Custom Connectors serve as the bridge between Claude and remote MCP servers. They allow you to connect Claude directly to the tools and data sources that matter most to your workflows, enabling Claude to operate within your favorite software and draw insights from the complete context of your external tools.</p></details>

使用自定义连接器，您可以：

<details class="mcp-en"><summary>英文对照</summary><p>With Custom Connectors, you can:</p></details>

- 连接Claude与第三方开发者提供的现有远程 MCP 服务器

[参考链接](https://support.anthropic.com/en/articles/11175166-getting-started-with-custom-connectors-using-remote-mcp)

<details class="mcp-en"><summary>英文对照</summary><p>- Connect Claude to existing remote MCP servers provided by third-party developers</p></details>

- 建立自己的远程 MCP 服务器，以便与任何工具连接

[构建 MCP 服务器](/mcp/zh/docs/2024-11-05/develop/build-server)

<details class="mcp-en"><summary>英文对照</summary><p>- Build your own remote MCP servers to connect with any tool</p></details>

## 连接到远程 MCP 服务器

连接Claude到远程 MCP 服务器的过程涉及通过Claude接口添加一个自定义连接器。 建立Claude和您选择的远程服务器之间的安全连接。

[Claude interface](https://claude.ai/)

<details class="mcp-en"><summary>英文对照</summary><p>The process of connecting Claude to a remote MCP server involves adding a Custom Connector through the Claude interface. This establishes a secure connection between Claude and your chosen remote server.</p></details>

#### 导航到连接器设置

在浏览器中打开Claude并浏览设置页面。 您可以点击您的配置图标并从下拉菜单中选择“ 设置” 来访问此选项。 设置中一旦，就定位并点击侧边栏中的"连接器"部分。

<details class="mcp-en"><summary>英文对照</summary><p>Open Claude in your browser and navigate to the settings page. You can access this by clicking on your profile icon and selecting "Settings" from the dropdown menu. Once in settings, locate and click on the "Connectors" section in the sidebar.</p></details>

这将显示您当前配置的连接器，并提供添加新连接器的选项。

<details class="mcp-en"><summary>英文对照</summary><p>This will display your currently configured connectors and provide options to add new ones.</p></details>

#### 添加自定义连接符

在连接器区段，滚动到下方，在那里您将找到"添加自定义连接器"按钮。 点击此按钮开始连接进程。

<details class="mcp-en"><summary>英文对照</summary><p>In the Connectors section, scroll to the bottom where you'll find the "Add custom connector" button. Click this button to begin the connection process.</p></details>

![示意图](/mcp-images/quickstart-remote/1-add-connector.png)

对话框将显示提示您输入远程 MCP 服务器 URL。 服务器开发者或管理员应当提供此 URL。 输入完整的URL，确保它包括合适的协议(https://)和任何必要的路径组件。

<details class="mcp-en"><summary>英文对照</summary><p>A dialog will appear prompting you to enter the remote MCP server URL. This URL should be provided by the server developer or administrator. Enter the complete URL, ensuring it includes the proper protocol (https://) and any necessary path components.</p></details>

![示意图](/mcp-images/quickstart-remote/2-connect.png)

输入URL后，点击"Add"继续连接。

<details class="mcp-en"><summary>英文对照</summary><p>After entering the URL, click "Add" to proceed with the connection.</p></details>

#### 完整认证

大多数远程 MCP 服务器需要认证，以确保安全地访问其资源。 认证过程因服务器执行的不同而不同，但通常涉及 OAuth ,API密钥，或用户名/密码词组合。

<details class="mcp-en"><summary>英文对照</summary><p>Most remote MCP servers require authentication to ensure secure access to their resources. The authentication process varies depending on the server implementation but commonly involves OAuth, API keys, or username/password combinations.</p></details>

![示意图](/mcp-images/quickstart-remote/3-auth.png)

跟踪服务器提供的认证提示。 这可能让你重新定位到第三方认证提供者或者在Claude内部显示一个表格 一旦认证完成，Claude将建立与远程服务器的安全连接。

<details class="mcp-en"><summary>英文对照</summary><p>Follow the authentication prompts provided by the server. This may redirect you to a third-party authentication provider or display a form within Claude. Once authentication is complete, Claude will establish a secure connection to the remote server.</p></details>

#### 访问资源和提示

成功连接后，远程服务器的资源和提示可以在您的Claude对话中找到。 您可以点击消息输入区域中的页剪图标访问这些内容，打开附件菜单。

<details class="mcp-en"><summary>英文对照</summary><p>After successful connection, the remote server's resources and prompts become available in your Claude conversations. You can access these by clicking the paperclip icon in the message input area, which opens the attachment menu.</p></details>

![示意图](/mcp-images/quickstart-remote/4-select-resources-menu.png)

菜单显示您连接的服务器上的所有可用的资源和提示。 选择您想要包含在谈话中的项目。 这些资源为Claude提供了背景和从你的外部工具中获取的信息。

<details class="mcp-en"><summary>英文对照</summary><p>The menu displays all available resources and prompts from your connected servers. Select the items you want to include in your conversation. These resources provide Claude with context and information from your external tools.</p></details>

![示意图](/mcp-images/quickstart-remote/5-select-prompts-resources.png)

#### 配置工具权限

远程 MCP 服务器经常暴露多种能力不同的工具。 您可以通过配置连接器设置中的权限来控制哪些工具允许Claude使用。 这确保Claude只执行你明确授权的行动。

<details class="mcp-en"><summary>英文对照</summary><p>Remote MCP servers often expose multiple tools with varying capabilities. You can control which tools Claude is allowed to use by configuring permissions in the connector settings. This ensures Claude only performs actions you've explicitly authorized.</p></details>

![示意图](/mcp-images/quickstart-remote/6-configure-tools.png)

导航返回连接器设置，然后点击连接到的服务器。 您可以在此启用或禁用特定工具，设定使用限制，并根据您的需要配置其他安全参数。

<details class="mcp-en"><summary>英文对照</summary><p>Navigate back to the Connectors settings and click on your connected server. Here you can enable or disable specific tools, set usage limits, and configure other security parameters according to your needs.</p></details>

## 使用远程软件的最佳做法 MCP 服务器

在与远程 MCP 服务器合作时，考虑这些建议，以确保安全而高效的经验：

<details class="mcp-en"><summary>英文对照</summary><p>When working with remote MCP servers, consider these recommendations to ensure a secure and efficient experience:</p></details>

安全考虑：在连接前，总是验证远程 MCP 服务器的真实性。 只连接到来自信任源的服务器，并审查认证期间请求的权限。 谨慎地允许使用敏感数据或系统。

<details class="mcp-en"><summary>英文对照</summary><p>Security considerations: Always verify the authenticity of remote MCP servers before connecting. Only connect to servers from trusted sources, and review the permissions requested during authentication. Be cautious about granting access to sensitive data or systems.</p></details>

管理多个连接器：可以同时连接多个远程 MCP 服务器。 通过目的或项目组织连接器，以保持清晰度。 定期审查并移除您不再使用的连接器，以保持您的工作空间的组织和安全。

<details class="mcp-en"><summary>英文对照</summary><p>Managing multiple connectors: You can connect to multiple remote MCP servers simultaneously. Organize your connectors by purpose or project to maintain clarity. Regularly review and remove connectors you no longer use to keep your workspace organized and secure.</p></details>

## 下一步

既然你已经把Claude连接到一个远程服务器 MCP ，你可以在你的谈话中探索它的能力。 尝试使用连接的工具实现任务自动化，访问外部数据，或者与您现有的工作流程整合。

<details class="mcp-en"><summary>英文对照</summary><p>Now that you've connected Claude to a remote MCP server, you can explore its capabilities in your conversations. Try using the connected tools to automate tasks, access external data, or integrate with your existing workflows.</p></details>

#### 构建您的远程服务器

[构建 MCP 服务器](/mcp/zh/docs/2024-11-05/develop/build-server)

创建自定义远程 MCP 服务器，以整合专有工具与服务

<details class="mcp-en"><summary>英文对照</summary><p>Create custom remote MCP servers to integrate with proprietary tools and services</p></details>

#### 探索可用的服务器

[Explore available servers](https://github.com/modelcontextprotocol/servers)

浏览我们的官方和社区创建的集合 MCP 服务器

<details class="mcp-en"><summary>英文对照</summary><p>Browse our collection of official and community-created MCP servers</p></details>

#### 连接本地服务器

[连接本地 MCP 服务器](/mcp/zh/docs/2024-11-05/develop/connect-local-servers)

学习如何连接 Claude Desktop 到本地 MCP 服务器，用于直接系统访问

<details class="mcp-en"><summary>英文对照</summary><p>Learn how to connect Claude Desktop to local MCP servers for direct system access</p></details>

#### 理解建筑结构

[MCP 架构概览](/mcp/zh/docs/2024-11-05/learn/architecture)

深入了解 MCP 如何运作及其架构

<details class="mcp-en"><summary>英文对照</summary><p>Dive deeper into how MCP works and its architecture</p></details>

远程 MCP 服务器解锁了扩展Claude能力的强大可能性。 随着你熟悉这些集成，你会发现新的方法来精简工作流程，并更有效地完成复杂的任务。

<details class="mcp-en"><summary>英文对照</summary><p>Remote MCP servers unlock powerful possibilities for extending Claude's capabilities. As you become familiar with these integrations, you'll discover new ways to streamline your workflows and accomplish complex tasks more efficiently.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
