import{_ as o,o as t,c as a,a2 as s}from"./chunks/framework.B3-UceDD.js";const l=JSON.parse('{"title":"MCP JSON Configuration 集成","description":"","frontmatter":{"title":"MCP JSON Configuration 集成","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/integrations/mcp-json-configuration.md","filePath":"mcp/fastmcp/integrations/mcp-json-configuration.md"}'),c={name:"mcp/fastmcp/integrations/mcp-json-configuration.md"};function n(r,e,d,p,u,i){return t(),a("div",null,[...e[0]||(e[0]=[s(`<h1 id="mcp-json-configuration-集成" tabindex="-1">MCP JSON Configuration 集成 <a class="header-anchor" href="#mcp-json-configuration-集成" aria-label="Permalink to &quot;MCP JSON Configuration 集成&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/mcp-json-configuration.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/integrations/mcp-json-configuration" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>生成任何兼容客户端的标准 MCP 配置文件</p><details class="mcp-en"><summary>英文对照</summary><p>Generate standard MCP configuration files for any compatible client</p></details><p><strong>引入版本</strong>　2.10.3</p><p>FastMCP 可以生成标准 MCP JSON配置文件，与任何 MCP -兼容客户端共事，包括 Claude Desktop ,VS代码，光标，以及支持 Model Context Protocol 的其他应用程序。</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP can generate standard MCP JSON configuration files that work with any MCP-compatible client including Claude Desktop, VS Code, Cursor, and other applications that support the Model Context Protocol.</p></details><h2 id="mcp-json-配置标准" tabindex="-1">MCP JSON 配置标准 <a class="header-anchor" href="#mcp-json-配置标准" aria-label="Permalink to &quot;MCP JSON 配置标准&quot;">​</a></h2><p>MCP JSON配置格式是跨越 MCP 生态系统发展起来的新兴标准。 这种格式定义了 MCP 客户端应如何配置和发射 MCP 服务器，提供了一条一致的方式来指定服务器命令，参数，以及环境变量。</p><details class="mcp-en"><summary>英文对照</summary><p>The MCP JSON configuration format is an emergent standard that has developed across the MCP ecosystem. This format defines how MCP clients should configure and launch MCP servers, providing a consistent way to specify server commands, arguments, and environment variables.</p></details><h3 id="配置结构" tabindex="-1">配置结构 <a class="header-anchor" href="#配置结构" aria-label="Permalink to &quot;配置结构&quot;">​</a></h3><p>标准使用一个 <code>mcpServers</code> 对象，其中每个密钥代表服务器名称，且值包含服务器的配置：</p><details class="mcp-en"><summary>英文对照</summary><p>The standard uses a <code>mcpServers</code> object where each key represents a server name and the value contains the server&#39;s configuration:</p></details><p><code>json</code></p><pre><code>{
  &quot;mcpServers&quot;: {
    &quot;server-name&quot;: {
      &quot;command&quot;: &quot;executable&quot;,
      &quot;args&quot;: [&quot;arg1&quot;, &quot;arg2&quot;],
      &quot;env&quot;: {
        &quot;VAR&quot;: &quot;value&quot;
      }
    }
  }
}</code></pre><h3 id="服务器配置字段" tabindex="-1">服务器配置字段 <a class="header-anchor" href="#服务器配置字段" aria-label="Permalink to &quot;服务器配置字段&quot;">​</a></h3><h4 id="command-本地服务器需要" tabindex="-1"><code>command</code> (本地服务器需要) <a class="header-anchor" href="#command-本地服务器需要" aria-label="Permalink to &quot;\`command\` (本地服务器需要)&quot;">​</a></h4><p>运行 MCP 服务器的可执行命令。 这应该是系统 PATH 中可用的绝对路径或命令。</p><details class="mcp-en"><summary>英文对照</summary><p>The executable command to run the MCP server. This should be an absolute path or a command available in the system PATH.</p></details><p><code>json</code></p><pre><code>{
  &quot;command&quot;: &quot;python&quot;
}</code></pre><h4 id="args-可选" tabindex="-1"><code>args</code> (可选) <a class="header-anchor" href="#args-可选" aria-label="Permalink to &quot;\`args\` (可选)&quot;">​</a></h4><p>一系列命令行参数传递给服务器可执行文件。 辩才传之以序。</p><details class="mcp-en"><summary>英文对照</summary><p>An array of command-line arguments passed to the server executable. Arguments are passed in order.</p></details><p><code>json</code></p><pre><code>{
  &quot;args&quot;: [&quot;server.py&quot;, &quot;--verbose&quot;, &quot;--port&quot;, &quot;8080&quot;]
}</code></pre><h4 id="env-可选" tabindex="-1"><code>env</code> (可选) <a class="header-anchor" href="#env-可选" aria-label="Permalink to &quot;\`env\` (可选)&quot;">​</a></h4><p>一个在启动服务器时包含环境变量的天体。 所有值必须是字符串。</p><details class="mcp-en"><summary>英文对照</summary><p>An object containing environment variables to set when launching the server. All values must be strings.</p></details><p><code>json</code></p><pre><code>{
  &quot;env&quot;: {
    &quot;API_KEY&quot;: &quot;secret-key&quot;,
    &quot;DEBUG&quot;: &quot;true&quot;,
    &quot;PORT&quot;: &quot;8080&quot;
  }
}</code></pre><h3 id="远程服务器" tabindex="-1">远程服务器 <a class="header-anchor" href="#远程服务器" aria-label="Permalink to &quot;远程服务器&quot;">​</a></h3><p>已经运行在 HTTP 上的服务器配置为 <code>url</code> 而不是 <code>command</code> 。 并不是每个客户端都接受此文件中的远程条目; FastMCP 的 <code>Client</code> 与任何支持远程服务器的客户端一起接受：</p><details class="mcp-en"><summary>英文对照</summary><p>A server that is already running over HTTP is configured with a <code>url</code> instead of <code>command</code>. Not every client accepts remote entries in this file; FastMCP&#39;s <code>Client</code> does, along with any client that supports remote servers:</p></details><p><code>json</code></p><pre><code>{
  &quot;mcpServers&quot;: {
    &quot;weather&quot;: {
      &quot;url&quot;: &quot;https://weather.example.com/mcp&quot;,
      &quot;transport&quot;: &quot;http&quot;,
      &quot;headers&quot;: {
        &quot;X-Api-Key&quot;: &quot;your-key&quot;
      }
    }
  }
}</code></pre><p><code>transport</code> 是可选的; FastMCP 从URL推断出来。 结束于 <code>/sse</code> 的URL使用SSE，其他任何东西使用 Streamable HTTP . 客户端，例如： Claude Code 和 VS 代码将传输命名为 <code>type</code> 字段改为( <code>&quot;type&quot;: &quot;sse&quot;</code> )，其中，请说明 FastMCP 读取时间 <code>transport</code> 未设置。 <code>headers</code> 随每件请求一起发送。 参见客户端传输的完整一组选项，包括 <code>auth</code> 和每服务器超时。</p><details class="mcp-en"><summary>英文对照</summary><p><code>transport</code> is optional; FastMCP infers it from the URL. A URL ending in <code>/sse</code> uses SSE, and anything else uses Streamable HTTP. Clients such as Claude Code and VS Code name the transport in a <code>type</code> field instead (<code>&quot;type&quot;: &quot;sse&quot;</code>), which FastMCP reads when <code>transport</code> is not set. <code>headers</code> is sent with every request. See client transports for the full set of options, including <code>auth</code> and per-server timeouts.</p></details><p><a href="/LearnAgent/mcp/fastmcp/clients/transports.html">客户端传输方式</a></p><h3 id="客户收养" tabindex="-1">客户收养 <a class="header-anchor" href="#客户收养" aria-label="Permalink to &quot;客户收养&quot;">​</a></h3><p>这一格式在 MCP 生态系统中得到广泛采用：</p><details class="mcp-en"><summary>英文对照</summary><p>This format is widely adopted across the MCP ecosystem:</p></details><p>- Claude Desktop :在macOS上使用 <code>~/Library/Application Support/Claude/claude_desktop_config.json</code> ，在Windows上使用 <code>%APPDATA%\\Claude\\claude_desktop_config.json</code></p><details class="mcp-en"><summary>英文对照</summary><p>- Claude Desktop: Uses <code>~/Library/Application Support/Claude/claude_desktop_config.json</code> on macOS, <code>%APPDATA%\\Claude\\claude_desktop_config.json</code> on Windows</p></details><p>- 光标：用途 <code>~/.cursor/mcp.json</code></p><details class="mcp-en"><summary>英文对照</summary><p>- Cursor: Uses <code>~/.cursor/mcp.json</code></p></details><p>- VS代码：使用工作空间 <code>.vscode/mcp.json</code> ，服务器在顶级 <code>servers</code> 键下，而不是 <code>mcpServers</code></p><details class="mcp-en"><summary>英文对照</summary><p>- VS Code: Uses workspace <code>.vscode/mcp.json</code>, with servers under a top-level <code>servers</code> key instead of <code>mcpServers</code></p></details><p>-其他客户端：许多 MCP - 兼容应用程序遵循这个标准</p><details class="mcp-en"><summary>英文对照</summary><p>- Other clients: Many MCP-compatible applications follow this standard</p></details><h2 id="概览" tabindex="-1">概览 <a class="header-anchor" href="#概览" aria-label="Permalink to &quot;概览&quot;">​</a></h2><p><strong>说明</strong></p><p>对于最佳经验，使用 FastMCP 的一流融合： <code>fastmcp install claude-code</code> , <code>fastmcp install claude-desktop</code> ，或 <code>fastmcp install cursor</code> . 使用 MCP JSON 生成用于高级使用案例和不支持的客户端。</p><details class="mcp-en"><summary>英文对照</summary><p>For the best experience, use FastMCP&#39;s first-class integrations: <code>fastmcp install claude-code</code>, <code>fastmcp install claude-desktop</code>, or <code>fastmcp install cursor</code>. Use MCP JSON generation for advanced use cases and unsupported clients.</p></details><p><a href="/LearnAgent/mcp/fastmcp/integrations/claude-code.html">Claude Code 集成</a> · <a href="/LearnAgent/mcp/fastmcp/integrations/claude-desktop.html">Claude Desktop 集成</a> · <a href="/LearnAgent/mcp/fastmcp/integrations/cursor.html">Cursor 集成</a></p><p><code>fastmcp install mcp-json</code> 命令生成了整个 MCP 生态系统所使用的标准 <code>mcpServers</code> 格式的配置。 这一点在下列情况下是有用的：</p><details class="mcp-en"><summary>英文对照</summary><p>The <code>fastmcp install mcp-json</code> command generates configuration in the standard <code>mcpServers</code> format used across the MCP ecosystem. This is useful when:</p></details><p>- 与不支持的客户合作 - 任何 MCP 客户端没有直接与 FastMCP 合并。</p><details class="mcp-en"><summary>英文对照</summary><p>- Working with unsupported clients - Any MCP client not directly integrated with FastMCP</p></details><p>- 计算机/光盘环境 -- -- 部署的自动配置生成</p><details class="mcp-en"><summary>英文对照</summary><p>- CI/CD environments - Automated configuration generation for deployments</p></details><p>- 配置共享 - 向团队成员轻松分发服务器配置</p><details class="mcp-en"><summary>英文对照</summary><p>- Configuration sharing - Easy distribution of server setups to team members</p></details><p>-自定义工具 - 与自己的 MCP 管理工具整合</p><details class="mcp-en"><summary>英文对照</summary><p>- Custom tooling - Integration with your own MCP management tools</p></details><p>手动设置 -当您喜欢手动配置您的客户端 MCP 时</p><details class="mcp-en"><summary>英文对照</summary><p>- Manual setup - When you prefer to manually configure your MCP client</p></details><h2 id="基本用法" tabindex="-1">基本用法 <a class="header-anchor" href="#基本用法" aria-label="Permalink to &quot;基本用法&quot;">​</a></h2><p>生成配置和输出到stdout( 用于管道):</p><details class="mcp-en"><summary>英文对照</summary><p>Generate configuration and output to stdout (useful for piping):</p></details><p><code>bash</code></p><pre><code>fastmcp install mcp-json server.py</code></pre><p>输出服务器配置 JSON，以服务器名称为根键：</p><details class="mcp-en"><summary>英文对照</summary><p>This outputs the server configuration JSON with the server name as the root key:</p></details><p><code>json</code></p><pre><code>{
  &quot;My Server&quot;: {
    &quot;command&quot;: &quot;uv&quot;,
    &quot;args&quot;: [
      &quot;run&quot;,
      &quot;--with&quot;,
      &quot;fastmcp&quot;, 
      &quot;fastmcp&quot;,
      &quot;run&quot;,
      &quot;/absolute/path/to/server.py&quot;
    ]
  }
}</code></pre><p>要在客户端配置文件中使用此功能，请添加到客户端配置中的 <code>mcpServers</code> 对象中：</p><details class="mcp-en"><summary>英文对照</summary><p>To use this in a client configuration file, add it to the <code>mcpServers</code> object in your client&#39;s configuration:</p></details><p><code>json</code></p><pre><code>{
  &quot;mcpServers&quot;: {
    &quot;My Server&quot;: {
      &quot;command&quot;: &quot;uv&quot;,
      &quot;args&quot;: [
        &quot;run&quot;,
        &quot;--with&quot;,
        &quot;fastmcp&quot;, 
        &quot;fastmcp&quot;,
        &quot;run&quot;,
        &quot;/absolute/path/to/server.py&quot;
      ]
    }
  }
}</code></pre><p><strong>说明</strong></p><p>当使用 <code>--python</code> , <code>--project</code> ，或 <code>--with-requirements</code> 时，生成的配置会将这些选项包含在 <code>uv run</code> 命令中，确保您的服务器运行时使用正确的 Python 版本和依赖性。 当您通过 <code>--project</code> , <code>--python</code> 被省略，因为项目定义了自己的 Python .</p><details class="mcp-en"><summary>英文对照</summary><p>When using <code>--python</code>, <code>--project</code>, or <code>--with-requirements</code>, the generated configuration will include these options in the <code>uv run</code> command, ensuring your server runs with the correct Python version and dependencies. When you pass <code>--project</code>, <code>--python</code> is omitted because the project defines its own Python.</p></details><p><strong>说明</strong></p><p>不同的 MCP 客户端可能具有特定的配置要求或格式化需求。 随时查阅客户端的证件，确保妥善整合。</p><details class="mcp-en"><summary>英文对照</summary><p>Different MCP clients may have specific configuration requirements or formatting needs. Always consult your client&#39;s documentation to ensure proper integration.</p></details><h2 id="配置选项" tabindex="-1">配置选项 <a class="header-anchor" href="#配置选项" aria-label="Permalink to &quot;配置选项&quot;">​</a></h2><h3 id="服务器命名" tabindex="-1">服务器命名 <a class="header-anchor" href="#服务器命名" aria-label="Permalink to &quot;服务器命名&quot;">​</a></h3><p><code>bash</code></p><pre><code># Use server&#39;s built-in name (from FastMCP constructor)
fastmcp install mcp-json server.py

# Override with custom name
fastmcp install mcp-json server.py --name &quot;Custom Server Name&quot;</code></pre><h3 id="依赖关系" tabindex="-1">依赖关系 <a class="header-anchor" href="#依赖关系" aria-label="Permalink to &quot;依赖关系&quot;">​</a></h3><p>添加 Python 软件包您的服务器需求：</p><details class="mcp-en"><summary>英文对照</summary><p>Add Python packages your server needs:</p></details><p><code>bash</code></p><pre><code># Single package
fastmcp install mcp-json server.py --with pandas

# Multiple packages  
fastmcp install mcp-json server.py --with pandas --with requests --with httpx

# Editable local package
fastmcp install mcp-json server.py --with-editable ./my-package

# From requirements file
fastmcp install mcp-json server.py --with-requirements requirements.txt</code></pre><p>您也可以使用一个 <code>fastmcp.json</code> 配置文件(推荐):</p><details class="mcp-en"><summary>英文对照</summary><p>You can also use a <code>fastmcp.json</code> configuration file (recommended):</p></details><p><code>json fastmcp.json</code></p><pre><code>{
  &quot;$schema&quot;: &quot;https://gofastmcp.com/public/schemas/fastmcp.json/v1.json&quot;,
  &quot;source&quot;: {
    &quot;path&quot;: &quot;server.py&quot;,
    &quot;entrypoint&quot;: &quot;mcp&quot;
  },
  &quot;environment&quot;: {
    &quot;dependencies&quot;: [&quot;pandas&quot;, &quot;matplotlib&quot;, &quot;seaborn&quot;]
  }
}</code></pre><p>然后简单地安装：</p><details class="mcp-en"><summary>英文对照</summary><p>Then simply install with:</p></details><p><code>bash</code></p><pre><code>fastmcp install mcp-json fastmcp.json</code></pre><h3 id="环境变量" tabindex="-1">环境变量 <a class="header-anchor" href="#环境变量" aria-label="Permalink to &quot;环境变量&quot;">​</a></h3><p><code>bash</code></p><pre><code># Individual environment variables
fastmcp install mcp-json server.py \\
  --env API_KEY=your-secret-key \\
  --env DEBUG=true

# Load from .env file
fastmcp install mcp-json server.py --env-file .env</code></pre><h3 id="python-版本和项目目录" tabindex="-1">Python 版本和项目目录 <a class="header-anchor" href="#python-版本和项目目录" aria-label="Permalink to &quot;Python 版本和项目目录&quot;">​</a></h3><p>指定 Python 版本或在具体项目内运行：</p><details class="mcp-en"><summary>英文对照</summary><p>Specify Python version or run within a specific project:</p></details><p><code>bash</code></p><pre><code># Use specific Python version
fastmcp install mcp-json server.py --python 3.11

# Run within a project directory
fastmcp install mcp-json server.py --project /path/to/project</code></pre><h3 id="服务器对象选择" tabindex="-1">服务器对象选择 <a class="header-anchor" href="#服务器对象选择" aria-label="Permalink to &quot;服务器对象选择&quot;">​</a></h3><p>使用相同的 <code>file.py:object</code> 注解和其他 FastMCP 命令：</p><details class="mcp-en"><summary>英文对照</summary><p>Use the same <code>file.py:object</code> notation as other FastMCP commands:</p></details><p><code>bash</code></p><pre><code># Auto-detects server object (looks for &#39;mcp&#39;, &#39;server&#39;, or &#39;app&#39;)
fastmcp install mcp-json server.py

# Explicit server object
fastmcp install mcp-json server.py:my_custom_server</code></pre><h2 id="剪贴板集成" tabindex="-1">剪贴板集成 <a class="header-anchor" href="#剪贴板集成" aria-label="Permalink to &quot;剪贴板集成&quot;">​</a></h2><p>直接复制配置到剪贴板，以便于粘贴：</p><details class="mcp-en"><summary>英文对照</summary><p>Copy configuration directly to your clipboard for easy pasting:</p></details><p><code>bash</code></p><pre><code>fastmcp install mcp-json server.py --copy</code></pre><p><strong>说明</strong></p><p><code>--copy</code> 使用 <code>pyperclip</code> 包，包装有 FastMCP . 在Linux上， <code>pyperclip</code> 还需要一个系统剪贴板工具，比如 <code>xclip</code> , <code>xsel</code> ，或 <code>wl-clipboard</code> .</p><details class="mcp-en"><summary>英文对照</summary><p><code>--copy</code> uses the <code>pyperclip</code> package, which installs with FastMCP. On Linux, <code>pyperclip</code> also needs a system clipboard tool such as <code>xclip</code>, <code>xsel</code>, or <code>wl-clipboard</code>.</p></details><h2 id="用法实例" tabindex="-1">用法实例 <a class="header-anchor" href="#用法实例" aria-label="Permalink to &quot;用法实例&quot;">​</a></h2><h3 id="基本服务器" tabindex="-1">基本服务器 <a class="header-anchor" href="#基本服务器" aria-label="Permalink to &quot;基本服务器&quot;">​</a></h3><p><code>bash</code></p><pre><code>fastmcp install mcp-json dice_server.py</code></pre><p>输出：</p><details class="mcp-en"><summary>英文对照</summary><p>Output:</p></details><p><code>json</code></p><pre><code>{
  &quot;Dice Server&quot;: {
    &quot;command&quot;: &quot;uv&quot;,
    &quot;args&quot;: [
      &quot;run&quot;,
      &quot;--with&quot;,
      &quot;fastmcp&quot;,
      &quot;fastmcp&quot;, 
      &quot;run&quot;,
      &quot;/home/user/dice_server.py&quot;
    ]
  }
}</code></pre><h3 id="具有依赖关系的制作服务器" tabindex="-1">具有依赖关系的制作服务器 <a class="header-anchor" href="#具有依赖关系的制作服务器" aria-label="Permalink to &quot;具有依赖关系的制作服务器&quot;">​</a></h3><p><code>bash</code></p><pre><code>fastmcp install mcp-json api_server.py \\
  --name &quot;Production API Server&quot; \\
  --with requests \\
  --with python-dotenv \\
  --env API_BASE_URL=https://api.example.com \\
  --env TIMEOUT=30</code></pre><p>输出：</p><details class="mcp-en"><summary>英文对照</summary><p>Output:</p></details><p><code>json</code></p><pre><code>{
  &quot;Production API Server&quot;: {
    &quot;command&quot;: &quot;uv&quot;,
    &quot;args&quot;: [
      &quot;run&quot;,
      &quot;--with&quot;,
      &quot;fastmcp&quot;,
      &quot;--with&quot;,
      &quot;python-dotenv&quot;, 
      &quot;--with&quot;,
      &quot;requests&quot;,
      &quot;fastmcp&quot;,
      &quot;run&quot;, 
      &quot;/home/user/api_server.py&quot;
    ],
    &quot;env&quot;: {
      &quot;API_BASE_URL&quot;: &quot;https://api.example.com&quot;,
      &quot;TIMEOUT&quot;: &quot;30&quot;
    }
  }
}</code></pre><h3 id="高级配置" tabindex="-1">高级配置 <a class="header-anchor" href="#高级配置" aria-label="Permalink to &quot;高级配置&quot;">​</a></h3><p><code>bash</code></p><pre><code>fastmcp install mcp-json ml_server.py \\
  --name &quot;ML Analysis Server&quot; \\
  --with-requirements requirements.txt \\
  --project /home/user/ml-project \\
  --env GPU_DEVICE=0</code></pre><p>高级配置示例生成：</p><details class="mcp-en"><summary>英文对照</summary><p>The advanced configuration example generates:</p></details><p><code>json</code></p><pre><code>{
  &quot;ML Analysis Server&quot;: {
    &quot;command&quot;: &quot;uv&quot;,
    &quot;args&quot;: [
      &quot;run&quot;,
      &quot;--project&quot;,
      &quot;/home/user/ml-project&quot;,
      &quot;--with&quot;,
      &quot;fastmcp&quot;,
      &quot;--with-requirements&quot;,
      &quot;/home/user/requirements.txt&quot;,
      &quot;fastmcp&quot;,
      &quot;run&quot;,
      &quot;/home/user/ml_server.py&quot;
    ],
    &quot;env&quot;: {
      &quot;GPU_DEVICE&quot;: &quot;0&quot;
    }
  }
}</code></pre><h3 id="管道使用量" tabindex="-1">管道使用量 <a class="header-anchor" href="#管道使用量" aria-label="Permalink to &quot;管道使用量&quot;">​</a></h3><p>保存配置到文件：</p><details class="mcp-en"><summary>英文对照</summary><p>Save configuration to file:</p></details><p><code>bash</code></p><pre><code>fastmcp install mcp-json server.py &gt; mcp-config.json</code></pre><p>在 shell 脚本中使用：</p><details class="mcp-en"><summary>英文对照</summary><p>Use in shell scripts:</p></details><p><code>bash</code></p><pre><code>#!/bin/bash
CONFIG=$(fastmcp install mcp-json server.py --name &quot;CI Server&quot;)
echo &quot;$CONFIG&quot; | jq &#39;.&quot;CI Server&quot;.command&#39;
# Output: &quot;uv&quot;</code></pre><h3 id="无人驾驶管理项目" tabindex="-1">无人驾驶管理项目 <a class="header-anchor" href="#无人驾驶管理项目" aria-label="Permalink to &quot;无人驾驶管理项目&quot;">​</a></h3><p>对于生活在一个由UV管理的项目(与 <code>pyproject.toml</code> )内的服务器，使用 <code>--project</code> 旗在该项目的环境内运行：</p><details class="mcp-en"><summary>英文对照</summary><p>For servers that live inside a uv-managed project (with <code>pyproject.toml</code>), use the <code>--project</code> flag to run within that project&#39;s environment:</p></details><p><code>bash</code></p><pre><code>fastmcp install mcp-json server.py --project .</code></pre><p>输出：</p><details class="mcp-en"><summary>英文对照</summary><p>Output:</p></details><p><code>json</code></p><pre><code>{
  &quot;My Server&quot;: {
    &quot;command&quot;: &quot;uv&quot;,
    &quot;args&quot;: [
      &quot;run&quot;,
      &quot;--project&quot;,
      &quot;/absolute/path/to/project&quot;,
      &quot;--with&quot;,
      &quot;fastmcp&quot;,
      &quot;fastmcp&quot;,
      &quot;run&quot;,
      &quot;/absolute/path/to/project/server.py&quot;
    ]
  }
}</code></pre><p>从一个 <code>fastmcp.json</code> 文件安装时， <code>fastmcp install mcp-json</code> 读到它的 <code>source</code> 和 <code>environment.dependencies</code> ，忽略了 <code>environment</code> 的其余部分。 在命令行上传 <code>--project</code> ，即使文件设置 <code>environment.project</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>When you install from a <code>fastmcp.json</code> file, <code>fastmcp install mcp-json</code> reads its <code>source</code> and <code>environment.dependencies</code> and ignores the rest of <code>environment</code>. Pass <code>--project</code> on the command line even when the file sets <code>environment.project</code>.</p></details><p>如果您的服务器需要超出 <code>pyproject.toml</code> 的附加包，请通过 <code>dependencies</code> 阵列或 <code>--with</code> 添加它们。</p><details class="mcp-en"><summary>英文对照</summary><p>If your server needs additional packages beyond those in <code>pyproject.toml</code>, add them via the <code>dependencies</code> array or <code>--with</code>.</p></details><h3 id="发布软件包-附-uvx" tabindex="-1">发布软件包，附 <code>uvx</code> <a class="header-anchor" href="#发布软件包-附-uvx" aria-label="Permalink to &quot;发布软件包，附 \`uvx\`&quot;">​</a></h3><p>如果您的团队发布 MCP 服务器作为pip包，您可以配置客户端，以 <code>uvx</code> 直接运行，而不是 <code>uv run</code> . 例如，如果您的软件包名为 <code>my-mcp-server</code> ，并提供同名的 CLI 入口：</p><details class="mcp-en"><summary>英文对照</summary><p>If your team publishes MCP servers as pip packages, you can configure clients to run them with <code>uvx</code> directly instead of <code>uv run</code>. For example, if your package is called <code>my-mcp-server</code> and provides a CLI entry point of the same name:</p></details><p><code>json</code></p><pre><code>{
  &quot;mcpServers&quot;: {
    &quot;My Server&quot;: {
      &quot;command&quot;: &quot;uvx&quot;,
      &quot;args&quot;: [&quot;my-mcp-server&quot;]
    }
  }
}</code></pre><p>如果包名与CLI命令(例如包 <code>weather-mcp</code> 与命令 <code>weather-server</code> )不同：</p><details class="mcp-en"><summary>英文对照</summary><p>If the package name differs from the CLI command (e.g., package <code>weather-mcp</code> with command <code>weather-server</code>):</p></details><p><code>json</code></p><pre><code>{
  &quot;mcpServers&quot;: {
    &quot;Weather&quot;: {
      &quot;command&quot;: &quot;uvx&quot;,
      &quot;args&quot;: [&quot;--from&quot;, &quot;weather-mcp&quot;, &quot;weather-server&quot;]
    }
  }
}</code></pre><p>也可以标注 Python 版本或添加额外的依赖性：</p><details class="mcp-en"><summary>英文对照</summary><p>You can also pin Python versions or add extra dependencies:</p></details><p><code>json</code></p><pre><code>{
  &quot;mcpServers&quot;: {
    &quot;My Server&quot;: {
      &quot;command&quot;: &quot;uvx&quot;,
      &quot;args&quot;: [
        &quot;--python&quot;, &quot;3.12&quot;,
        &quot;--with&quot;, &quot;requests&quot;,
        &quot;my-mcp-server&quot;
      ]
    }
  }
}</code></pre><p><strong>说明</strong></p><p><code>fastmcp install mcp-json</code> 生成 <code>uv run</code> 配置用于本地发展。 对于已发布的软件包，一般会手动写入 <code>uvx</code> 配置，或通过自己的包装工作流程生成。</p><details class="mcp-en"><summary>英文对照</summary><p><code>fastmcp install mcp-json</code> generates <code>uv run</code> configurations for local development. For published packages, you&#39;ll typically write the <code>uvx</code> configuration manually or generate it through your own packaging workflow.</p></details><h2 id="与-mcp-客户端整合" tabindex="-1">与 MCP 客户端整合 <a class="header-anchor" href="#与-mcp-客户端整合" aria-label="Permalink to &quot;与 MCP 客户端整合&quot;">​</a></h2><p>生成的配置与任意 MCP - 兼容应用程序工作：</p><details class="mcp-en"><summary>英文对照</summary><p>The generated configuration works with any MCP-compatible application:</p></details><h3 id="claude-desktop" tabindex="-1">Claude Desktop <a class="header-anchor" href="#claude-desktop" aria-label="Permalink to &quot;Claude Desktop&quot;">​</a></h3><p><strong>说明</strong></p><p>优先安装 <code>fastmcp install claude-desktop</code> 自动安装。 用于高级配置需求使用 MCP JSON.</p><details class="mcp-en"><summary>英文对照</summary><p>Prefer <code>fastmcp install claude-desktop</code> for automatic installation. Use MCP JSON for advanced configuration needs.</p></details><p><a href="/LearnAgent/mcp/fastmcp/integrations/claude-desktop.html">Claude Desktop 集成</a></p><p>复制 <code>mcpServers</code> 对象为 Claude Desktop &#39;config文件 (英语： <code>~/Library/Application Support/Claude/claude_desktop_config.json</code> 上马科斯， <code>%APPDATA%\\Claude\\claude_desktop_config.json</code> 窗口上)</p><details class="mcp-en"><summary>英文对照</summary><p>Copy the <code>mcpServers</code> object into Claude Desktop&#39;s config file (<code>~/Library/Application Support/Claude/claude_desktop_config.json</code> on macOS, <code>%APPDATA%\\Claude\\claude_desktop_config.json</code> on Windows)</p></details><h3 id="光标" tabindex="-1">光标 <a class="header-anchor" href="#光标" aria-label="Permalink to &quot;光标&quot;">​</a></h3><p><strong>说明</strong></p><p>优先安装 <code>fastmcp install cursor</code> 自动安装。 用于高级配置需求使用 MCP JSON.</p><details class="mcp-en"><summary>英文对照</summary><p>Prefer <code>fastmcp install cursor</code> for automatic installation. Use MCP JSON for advanced configuration needs.</p></details><p><a href="/LearnAgent/mcp/fastmcp/integrations/cursor.html">Cursor 集成</a></p><p>添加到 <code>~/.cursor/mcp.json</code></p><details class="mcp-en"><summary>英文对照</summary><p>Add to <code>~/.cursor/mcp.json</code></p></details><h3 id="vs-代码" tabindex="-1">VS 代码 <a class="header-anchor" href="#vs-代码" aria-label="Permalink to &quot;VS 代码&quot;">​</a></h3><p>在您工作空间的 <code>.vscode/mcp.json</code> 文件中将服务器对象添加到顶级 <code>servers</code> 密钥中。 VS代码不读 <code>mcpServers</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>Add the server object to the top-level <code>servers</code> key in your workspace&#39;s <code>.vscode/mcp.json</code> file. VS Code does not read <code>mcpServers</code>.</p></details><h3 id="自定义应用程序" tabindex="-1">自定义应用程序 <a class="header-anchor" href="#自定义应用程序" aria-label="Permalink to &quot;自定义应用程序&quot;">​</a></h3><p>使用 JSON 配置，并带有支持 MCP 协议的任何应用程序</p><details class="mcp-en"><summary>英文对照</summary><p>Use the JSON configuration with any application that supports the MCP protocol</p></details><h2 id="配置格式" tabindex="-1">配置格式 <a class="header-anchor" href="#配置格式" aria-label="Permalink to &quot;配置格式&quot;">​</a></h2><p>生成的配置输出一个服务器对象，以服务器名称为根键：</p><details class="mcp-en"><summary>英文对照</summary><p>The generated configuration outputs a server object with the server name as the root key:</p></details><p><code>json</code></p><pre><code>{
  &quot;&lt;server-name&gt;&quot;: {
    &quot;command&quot;: &quot;&lt;executable&gt;&quot;,
    &quot;args&quot;: [&quot;&lt;arg1&gt;&quot;, &quot;&lt;arg2&gt;&quot;, &quot;...&quot;],
    &quot;env&quot;: {
      &quot;&lt;ENV_VAR&gt;&quot;: &quot;&lt;value&gt;&quot;
    }
  }
}</code></pre><p>要在 MCP 客户端中使用此功能，请添加到客户端的 <code>mcpServers</code> 配置对象中。</p><details class="mcp-en"><summary>英文对照</summary><p>To use this in an MCP client, add it to the client&#39;s <code>mcpServers</code> configuration object.</p></details><p>字段：</p><details class="mcp-en"><summary>英文对照</summary><p>Fields:</p></details><p>- <code>command</code> :运行的可执行文件(总是 <code>uv</code> ，用于 FastMCP 服务器)</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>command</code>: The executable to run (always <code>uv</code> for FastMCP servers)</p></details><p>- <code>args</code> :命令行参数，包括依赖性和服务器路径</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>args</code>: Command-line arguments including dependencies and server path</p></details><p>- <code>env</code> :环境变量(如果指定，仅包含)</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>env</code>: Environment variables (only included if specified)</p></details><p><strong>警告</strong></p><p>生成配置中的所有文件路径都是绝对路径。 这确保了配置不管工作目录在 MCP 客户端启动服务器时如何工作。</p><details class="mcp-en"><summary>英文对照</summary><p>All file paths in the generated configuration are absolute paths. This ensures the configuration works regardless of the working directory when the MCP client starts the server.</p></details><h2 id="所需经费" tabindex="-1">所需经费 <a class="header-anchor" href="#所需经费" aria-label="Permalink to &quot;所需经费&quot;">​</a></h2><p>- uv:必须在您的系统中安装和提供路径</p><details class="mcp-en"><summary>英文对照</summary><p>- uv: Must be installed and available in your system PATH</p></details><p>- 系统剪贴板工具(仅限Linux，可选): <code>--copy</code> 需要 <code>xclip</code> , <code>xsel</code> ，或 <code>wl-clipboard</code></p><details class="mcp-en"><summary>英文对照</summary><p>- A system clipboard tool (Linux only, optional): <code>--copy</code> needs <code>xclip</code>, <code>xsel</code>, or <code>wl-clipboard</code></p></details><p>安装 uv(如果还没有可用 ):</p><details class="mcp-en"><summary>英文对照</summary><p>Install uv if not already available:</p></details><p><code>bash</code></p><pre><code># macOS
brew install uv

# macOS/Linux
curl -LsSf https://astral.sh/uv/install.sh | sh</code></pre><p><code>powershell</code></p><pre><code># Windows
powershell -ExecutionPolicy ByPass -c &quot;irm https://astral.sh/uv/install.ps1 | iex&quot;</code></pre><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,239)])])}const h=o(c,[["render",n]]);export{l as __pageData,h as default};
