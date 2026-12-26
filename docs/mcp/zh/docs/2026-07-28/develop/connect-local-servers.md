---
title: "连接本地 MCP 服务器"
outline: 2
prev: false
next: false
editLink: false
---

# 连接本地 MCP 服务器

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2026-07-28/develop/connect-local-servers.mdx)

> Connect to local MCP servers
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

学习如何与本地 MCP 服务器扩展 Claude Desktop ，以便文件系统访问和其他强大的集成

<details class="mcp-en"><summary>英文对照</summary><p>Learn how to extend Claude Desktop with local MCP servers to enable file system access and other powerful integrations</p></details>

模型上下文协议 ( MCP )服务器通过提供安全，可控的本地资源和工具访问，扩展AI应用程序的能力。 许多客户支持 MCP ，使得不同平台和应用程序之间能够实现多样化的整合可能性。

<details class="mcp-en"><summary>英文对照</summary><p>Model Context Protocol (MCP) servers extend AI applications' capabilities by providing secure, controlled access to local resources and tools. Many clients support MCP, enabling diverse integration possibilities across different platforms and applications.</p></details>

本指南以 Claude Desktop 为例，演示如何连接本地 MCP 服务器，是支持 MCP 的众多客户端之一。 虽然我们侧重于 Claude Desktop 的实施，但概念广泛适用于其他 MCP - 兼容客户。 到此教程结束时，Claude 将能够与您计算机上的文件交互，创建新文档，组织文件夹，并通过您的文件系统搜索，全部都得到您对每个动作的明确许可。

<details class="mcp-en"><summary>英文对照</summary><p>This guide demonstrates how to connect to local MCP servers using Claude Desktop as an example, one of the many clients that support MCP. While we focus on Claude Desktop's implementation, the concepts apply broadly to other MCP-compatible clients. By the end of this tutorial, Claude will be able to interact with files on your computer, create new documents, organize folders, and search through your file system—all with your explicit permission for each action.</p></details>

![示意图](/mcp-images/quickstart-filesystem.png)

## 前置条件

在开始此教程之前，请保证您在您的系统中安装以下内容：

<details class="mcp-en"><summary>英文对照</summary><p>Before starting this tutorial, ensure you have the following installed on your system:</p></details>

### Claude Desktop

下载并安装 Claude Desktop 用于您的操作系统。 Claude Desktop 可用于macOS,Windows，和Linux.

[Claude Desktop](https://claude.ai/download)

<details class="mcp-en"><summary>英文对照</summary><p>Download and install Claude Desktop for your operating system. Claude Desktop is available for macOS, Windows, and Linux.</p></details>

如果您已经安装 Claude Desktop ，请点击Claude菜单并选择"Check for Updates..."来验证您运行最新版本。

<details class="mcp-en"><summary>英文对照</summary><p>If you already have Claude Desktop installed, verify you're running the latest version by clicking the Claude menu and selecting "Check for Updates..."</p></details>

### Node.js

Filesystem Server和许多其他 MCP 服务器需要节点。js运行。 通过打开终端或命令即时和运行来验证您的节点。js安装：

<details class="mcp-en"><summary>英文对照</summary><p>The Filesystem Server and many other MCP servers require Node.js to run. Verify your Node.js installation by opening a terminal or command prompt and running:</p></details>

*bash*

<pre v-pre><code>node --version</code></pre>

如果Node.js没有安装，请从nodejs.org下载。 我们建议LTS(长期支持)版本，以稳定。 文件系统服务器需要节点24或稍后。

[nodejs.org](https://nodejs.org/)

<details class="mcp-en"><summary>英文对照</summary><p>If Node.js is not installed, download it from nodejs.org. We recommend the LTS (Long Term Support) version for stability. The Filesystem Server requires Node.js 24 or later.</p></details>

## 理解 MCP 服务器

MCP 服务器是指通过标准化协议运行在你的计算机上，并为 Claude Desktop 提供特定能力的程序。 每个服务器都暴露Claude可以用来执行动作的工具，但得到你的批准。 我们将安装的文件系统服务器提供了以下工具：

<details class="mcp-en"><summary>英文对照</summary><p>MCP servers are programs that run on your computer and provide specific capabilities to Claude Desktop through a standardized protocol. Each server exposes tools that Claude can use to perform actions, with your approval. The Filesystem Server we'll install provides tools for:</p></details>

- 阅读文件内容和目录结构

<details class="mcp-en"><summary>英文对照</summary><p>- Reading file contents and directory structures</p></details>

- 创建新的文件和目录

<details class="mcp-en"><summary>英文对照</summary><p>- Creating new files and directories</p></details>

- 移动和重命名文件

<details class="mcp-en"><summary>英文对照</summary><p>- Moving and renaming files</p></details>

- 以名称或内容搜索文件

<details class="mcp-en"><summary>英文对照</summary><p>- Searching for files by name or content</p></details>

所有行动在执行前需要你明确批准保证你能够控制Claude可以访问和修改的东西

<details class="mcp-en"><summary>英文对照</summary><p>All actions require your explicit approval before execution, ensuring you maintain full control over what Claude can access and modify.</p></details>

## 安装文件系统服务器

这个过程涉及配置 Claude Desktop ，在启动应用程序时自动启动文件系统服务器。 这种配置是通过一个JSON文件完成的，它告诉 Claude Desktop 哪些服务器可以运行，以及如何连接到它们。

<details class="mcp-en"><summary>英文对照</summary><p>The process involves configuring Claude Desktop to automatically start the Filesystem Server whenever you launch the application. This configuration is done through a JSON file that tells Claude Desktop which servers to run and how to connect to them.</p></details>

#### 打开 Claude Desktop 设置

以访问 Claude Desktop 设置开始。 点击您系统菜单栏中的Claude菜单(而不是Claude窗口内部的设置)，并选择"定居。..".

<details class="mcp-en"><summary>英文对照</summary><p>Start by accessing the Claude Desktop settings. Click on the Claude menu in your system's menu bar (not the settings within the Claude window itself) and select "Settings..."</p></details>

在macOS上，这个出现在顶端菜单栏：

<details class="mcp-en"><summary>英文对照</summary><p>On macOS, this appears in the top menu bar:</p></details>

![示意图](/mcp-images/quickstart-menu.png)

这打开了 Claude Desktop 配置窗口，它与您的Claude账户设置是分开的。

<details class="mcp-en"><summary>英文对照</summary><p>This opens the Claude Desktop configuration window, which is separate from your Claude account settings.</p></details>

#### 访问开发者设置

在设置窗口中，导航到左侧栏中的“开发者”标签。 本节包含配置 MCP 服务器和其他开发者特性的选项。

<details class="mcp-en"><summary>英文对照</summary><p>In the Settings window, navigate to the "Developer" tab in the left sidebar. This section contains options for configuring MCP servers and other developer features.</p></details>

点击“ 编辑配置” 按钮打开配置文件：

<details class="mcp-en"><summary>英文对照</summary><p>Click the "Edit Config" button to open the configuration file:</p></details>

![示意图](/mcp-images/quickstart-developer.png)

此动作创建了一个新的配置文件，如果一个不存在，或打开您现有的配置。 文件位于：

<details class="mcp-en"><summary>英文对照</summary><p>This action creates a new configuration file if one doesn't exist, or opens your existing configuration. The file is located at:</p></details>

- macOS: `~/Library/Application Support/Claude/claude_desktop_config.json` (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>- macOS: &#96;~/Library/Application Support/Claude/claude_desktop_config.json&#96;</p></details>

- 视窗： `%APPDATA%\Claude\claude_desktop_config.json`

<details class="mcp-en"><summary>英文对照</summary><p>- Windows: &#96;%APPDATA%\Claude\claude_desktop_config.json&#96;</p></details>

- Linux: `~/.config/Claude/claude_desktop_config.json` (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>- Linux: &#96;~/.config/Claude/claude_desktop_config.json&#96;</p></details>

#### 配置文件系统服务器

将配置文件的内容替换为以下的JSON结构。 此配置告诉 Claude Desktop 启动文件系统服务器，访问特定目录：

<details class="mcp-en"><summary>英文对照</summary><p>Replace the contents of the configuration file with the following JSON structure. This configuration tells Claude Desktop to start the Filesystem Server with access to specific directories:</p></details>

*json macOS*

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "filesystem": {&#10;      "command": "npx",&#10;      "args": [&#10;        "-y",&#10;        "@modelcontextprotocol/server-filesystem@2.4.1",&#10;        "/Users/username/Desktop",&#10;        "/Users/username/Downloads"&#10;      ]&#10;    }&#10;  }&#10;}</code></pre>

*json Windows*

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "filesystem": {&#10;      "command": "npx",&#10;      "args": [&#10;        "-y",&#10;        "@modelcontextprotocol/server-filesystem@2.4.1",&#10;        "C:\\Users\\username\\Desktop",&#10;        "C:\\Users\\username\\Downloads"&#10;      ]&#10;    }&#10;  }&#10;}</code></pre>

替换 `username` ，替换为您的计算机用户名。 `args` 阵列中列出的路径指定了文件系统服务器可以访问的目录。 您可以修改这些路径，或者根据需要添加额外的目录。

<details class="mcp-en"><summary>英文对照</summary><p>Replace &#96;username&#96; with your actual computer username. The paths listed in the &#96;args&#96; array specify which directories the Filesystem Server can access. You can modify these paths or add additional directories as needed.</p></details>

**提示**

理解配置

<details class="mcp-en"><summary>英文对照</summary><p>Understanding the Configuration</p></details>

- `"filesystem"` :用于 Claude Desktop 中出现的服务器的友好名称。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;"filesystem"&#96;: A friendly name for the server that appears in Claude Desktop</p></details>

- `"command": "npx"` :使用Node.js的npx工具运行服务器

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;"command": "npx"&#96;: Uses Node.js's npx tool to run the server</p></details>

- `"-y"` :自动确认服务器包的安装

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;"-y"&#96;: Automatically confirms the installation of the server package</p></details>

- `"@modelcontextprotocol/server-filesystem@2.4.1"` :文件系统服务器的软件包名称和准确版本

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;"@modelcontextprotocol/server-filesystem@2.4.1"&#96;: The package name and exact version of the Filesystem Server</p></details>

- 其余的参数：允许服务器访问目录

<details class="mcp-en"><summary>英文对照</summary><p>- The remaining arguments: Directories the server is allowed to access</p></details>

**说明**

将版本按下

<details class="mcp-en"><summary>英文对照</summary><p>Pin the Version</p></details>

如上所示，总是指定准确的版本。 检查当前版本的包的npm页面，当安全修复发布时更新该针。 针头不覆盖包的依赖性。 见本地服务器安全。

[npm page](https://www.npmjs.com/package/@modelcontextprotocol/server-filesystem) · [本地服务器安全](/mcp/zh/docs/2026-07-28/tutorials/security/local-server-security)

<details class="mcp-en"><summary>英文对照</summary><p>Always specify an exact version, as shown above. Check the package's npm page for the current version, and update the pin when a security fix is released. The pin doesn't cover the package's dependencies. See Local Server Security.</p></details>

**警告**

安全考虑

<details class="mcp-en"><summary>英文对照</summary><p>Security Consideration</p></details>

只能允许访问目录你对Claude阅读和修改感到舒服 服务器运行时会使用您的用户账户权限，这样它就可以进行任何您可以手动执行的文件操作。

<details class="mcp-en"><summary>英文对照</summary><p>Only grant access to directories you're comfortable with Claude reading and modifying. The server runs with your user account permissions, so it can perform any file operations you can perform manually.</p></details>

#### 重新开始 Claude Desktop

保存配置文件后，完全退出 Claude Desktop 并重新启动。 应用程序需要重新启动以加载新配置并启动 MCP 服务器。

<details class="mcp-en"><summary>英文对照</summary><p>After saving the configuration file, completely quit Claude Desktop and restart it. The application needs to restart to load the new configuration and start the MCP server.</p></details>

成功重启时，单击“ 添加文件、 连接器和更多 /” 指标

<details class="mcp-en"><summary>英文对照</summary><p>Upon successful restart, click the "Add files, connectors, and more /" indicator</p></details>

![示意图](/mcp-images/claude-add-files-connectors-and-more.png)

在对话输入框的左下角：

<details class="mcp-en"><summary>英文对照</summary><p>in the bottom-left corner of the conversation input box:</p></details>

![示意图](/mcp-images/quickstart-slider.png)

点击此指示器，然后将鼠标移动到"连接器"上，然后点击"管理连接器". 从连接器列表中选择“文件系统” 以查看文件系统服务器可用的工具：

<details class="mcp-en"><summary>英文对照</summary><p>Click on this indicator, then move the mouse over "Connectors" and click "Manage connectors". Select "filesystem" from the connector list to view the Filesystem Server's available tools:</p></details>

![示意图](/mcp-images/quickstart-tools.png)

如果文件系统服务器不连接，则参考故障清除区段进行调试步骤。

[Troubleshooting](https://modelcontextprotocol.io/docs/2026-07-28/develop/connect-local-servers#troubleshooting)

<details class="mcp-en"><summary>英文对照</summary><p>If the Filesystem Server doesn't connect, refer to the Troubleshooting section for debugging steps.</p></details>

## 使用文件系统服务器

随着文件系统服务器的连接，Claude现在可以与您的文件系统交互。 尝试这些实例请求探索能力：

<details class="mcp-en"><summary>英文对照</summary><p>With the Filesystem Server connected, Claude can now interact with your file system. Try these example requests to explore the capabilities:</p></details>

### 文件管理示例

- "你能写首诗并保存到我的桌面吗?" - Claude会写首诗，并在你的桌面上创建一个新的文本文件

<details class="mcp-en"><summary>英文对照</summary><p>- "Can you write a poem and save it to my desktop?" - Claude will compose a poem and create a new text file on your desktop</p></details>

- "我的下载文件夹里有什么与工作有关的文件?" - Claude会扫描你的下载并识别与工作有关的文件

<details class="mcp-en"><summary>英文对照</summary><p>- "What work-related files are in my downloads folder?" - Claude will scan your downloads and identify work-related documents</p></details>

- "请将桌面上的所有图像组织到一个新的文件夹中，称为“图像” - Claude将创建文件夹，并将图像文件移动到其中

<details class="mcp-en"><summary>英文对照</summary><p>- "Please organize all images on my desktop into a new folder called 'Images'" - Claude will create a folder and move image files into it</p></details>

### 核准如何发挥作用

在实施任何文件系统操作之前，Claude会请求你的批准。 这保证了您对所有动作保持控制：

<details class="mcp-en"><summary>英文对照</summary><p>Before executing any file system operation, Claude will request your approval. This ensures you maintain control over all actions:</p></details>

![示意图](/mcp-images/quickstart-approve.png)

每项请求在批准前都要仔细审查。 如果你对提议的行动不满意，你总是可以拒绝请求。

<details class="mcp-en"><summary>英文对照</summary><p>Review each request carefully before approving. You can always deny a request if you're not comfortable with the proposed action.</p></details>

## 排查问题

如果您遇到设置或使用文件系统服务器的问题，这些解决方案将解决常见的问题：

<details class="mcp-en"><summary>英文对照</summary><p>If you encounter issues setting up or using the Filesystem Server, these solutions address common problems:</p></details>

#### 服务器未在Claude出现

1. 完全重启 Claude Desktop

<details class="mcp-en"><summary>英文对照</summary><p>1. Restart Claude Desktop completely</p></details>

2. 请检查 `claude_desktop_config.json` 文件语法

<details class="mcp-en"><summary>英文对照</summary><p>2. Check your &#96;claude_desktop_config.json&#96; file syntax</p></details>

3. 确保 `claude_desktop_config.json` 中包含的文件路径是有效的，并且它们是绝对的而不是相对的

<details class="mcp-en"><summary>英文对照</summary><p>3. Make sure the file paths included in &#96;claude_desktop_config.json&#96; are valid and that they are absolute and not relative</p></details>

4. 查看日志以查看服务器为何不连接

[logs](https://modelcontextprotocol.io/docs/2026-07-28/develop/connect-local-servers#getting-logs-from-claude-desktop)

<details class="mcp-en"><summary>英文对照</summary><p>4. Look at logs to see why the server is not connecting</p></details>

5. 在命令行中，尝试手动运行服务器( 重置 `username` 如您在 `claude_desktop_config.json` 中所做的)，以查看您是否得到任何错误：

<details class="mcp-en"><summary>英文对照</summary><p>5. In your command line, try manually running the server (replacing &#96;username&#96; as you did in &#96;claude_desktop_config.json&#96;) to see if you get any errors:</p></details>

*bash macOS/Linux*

<pre v-pre><code>npx -y @modelcontextprotocol/server-filesystem@2.4.1 /Users/username/Desktop /Users/username/Downloads</code></pre>

*powershell Windows*

<pre v-pre><code>npx -y @modelcontextprotocol/server-filesystem@2.4.1 C:\Users\username\Desktop C:\Users\username\Downloads</code></pre>

#### 从 Claude Desktop 获取日志

Claude.app loging 和 MCP 相关的记录是用来在：

<details class="mcp-en"><summary>英文对照</summary><p>Claude.app logging related to MCP is written to log files in:</p></details>

- macOS: `~/Library/Logs/Claude` (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>- macOS: &#96;~/Library/Logs/Claude&#96;</p></details>

- 视窗： `%APPDATA%\Claude\logs`

<details class="mcp-en"><summary>英文对照</summary><p>- Windows: &#96;%APPDATA%\Claude\logs&#96;</p></details>

- Linux: `~/.config/Claude/logs` (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>- Linux: &#96;~/.config/Claude/logs&#96;</p></details>

- `mcp.log` 将包含关于 MCP 连接和连接故障的一般记录。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;mcp.log&#96; will contain general logging about MCP connections and connection failures.</p></details>

- 命名为 `mcp-server-SERVERNAME.log` 的文件将包含命名服务器的stderr 输出。 Stdio服务器可能使用stderr来进行所有记录，因此这些文件并不局限于错误。

<details class="mcp-en"><summary>英文对照</summary><p>- Files named &#96;mcp-server-SERVERNAME.log&#96; will contain the stderr output from the named server. Stdio servers may use stderr for all their logging, so these files are not limited to errors.</p></details>

您可以运行以下命令以列出最近的日志，并跟随任何新的日志(在 Windows 上，它只会显示最近的日志 ):

<details class="mcp-en"><summary>英文对照</summary><p>You can run the following command to list recent logs and follow along with any new ones (on Windows, it will only show recent logs):</p></details>

*bash macOS*

<pre v-pre><code>tail -n 20 -f ~/Library/Logs/Claude/mcp*.log</code></pre>

*bash Linux*

<pre v-pre><code>tail -n 20 -f ~/.config/Claude/logs/mcp*.log</code></pre>

*powershell Windows*

<pre v-pre><code>type "$env:AppData\Claude\logs\mcp*.log"</code></pre>

#### 工具调用失败

如果Claude试图使用这些工具，但失败了：

<details class="mcp-en"><summary>英文对照</summary><p>If Claude attempts to use the tools but they fail:</p></details>

1. 检查 Claude 日志是否出错

<details class="mcp-en"><summary>英文对照</summary><p>1. Check Claude's logs for errors</p></details>

2. 校验您的服务器构建和运行没有出错

<details class="mcp-en"><summary>英文对照</summary><p>2. Verify your server builds and runs without errors</p></details>

3. 尝试重启 Claude Desktop

<details class="mcp-en"><summary>英文对照</summary><p>3. Try restarting Claude Desktop</p></details>

#### 这一切都行不通。 我该怎么办?

请参考我们的调试指南，以更好的调试工具和更详细的指导。

[调试指南](/mcp/zh/docs/2026-07-28/tools/debugging)

<details class="mcp-en"><summary>英文对照</summary><p>Please refer to our debugging guide for better debugging tools and more detailed guidance.</p></details>

#### ENOENT 错误和 `${APPDATA}` 在 Windows 上的路径中

如果您配置的服务器无法加载，并在其中日志中看到一个在路径中提及 `${APPDATA}` 的错误，您可能需要在 `claude_desktop_config.json` 中将扩展值 `%APPDATA%` 添加到您的 `env` 密钥：

<details class="mcp-en"><summary>英文对照</summary><p>If your configured server fails to load, and you see within its logs an error referring to &#96;$&#123;APPDATA&#125;&#96; within a path, you may need to add the expanded value of &#96;%APPDATA%&#96; to your &#96;env&#96; key in &#96;claude_desktop_config.json&#96;:</p></details>

*json*

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "filesystem": {&#10;      "command": "npx",&#10;      "args": [&#10;        "-y",&#10;        "@modelcontextprotocol/server-filesystem@2.4.1",&#10;        "C:\\Users\\username\\Desktop",&#10;        "C:\\Users\\username\\Downloads"&#10;      ],&#10;      "env": {&#10;        "APPDATA": "C:\\Users\\username\\AppData\\Roaming"&#10;      }&#10;    }&#10;  }&#10;}</code></pre>

随着这一变化的出现，发射 Claude Desktop 再次。

<details class="mcp-en"><summary>英文对照</summary><p>With this change in place, launch Claude Desktop once again.</p></details>

**警告**

npm应在全球安装

<details class="mcp-en"><summary>英文对照</summary><p>npm should be installed globally</p></details>

`npx` 如果您尚未在全球安装 npm，命令可能会继续失败。 如果 npm 已经在全球安装，您将会发现 `%APPDATA%\npm` 在您的系统中存在。 如果没有，您可以通过运行以下命令在全球安装 npm:

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;npx&#96; command may continue to fail if you have not installed npm globally. If npm is already installed globally, you will find &#96;%APPDATA%\npm&#96; exists on your system. If not, you can install npm globally by running the following command:</p></details>

*bash*

<pre v-pre><code>npm install -g npm</code></pre>

## 下一步

现在，你成功地连接了 Claude Desktop 到本地的 MCP 服务器，请探索这些选项来扩展您的设置：

<details class="mcp-en"><summary>英文对照</summary><p>Now that you've successfully connected Claude Desktop to a local MCP server, explore these options to expand your setup:</p></details>

#### 探索其他服务器

[Explore other servers](https://registry.modelcontextprotocol.io/)

浏览已发布的服务器 MCP 注册处

<details class="mcp-en"><summary>英文对照</summary><p>Browse the servers published to the MCP Registry</p></details>

#### 构建自己的服务器

[构建 MCP 服务器](/mcp/zh/docs/2026-07-28/develop/build-server)

创建自定义 MCP 服务器，适合您特定的工作流程和集成

<details class="mcp-en"><summary>英文对照</summary><p>Create custom MCP servers tailored to your specific workflows and integrations</p></details>

#### 连接到远程服务器

[连接远程 MCP 服务器](/mcp/zh/docs/2026-07-28/develop/connect-remote-servers)

学习如何连接 Claude 与远程 MCP 服务器，用于基于云的工具和服务

<details class="mcp-en"><summary>英文对照</summary><p>Learn how to connect Claude to remote MCP servers for cloud-based tools and services</p></details>

#### 理解协议

[MCP 架构概览](/mcp/zh/docs/2026-07-28/learn/architecture)

深入了解 MCP 如何运作及其架构

<details class="mcp-en"><summary>英文对照</summary><p>Dive deeper into how MCP works and its architecture</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
