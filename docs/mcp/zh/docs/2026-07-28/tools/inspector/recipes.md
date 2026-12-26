---
title: "Inspector 操作示例"
outline: 2
prev: false
next: false
editLink: false
---

# Inspector 操作示例

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2026-07-28/tools/inspector/recipes.mdx)

> Recipes
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

传输、导入配置、审查 MCP Apps 、Docker、网络托管和与mcpdo的持续连接的实用指南

<details class="mcp-en"><summary>英文对照</summary><p>Practical guides for transports, importing configs, reviewing MCP Apps, Docker, network hosting, and persistent connections with mcpdo</p></details>

## 连接 stdio vs. HTTP 服务器

### stdio

A stdio 服务器是一个过程， Inspector 产卵。 位置是命令线：

<details class="mcp-en"><summary>英文对照</summary><p>A stdio server is a process the Inspector spawns. Everything positional is the command line:</p></details>

*bash*

<pre v-pre><code>mcp-inspector node build/index.js -- --verbose --config /etc/myserver.conf</code></pre>

将 `--` 放在任何用于服务器的参数之前。 没有分隔符， `--verbose` 会被 Inspector 解析，永远无法到达服务器。

<details class="mcp-en"><summary>英文对照</summary><p>Put &#96;--&#96; before any arguments meant for your server. Without the separator, &#96;--verbose&#96; would be parsed by the Inspector and never reach the server.</p></details>

给过程环境变量带 `-e` 和一个工作目录带 `--cwd` :

<details class="mcp-en"><summary>英文对照</summary><p>Give the process environment variables with &#96;-e&#96; and a working directory with &#96;--cwd&#96;:</p></details>

*bash*

<pre v-pre><code>mcp-inspector -e API_KEY=abc123 -e REGION=us-east-1 --cwd ~/projects/my-server \&#10;  node build/index.js</code></pre>

服务器的 `stderr` 登陆Console标签(web)或Console标签( `o` ,TUI)，这是大多数 stdio 服务器将其诊断放入的地方，因此当一个连接因无明显原因失败时，先检查那里。

<details class="mcp-en"><summary>英文对照</summary><p>The server's &#96;stderr&#96; lands in the Console tab (web) or the Console tab (&#96;o&#96;, TUI), which is where most stdio servers put their diagnostics, so check there first when a connection fails for no visible reason.</p></details>

### HTTP 和 SSE 数据

*bash*

<pre v-pre><code>mcp-inspector --server-url https://api.example.com/mcp --transport http \&#10;  --header "X-Tenant: acme"</code></pre>

`--transport` 接受 `http` ( Streamable HTTP )和 `sse` . 如果服务器受到保护，请参见授权：不需要提前设置，因为当服务器回答 `401` 时， Inspector 运行那里描述的 OAuth 流并重试连接。

[Inspector 授权流程](/mcp/zh/docs/2026-07-28/tools/inspector/authorization)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;--transport&#96; accepts &#96;http&#96; (Streamable HTTP) and &#96;sse&#96;. If the server is protected, see Authorization: no setup is needed in advance, because when the server answers &#96;401&#96; the Inspector runs the OAuth flow described there and retries the connection.</p></details>

对于一个HTTP服务器，也决定其协议时代。 默认是 `legacy` ;在服务器设置(或目录文件中的 `protocolEra` )中设置 `modern` 或 `auto` ，以锻炼 2026-07-28 行为。 对于一个临时目标，在发射时与 `--protocol-era legacy|auto|modern` 通过。

[Inspector 中的新旧协议](/mcp/zh/docs/2026-07-28/tools/inspector/protocol-eras)

<details class="mcp-en"><summary>英文对照</summary><p>For an HTTP server, also decide its protocol era. The default is &#96;legacy&#96;; set &#96;modern&#96; or &#96;auto&#96; in Server Settings (or &#96;protocolEra&#96; in the catalog file) to exercise the 2026-07-28 behavior. For an ad-hoc target, pass it at launch with &#96;--protocol-era legacy|auto|modern&#96;.</p></details>

## 导入已有客户端配置

在服务器屏幕上，添加服务器可以导入 MCP 您已经配置到其他地方的服务器，而不是重制它们。 它直接剖析 Claude Desktop ，光标，Cline，和VS代码客户端的配置，还读取了服务器自己的 MCP 注册 `server.json` .

[MCP 注册表](/mcp/zh/registry/about)

<details class="mcp-en"><summary>英文对照</summary><p>On the Servers screen, Add Servers can import MCP servers you have already configured elsewhere instead of retyping them. It parses Claude Desktop, Cursor, Cline, and VS Code client configs directly, and it also reads a server's own MCP Registry &#96;server.json&#96;.</p></details>

A `server.json` 导入在保存任何内容之前显示一个发射预览： Inspector 运行的确切命令及其设定的每个环境变量的值。 更改命令运行的变量，如 `NODE_OPTIONS` 或 `npm_config_registry` ，标记为运行时控制，您必须在服务器添加前确认它们。

<details class="mcp-en"><summary>英文对照</summary><p>A &#96;server.json&#96; import shows a launch preview before anything is saved: the exact command the Inspector will run and the value of every environment variable it sets. Variables that change what the command runs, such as &#96;NODE_OPTIONS&#96; or &#96;npm_config_registry&#96;, are flagged as runtime control, and you must confirm them before the server can be added.</p></details>

导入合并到活动目录( the Inspector 的可写服务器列表)。 当导入服务器的ID已经被取下时，您选择是覆盖、跳过还是重命名它。 如果你不想碰你的目录，发射针对外国文件只读：

[Inspector 配置与参数](/mcp/zh/docs/2026-07-28/tools/inspector/configuration)

<details class="mcp-en"><summary>英文对照</summary><p>Import merges into the active catalog (the Inspector's writable server list). When an imported server's id is already taken, you choose whether to overwrite, skip or rename it. If you'd rather not touch your catalog at all, launch against the foreign file read-only instead:</p></details>

*bash*

<pre v-pre><code>mcp-inspector --config ~/Library/Application\ Support/Claude/claude_desktop_config.json</code></pre>

`--config` 保证文件是作为-is服务，并且从未写，播种，或迁移。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;--config&#96; guarantees the file is served as-is and never written, seeded, or migrated.</p></details>

![示意图](/mcp-images/inspector/import-config.png)

## 正在审查一个 MCP App

MCP Apps 是带有UI部件的工具。 对于自动审查器(CI或代理)，每一次返回JSON的检查使用CLI，打开浏览器只检查已成型的部件。

[MCP Apps 概览](/mcp/zh/extensions/apps/overview)

<details class="mcp-en"><summary>英文对照</summary><p>MCP Apps are tools that carry a UI widget. For an automated reviewer (CI or an agent), use the CLI for every check that returns JSON, and open a browser only to inspect the rendered widget.</p></details>

#### 探测安全态势，不用调用工具

*bash*

<pre v-pre><code>mcp-inspector --cli --transport http --server-url https://example.com/mcp \&#10;  --method tools/call --tool-name &lt;tool&gt; --app-info --advertise-apps</code></pre>

`--advertise-apps` 使CLI索赔 MCP Apps 在 `initialize` 得到支持。 默认关闭是因为 CLI不能提供应用程序，但服务器只显示其应用工具给可应用客户端，否则不会报告应用程序。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;--advertise-apps&#96; makes the CLI claim MCP Apps support at &#96;initialize&#96;. It is off by default because the CLI cannot render an app, but a server that shows its app tools only to app-capable clients would otherwise report no app.</p></details>

向 stdout 输出一行 JSON。工具包含应用时退出码为 `0`，否则为 `2`，这样用 `&&` 串联的命令就会短路。

<details class="mcp-en"><summary>英文对照</summary><p>One JSON line on stdout; exit &#96;0&#96; if the tool has an app, &#96;2&#96; if not, so an &#96;&amp;&amp;&#96; chain short-circuits:</p></details>

*json*

<pre v-pre><code>{&#10;  "hasApp": true,&#10;  "toolName": "get_pros",&#10;  "resourceUri": "ui://pros/view.html",&#10;  "csp": { "connectDomains": ["https://api.example.com"] },&#10;  "permissions": { "clipboardWrite": {} },&#10;  "prefersBorder": true,&#10;  "resourceMimeType": "text/html;profile=mcp-app"&#10;}</code></pre>

`csp` 和 `permissions` (和 `domain` ，当资源宣布一个) 活在UI资源上而不是工具上，所以 `--app-info` 读取了该资源。 工具从不叫。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;csp&#96; and &#96;permissions&#96; (and &#96;domain&#96;, when the resource declares one) live on the UI resource rather than the tool, so &#96;--app-info&#96; reads that resource. The tool is never called.</p></details>

#### 获取全部结果载荷，仍然没有浏览器

*bash*

<pre v-pre><code>mcp-inspector --cli --transport http --server-url https://example.com/mcp \&#10;  --method tools/call --tool-name &lt;tool&gt; --tool-args-json '{"zip":"10001"}' --format json</code></pre>

#### 启动网页 Inspector 一次，只回转

*bash*

<pre v-pre><code>TOKEN="$(openssl rand -hex 24)"&#10;HOST=127.0.0.1 CLIENT_PORT=6274 MCP_SANDBOX_PORT=6275 \&#10;MCP_AUTO_OPEN_ENABLED=false MCP_INSPECTOR_API_TOKEN="$TOKEN" \&#10;mcp-inspector --web &amp;</code></pre>

Pinning `MCP_SANDBOX_PORT` 保持地址清晰：应用程序的UI是从单独的沙盒端口服务，您的自动化需要知道它在哪里。

<details class="mcp-en"><summary>英文对照</summary><p>Pinning &#96;MCP_SANDBOX_PORT&#96; keeps the address explicit: the app's UI is served from a separate sandbox port, and your automation needs to know where it is.</p></details>

#### 导航一个深链接到已渲染的部件

<pre v-pre><code>http://127.0.0.1:6274/?serverUrl=&lt;encoded url&gt;&amp;transport=http&amp;autoConnect=&lt;TOKEN&gt;&amp;openApp=&lt;tool&gt;&amp;appArgs=&lt;base64url(JSON)&gt;&amp;autoOpen=&lt;TOKEN&gt;</code></pre>

`appArgs` 是工具作为base64url-encoded JSON的参数，每个深链接参数在深链接下描述。 `autoConnect` 和 `autoOpen` 必须同时等于会话符，因为 `autoOpen` 从URL直接点燃一个工具调用，需要与 `autoConnect` 相同的门。

[Inspector 网页客户端](/mcp/zh/docs/2026-07-28/tools/inspector/web)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;appArgs&#96; is the tool's arguments as base64url-encoded JSON, and every deep-link parameter is described under Deep links. &#96;autoConnect&#96; and &#96;autoOpen&#96; must both equal the session token, since &#96;autoOpen&#96; fires a tool call straight from the URL and needs the same gate as &#96;autoConnect&#96;.</p></details>

#### 等待一个决定性的信号而不是睡觉

Apps屏幕曝光稳定自动化合同。 调查这些属性而不是睡觉：

<details class="mcp-en"><summary>英文对照</summary><p>The Apps screen exposes a stable automation contract. Poll these attributes instead of sleeping:</p></details>

| 选择器<br><small>Selector</small> | 属性<br><small>Attribute</small> | 数值<br><small>Values</small> |
| --- | --- | --- |
| `[data-testid="apps-form"]` | `data-app-status` | `idle` ，然后 `loading` ，然后 `ready` 或 `error` (在 `error` , `data-app-error` 上带有理由).<br><small>idle, then loading, then ready or error (on error, data-app-error carries the reason)</small> |
| `[data-testid="connection-status"]` | `data-status` | `disconnected` , `connecting` ，然后 `connected` 或 `error` ( `data-error-message` 有细节).<br><small>disconnected, connecting, then connected or error (data-error-message has the detail)</small> |
| `[data-testid="connection-status"]` | `data-deeplink` | 可能是 `parsed`、`rejected` 或 `none`。`none` 表示没有提供深层链接，`rejected` 表示拒绝了该链接。<br><small>parsed, rejected, or none (none means no deep link was given, rejected means one was refused)</small> |

## Docker

向 GitHub 容器登记处公布容器图像，用于 `linux/amd64` 和 `linux/arm64` :

<details class="mcp-en"><summary>英文对照</summary><p>A container image is published to GitHub Container Registry for &#96;linux/amd64&#96; and &#96;linux/arm64&#96;:</p></details>

*bash*

<pre v-pre><code>docker run --rm -p 127.0.0.1:6274:6274 ghcr.io/modelcontextprotocol/inspector</code></pre>

从容器日志中读取会话代号，或用 `-e MCP_INSPECTOR_API_TOKEN=<value>` 标注。

[Inspector 网页客户端](/mcp/zh/docs/2026-07-28/tools/inspector/web)

<details class="mcp-en"><summary>英文对照</summary><p>Read the session token from the container logs, or pin it with &#96;-e MCP_INSPECTOR_API_TOKEN=&lt;value&gt;&#96;.</p></details>

图像默认为 `--web` ，绑定为 `0.0.0.0:6274` ，浏览器自动打开，并以非根 `node` 用户(uid `1000` )运行，无法修改已安装的软件包。 它的切入点是 `tini` ，它收获了 `npx` -发射 stdio 服务器留下的和转发信号的过程，因此 `docker run --init` 是不必要的(添加 `--init` ，只有当您超过切入点时). 它设定 `DANGEROUSLY_BIND_ALL_INTERFACES=true` 因为容器必须绑定通配符地址才能通过 `-p` 到达。

[tini](https://github.com/krallin/tini)

<details class="mcp-en"><summary>英文对照</summary><p>The image defaults to &#96;--web&#96;, bound to &#96;0.0.0.0:6274&#96; with browser auto-open off, and runs as the non-root &#96;node&#96; user (uid &#96;1000&#96;), which cannot modify the installed package. Its entrypoint is &#96;tini&#96;, which reaps the processes that &#96;npx&#96;-launched stdio servers leave behind and forwards signals, so &#96;docker run --init&#96; is unnecessary (add &#96;--init&#96; only if you override the entrypoint). It sets &#96;DANGEROUSLY_BIND_ALL_INTERFACES=true&#96; because a container must bind the wildcard address to be reachable through &#96;-p&#96;.</p></details>

**警告**

在每个已公布的端口上保留前缀 `127.0.0.1:` . a shreet `-p 6274:6274` 在每个主机界面上发布，在你的本地网络上放出一个产物过程的后端，以及披露其标志的页面。 画面的 `DANGEROUSLY_BIND_ALL_INTERFACES` 覆盖了容器的接口，而不是主机的接口。 仅见循环发布端口。

[Inspector 安全设置](/mcp/zh/docs/2026-07-28/tools/inspector/security)

<details class="mcp-en"><summary>英文对照</summary><p>Keep the &#96;127.0.0.1:&#96; prefix on every published port. A bare &#96;-p 6274:6274&#96; publishes on every host interface, putting a backend that spawns processes, and the page that discloses its token, on your local network. The image's &#96;DANGEROUSLY_BIND_ALL_INTERFACES&#96; covers the container's interfaces, not the host's. See Publish the port on loopback only.</p></details>

要使用Apps标签，也发布 MCP Apps 沙盒端口， `6275` ，以及 `6278` ，用于一个声明 `_meta.ui.domain` 的应用程序。 在每个上下页的相同端口号上发布，因为浏览器是递送的容器端口：

<details class="mcp-en"><summary>英文对照</summary><p>To use the Apps tab, also publish the MCP Apps sandbox port, &#96;6275&#96;, and &#96;6278&#96; for an app that declares &#96;_meta.ui.domain&#96;. Publish each on the same port number inside and out, since the browser is handed the in-container port:</p></details>

*bash*

<pre v-pre><code>docker run --rm -p 127.0.0.1:6274:6274 -p 127.0.0.1:6275:6275 \&#10;  ghcr.io/modelcontextprotocol/inspector</code></pre>

### 保存您的服务器和秘密

服务器列表， OAuth 状态和秘密在 `/home/node/.mcp-inspector` 下，容器的可写层中，所以 `--rm` 丢弃它们，每次运行开始都是空的。 在那里挂起一卷来保存它们：

<details class="mcp-en"><summary>英文对照</summary><p>The server list, OAuth state and secrets live under &#96;/home/node/.mcp-inspector&#96;, in the container's writable layer, so &#96;--rm&#96; discards them and every run starts empty. Mount a volume there to keep them:</p></details>

*bash*

<pre v-pre><code>docker run --rm -p 127.0.0.1:6274:6274 \&#10;  -v mcp-inspector-data:/home/node/.mcp-inspector \&#10;  ghcr.io/modelcontextprotocol/inspector</code></pre>

容器没有OS键链，所以，如果秘密取决于该容量：

<details class="mcp-en"><summary>英文对照</summary><p>A container has no OS keychain, so where secrets go depends on that volume:</p></details>

| 情况<br><small>Situation</small> | 秘密仓库<br><small>Secret store</small> | 幸存的重启?<br><small>Survives a restart?</small> |
| --- | --- | --- |
| 无卷 on `/home/node/.mcp-inspector`<br><small>No volume on /home/node/.mcp-inspector</small> | 内存<br><small>Memory</small> | 不，只开庭<br><small>No, session only</small> |
| 有了这卷<br><small>With that volume</small> | `secrets.json` 关于音量，模式 `0600`<br><small>secrets.json on the volume, mode 0600</small> | 是<br><small>Yes</small> |

如果您绑定一个主机目录而不是一个命名的卷，它会保留其主机所有权，因此在Linux上将 `--user "$(id -u):$(id -g)"` 或 `chown` 添加到uid `1000` ，或者用 `EACCES` 保存失败。 别将秘密文件自己绑起来：它不被公认为耐用，不能在解剖学上被替换。

<details class="mcp-en"><summary>英文对照</summary><p>If you bind-mount a host directory instead of a named volume, it keeps its host ownership, so on Linux add &#96;--user "$(id -u):$(id -g)"&#96; or &#96;chown&#96; it to uid &#96;1000&#96;, or saves fail with &#96;EACCES&#96;. Don't bind-mount the secrets file on its own: it isn't recognized as durable, and it can't be replaced atomically.</p></details>

**警告**

上载该卷打开文件存储秘密，没有密钥的文件是普通文本。 每获得 OAuth 个符，每个客户端的秘密和 stdio `env:` 个值你保存，然后写在卷上 `secrets.json` . 它可由root和每个主机成员 `docker` 组，以及任何获得备份，快照或副本的音量的任何人读取。

<details class="mcp-en"><summary>英文对照</summary><p>Mounting that volume turns on file storage of secrets, and without a key the file is plaintext. Every OAuth token acquired, and every client secret and stdio &#96;env:&#96; value you save, is then written to &#96;secrets.json&#96; on the volume. It is readable by root and every member of the host's &#96;docker&#96; group, and by anyone who gets a backup, snapshot or copy of the volume.</p></details>

给它一个键，生成到一个只有你才能读到的文件，并且坐在卷外，它的备份和任何寄存器：

<details class="mcp-en"><summary>英文对照</summary><p>Give it a key, generated into a file that only you can read and that sits outside the volume, its backups and any repository:</p></details>

*bash*

<pre v-pre><code>mkdir -p ~/.config/mcp-inspector&#10;(umask 077 &amp;&amp; openssl rand -base64 32 &gt; ~/.config/mcp-inspector/secret-key)</code></pre>

即使加密，磁盘上的秘密也带有中度风险。 看文件店保护什么

[Inspector 安全设置](/mcp/zh/docs/2026-07-28/tools/inspector/security)

<details class="mcp-en"><summary>英文对照</summary><p>Even encrypted, secrets on disk carry moderate risk. See what the file store protects against.</p></details>

将容器的密钥作为文件与 `MCP_INSPECTOR_SECRET_KEY_FILE` ，而不是环境变量。 与 `-e MCP_INSPECTOR_SECRET_KEY=…` 一起传递的密钥，可以被任何能运行 `docker inspect` 或 `docker exec` 的人读取。

<details class="mcp-en"><summary>英文对照</summary><p>Hand the key to the container as a file with &#96;MCP_INSPECTOR_SECRET_KEY_FILE&#96;, not as an environment variable. A key passed with &#96;-e MCP_INSPECTOR_SECRET_KEY=…&#96; is readable by anyone who can run &#96;docker inspect&#96; or &#96;docker exec&#96;.</p></details>

#### 插头运行

*bash*

<pre v-pre><code>docker run --rm -p 127.0.0.1:6274:6274 \&#10;  -v mcp-inspector-data:/home/node/.mcp-inspector \&#10;  -v "$HOME/.config/mcp-inspector/secret-key:/run/secrets/mcp_inspector_secret_key:ro" \&#10;  -e MCP_INSPECTOR_SECRET_KEY_FILE=/run/secrets/mcp_inspector_secret_key \&#10;  ghcr.io/modelcontextprotocol/inspector</code></pre>

#### 编曲秘密

*yaml*

<pre v-pre><code>services:&#10;  inspector:&#10;    image: ghcr.io/modelcontextprotocol/inspector&#10;    ports: ["127.0.0.1:6274:6274"]&#10;    volumes: ["mcp-inspector-data:/home/node/.mcp-inspector"]&#10;    environment:&#10;      MCP_INSPECTOR_SECRET_KEY_FILE: /run/secrets/mcp_inspector_secret_key&#10;    secrets: [mcp_inspector_secret_key]&#10;secrets:&#10;  mcp_inspector_secret_key:&#10;    file: ${HOME}/.config/mcp-inspector/secret-key&#10;volumes:&#10;  mcp-inspector-data:</code></pre>

没有Swarm，编曲的秘密是绑定的挂载，保留主机文件的主人和模式，因此 `0600` 密钥文件必须是 uid `1000` 拥有。 在您所在的 uid 不同的 Linux主机上，运行 `sudo chown 1000 ~/.config/mcp-inspector/secret-key` 而不是放松其模式。 提供同样的钥匙每跑。

<details class="mcp-en"><summary>英文对照</summary><p>Without Swarm, Compose secrets are bind mounts that keep the host file's owner and mode, so the &#96;0600&#96; key file must be owned by uid &#96;1000&#96;. On a Linux host where your uid is different, run &#96;sudo chown 1000 ~/.config/mcp-inspector/secret-key&#96; rather than loosening its mode. Supply the same key on every run.</p></details>

如果密钥文件缺失，无法读取或空，或两个关键变量都设定了，则 Inspector 拒绝读写机密文件，而不是倒回纯文本，并说为什么在日志和设置对话框的页脚中。 商店的其他一切(选购令，地点，权限)都属于秘密存储处。

[Inspector 配置与参数](/mcp/zh/docs/2026-07-28/tools/inspector/configuration)

<details class="mcp-en"><summary>英文对照</summary><p>If the key file is missing, unreadable or empty, or both key variables are set, the Inspector refuses to read or write the secrets file rather than falling back to plaintext, and says why in the log and in the settings dialogs' footer. Everything else about the store (selection order, location, permissions) is under Where secrets are stored.</p></details>

### 健康检查和其他方式

图像的 `HEALTHCHECK` 在地址 `HOST` 绑定时探测到网页UI，在 `INSPECTOR_TLS_KEY_PATH` 和 `INSPECTOR_TLS_CERT_PATH` 设定时超过 `https` . `--cli` 和 `--tui` 没有网络服务器，因此探测器从容器的论据中检测到这些模式，并在运行时报告为健康。 外部管弦乐器(库伯涅特探针，一个编曲 `healthcheck` )可以在网页端口拨打 `GET /healthz` ，不需要任何符号，只返回 `{"status":"ok"}` .

<details class="mcp-en"><summary>英文对照</summary><p>The image's &#96;HEALTHCHECK&#96; probes the web UI at the address &#96;HOST&#96; binds, over &#96;https&#96; when &#96;INSPECTOR_TLS_KEY_PATH&#96; and &#96;INSPECTOR_TLS_CERT_PATH&#96; are set. &#96;--cli&#96; and &#96;--tui&#96; have no web server, so the probe detects those modes from the container's arguments and reports healthy while they run. An external orchestrator (a Kubernetes probe, a Compose &#96;healthcheck&#96;) can call &#96;GET /healthz&#96; on the web port, which needs no token and returns only &#96;&#123;"status":"ok"&#125;&#96;.</p></details>

`<target>` 以下为临时目标：位置 stdio 命令，或 `--server-url <url> --transport http` .

[Inspector 配置与参数](/mcp/zh/docs/2026-07-28/tools/inspector/configuration)

<details class="mcp-en"><summary>英文对照</summary><p>&#96;&lt;target&gt;&#96; below is an ad-hoc target: a positional stdio command, or &#96;--server-url &lt;url&gt; --transport http&#96;.</p></details>

*bash*

<pre v-pre><code>docker run --rm ghcr.io/modelcontextprotocol/inspector --cli &lt;target&gt; --method tools/list</code></pre>

**警告**

如果重新绘制已公布的端口，则设置 `ALLOWED_ORIGINS` 。 随着 `-p 127.0.0.1:8080:6274` 浏览器的起源成为 `http://localhost:8080` ，它不再与容器内端口匹配，连接会 `403` . 或运行 `-e CLIENT_PORT=8080 -p 127.0.0.1:8080:8080` ，或设置 `-e ALLOWED_ORIGINS=http://localhost:8080,http://127.0.0.1:8080` .

<details class="mcp-en"><summary>英文对照</summary><p>If you remap the published port, set &#96;ALLOWED_ORIGINS&#96;. With &#96;-p 127.0.0.1:8080:6274&#96; the browser's origin becomes &#96;http://localhost:8080&#96;, which no longer matches the in-container port, and connects will &#96;403&#96;. Either run &#96;-e CLIENT_PORT=8080 -p 127.0.0.1:8080:8080&#96;, or set &#96;-e ALLOWED_ORIGINS=http://localhost:8080,http://127.0.0.1:8080&#96;.</p></details>

## 正在网络上托管

Inspector 默认地绑定 `127.0.0.1` 及其后端产卵过程，因此将暴露于网络中视为故意的决定。

<details class="mcp-en"><summary>英文对照</summary><p>The Inspector binds &#96;127.0.0.1&#96; by default and its backend spawns processes, so treat exposing it to a network as a deliberate decision.</p></details>

Inspector 拒绝绑定通配符全接口地址( `0.0.0.0` , `::` ，以及每个等效的拼写)，除非设置 `DANGEROUSLY_BIND_ALL_INTERFACES=true` . 约束特定地址是不允许选择进入的，因为这是一次故意暴露，而不是一次每次的每一个界面，这是形状DNS-约束攻击目标。

<details class="mcp-en"><summary>英文对照</summary><p>The Inspector refuses to bind the wildcard all-interfaces addresses (&#96;0.0.0.0&#96;, &#96;::&#96;, and every equivalent spelling) unless you set &#96;DANGEROUSLY_BIND_ALL_INTERFACES=true&#96;. Binding a specific address is allowed with no opt-in, because that's one deliberate exposure rather than every interface at once, which is the shape DNS-rebinding attacks target.</p></details>

| 目标<br><small>Goal</small> | 怎么办<br><small>What to do</small> |
| --- | --- |
| 从局域网的另一台机器上拿过来<br><small>Reach it from another machine on the LAN</small> | `HOST=192.168.1.50`. 默认来源允许列表遵循绑定主机，因此 `http://192.168.1.50:6274` 被接受，不再进行配置。<br><small>HOST=192.168.1.50. The default origin allow-list follows the bind host, so http://192.168.1.50:6274 is accepted with no further config.</small> |
| TLS 或反向代理服务器后方<br><small>Behind TLS or a reverse proxy</small> | 浏览器的 `Origin` 成为了公众的起源，这与绑定主机不匹配。 set `ALLOWED_ORIGINS=https://inspector.example.com` ，对于 MCP Apps set `MCP_SANDBOX_FULL_ADDRESS` (见下文). 如果代理重写 `Host` 到一个不在 `ALLOWED_ORIGINS` 中的名称，则也设置 `MCP_INSPECTOR_ALLOWED_HOSTS=inspector.example.com` (或 `.example.com` )一个域及其子域，或者后端回答 `403` . 没有代理， `INSPECTOR_TLS_KEY_PATH` 和 `INSPECTOR_TLS_CERT_PATH` 服务UI本身超过 `https` .<br><small>The browser&#x27;s Origin becomes the public origin, which won&#x27;t match the bind host. Set ALLOWED_ORIGINS=https://inspector.example.com, and for MCP Apps set MCP_SANDBOX_FULL_ADDRESS (see below). If the proxy rewrites Host to a name that is not in ALLOWED_ORIGINS, also set MCP_INSPECTOR_ALLOWED_HOSTS=inspector.example.com (or .example.com for a domain and its subdomains), or the backend answers 403. Without a proxy, INSPECTOR_TLS_KEY_PATH and INSPECTOR_TLS_CERT_PATH serve the UI itself over https.</small> |
| 结卡绑定( 容器)<br><small>Wildcard bind (containers)</small> | 设定 `DANGEROUSLY_BIND_ALL_INTERFACES=true` . 循环回路访问仍然在盒子外工作;在非循环回路地址需要时达到 `ALLOWED_ORIGINS` .<br><small>Set DANGEROUSLY_BIND_ALL_INTERFACES=true. Loopback access still works out of the box; reaching it at a non-loopback address needs ALLOWED_ORIGINS.</small> |

**警告**

`ALLOWED_ORIGINS` 取代默认列表，而不是与之合并。 列出您浏览的每个来源，包括您想要保存的回转表：

<details class="mcp-en"><summary>英文对照</summary><p>&#96;ALLOWED_ORIGINS&#96; replaces the default list rather than merging with it. List every origin you'll browse from, including the loopback forms you want to keep:</p></details>

<pre v-pre><code>ALLOWED_ORIGINS=http://localhost:6274,http://127.0.0.1:6274,http://192.168.1.50:6274</code></pre>

每条条目必须包括计划;取消无计划值并发出警告。 空白值不会禁用检查;它会回到默认值中。 没有关闭源代码验证的旋钮。

<details class="mcp-en"><summary>英文对照</summary><p>Each entry must include the scheme; a scheme-less value is dropped with a warning. A blank value does not disable the check; it falls back to the default. There is no knob to turn origin validation off.</p></details>

取消回转时还有三个警告：

<details class="mcp-en"><summary>英文对照</summary><p>Three further caveats when going off loopback:</p></details>

- MCP Apps 也需要他们的沙箱端口可以到达。 是一个单独的听器(默认为 `6275` ，设置为 `MCP_SANDBOX_PORT` )，因此将其与网页端口一起曝光或转发。

<details class="mcp-en"><summary>英文对照</summary><p>- MCP Apps need their sandbox port reachable too. It's a separate listener (&#96;6275&#96; by default, set with &#96;MCP_SANDBOX_PORT&#96;), so expose or forward it alongside the web port.</p></details>

-在TLS或反向代理后，给出 MCP Apps 他们的公开地址。 默认沙盒被广告为 `http://<bind host>:6275` ，该 `https://` 页块作为混合内容。 set `MCP_SANDBOX_FULL_ADDRESS` (例如 `https://inspector-sandbox.example.com/sandbox` )，对于声明 `_meta.ui.domain` , `MCP_APP_ORIGIN_FULL_ADDRESS` (例如 `https://inspector-apps.example.com` )的应用软件。 每个都需要自己的主机名或端口;共享 Inspector 的源头的地址被拒绝。

<details class="mcp-en"><summary>英文对照</summary><p>- Behind TLS or a reverse proxy, give MCP Apps their public addresses. By default the sandbox is advertised as &#96;http://&lt;bind host&gt;:6275&#96;, which an &#96;https://&#96; page blocks as mixed content. Set &#96;MCP_SANDBOX_FULL_ADDRESS&#96; (for example &#96;https://inspector-sandbox.example.com/sandbox&#96;) and, for apps that declare &#96;_meta.ui.domain&#96;, &#96;MCP_APP_ORIGIN_FULL_ADDRESS&#96; (for example &#96;https://inspector-apps.example.com&#96;). Each needs its own hostname or port; an address that shares the Inspector's origin is refused.</p></details>

- MCP Apps 无法在裸露的IPv6字节上渲染。 括号内的IPv6字节不是有效的CSP主机源，所以在名字或IPv4地址浏览。

<details class="mcp-en"><summary>英文对照</summary><p>- MCP Apps can't render at a bare IPv6 literal. A bracketed IPv6 literal isn't a valid CSP host-source, so browse at a name or an IPv4 address.</p></details>

无论形状如何：继续认证。 不要设定 `DANGEROUSLY_OMIT_AUTH` 任何可以达到的，除了你。 推理在安全部下进行。

[Inspector 安全设置](/mcp/zh/docs/2026-07-28/tools/inspector/security)

<details class="mcp-en"><summary>英文对照</summary><p>Whatever the shape: keep authentication on. Do not set &#96;DANGEROUSLY_OMIT_AUTH&#96; on anything reachable by anyone but you. The reasoning is under Security.</p></details>

## 保持与mcpdo 的连接

当一个探索跨越许多调用(一个多步骤的流经一个会话，一个您所看到的日志，一个使用服务器工具的代理在会话中段)，每一次重联 `--cli` 引用都会受到阻碍。mcpdo为您持有连接：

[mcpdo 连接客户端](/mcp/zh/docs/2026-07-28/tools/inspector/mcpdo)

<details class="mcp-en"><summary>英文对照</summary><p>When an exploration spans many calls (a multi-step flow over one session, a log you watch, an agent using a server's tools mid-session), reconnecting for every &#96;--cli&#96; invocation gets in the way. mcpdo holds the connection for you:</p></details>

*bash*

<pre v-pre><code>mcpdo connect my-server&#10;mcpdo @my-server tools/call --task start_job size:=large   # task-augmented on a legacy connection, blocks until the task finishes&#10;mcpdo @my-server tools/call get_job_report&#10;mcpdo @my-server logging/tail          # long-lived; Ctrl-C to stop&#10;mcpdo disconnect my-server</code></pre>

一个连接一次运行一个调用，所以命令对应来自其他贝壳的同一连接等待它们的转动。

<details class="mcp-en"><summary>英文对照</summary><p>A connection runs one call at a time, so commands against the same connection from other shells wait their turn.</p></details>

持有连接的守护进程会自动启动，并在最后连接关闭后约一分钟退出。 在升级后 Inspector ，仍然从上一期发行中运行的守护进程被拒绝使用 `daemon_version_mismatch` ;运行 `mcpdo daemon stop` ，下一个命令开始一个新鲜的。 在共享机器上使用前，先读读mcpdo连接守护进程。

[Inspector 安全设置](/mcp/zh/docs/2026-07-28/tools/inspector/security)

<details class="mcp-en"><summary>英文对照</summary><p>The daemon that holds the connection starts automatically and exits about a minute after the last connection closes. After you upgrade the Inspector, a daemon still running from the previous release is refused with &#96;daemon_version_mismatch&#96;; run &#96;mcpdo daemon stop&#96; and the next command starts a fresh one. Read The mcpdo connection daemon before using it on a shared machine.</p></details>

## 发展工作流程

实践效果良好的循环：

<details class="mcp-en"><summary>英文对照</summary><p>A loop that works well in practice:</p></details>

#### 从CLI开始

`--method initialize` 确认服务器启动，握手，并报告你期望的能力，一秒钟后，用机器可读的答案。 大部分"不起作用"都在这里

<details class="mcp-en"><summary>英文对照</summary><p>&#96;--method initialize&#96; confirms the server starts, handshakes, and reports the capabilities you expect, in one second, with a machine-readable answer. Most "it doesn't work" turns out to be here.</p></details>

#### 移动到网络客户端以探索

以Schema为驱动的表格，提供了结果，协议标签旁边的标签使得快速找到一个工具行为不当的情况。

<details class="mcp-en"><summary>英文对照</summary><p>Schema-driven forms, rendered results, and the Protocol tab beside them make it fast to find the case where a tool misbehaves.</p></details>

#### 测试边缘

无效的输入，缺少需要快速参数，并行调用，并且，对于 HTTP 服务器，则需要两个协议时代。 校验这些错误是否与成功一样是故意的。

<details class="mcp-en"><summary>英文对照</summary><p>Invalid inputs, missing required prompt arguments, concurrent calls, and, for HTTP servers, both protocol eras. Verify the *errors* are as intentional as the successes.</p></details>

#### 锁在CLI里面

将您发现的东西转换成 CI 断言：管道 CLI 的 `--format json` 输出到 `jq -e` ，加上 `--stored-auth-only` ，因此一个缺失的符号会很快失效，而不是启动交互 OAuth . 查看 CI 中的服务器是否完整命令。

[Inspector 命令行客户端](/mcp/zh/docs/2026-07-28/tools/inspector/cli)

<details class="mcp-en"><summary>英文对照</summary><p>Turn what you found into a CI assertion: pipe the CLI's &#96;--format json&#96; output to &#96;jq -e&#96; with &#96;--stored-auth-only&#96;, so a missing token fails fast instead of starting interactive OAuth. See Verify a server in CI for the full command.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
