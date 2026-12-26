import{_ as t,o,c as r,a2 as a}from"./chunks/framework.B3-UceDD.js";const h=JSON.parse('{"title":"快速入门 · 发布 MCP 服务器","description":"","frontmatter":{"title":"快速入门 · 发布 MCP 服务器","outline":2,"prev":false,"next":false,"editLink":false,"search":false},"headers":[],"relativePath":"mcp/zh/registry/quickstart.md","filePath":"mcp/zh/registry/quickstart.md"}'),s={name:"mcp/zh/registry/quickstart.md"};function i(u,e,p,n,m,c){return o(),r("div",null,[...e[0]||(e[0]=[a(`<h1 id="快速入门-·-发布-mcp-服务器" tabindex="-1">快速入门 · 发布 MCP 服务器 <a class="header-anchor" href="#快速入门-·-发布-mcp-服务器" aria-label="Permalink to &quot;快速入门 · 发布 MCP 服务器&quot;">​</a></h1><p><a href="/LearnAgent/mcp/official.html">译文目录</a>　/　MCP 注册表　/　<a href="https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/registry/quickstart.mdx" target="_blank" rel="noreferrer">英文源文件</a></p><blockquote><p>Quickstart: Publish an MCP Server to the MCP Registry</p><p>MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/official.html#license">许可与校订说明</a></p></blockquote><p><strong>说明</strong></p><p>MCP 书记官处目前处于预览阶段。 在普遍提供之前，可能发生中断的改变或数据重排。 遇到任何问题请在 GitHub 上报。</p><p><a href="https://github.com/modelcontextprotocol/registry/issues" target="_blank" rel="noreferrer">GitHub</a></p><details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry is currently in preview. Breaking changes or data resets may occur before general availability. If you encounter any issues, please report them on GitHub.</p></details><p>此教程将演示您如何使用官方的 <code>mcp-publisher</code> CLI工具发布一个 TypeScript 写到 MCP 注册的 MCP 服务器。</p><details class="mcp-en"><summary>英文对照</summary><p>This tutorial will show you how to publish an MCP server written in TypeScript to the MCP Registry using the official \`mcp-publisher\` CLI tool.</p></details><p><strong>说明</strong></p><p>如果您正在发布一个非npm包(PyPI,Nuget,OCI,MCPB)，总体流量是相同的，但步骤1中的所有权验证步骤每个包类型不同。 查看适用于您的软件包的验证机制的软件包类型，然后返回这里并遵循其余步骤。</p><p><a href="https://modelcontextprotocol.io/registry/quickstart#step-1-add-verification-information-to-the-package" target="_blank" rel="noreferrer">Step 1</a></p><details class="mcp-en"><summary>英文对照</summary><p>If you are publishing a non-npm package (PyPI, NuGet, OCI, MCPB), the overall flow is identical, but the ownership-verification step in Step 1 is different per package type. See Package Types for the verification mechanism that applies to your package, then return here and follow the remaining steps.</p></details><h2 id="仅远程服务器" tabindex="-1">仅远程服务器 <a class="header-anchor" href="#仅远程服务器" aria-label="Permalink to &quot;仅远程服务器&quot;">​</a></h2><p>如果您的 MCP 服务器只能在公共远程端点可用，则可以不带软件包而发布其元数据。 跳过节点J和npm的前提条件和步骤1-2，然后继续步步3. 您的 <code>server.json</code> 必须包含一个 <code>remotes</code> 条目，并且可以省略 <code>packages</code> :</p><p><a href="https://modelcontextprotocol.io/registry/quickstart#step-3-install-mcp-publisher" target="_blank" rel="noreferrer">Step 3</a></p><details class="mcp-en"><summary>英文对照</summary><p>If your MCP server is available only at a public remote endpoint, you can publish its metadata without a package. Skip the Node.js and npm prerequisites and Steps 1–2, then continue with Step 3. Your \`server.json\` must include a \`remotes\` entry and can omit \`packages\`:</p></details><p><em>json server.json</em></p><pre><code>{
  &quot;$schema&quot;: &quot;https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json&quot;,
  &quot;name&quot;: &quot;io.github.my-username/weather&quot;,
  &quot;title&quot;: &quot;Weather&quot;,
  &quot;description&quot;: &quot;A remote MCP server for weather information.&quot;,
  &quot;repository&quot;: {
    &quot;url&quot;: &quot;https://github.com/my-username/mcp-weather-server&quot;,
    &quot;source&quot;: &quot;github&quot;
  },
  &quot;version&quot;: &quot;1.0.0&quot;,
  &quot;remotes&quot;: [
    {
      &quot;type&quot;: &quot;streamable-http&quot;,
      &quot;url&quot;: &quot;https://weather.example.com/mcp&quot;
    }
  ]
}</code></pre><p>远程URL必须公开访问。 参见用于传输的Publishing远程服务器，URL变量，以及标题选项。</p><details class="mcp-en"><summary>英文对照</summary><p>The remote URL must be publicly accessible. See Publishing Remote Servers for transport, URL variable, and header options.</p></details><p>使用任何认证方法，注册处都会验证您控制了 <code>name</code> 中的命名空间;它不会验证您控制远程 URL. 详情见所有权核查。</p><details class="mcp-en"><summary>英文对照</summary><p>With any authentication method, the Registry verifies that you control the namespace in \`name\`; it does not verify that you control the remote URL. See Ownership Verification for details.</p></details><h2 id="前置条件" tabindex="-1">前置条件 <a class="header-anchor" href="#前置条件" aria-label="Permalink to &quot;前置条件&quot;">​</a></h2><p>-Node.js -此教程假设 MCP 服务器写作 TypeScript .</p><details class="mcp-en"><summary>英文对照</summary><p>- Node.js — This tutorial assumes the MCP server is written in TypeScript.</p></details><ul><li>npm账户(仅基于包服务器)—— MCP 注册只主机元数据，不主机文物。 在向 MCP 注册处发布基于包的 MCP 服务器之前，我们将将该软件包发布到npm，所以您需要npm账户。</li></ul><p><a href="https://www.npmjs.com" target="_blank" rel="noreferrer">npm</a></p><details class="mcp-en"><summary>英文对照</summary><p>- npm account (package-based servers only) — The MCP Registry only hosts metadata, not artifacts. Before publishing a package-based MCP server to the MCP Registry, we will publish the package to npm, so you will need an npm account.</p></details><ul><li>GitHub 账户—— MCP 登记册支持多种认证方法。 为了简单起见，此教程将使用 GitHub -基于认证，因此您需要一个 GitHub 账户。</li></ul><p><a href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a></p><details class="mcp-en"><summary>英文对照</summary><p>- GitHub account — The MCP Registry supports multiple authentication methods. For simplicity, this tutorial will use GitHub-based authentication, so you will need a GitHub account.</p></details><p>如果您没有 MCP 服务器写入 TypeScript ，您可以从 <code>modelcontextprotocol/quickstart-resources</code> 寄存器复制 <code>weather-server-typescript</code> 服务器，并随此教程一同跟踪：</p><p><a href="https://github.com/modelcontextprotocol/quickstart-resources" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>If you do not have an MCP server written in TypeScript, you can copy the \`weather-server-typescript\` server from the \`modelcontextprotocol/quickstart-resources\` repository to follow along with this tutorial:</p></details><p><em>bash</em></p><pre><code>git clone --depth 1 https://github.com/modelcontextprotocol/quickstart-resources.git
cp -r quickstart-resources/weather-server-typescript .
rm -rf quickstart-resources
cd weather-server-typescript</code></pre><p>编辑 <code>package.json</code> 反映你的信息：</p><details class="mcp-en"><summary>英文对照</summary><p>And edit \`package.json\` to reflect your information:</p></details><p><em>diff package.json</em></p><pre><code> {
-  &quot;name&quot;: &quot;mcp-quickstart-ts&quot;,
-  &quot;version&quot;: &quot;1.0.0&quot;,
+  &quot;name&quot;: &quot;@my-username/mcp-weather-server&quot;,
+  &quot;version&quot;: &quot;1.0.1&quot;,
   &quot;main&quot;: &quot;index.js&quot;,</code></pre><p><em>diff package.json</em></p><pre><code>   &quot;license&quot;: &quot;ISC&quot;,
-  &quot;description&quot;: &quot;&quot;,
+  &quot;repository&quot;: {
+    &quot;type&quot;: &quot;git&quot;,
+    &quot;url&quot;: &quot;https://github.com/my-username/mcp-weather-server.git&quot;
+  },
+  &quot;description&quot;: &quot;An MCP server for weather information.&quot;,
   &quot;devDependencies&quot;: {</code></pre><h2 id="步骤1-在包件中添加核查信息" tabindex="-1">步骤1:在包件中添加核查信息 <a class="header-anchor" href="#步骤1-在包件中添加核查信息" aria-label="Permalink to &quot;步骤1:在包件中添加核查信息&quot;">​</a></h2><p>MCP 注册验证服务器的内在软件包与其元数据匹配。 npm 包，这需要添加一个 <code>mcpName</code> 属性到 <code>package.json</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry verifies that a server&#39;s underlying package matches its metadata. For npm packages, this requires adding an \`mcpName\` property to \`package.json\`:</p></details><p><em>diff package.json</em></p><pre><code> {
   &quot;name&quot;: &quot;@my-username/mcp-weather-server&quot;,
   &quot;version&quot;: &quot;1.0.1&quot;,
+  &quot;mcpName&quot;: &quot;io.github.my-username/weather&quot;,
   &quot;main&quot;: &quot;index.js&quot;,</code></pre><p><code>mcpName</code> 的值将成为您在 MCP 注册中的服务器名称。</p><details class="mcp-en"><summary>英文对照</summary><p>The value of \`mcpName\` will be your server&#39;s name in the MCP Registry.</p></details><p>因为我们将使用 GitHub -基于认证， <code>mcpName</code> 必须以 <code>io.github.my-username/</code> 开头。</p><details class="mcp-en"><summary>英文对照</summary><p>Because we will be using GitHub-based authentication, \`mcpName\` must start with \`io.github.my-username/\`.</p></details><h2 id="步骤2-发布软件包" tabindex="-1">步骤2: 发布软件包 <a class="header-anchor" href="#步骤2-发布软件包" aria-label="Permalink to &quot;步骤2: 发布软件包&quot;">​</a></h2><p>MCP 注册只主机元数据，而不是文物，所以我们必须在将服务器发布到 MCP 注册前将软件包发布到npm.</p><details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry only hosts metadata, not artifacts, so we must publish the package to npm before publishing the server to the MCP Registry.</p></details><p>确保建立分发文件：</p><details class="mcp-en"><summary>英文对照</summary><p>Ensure the distribution files are built:</p></details><p><em>bash</em></p><pre><code># Install dependencies
npm install

# Build the distribution files
npm run build</code></pre><p>然后遵循npm的出版指南。 特别是，您可能需要运行以下命令：</p><p><a href="https://docs.npmjs.com/creating-and-publishing-scoped-public-packages" target="_blank" rel="noreferrer">publishing guide</a></p><details class="mcp-en"><summary>英文对照</summary><p>Then follow npm&#39;s publishing guide. In particular, you will probably need to run the following commands:</p></details><p><em>bash</em></p><pre><code># If necessary, authenticate to npm
npm adduser

# Publish the package
npm publish --access public</code></pre><p>您可以通过访问其 npm URL 来验证您的软件包的发布，例如 <a href="https://www.npmjs.com/package/@my-username/mcp-weather-server" target="_blank" rel="noreferrer">https://www.npmjs.com/package/@my-username/mcp-weather-server</a>.</p><details class="mcp-en"><summary>英文对照</summary><p>You can verify your package is published by visiting its npm URL, such as https://www.npmjs.com/package/@my-username/mcp-weather-server.</p></details><h2 id="步骤3-安装-mcp-publisher" tabindex="-1">步骤3:安装 <code>mcp-publisher</code> <a class="header-anchor" href="#步骤3-安装-mcp-publisher" aria-label="Permalink to &quot;步骤3:安装 \`mcp-publisher\`&quot;">​</a></h2><p>使用预建的二进制或 Homebrew 安装 <code>mcp-publisher</code> CLI 工具：</p><p><a href="https://brew.sh" target="_blank" rel="noreferrer">Homebrew</a></p><details class="mcp-en"><summary>英文对照</summary><p>Install the \`mcp-publisher\` CLI tool using a pre-built binary or Homebrew:</p></details><p><em>bash macOS/Linux</em></p><pre><code>curl -L &quot;https://github.com/modelcontextprotocol/registry/releases/latest/download/mcp-publisher_$(uname -s | tr &#39;[:upper:]&#39; &#39;[:lower:]&#39;)_$(uname -m | sed &#39;s/x86_64/amd64/;s/aarch64/arm64/&#39;).tar.gz&quot; | tar xz mcp-publisher &amp;&amp; sudo mv mcp-publisher /usr/local/bin/</code></pre><p><em>powershell Windows</em></p><pre><code>$arch = if ([System.Runtime.InteropServices.RuntimeInformation]::ProcessArchitecture -eq &quot;Arm64&quot;) { &quot;arm64&quot; } else { &quot;amd64&quot; }; Invoke-WebRequest -Uri &quot;https://github.com/modelcontextprotocol/registry/releases/latest/download/mcp-publisher_windows_$arch.tar.gz&quot; -OutFile &quot;mcp-publisher.tar.gz&quot;; tar xf mcp-publisher.tar.gz mcp-publisher.exe; rm mcp-publisher.tar.gz
# Move mcp-publisher.exe to a directory in your PATH</code></pre><p><em>bash Homebrew</em></p><pre><code>brew install mcp-publisher</code></pre><p>验证 <code>mcp-publisher</code> 通过运行正确安装：</p><details class="mcp-en"><summary>英文对照</summary><p>Verify that \`mcp-publisher\` is correctly installed by running:</p></details><p><em>bash</em></p><pre><code>mcp-publisher --help</code></pre><p>您应该看到输出像：</p><details class="mcp-en"><summary>英文对照</summary><p>You should see output like:</p></details><p><em>text Output</em></p><pre><code>MCP Registry Publisher Tool

Usage:
  mcp-publisher &lt;command&gt; [arguments]

Commands:
  init          Create a server.json file template
  login         Authenticate with the registry
  logout        Clear saved authentication
  publish       Publish server.json to the registry
  status        Update the status of a server version
  validate      Validate server.json without publishing

Use &#39;mcp-publisher &lt;command&gt; --help&#39; for more information about a command.</code></pre><h2 id="步骤4-创建-server-json" tabindex="-1">步骤4:创建 <code>server.json</code> <a class="header-anchor" href="#步骤4-创建-server-json" aria-label="Permalink to &quot;步骤4:创建 \`server.json\`&quot;">​</a></h2><p><code>mcp-publisher init</code> 命令可以生成一个 <code>server.json</code> 模板文件，其中包含一些来自您项目的信息。</p><details class="mcp-en"><summary>英文对照</summary><p>The \`mcp-publisher init\` command can generate a \`server.json\` template file with some information derived from your project.</p></details><p>书记处将 <code>description</code> 字段限制在100个字符。 将描述集中在服务器的操作上; 更长的描述失败验证。</p><details class="mcp-en"><summary>英文对照</summary><p>The Registry limits the \`description\` field to 100 characters. Keep the description focused on what the server does; longer descriptions fail validation.</p></details><p>在您的服务器工程目录中，运行 <code>mcp-publisher init</code> :</p><details class="mcp-en"><summary>英文对照</summary><p>In your server project directory, run \`mcp-publisher init\`:</p></details><p><em>bash</em></p><pre><code>mcp-publisher init</code></pre><p>打开生成的 <code>server.json</code> 文件，您应该看到内容如下：</p><details class="mcp-en"><summary>英文对照</summary><p>Open the generated \`server.json\` file, and you should see contents like:</p></details><p><em>json server.json</em></p><pre><code>{
  &quot;$schema&quot;: &quot;https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json&quot;,
  &quot;name&quot;: &quot;io.github.my-username/weather&quot;,
  &quot;description&quot;: &quot;An MCP server for weather information.&quot;,
  &quot;repository&quot;: {
    &quot;url&quot;: &quot;https://github.com/my-username/mcp-weather-server&quot;,
    &quot;source&quot;: &quot;github&quot;
  },
  &quot;version&quot;: &quot;1.0.1&quot;,
  &quot;packages&quot;: [
    {
      &quot;registryType&quot;: &quot;npm&quot;,
      &quot;identifier&quot;: &quot;@my-username/mcp-weather-server&quot;,
      &quot;version&quot;: &quot;1.0.1&quot;,
      &quot;transport&quot;: {
        &quot;type&quot;: &quot;stdio&quot;
      },
      &quot;environmentVariables&quot;: [
        {
          &quot;description&quot;: &quot;Your API key for the service&quot;,
          &quot;isRequired&quot;: true,
          &quot;format&quot;: &quot;string&quot;,
          &quot;isSecret&quot;: true,
          &quot;name&quot;: &quot;YOUR_API_KEY&quot;
        }
      ]
    }
  ]
}</code></pre><p>必要时编辑内容：</p><details class="mcp-en"><summary>英文对照</summary><p>Edit the contents as necessary:</p></details><p><em>diff server.json</em></p><pre><code> {
   &quot;$schema&quot;: &quot;https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json&quot;,
   &quot;name&quot;: &quot;io.github.my-username/weather&quot;,
   &quot;description&quot;: &quot;An MCP server for weather information.&quot;,
   &quot;repository&quot;: {
     &quot;url&quot;: &quot;https://github.com/my-username/mcp-weather-server&quot;,
     &quot;source&quot;: &quot;github&quot;
   },
   &quot;version&quot;: &quot;1.0.1&quot;,
   &quot;packages&quot;: [
     {
       &quot;registryType&quot;: &quot;npm&quot;,
       &quot;identifier&quot;: &quot;@my-username/mcp-weather-server&quot;,
       &quot;version&quot;: &quot;1.0.1&quot;,
       &quot;transport&quot;: {
         &quot;type&quot;: &quot;stdio&quot;
-      },
-      &quot;environmentVariables&quot;: [
-        {
-          &quot;description&quot;: &quot;Your API key for the service&quot;,
-          &quot;isRequired&quot;: true,
-          &quot;format&quot;: &quot;string&quot;,
-          &quot;isSecret&quot;: true,
-          &quot;name&quot;: &quot;YOUR_API_KEY&quot;
-        }
-      ]
+      }
     }
   ]
 }</code></pre><p><code>server.json</code> 中的 <code>name</code> 财产必须和 <code>package.json</code> 中的 <code>mcpName</code> 财产相匹配。</p><details class="mcp-en"><summary>英文对照</summary><p>The \`name\` property in \`server.json\` must match the \`mcpName\` property in \`package.json\`.</p></details><p><strong>说明</strong></p><p>对于一个仅远程服务器， <code>mcp-publisher init</code> 仍然生成一个 <code>packages</code> 条目。 将 <code>packages</code> 数组替换为 <code>remotes</code> 数组，如上方的远程唯一示例所示。</p><p><a href="https://modelcontextprotocol.io/registry/quickstart#remote-only-servers" target="_blank" rel="noreferrer">remote-only server</a></p><details class="mcp-en"><summary>英文对照</summary><p>For a remote-only server, \`mcp-publisher init\` still generates a \`packages\` entry. Replace the \`packages\` array with a \`remotes\` array, as shown in the remote-only example above.</p></details><h2 id="第5步-与-mcp-书记官处进行认证" tabindex="-1">第5步：与 MCP 书记官处进行认证 <a class="header-anchor" href="#第5步-与-mcp-书记官处进行认证" aria-label="Permalink to &quot;第5步：与 MCP 书记官处进行认证&quot;">​</a></h2><p>对于此教程，我们将使用 GitHub -基于认证的注册进行认证 MCP .</p><details class="mcp-en"><summary>英文对照</summary><p>For this tutorial, we will authenticate with the MCP Registry using GitHub-based authentication.</p></details><p>运行 <code>mcp-publisher login</code> 命令启动认证：</p><details class="mcp-en"><summary>英文对照</summary><p>Run the \`mcp-publisher login\` command to initiate authentication:</p></details><p><em>bash</em></p><pre><code>mcp-publisher login github</code></pre><p>您应该看到输出像：</p><details class="mcp-en"><summary>英文对照</summary><p>You should see output like:</p></details><p><em>text Output</em></p><pre><code>Logging in with github...

To authenticate, please:
1. Go to: https://github.com/login/device
2. Enter code: ABCD-1234
3. Authorize this application
Waiting for authorization...</code></pre><p>访问链接，遵循提示，并输入终端中打印的授权码(如以上输出的 <code>ABCD-1234</code> ). 完成后，回到终端，你应该看到输出像：</p><details class="mcp-en"><summary>英文对照</summary><p>Visit the link, follow the prompts, and enter the authorization code that was printed in the terminal (e.g., \`ABCD-1234\` in the above output). Once complete, go back to the terminal, and you should see output like:</p></details><p><em>text Output</em></p><pre><code>Successfully authenticated!
✓ Successfully logged in</code></pre><h2 id="步骤6-向书记官处公布-mcp" tabindex="-1">步骤6:向书记官处公布 MCP <a class="header-anchor" href="#步骤6-向书记官处公布-mcp" aria-label="Permalink to &quot;步骤6:向书记官处公布 MCP&quot;">​</a></h2><p>最后，使用 <code>mcp-publisher publish</code> 命令向 MCP 登记机关公布您的服务器：</p><details class="mcp-en"><summary>英文对照</summary><p>Finally, publish your server to the MCP Registry using the \`mcp-publisher publish\` command:</p></details><p><em>bash</em></p><pre><code>mcp-publisher publish</code></pre><p>您应该看到输出像：</p><details class="mcp-en"><summary>英文对照</summary><p>You should see output like:</p></details><p><em>text Output</em></p><pre><code>Publishing to https://registry.modelcontextprotocol.io...
✓ Successfully published
✓ Server io.github.my-username/weather version 1.0.1</code></pre><p>您可以通过使用 MCP 注册 API 搜索来验证您的服务器是否已经发布：</p><details class="mcp-en"><summary>英文对照</summary><p>You can verify that your server is published by searching for it using the MCP Registry API:</p></details><p><em>bash</em></p><pre><code>curl &quot;https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.my-username/weather&quot;</code></pre><p>您应该在搜索结果 JSON 中看到您的服务器元数据：</p><details class="mcp-en"><summary>英文对照</summary><p>You should see your server&#39;s metadata in the search results JSON:</p></details><p><em>text Output</em></p><pre><code>{&quot;servers&quot;:[{ ... &quot;name&quot;:&quot;io.github.my-username/weather&quot; ... }]}</code></pre><h2 id="排查问题" tabindex="-1">排查问题 <a class="header-anchor" href="#排查问题" aria-label="Permalink to &quot;排查问题&quot;">​</a></h2><table tabindex="0"><thead><tr><th>错误消息<br><small>Error Message</small></th><th>行动<br><small>Action</small></th></tr></thead><tbody><tr><td>“ 软件包注册验证失败 ”<br><small>&quot;Registry validation failed for package&quot;</small></td><td>确保您的软件包包含其软件包类型的必需的所有权验证标记。 npm 表示此值为 <code>mcpName</code> in <code>package.json</code> ;对于 PyPI 和 NuGet 表示此值是 roblem README 中 <code>mcp-name: &lt;server-name&gt;</code> 行(或 HTML 注释);对于其他类型，则参见 Project Types.<br><small>Ensure your package includes the required ownership-verification marker for its package type. For npm this is mcpName in package.json; for PyPI and NuGet it is an mcp-name: &lt;server-name&gt; line (or HTML comment) in the package README; for other types see Package Types.</small></td></tr><tr><td>&quot;注册失效或过期的JWT证&quot;<br><small>&quot;Invalid or expired Registry JWT token&quot;</small></td><td>以跑步方式重新认证 <code>mcp-publisher login github</code> .<br><small>Re-authenticate by running mcp-publisher login github.</small></td></tr><tr><td>您没有权限发布此服务器。<br><small>&quot;You do not have permission to publish this server&quot;</small></td><td>您的认证方法与您的服务器的命名空间格式不符。 使用 GitHub auth，您的服务器名称必须从 <code>io.github.your-username/</code> 开始。<br><small>Your authentication method doesn&#39;t match your server&#39;s namespace format. With GitHub auth, your server name must start with io.github.your-username/.</small></td></tr></tbody></table><h2 id="下一步" tabindex="-1">下一步 <a class="header-anchor" href="#下一步" aria-label="Permalink to &quot;下一步&quot;">​</a></h2><ul><li>了解对其他软件包类型的支持。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Learn about support for other package types.</p></details><ul><li>学习远程服务器的支持。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Learn about support for remote servers.</p></details><ul><li>学习如何使用其他认证方法，例如DNS认证，它允许服务器名称前缀的自定义域。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Learn how to use other authentication methods, such as DNS authentication which enables custom domains for server name prefixes.</p></details><p>——学习如何与 GitHub Actions 一起实现出版自动化。</p><details class="mcp-en"><summary>英文对照</summary><p>- Learn how to automate publishing with GitHub Actions.</p></details><hr><p><a href="/LearnAgent/mcp/official.html">返回官方文档中文译本目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 专题</a></p>`,152)])])}const d=t(s,[["render",i]]);export{h as __pageData,d as default};
