---
title: "快速入门 · 发布 MCP 服务器"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 快速入门 · 发布 MCP 服务器

[译文目录](/mcp/official)　/　MCP 注册表　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/registry/quickstart.mdx)

> Quickstart: Publish an MCP Server to the MCP Registry
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

**说明**

MCP 书记官处目前处于预览阶段。 在普遍提供之前，可能发生中断的改变或数据重排。 遇到任何问题请在 GitHub 上报。

[GitHub](https://github.com/modelcontextprotocol/registry/issues)

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry is currently in preview. Breaking changes or data resets may occur before general availability. If you encounter any issues, please report them on GitHub.</p></details>

此教程将演示您如何使用官方的 `mcp-publisher` CLI工具发布一个 TypeScript 写到 MCP 注册的 MCP 服务器。

<details class="mcp-en"><summary>英文对照</summary><p>This tutorial will show you how to publish an MCP server written in TypeScript to the MCP Registry using the official &#96;mcp-publisher&#96; CLI tool.</p></details>

**说明**

如果您正在发布一个非npm包(PyPI,Nuget,OCI,MCPB)，总体流量是相同的，但步骤1中的所有权验证步骤每个包类型不同。 查看适用于您的软件包的验证机制的软件包类型，然后返回这里并遵循其余步骤。

[Step 1](https://modelcontextprotocol.io/registry/quickstart#step-1-add-verification-information-to-the-package)

<details class="mcp-en"><summary>英文对照</summary><p>If you are publishing a non-npm package (PyPI, NuGet, OCI, MCPB), the overall flow is identical, but the ownership-verification step in Step 1 is different per package type. See Package Types for the verification mechanism that applies to your package, then return here and follow the remaining steps.</p></details>

## 仅远程服务器

如果您的 MCP 服务器只能在公共远程端点可用，则可以不带软件包而发布其元数据。 跳过节点J和npm的前提条件和步骤1-2，然后继续步步3. 您的 `server.json` 必须包含一个 `remotes` 条目，并且可以省略 `packages` :

[Step 3](https://modelcontextprotocol.io/registry/quickstart#step-3-install-mcp-publisher)

<details class="mcp-en"><summary>英文对照</summary><p>If your MCP server is available only at a public remote endpoint, you can publish its metadata without a package. Skip the Node.js and npm prerequisites and Steps 1–2, then continue with Step 3. Your &#96;server.json&#96; must include a &#96;remotes&#96; entry and can omit &#96;packages&#96;:</p></details>

*json server.json*

<pre v-pre><code>{&#10;  "$schema": "https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json",&#10;  "name": "io.github.my-username/weather",&#10;  "title": "Weather",&#10;  "description": "A remote MCP server for weather information.",&#10;  "repository": {&#10;    "url": "https://github.com/my-username/mcp-weather-server",&#10;    "source": "github"&#10;  },&#10;  "version": "1.0.0",&#10;  "remotes": [&#10;    {&#10;      "type": "streamable-http",&#10;      "url": "https://weather.example.com/mcp"&#10;    }&#10;  ]&#10;}</code></pre>

远程URL必须公开访问。 参见用于传输的Publishing远程服务器，URL变量，以及标题选项。

<details class="mcp-en"><summary>英文对照</summary><p>The remote URL must be publicly accessible. See Publishing Remote Servers for transport, URL variable, and header options.</p></details>

使用任何认证方法，注册处都会验证您控制了 `name` 中的命名空间;它不会验证您控制远程 URL. 详情见所有权核查。

<details class="mcp-en"><summary>英文对照</summary><p>With any authentication method, the Registry verifies that you control the namespace in &#96;name&#96;; it does not verify that you control the remote URL. See Ownership Verification for details.</p></details>

## 前置条件

-Node.js -此教程假设 MCP 服务器写作 TypeScript .

<details class="mcp-en"><summary>英文对照</summary><p>- Node.js — This tutorial assumes the MCP server is written in TypeScript.</p></details>

- npm账户(仅基于包服务器)—— MCP 注册只主机元数据，不主机文物。 在向 MCP 注册处发布基于包的 MCP 服务器之前，我们将将该软件包发布到npm，所以您需要npm账户。

[npm](https://www.npmjs.com)

<details class="mcp-en"><summary>英文对照</summary><p>- npm account (package-based servers only) — The MCP Registry only hosts metadata, not artifacts. Before publishing a package-based MCP server to the MCP Registry, we will publish the package to npm, so you will need an npm account.</p></details>

- GitHub 账户—— MCP 登记册支持多种认证方法。 为了简单起见，此教程将使用 GitHub -基于认证，因此您需要一个 GitHub 账户。

[GitHub](https://github.com/)

<details class="mcp-en"><summary>英文对照</summary><p>- GitHub account — The MCP Registry supports multiple authentication methods. For simplicity, this tutorial will use GitHub-based authentication, so you will need a GitHub account.</p></details>

如果您没有 MCP 服务器写入 TypeScript ，您可以从 `modelcontextprotocol/quickstart-resources` 寄存器复制 `weather-server-typescript` 服务器，并随此教程一同跟踪：

[参考链接](https://github.com/modelcontextprotocol/quickstart-resources)

<details class="mcp-en"><summary>英文对照</summary><p>If you do not have an MCP server written in TypeScript, you can copy the &#96;weather-server-typescript&#96; server from the &#96;modelcontextprotocol/quickstart-resources&#96; repository to follow along with this tutorial:</p></details>

*bash*

<pre v-pre><code>git clone --depth 1 https://github.com/modelcontextprotocol/quickstart-resources.git&#10;cp -r quickstart-resources/weather-server-typescript .&#10;rm -rf quickstart-resources&#10;cd weather-server-typescript</code></pre>

编辑 `package.json` 反映你的信息：

<details class="mcp-en"><summary>英文对照</summary><p>And edit &#96;package.json&#96; to reflect your information:</p></details>

*diff package.json*

<pre v-pre><code> {&#10;-  "name": "mcp-quickstart-ts",&#10;-  "version": "1.0.0",&#10;+  "name": "@my-username/mcp-weather-server",&#10;+  "version": "1.0.1",&#10;   "main": "index.js",</code></pre>

*diff package.json*

<pre v-pre><code>   "license": "ISC",&#10;-  "description": "",&#10;+  "repository": {&#10;+    "type": "git",&#10;+    "url": "https://github.com/my-username/mcp-weather-server.git"&#10;+  },&#10;+  "description": "An MCP server for weather information.",&#10;   "devDependencies": {</code></pre>

## 步骤1:在包件中添加核查信息

MCP 注册验证服务器的内在软件包与其元数据匹配。 npm 包，这需要添加一个 `mcpName` 属性到 `package.json` :

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry verifies that a server's underlying package matches its metadata. For npm packages, this requires adding an &#96;mcpName&#96; property to &#96;package.json&#96;:</p></details>

*diff package.json*

<pre v-pre><code> {&#10;   "name": "@my-username/mcp-weather-server",&#10;   "version": "1.0.1",&#10;+  "mcpName": "io.github.my-username/weather",&#10;   "main": "index.js",</code></pre>

`mcpName` 的值将成为您在 MCP 注册中的服务器名称。

<details class="mcp-en"><summary>英文对照</summary><p>The value of &#96;mcpName&#96; will be your server's name in the MCP Registry.</p></details>

因为我们将使用 GitHub -基于认证， `mcpName` 必须以 `io.github.my-username/` 开头。

<details class="mcp-en"><summary>英文对照</summary><p>Because we will be using GitHub-based authentication, &#96;mcpName&#96; must start with &#96;io.github.my-username/&#96;.</p></details>

## 步骤2: 发布软件包

MCP 注册只主机元数据，而不是文物，所以我们必须在将服务器发布到 MCP 注册前将软件包发布到npm.

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry only hosts metadata, not artifacts, so we must publish the package to npm before publishing the server to the MCP Registry.</p></details>

确保建立分发文件：

<details class="mcp-en"><summary>英文对照</summary><p>Ensure the distribution files are built:</p></details>

*bash*

<pre v-pre><code># Install dependencies&#10;npm install&#10;&#10;# Build the distribution files&#10;npm run build</code></pre>

然后遵循npm的出版指南。 特别是，您可能需要运行以下命令：

[publishing guide](https://docs.npmjs.com/creating-and-publishing-scoped-public-packages)

<details class="mcp-en"><summary>英文对照</summary><p>Then follow npm's publishing guide. In particular, you will probably need to run the following commands:</p></details>

*bash*

<pre v-pre><code># If necessary, authenticate to npm&#10;npm adduser&#10;&#10;# Publish the package&#10;npm publish --access public</code></pre>

您可以通过访问其 npm URL 来验证您的软件包的发布，例如 https://www.npmjs.com/package/@my-username/mcp-weather-server.

<details class="mcp-en"><summary>英文对照</summary><p>You can verify your package is published by visiting its npm URL, such as https://www.npmjs.com/package/@my-username/mcp-weather-server.</p></details>

## 步骤3:安装 `mcp-publisher`

使用预建的二进制或 Homebrew 安装 `mcp-publisher` CLI 工具：

[Homebrew](https://brew.sh)

<details class="mcp-en"><summary>英文对照</summary><p>Install the &#96;mcp-publisher&#96; CLI tool using a pre-built binary or Homebrew:</p></details>

*bash macOS/Linux*

<pre v-pre><code>curl -L "https://github.com/modelcontextprotocol/registry/releases/latest/download/mcp-publisher_$(uname -s | tr '[:upper:]' '[:lower:]')_$(uname -m | sed 's/x86_64/amd64/;s/aarch64/arm64/').tar.gz" | tar xz mcp-publisher &amp;&amp; sudo mv mcp-publisher /usr/local/bin/</code></pre>

*powershell Windows*

<pre v-pre><code>$arch = if ([System.Runtime.InteropServices.RuntimeInformation]::ProcessArchitecture -eq "Arm64") { "arm64" } else { "amd64" }; Invoke-WebRequest -Uri "https://github.com/modelcontextprotocol/registry/releases/latest/download/mcp-publisher_windows_$arch.tar.gz" -OutFile "mcp-publisher.tar.gz"; tar xf mcp-publisher.tar.gz mcp-publisher.exe; rm mcp-publisher.tar.gz&#10;# Move mcp-publisher.exe to a directory in your PATH</code></pre>

*bash Homebrew*

<pre v-pre><code>brew install mcp-publisher</code></pre>

验证 `mcp-publisher` 通过运行正确安装：

<details class="mcp-en"><summary>英文对照</summary><p>Verify that &#96;mcp-publisher&#96; is correctly installed by running:</p></details>

*bash*

<pre v-pre><code>mcp-publisher --help</code></pre>

您应该看到输出像：

<details class="mcp-en"><summary>英文对照</summary><p>You should see output like:</p></details>

*text Output*

<pre v-pre><code>MCP Registry Publisher Tool&#10;&#10;Usage:&#10;  mcp-publisher &lt;command&gt; [arguments]&#10;&#10;Commands:&#10;  init          Create a server.json file template&#10;  login         Authenticate with the registry&#10;  logout        Clear saved authentication&#10;  publish       Publish server.json to the registry&#10;  status        Update the status of a server version&#10;  validate      Validate server.json without publishing&#10;&#10;Use 'mcp-publisher &lt;command&gt; --help' for more information about a command.</code></pre>

## 步骤4:创建 `server.json`

`mcp-publisher init` 命令可以生成一个 `server.json` 模板文件，其中包含一些来自您项目的信息。

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;mcp-publisher init&#96; command can generate a &#96;server.json&#96; template file with some information derived from your project.</p></details>

书记处将 `description` 字段限制在100个字符。 将描述集中在服务器的操作上; 更长的描述失败验证。

<details class="mcp-en"><summary>英文对照</summary><p>The Registry limits the &#96;description&#96; field to 100 characters. Keep the description focused on what the server does; longer descriptions fail validation.</p></details>

在您的服务器工程目录中，运行 `mcp-publisher init` :

<details class="mcp-en"><summary>英文对照</summary><p>In your server project directory, run &#96;mcp-publisher init&#96;:</p></details>

*bash*

<pre v-pre><code>mcp-publisher init</code></pre>

打开生成的 `server.json` 文件，您应该看到内容如下：

<details class="mcp-en"><summary>英文对照</summary><p>Open the generated &#96;server.json&#96; file, and you should see contents like:</p></details>

*json server.json*

<pre v-pre><code>{&#10;  "$schema": "https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json",&#10;  "name": "io.github.my-username/weather",&#10;  "description": "An MCP server for weather information.",&#10;  "repository": {&#10;    "url": "https://github.com/my-username/mcp-weather-server",&#10;    "source": "github"&#10;  },&#10;  "version": "1.0.1",&#10;  "packages": [&#10;    {&#10;      "registryType": "npm",&#10;      "identifier": "@my-username/mcp-weather-server",&#10;      "version": "1.0.1",&#10;      "transport": {&#10;        "type": "stdio"&#10;      },&#10;      "environmentVariables": [&#10;        {&#10;          "description": "Your API key for the service",&#10;          "isRequired": true,&#10;          "format": "string",&#10;          "isSecret": true,&#10;          "name": "YOUR_API_KEY"&#10;        }&#10;      ]&#10;    }&#10;  ]&#10;}</code></pre>

必要时编辑内容：

<details class="mcp-en"><summary>英文对照</summary><p>Edit the contents as necessary:</p></details>

*diff server.json*

<pre v-pre><code> {&#10;   "$schema": "https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json",&#10;   "name": "io.github.my-username/weather",&#10;   "description": "An MCP server for weather information.",&#10;   "repository": {&#10;     "url": "https://github.com/my-username/mcp-weather-server",&#10;     "source": "github"&#10;   },&#10;   "version": "1.0.1",&#10;   "packages": [&#10;     {&#10;       "registryType": "npm",&#10;       "identifier": "@my-username/mcp-weather-server",&#10;       "version": "1.0.1",&#10;       "transport": {&#10;         "type": "stdio"&#10;-      },&#10;-      "environmentVariables": [&#10;-        {&#10;-          "description": "Your API key for the service",&#10;-          "isRequired": true,&#10;-          "format": "string",&#10;-          "isSecret": true,&#10;-          "name": "YOUR_API_KEY"&#10;-        }&#10;-      ]&#10;+      }&#10;     }&#10;   ]&#10; }</code></pre>

`server.json` 中的 `name` 财产必须和 `package.json` 中的 `mcpName` 财产相匹配。

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;name&#96; property in &#96;server.json&#96; must match the &#96;mcpName&#96; property in &#96;package.json&#96;.</p></details>

**说明**

对于一个仅远程服务器， `mcp-publisher init` 仍然生成一个 `packages` 条目。 将 `packages` 数组替换为 `remotes` 数组，如上方的远程唯一示例所示。

[remote-only server](https://modelcontextprotocol.io/registry/quickstart#remote-only-servers)

<details class="mcp-en"><summary>英文对照</summary><p>For a remote-only server, &#96;mcp-publisher init&#96; still generates a &#96;packages&#96; entry. Replace the &#96;packages&#96; array with a &#96;remotes&#96; array, as shown in the remote-only example above.</p></details>

## 第5步：与 MCP 书记官处进行认证

对于此教程，我们将使用 GitHub -基于认证的注册进行认证 MCP .

<details class="mcp-en"><summary>英文对照</summary><p>For this tutorial, we will authenticate with the MCP Registry using GitHub-based authentication.</p></details>

运行 `mcp-publisher login` 命令启动认证：

<details class="mcp-en"><summary>英文对照</summary><p>Run the &#96;mcp-publisher login&#96; command to initiate authentication:</p></details>

*bash*

<pre v-pre><code>mcp-publisher login github</code></pre>

您应该看到输出像：

<details class="mcp-en"><summary>英文对照</summary><p>You should see output like:</p></details>

*text Output*

<pre v-pre><code>Logging in with github...&#10;&#10;To authenticate, please:&#10;1. Go to: https://github.com/login/device&#10;2. Enter code: ABCD-1234&#10;3. Authorize this application&#10;Waiting for authorization...</code></pre>

访问链接，遵循提示，并输入终端中打印的授权码(如以上输出的 `ABCD-1234` ). 完成后，回到终端，你应该看到输出像：

<details class="mcp-en"><summary>英文对照</summary><p>Visit the link, follow the prompts, and enter the authorization code that was printed in the terminal (e.g., &#96;ABCD-1234&#96; in the above output). Once complete, go back to the terminal, and you should see output like:</p></details>

*text Output*

<pre v-pre><code>Successfully authenticated!&#10;✓ Successfully logged in</code></pre>

## 步骤6:向书记官处公布 MCP

最后，使用 `mcp-publisher publish` 命令向 MCP 登记机关公布您的服务器：

<details class="mcp-en"><summary>英文对照</summary><p>Finally, publish your server to the MCP Registry using the &#96;mcp-publisher publish&#96; command:</p></details>

*bash*

<pre v-pre><code>mcp-publisher publish</code></pre>

您应该看到输出像：

<details class="mcp-en"><summary>英文对照</summary><p>You should see output like:</p></details>

*text Output*

<pre v-pre><code>Publishing to https://registry.modelcontextprotocol.io...&#10;✓ Successfully published&#10;✓ Server io.github.my-username/weather version 1.0.1</code></pre>

您可以通过使用 MCP 注册 API 搜索来验证您的服务器是否已经发布：

<details class="mcp-en"><summary>英文对照</summary><p>You can verify that your server is published by searching for it using the MCP Registry API:</p></details>

*bash*

<pre v-pre><code>curl "https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.my-username/weather"</code></pre>

您应该在搜索结果 JSON 中看到您的服务器元数据：

<details class="mcp-en"><summary>英文对照</summary><p>You should see your server's metadata in the search results JSON:</p></details>

*text Output*

<pre v-pre><code>{"servers":[{ ... "name":"io.github.my-username/weather" ... }]}</code></pre>

## 排查问题

| 错误消息<br><small>Error Message</small> | 行动<br><small>Action</small> |
| --- | --- |
| “ 软件包注册验证失败 ”<br><small>&quot;Registry validation failed for package&quot;</small> | 确保您的软件包包含其软件包类型的必需的所有权验证标记。 npm 表示此值为 `mcpName` in `package.json` ;对于 PyPI 和 NuGet 表示此值是 roblem README 中 `mcp-name: <server-name>` 行(或 HTML 注释);对于其他类型，则参见 Project Types.<br><small>Ensure your package includes the required ownership-verification marker for its package type. For npm this is mcpName in package.json; for PyPI and NuGet it is an mcp-name: &lt;server-name&gt; line (or HTML comment) in the package README; for other types see Package Types.</small> |
| "注册失效或过期的JWT证"<br><small>&quot;Invalid or expired Registry JWT token&quot;</small> | 以跑步方式重新认证 `mcp-publisher login github` .<br><small>Re-authenticate by running mcp-publisher login github.</small> |
| 您没有权限发布此服务器。<br><small>&quot;You do not have permission to publish this server&quot;</small> | 您的认证方法与您的服务器的命名空间格式不符。 使用 GitHub auth，您的服务器名称必须从 `io.github.your-username/` 开始。<br><small>Your authentication method doesn&#x27;t match your server&#x27;s namespace format. With GitHub auth, your server name must start with io.github.your-username/.</small> |

## 下一步

- 了解对其他软件包类型的支持。

<details class="mcp-en"><summary>英文对照</summary><p>- Learn about support for other package types.</p></details>

- 学习远程服务器的支持。

<details class="mcp-en"><summary>英文对照</summary><p>- Learn about support for remote servers.</p></details>

- 学习如何使用其他认证方法，例如DNS认证，它允许服务器名称前缀的自定义域。

<details class="mcp-en"><summary>英文对照</summary><p>- Learn how to use other authentication methods, such as DNS authentication which enables custom domains for server name prefixes.</p></details>

——学习如何与 GitHub Actions 一起实现出版自动化。

<details class="mcp-en"><summary>英文对照</summary><p>- Learn how to automate publishing with GitHub Actions.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
