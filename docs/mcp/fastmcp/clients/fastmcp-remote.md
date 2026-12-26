---
title: "fastmcp-remote"
editLink: false
prev: false
next: false
outline: 2
---

# fastmcp-remote

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/clients/fastmcp-remote.mdx) · [中文站对照](https://fastmcp.cn/clients/fastmcp-remote)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>Bridge 遥测 MCP 服务器进入 stdio -只有 MCP uvx fastmcp-remote的主机。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Bridge remote MCP servers into stdio-only MCP hosts with uvx fastmcp-remote.</p></details>

<p v-pre><code>fastmcp-remote</code> 是 FastMCP 的独立的 stdio 桥，用于远程 MCP 服务器。 当一个 MCP 主机预计会启动本地命令时使用，但您想要使用的服务器是主机在 Streamable HTTP 或SSE上。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>fastmcp-remote</code> is FastMCP's standalone stdio bridge for remote MCP servers. Use it when an MCP host expects to launch a local command, but the server you want to use is hosted over Streamable HTTP or SSE.</p></details>

`json`

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "linear": {&#10;      "command": "uvx",&#10;      "args": ["fastmcp-remote", "https://mcp.linear.app/mcp"]&#10;    }&#10;  }&#10;}</code></pre>

<p v-pre>包机由 FastMCP 供电。 它为远程URL构建了一个 FastMCP 客户端，将该客户端暴露为本地 stdio 代理，并使可执行文件的焦点保持在那个桥上。 对于运行 Python 服务器文件，本地项目环境， FastMCP 配置文件，以及开发重装循环，使用 <code>fastmcp run</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The package is powered by FastMCP. It builds one FastMCP client for the remote URL, exposes that client as a local stdio proxy, and keeps the executable focused on that bridge. For running Python server files, local project environments, FastMCP config files, and development reload loops, use <code>fastmcp run</code>.</p></details>

[运行服务器](/mcp/fastmcp/cli/running)

<p v-pre>命令形状遵循了最初的 <code>mcp-remote</code> npm工程，它为 MCP 主机建立了这个 stdio -到远桥模式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The command shape follows the original <code>mcp-remote</code> npm project, which established this stdio-to-remote bridge pattern for MCP hosts.</p></details>

[mcp-remote](https://github.com/geelen/mcp-remote)

## 安装

<p v-pre>大部分 MCP 主机可以直接运行 <code>fastmcp-remote</code> 通过 <code>uvx</code> ，所以通常不需要自己安装：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Most MCP hosts can run <code>fastmcp-remote</code> directly through <code>uvx</code>, so you usually do not need to install it yourself:</p></details>

`bash`

<pre v-pre><code>uvx fastmcp-remote https://example.com/mcp</code></pre>

<p v-pre>如果您的主机需要已经安装的命令，请用您的 Python 软件包管理器安装该软件包：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your host requires an already-installed command, install the package with your Python package manager:</p></details>

`bash`

<pre v-pre><code>uv tool install fastmcp-remote</code></pre>

## 主机配置

<p v-pre>对于使用 <code>mcpServers</code> JSON 配置的主机，将命令设置为 <code>uvx</code> ，并传递 <code>fastmcp-remote</code> + 远程服务器 URL作为参数：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For hosts that use <code>mcpServers</code> JSON configuration, set the command to <code>uvx</code> and pass <code>fastmcp-remote</code> plus the remote server URL as arguments:</p></details>

`json`

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "remote-api": {&#10;      "command": "uvx",&#10;      "args": ["fastmcp-remote", "https://example.com/mcp"]&#10;    }&#10;  }&#10;}</code></pre>

## 端点 URL 和连接状态

<p v-pre>传出远程服务器的完整 MCP 端点 URL. 许多 FastMCP HTTP服务器在 <code>/mcp</code> 时暴露 MCP ，因此本地开发服务器可能需要 <code>http://localhost:8000/mcp</code> 而不是 <code>http://localhost:8000</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Pass the full MCP endpoint URL for the remote server. Many FastMCP HTTP servers expose MCP at <code>/mcp</code>, so a local development server may need <code>http://localhost:8000/mcp</code> rather than <code>http://localhost:8000</code>.</p></details>

<p v-pre><code>fastmcp-remote</code> 启动一个本地 stdio 桥，然后在 MCP 主机初始化该桥时连接到上游服务器。 如果上游服务器无法使用，URL不会指向一个 MCP 端点，或者认证不能完成，初始化失败，主机应当报告远程服务器失败。 初始化成功后，后期的工具，资源，即时，和ping请求继续通过相同的远程服务器配置代理。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>fastmcp-remote</code> starts a local stdio bridge, then connects to the upstream server when the MCP host initializes that bridge. If the upstream server is unavailable, the URL does not point to an MCP endpoint, or authentication cannot complete, initialization fails and the host should report the remote server as failed. After initialization succeeds, later tool, resource, prompt, and ping requests continue to proxy through the same remote server configuration.</p></details>

<p v-pre>OAuth 自动启用，除非您提供 <code>Authorization</code> 标题或通过 <code>--auth none</code> 。 第一个连接打开基于浏览器的 OAuth 在服务器需要认证时流，然后在当地存储令牌以供未来运行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OAuth is enabled automatically unless you provide an <code>Authorization</code> header or pass <code>--auth none</code>. The first connection opens the browser-based OAuth flow when the server requires authentication, then stores tokens locally for future runs.</p></details>

<p v-pre>要直接传递一个无记名符号或另一个自定义头，请以 <code>Name: Value</code> 形式提供 <code>--header</code> . 头名以第一个结号结尾，因此值可以包含额外的结号。 引用值包含空格时的标题，就像其它 shell 参数一样。 <code>Authorization</code> 标题默认情况下可禁用 OAuth :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To pass a bearer token or another custom header directly, provide <code>--header</code> in <code>Name: Value</code> form. The header name ends at the first colon, so values can contain additional colons. Quote the header when the value contains spaces, just like any other shell argument. An <code>Authorization</code> header disables OAuth by default:</p></details>

`json`

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "private-api": {&#10;      "command": "uvx",&#10;      "args": [&#10;        "fastmcp-remote",&#10;        "https://example.com/mcp",&#10;        "--header",&#10;        "Authorization: Bearer &lt;token&gt;"&#10;      ]&#10;    }&#10;  }&#10;}</code></pre>

<p v-pre>重复 <code>--header</code> 发送多个请求头：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Repeat <code>--header</code> to send multiple headers:</p></details>

`bash`

<pre v-pre><code>uvx fastmcp-remote https://example.com/mcp \&#10;  --header "Authorization: Bearer &lt;token&gt;" \&#10;  --header "X-Workspace: production" \&#10;  --header "X-Client-Name: My MCP Host" \&#10;  --header "X-Callback-Url: https://example.com/oauth/callback"</code></pre>

<p v-pre>一些 MCP Windows上的主机在命令参数内部保存空间有困难。 将空格值放在环境变量中，并从标题值中引用：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Some MCP hosts on Windows have trouble preserving spaces inside command arguments. Put the spaced value in an environment variable and reference it from the header value:</p></details>

`json`

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "remote-api": {&#10;      "command": "uvx",&#10;      "args": [&#10;        "fastmcp-remote",&#10;        "https://example.com/mcp",&#10;        "--header",&#10;        "Authorization:${AUTH_HEADER}"&#10;      ],&#10;      "env": {&#10;        "AUTH_HEADER": "Bearer &lt;token&gt;"&#10;      }&#10;    }&#10;  }&#10;}</code></pre>

<p v-pre>对于本地开发服务器在普通HTTP上方，当服务器未经认证时，可禁用 OAuth :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For local development servers over plain HTTP, disable OAuth when the server is unauthenticated:</p></details>

`bash`

<pre v-pre><code>uvx fastmcp-remote http://localhost:8000/mcp --auth none</code></pre>

## 自签名证书

<p v-pre>对于自签名证书背后的服务器，点 <code>--verify</code> 在信任证书的CA捆绑处：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For servers behind a self-signed certificate, point <code>--verify</code> at a CA bundle that trusts the certificate:</p></details>

`bash`

<pre v-pre><code>uvx fastmcp-remote https://internal.example.com/mcp --verify /path/to/ca-bundle.pem</code></pre>

<p v-pre>要完全禁用证书验证，请通过 <code>--verify false</code> 。 安全性很强，只应用于私人网络上可信赖的服务器：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To disable certificate verification entirely, pass <code>--verify false</code>. This is insecure and should only be used for trusted servers on private networks:</p></details>

`bash`

<pre v-pre><code>uvx fastmcp-remote https://internal.example.com/mcp --verify false</code></pre>

<p v-pre>要信任一个没有参数的 CA 捆绑，请设置标准 <code>SSL_CERT_FILE</code> 环境变量，OpenSSL 自动读取：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To trust a CA bundle without a flag, set the standard <code>SSL_CERT_FILE</code> environment variable, which OpenSSL reads automatically:</p></details>

`bash`

<pre v-pre><code>SSL_CERT_FILE=/path/to/ca-bundle.pem uvx fastmcp-remote https://internal.example.com/mcp</code></pre>

## OAuth 存储

<p v-pre>OAuth 代币默认存于 <code>~/.fastmcp/remote</code> 之下。 设定 <code>FASTMCP_REMOTE_CONFIG_DIR</code> 使用另一个目录：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OAuth tokens are stored under <code>~/.fastmcp/remote</code> by default. Set <code>FASTMCP_REMOTE_CONFIG_DIR</code> to use another directory:</p></details>

`bash`

<pre v-pre><code>FASTMCP_REMOTE_CONFIG_DIR=~/.config/fastmcp-remote uvx fastmcp-remote https://example.com/mcp</code></pre>

<p v-pre>使用 <code>--resource</code> 来隔离特定远程服务器身份的符号：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use <code>--resource</code> to isolate tokens for a particular remote server identity:</p></details>

`bash`

<pre v-pre><code>uvx fastmcp-remote https://example.com/mcp --resource example-prod</code></pre>

<p v-pre>如果远程授权服务器需要固定的回调端口或主机名，请在 URL 后通过：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If the remote authorization server requires a fixed callback port or hostname, pass them after the URL:</p></details>

`bash`

<pre v-pre><code>uvx fastmcp-remote https://example.com/mcp 3334 --host 127.0.0.1</code></pre>

## 选项

<table v-pre><tbody><tr><th>选项</th><th>描述</th></tr><tr><td><code>--transport</code></td><td>选择 <code>http</code> 或 <code>sse</code> . 默认为 <code>http</code> .</td></tr><tr><td><code>--header</code></td><td>在上游请求中添加一个头，例如 <code>--header "Authorization: Bearer &lt;token&gt;"</code> . 值可能包含结肠。 引用其值包含空格的引用头。 使用 <code>$&#123;VAR&#125;</code> 在值内扩展环境变量。 复说多头。</td></tr><tr><td><code>--auth</code></td><td>选择 <code>oauth</code> 或 <code>none</code> . 默认使用 OAuth 除非提供 <code>Authorization</code> 头。</td></tr><tr><td><code>--verify</code></td><td>控制 TLS 证书验证。 将路径传递到 CA 捆绑以信任自签名的证书，或 <code>false</code> 以禁用验证(不安全)。 启用了校验默认值。</td></tr><tr><td><code>--resource</code></td><td>孤立 OAuth 一种命名远程资源的符号存储。</td></tr><tr><td><code>--host</code></td><td>设置 OAuth 回调主机名。 默认为 <code>localhost</code> .</td></tr><tr><td><code>--auth-timeout</code></td><td>设定等待 OAuth 回调时间。 默认为300秒。</td></tr><tr><td><code>--ignore-tool</code></td><td>隐藏名称符合 glob 模式的工具。 重复多种图案。</td></tr><tr><td><code>--debug</code></td><td>启用调试日志。</td></tr><tr><td><code>--silent</code></td><td>禁用非临界的日志。</td></tr></tbody></table>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
