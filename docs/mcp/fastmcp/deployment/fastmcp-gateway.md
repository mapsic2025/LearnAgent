---
title: "FastMCP Gateway"
editLink: false
prev: false
next: false
outline: 2
---

# FastMCP Gateway

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/deployment/fastmcp-gateway.mdx)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>MCP 来自 FastMCP 队的平台</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The MCP platform from the FastMCP team</p></details>

<p v-pre>FastMCP Gateway，原为Horizon，是部署和管理 MCP 服务器的平台。 FastMCP 团队在 Prefect , FastMCP Gateway提供管理下的托管，认证，访问控制，以及 MCP 能力的注册。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP Gateway, formerly Horizon, is a platform for deploying and managing MCP servers. Built by the FastMCP team at Prefect, FastMCP Gateway provides managed hosting, authentication, access control, and a registry of MCP capabilities.</p></details>

[FastMCP Gateway](https://www.prefect.io/horizon?utm_source=gofastmcp&utm_medium=docs&utm_campaign=docs_horizon&utm_content=guide_intro) · [Prefect](https://www.prefect.io)

<p v-pre>FastMCP Gateway包括了供 FastMCP 用户使用的自由个人级，使其成为获得安全，生产准备的服务器URL的最快方式，并带有内置 OAuth 认证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP Gateway includes a free personal tier for FastMCP users, making it the fastest way to get a secure, production-ready server URL with built-in OAuth authentication.</p></details>

**提示**

<p v-pre>FastMCP 网关免费用于个人项目。 企业治理功能可供部署在数千个用户的团队使用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP Gateway is free for personal projects. Enterprise governance features are available for teams deploying to thousands of users.</p></details>

## FastMCP CLI 账户

<p v-pre>签名到 FastMCP 来自 FastMCP CLI 的网关，并带有设备授权流。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Sign in to FastMCP Gateway from the FastMCP CLI with the device authorization flow.</p></details>

`bash`

<pre v-pre><code>fastmcp login</code></pre>

<p v-pre>当环境密钥可用时，命令使用此密钥或有效存储的密钥。 当登录需要一个新的密钥时，它会在打开浏览器前显示一个验证URL和代码。 如果浏览器无法打开，请访问显示的URL并输入代码。 要切换账户，运行 <code>fastmcp logout</code> 在你跑之前，我先走一步，然后走一步，然后走一步 <code>fastmcp login</code> 再来一次 新用户可以在浏览器中注册并创建他们的第 FastMCP 个网关组织。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The command uses an environment key or a valid stored key when one is available. When login needs a new key, it shows a verification URL and code before it opens the browser. If the browser cannot open, visit the shown URL and enter the code. To switch accounts, run <code>fastmcp logout</code> before you run <code>fastmcp login</code> again. New users can register and create their first FastMCP Gateway organization in the browser.</p></details>

<p v-pre>登录后检查活动账户。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Check the active account after login.</p></details>

`bash`

<pre v-pre><code>fastmcp whoami</code></pre>

<p v-pre>删除本地证书，并尽可能取消活动的个人 API 密钥。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Remove the local credential and revoke the active personal API key when possible.</p></details>

`bash`

<pre v-pre><code>fastmcp logout</code></pre>

<p v-pre>登录不选择或存储部署组织。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Login does not select or store a deployment organization.</p></details>

<p v-pre>对于代理或CI进程，设置 <code>HORIZON_API_KEY</code> 而不是存储密钥。 CLI 从未将环境值写入其证书文件。 当该变量控制会话时，登录不会取消或删除任何证书。 从环境中删除变量以签名。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For an agent or a CI process, set <code>HORIZON_API_KEY</code> instead of storing a key. The CLI never writes the environment value to its credential file. When this variable controls the session, logout does not revoke or remove any credential. Remove the variable from the environment to sign out.</p></details>

## 平台

<p v-pre>FastMCP 网关提供四种能力：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP Gateway provides four capabilities:</p></details>

<p v-pre>- 部署：利用中心/中心管理托管、规模扩大、监测和回滚。 推码，然后在60秒内获得一个现场，管理终点。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Deploy: Managed hosting with CI/CD, scaling, monitoring, and rollbacks. Push code and get a live, governed endpoint in 60 seconds.</p></details>

<p v-pre>- 登记：由多个来源组成的全组织 MCP 服务器——第一当事方、第三方和精密重混服务器组成的中央目录。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Registry: A central catalog of MCP servers across your organization—first-party, third-party, and curated remix servers composed from multiple sources.</p></details>

<p v-pre>- 网关：基于角色的接入控制、认证和审计记录。 定义工具级的代理可看到和做什么。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Gateway: Role-based access control, authentication, and audit logs. Define what agents can see and do at the tool level.</p></details>

<p v-pre>- Agents:一个允许与任何 MCP 服务器或服务器组合进行交互的聊天界面。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Agents: A permissioned chat interface for interacting with any MCP server or curated combination of servers.</p></details>

<p v-pre>本指南主要关注管理托管，即为您提供从 FastMCP 服务器到生产URL最快路径的部署能力。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This guide focuses on managed hosting, the deployment capability that gives you the fastest path from a FastMCP server to a production URL.</p></details>

## 前提条件

<p v-pre>要使用 FastMCP Gateway，需要一个 GitHub 账户和一个包含 FastMCP 服务器的 GitHub repo. 如果你还没有， FastMCP Gateway可以在登机时为您创建启动重播器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To use FastMCP Gateway, you'll need a GitHub account and a GitHub repo containing a FastMCP server. If you don't have one yet, FastMCP Gateway can create a starter repo for you during onboarding.</p></details>

[GitHub](https://github.com)

<p v-pre>您的repo可以是公有或私有的，但必须至少包括包含 FastMCP 服务器实例的 Python 文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Your repo can be public or private, but must include at least a Python file containing a FastMCP server instance.</p></details>

**提示**

<p v-pre>运行 <code>fastmcp inspect &lt;file.py:server_object&gt;</code> 以验证您的服务器是否加载并列出其工具，资源，提示和元数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Run <code>fastmcp inspect &lt;file.py:server_object&gt;</code> to verify that your server loads and list its tools, resources, prompts, and metadata.</p></details>

<p v-pre>如果您在repo中有一个 <code>requirements.txt</code> 或 <code>pyproject.toml</code> , FastMCP Gateway会自动检测您的服务器的依赖性并安装它们。 您的文件* can*有 <code>if __name__ == "__main__"</code> 块，但 FastMCP Gateway 将忽略它。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you have a <code>requirements.txt</code> or <code>pyproject.toml</code> in the repo, FastMCP Gateway will automatically detect your server's dependencies and install them. Your file *can* have an <code>if __name__ == "__main__"</code> block, but FastMCP Gateway will ignore it.</p></details>

<p v-pre>例如，一个最小服务器文件可能看起来像：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For example, a minimal server file might look like:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("MyServer")&#10;&#10;@mcp.tool&#10;def hello(name: str) -&gt; str:&#10;    return f"Hello, {name}!"</code></pre>

## 快速上手

<p v-pre>部署服务器到 FastMCP Gateway只有三个步骤：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>There are just three steps to deploying a server to FastMCP Gateway:</p></details>

### 步骤1:选择仓库

<p v-pre>访问地平线。prefect.io 并签入你的账户 GitHub . 连接您的 GitHub 账户以授予 FastMCP 进入您的存储器的网关，然后选择您想要部署的 repo。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Visit horizon.prefect.io and sign in with your GitHub account. Connect your GitHub account to grant FastMCP Gateway access to your repositories, then select the repo you want to deploy.</p></details>

[horizon.prefect.io](https://horizon.prefect.io?utm_source=gofastmcp&utm_medium=docs)

![FastMCP 示例](/fastmcp-images/assets/images/horizon/select-repo.png)

### 步骤2: 配置您的服务器

<p v-pre>接下来，你会配置如何 FastMCP 网关应该如何构建和部署您的服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Next, you'll configure how FastMCP Gateway should build and deploy your server.</p></details>

![FastMCP 示例](/fastmcp-images/assets/images/horizon/configure-server.png)

<p v-pre>配置屏幕允许您指定：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The configuration screen lets you specify:</p></details>

<p v-pre>- 服务器名称：您服务器的独有名称。 这决定了您的服务器的 URL。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Server name: A unique name for your server. This determines your server's URL.</p></details>

<p v-pre>描述：简单描述您的服务器的工作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Description: A brief description of what your server does.</p></details>

<p v-pre>- 条目点：包含您 FastMCP 服务器的 Python 文件(如 <code>main.py</code> ). 此字段的语法与 <code>fastmcp run</code> 命令相同 - 使用 <code>main.py:mcp</code> 指定文件中的特定对象。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Entrypoint: The Python file containing your FastMCP server (e.g., <code>main.py</code>). This field has the same syntax as the <code>fastmcp run</code> command—use <code>main.py:mcp</code> to specify a specific object in the file.</p></details>

<p v-pre>- 要求：列出您服务器依赖性的文件 <code>requirements.txt</code> 或 <code>pyproject.toml</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Requirements: The <code>requirements.txt</code> or <code>pyproject.toml</code> file that lists your server's dependencies.</p></details>

<p v-pre>- 认证：启用时，只有您的组织中认证的用户才能连接。 FastMCP 网关处理 OAuth 认证您。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Authentication: When enabled, only authenticated users in your organization can connect. FastMCP Gateway handles OAuth authentication for you.</p></details>

<p v-pre>FastMCP 网关会自动检测您服务器的 Python 依赖性，从一个 <code>requirements.txt</code> 或 <code>pyproject.toml</code> 文件中检测。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP Gateway will automatically detect your server's Python dependencies from either a <code>requirements.txt</code> or <code>pyproject.toml</code> file.</p></details>

#### 子目录中的服务器

<p v-pre>如果您的服务器生活在寄存器的子目录中，如单列波中的一个项目，则会明确地设置要求和条目点。 两条路径都相对寄存器根。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your server lives in a subdirectory of the repository, such as one project in a monorepo, set both Requirements and Entrypoint explicitly. Both paths are relative to the repository root.</p></details>

`text`

<pre v-pre><code>my-repo/&#10;├── pyproject.toml              # another project's dependencies&#10;└── metrics_mcp/&#10;    ├── pyproject.toml          # the server's dependencies&#10;    └── src/&#10;        └── metrics_mcp/&#10;            └── hosted.py       # defines `mcp = FastMCP(...)`</code></pre>

<p v-pre>用于此布局：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For this layout, use:</p></details>

<p v-pre>- 要求： <code>metrics_mcp/pyproject.toml</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Requirements: <code>metrics_mcp/pyproject.toml</code></p></details>

<p v-pre>- 入口： <code>metrics_mcp/src/metrics_mcp/hosted.py:mcp</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Entrypoint: <code>metrics_mcp/src/metrics_mcp/hosted.py:mcp</code></p></details>

### 步骤3:部署和连接

<p v-pre>点击部署服务器和 FastMCP 网关将克隆您的存储器，构建您的服务器，并部署到一个独特的URL，一般在60秒以内。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Click Deploy Server and FastMCP Gateway will clone your repository, build your server, and deploy it to a unique URL, typically in under 60 seconds.</p></details>

![FastMCP 示例](/fastmcp-images/assets/images/horizon/deployment-live.png)

<p v-pre>一旦部署，您的服务器可以在 URL 访问，如：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Once deployed, your server is accessible at a URL like:</p></details>

`text`

<pre v-pre><code>https://your-server-name.fastmcp.app/mcp</code></pre>

<p v-pre>FastMCP 网关监视您的回波，并在每次推向 <code>main</code> 时自动进行调用。 还可以为每个PR构建预览部署，这样可以在启动前测试变化。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP Gateway monitors your repo and redeploys automatically whenever you push to <code>main</code>. It also builds preview deployments for every PR, so you can test changes before they go live.</p></details>

## 测试您的服务器

<p v-pre>FastMCP 网关提供了两种方式，在连接外部客户端之前，验证您的服务器正在工作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP Gateway provides two ways to verify your server is working before connecting external clients.</p></details>

### Inspector

<p v-pre>Inspector 提供了您服务器所暴露的一切结构化视图——工具、资源和提示。 您可以单击任何工具，填写输入，执行，并查看输出。 这对系统验证每个能力以及调试特定行为都是有益的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The Inspector gives you a structured view of everything your server exposes—tools, resources, and prompts. You can click any tool, fill in the inputs, execute it, and see the output. This is useful for systematically validating each capability and debugging specific behaviors.</p></details>

### ChatMCP

<p v-pre>对于快速端到端测试，ChatMCP允许您与您的服务器对话进行交互。 它使用一个快速迭代优化的快速模型——你可以验证服务器的作品，在上下文中测试工具调用，并在与其他人分享之前确认整体行为。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For quick end-to-end testing, ChatMCP lets you interact with your server conversationally. It uses a fast model optimized for rapid iteration—you can verify the server works, test tool calls in context, and confirm the overall behavior before sharing it with others.</p></details>

![FastMCP 示例](/fastmcp-images/assets/images/horizon/chat.png)

<p v-pre>ChatMCP是设计用于测试的，而不是作为日常工作环境。 一旦确认您的服务器工作，您就可以复制连接片断，用于 Claude Desktop ,Cursor, Claude Code ，以及其他 MCP 客户端——或使用 FastMCP 客户端库进行程序化连接。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>ChatMCP is designed for testing, not as a daily work environment. Once you've confirmed your server works, you can copy connection snippets for Claude Desktop, Cursor, Claude Code, and other MCP clients—or use the FastMCP client library to connect programmatically.</p></details>

## 探员

<p v-pre>除了测试单个服务器外， FastMCP Gateway允许您创建代理，聊天接口由一个或多个 MCP 服务器支持。 在ChatMCP测试单一服务器的同时，代理者让你从多个服务器中编曲能力，形成统一的经验。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Beyond testing individual servers, FastMCP Gateway lets you create Agents, chat interfaces backed by one or more MCP servers. While ChatMCP tests a single server, Agents let you compose capabilities from multiple servers into a unified experience.</p></details>

![FastMCP 示例](/fastmcp-images/assets/images/horizon/agent-detail.png)

<p v-pre>要创建代理：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To create an agent:</p></details>

<p v-pre>1. 导航到边栏中的代理</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Navigate to Agents in the sidebar</p></details>

<p v-pre>2. 单击创建代理并给它一个名称和描述</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Click Create Agent and give it a name and description</p></details>

<p v-pre>3. 添加 MCP 服务器到代理服务器中——这些服务器可以是您部署到 FastMCP 的服务器，或者是注册中的外部服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Add MCP servers to the agent—these can be servers you've deployed to FastMCP Gateway or external servers in the registry</p></details>

<p v-pre>一旦配置完毕，您就可以直接在 FastMCP 网关中与您的代理聊天：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Once configured, you can chat with your agent directly in FastMCP Gateway:</p></details>

![FastMCP 示例](/fastmcp-images/assets/images/horizon/agent-chat.png)

<p v-pre>代理器对于创建目的构建的界面，将不同服务器上的工具结合起来有用。 例如，你可能创建一个可以访问你公司内部数据服务器和通用通用功能服务器的代理。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Agents are useful for creating purpose-built interfaces that combine tools from different servers. For example, you might create an agent that has access to both your company's internal data server and a general-purpose utilities server.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
