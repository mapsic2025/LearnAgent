---
title: "Inspector 安全设置"
outline: 2
prev: false
next: false
editLink: false
---

# Inspector 安全设置

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2026-07-28/tools/inspector/security.mdx)

> Security
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

Inspector 的威胁模式在一个地方，覆盖了网络后端，Docker，秘密存储， stdio 服务器，以及mcpdo守护进程

<details class="mcp-en"><summary>英文对照</summary><p>The Inspector's threat model in one place, covering the web backend, Docker, secret storage, stdio servers, and the mcpdo daemon</p></details>

Inspector 是一个拥有真实的资质并开始真实过程的开发者工具。 这个页面收集它保护的一切，它信任的一切，以及边界的所在，这样你就可以决定哪个设置适合你的机器。 配置和食谱页面链接在此，而不是重复推理。

<details class="mcp-en"><summary>英文对照</summary><p>The Inspector is a developer tool that holds real credentials and starts real processes. This page gathers everything it protects, what it trusts, and where the boundaries sit, so you can decide which setup fits your machine. The configuration and recipe pages link here rather than repeating the reasoning.</p></details>

简本：

<details class="mcp-en"><summary>英文对照</summary><p>The short version:</p></details>

- 网络后端可以产卵过程。 其API标志是这种能力与能够到达港口的其他任何东西之间的东西。

<details class="mcp-en"><summary>英文对照</summary><p>- The web backend can spawn processes. Its API token is what stands between that capability and anything else that can reach the port.</p></details>

- 秘密会到OS键链上 没有了它，它们就会去一个文件，它就是普通文本，除非你提供一个密钥，而这种倒置是自动发生的。

<details class="mcp-en"><summary>英文对照</summary><p>- Secrets go to the OS keychain when there is one. Without one, they go to a file that is plaintext unless you supply a key, and that fallback happens automatically.</p></details>

- stdio 服务器运行像你一样。 任何 Inspector 能够读到的，它开始的服务器通常也能读到。

<details class="mcp-en"><summary>英文对照</summary><p>- stdio servers run as you. Anything the Inspector can read, a server it starts can usually read too.</p></details>

-mcpdo守护进程是一个长寿的过程，它持有活的连接，由一个符号以及同用户的文件权限来守护。

<details class="mcp-en"><summary>英文对照</summary><p>- The mcpdo daemon is a long-lived process holding live connections, guarded by a token and same-user file permissions.</p></details>

- 测试中的服务器是不信任的输入。 它发送的都是逃脱，沙箱或定界， OAuth 可以引导的请求则远离云元数据服务。

<details class="mcp-en"><summary>英文对照</summary><p>- A server under test is untrusted input. What it sends is escaped, sandboxed or bounded, and the OAuth requests it can steer are kept away from cloud metadata services.</p></details>

**说明**

这些注释描述 v2. 1.x线只接收安全修补，直到2027年1月1日达到寿命结束。 见 Inspector 的安全政策。

[security policy](https://github.com/modelcontextprotocol/inspector/blob/main/SECURITY.md)

<details class="mcp-en"><summary>英文对照</summary><p>These notes describe v2. The 1.x line receives security fixes only, until it reaches end of life on January 1, 2027. See the Inspector's security policy.</p></details>

## 网络后端及其 API 令牌

网页客户端是一个浏览器应用，由拥有 MCP 连接的节点服务器支持。 该服务器可以根据请求启动 stdio 进程，因此每个 `/api/*` 路由都需要每个发射无记名符号( `x-mcp-remote-auth: Bearer <token>` ). 浏览器如何获得它，在会话符下描述。

[Inspector 网页客户端](/mcp/zh/docs/2026-07-28/tools/inspector/web)

<details class="mcp-en"><summary>英文对照</summary><p>The web client is a browser app backed by a Node server that owns the MCP connections. That server can start stdio processes on request, so every &#96;/api/*&#96; route requires a per-launch bearer token (&#96;x-mcp-remote-auth: Bearer &lt;token&gt;&#96;). How the browser obtains it is described under The session token.</p></details>

任何象征能保护的和不能保护的：

<details class="mcp-en"><summary>英文对照</summary><p>What the token does and does not protect:</p></details>

- 信使是非浏览客户的真正守护者 来源允许列表 ( `ALLOWED_ORIGINS` ) 阻止其他网页驱动后端，但一个以没有 `Origin` 标题(curl，一个脚本，任何非浏览器客户端) 到达的请求跳过该检查完全。 A `Host` 标题允许列表在每条路线之前运行，包括 `GET /` ，并回答 `403` 请求，其 `Host` 不是回路名，IP字面，绑定主机， `ALLOWED_ORIGINS` 主机名，或 `MCP_INSPECTOR_ALLOWED_HOSTS` 的条目。 因此，一个DNS-reblocked的页面无法加载页面并读取符号(参见Host绑定和来源).

[Inspector 网页客户端](/mcp/zh/docs/2026-07-28/tools/inspector/web)

<details class="mcp-en"><summary>英文对照</summary><p>- The token is the real guard for non-browser clients. The origin allow-list (&#96;ALLOWED_ORIGINS&#96;) stops other web pages from driving the backend, but a request that arrives with no &#96;Origin&#96; header (curl, a script, any non-browser client) skips that check entirely. A &#96;Host&#96; header allow-list runs ahead of every route, including &#96;GET /&#96;, and answers &#96;403&#96; to a request whose &#96;Host&#96; is not a loopback name, an IP literal, the bind host, an &#96;ALLOWED_ORIGINS&#96; hostname, or an entry of &#96;MCP_INSPECTOR_ALLOWED_HOSTS&#96;, so a DNS-rebinding page cannot load the page and read the token (see Host binding and origins).</p></details>

- `GET /` 披露了该标志。 后端将它注入已使用的HTML，这样重新加载或书签就能继续工作。 任何能装入页面的人因此都可以读取符号，这就是绑定地址比符号值更重要的原因。 固定自己的 `MCP_INSPECTOR_API_TOKEN` 并不改变这一点，因为一个自定义的符号被披露完全像一个生成的符号。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;GET /&#96; discloses the token. The backend injects it into the served HTML so that a reload or a bookmark keeps working. Anyone who can load the page can therefore read the token, which is why the bind address matters more than the token's value. Pinning your own &#96;MCP_INSPECTOR_API_TOKEN&#96; does not change this, since a custom token is disclosed exactly like a generated one.</p></details>

- `DANGEROUSLY_OMIT_AUTH=true` 完全解除安全。 任何能到达端口的东西，都可以像您一样，使用任何 OAuth 符号 Inspector 持有的，从而产出过程。 仅 `true` 或 `1` 关闭认证; 包括 `false` 在内的其他任何值，保持其上。

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;DANGEROUSLY_OMIT_AUTH=true&#96; removes the guard completely. Anything that can reach the port can then spawn processes as you and use any OAuth token the Inspector holds. Only &#96;true&#96; or &#96;1&#96; turns auth off; any other value, including &#96;false&#96;, keeps it on.</p></details>

-只有 `/api/*` 是门。 页面本身，其静态资产和 `GET /healthz` 在没有符号的情况下被送达。 `/healthz` 仅返回 `{"status":"ok"}` ，用于容器和管弦乐探测器。

<details class="mcp-en"><summary>英文对照</summary><p>- Only &#96;/api/*&#96; is gated. The page itself, its static assets and &#96;GET /healthz&#96; are served without the token. &#96;/healthz&#96; returns only &#96;&#123;"status":"ok"&#125;&#96;, for container and orchestrator probes.</p></details>

### 后端听的音乐

后端默认绑定 `127.0.0.1` . 绑定每个接口( `0.0.0.0` , `::` 和等效的拼写)被拒绝，除非设置 `DANGEROUSLY_BIND_ALL_INTERFACES=true` . 在一个特定的地址上装订是允许的，而无需选择，因为这是一个故意暴露，而不是一次全部暴露。 见一网宿主。

[Inspector 操作示例](/mcp/zh/docs/2026-07-28/tools/inspector/recipes)

<details class="mcp-en"><summary>英文对照</summary><p>The backend binds &#96;127.0.0.1&#96; by default. Binding every interface (&#96;0.0.0.0&#96;, &#96;::&#96; and equivalent spellings) is refused unless you set &#96;DANGEROUSLY_BIND_ALL_INTERFACES=true&#96;. Binding one specific address is allowed without that opt-in, because it is one deliberate exposure rather than all of them at once. See Hosting on a network.</p></details>

**警告**

永远不要与 `DANGEROUSLY_OMIT_AUTH` 结合到非落下束缚。 如果需要他人可以达到的 Inspector ，则在它前面设置一个真正的访问控制边界：一个认证的反向代理，一个SSH隧道，或者一个私人网络。

<details class="mcp-en"><summary>英文对照</summary><p>Never combine &#96;DANGEROUSLY_OMIT_AUTH&#96; with a non-loopback bind. If you need the Inspector reachable by others, put a real access-control boundary in front of it: an authenticating reverse proxy, an SSH tunnel, or a private network.</p></details>

## Docker

Docker图像是小而可预测的：它的 `node:22-slim` 基础被摘要所支撑，依赖性安装脚本从不运行， `tini` 运行为PID 1接收进程 stdio 服务器留下， Inspector 运行为非根 `node` 用户，只能写入其主目录， ，而安装的软件包则仍然为 `root` 所有。

[Inspector 操作示例](/mcp/zh/docs/2026-07-28/tools/inspector/recipes) · [tini](https://github.com/krallin/tini)

<details class="mcp-en"><summary>英文对照</summary><p>The Docker image is built to be small and predictable: its &#96;node:22-slim&#96; base is pinned by digest, dependency install scripts never run, &#96;tini&#96; runs as PID 1 to reap the processes stdio servers leave behind, and the Inspector runs as the non-root &#96;node&#96; user, which can write only its home directory, while the installed package stays owned by &#96;root&#96;.</p></details>

上面的画面有两件事要改变

<details class="mcp-en"><summary>英文对照</summary><p>It changes two things about the picture above.</p></details>

### 仅在回转时发布端口

在容器内 Inspector 必须绑 `0.0.0.0` 才能通过 `-p` 到达，所以图像集 `DANGEROUSLY_BIND_ALL_INTERFACES=true` . 选择进入控制着容器的接口，而不是主机的接口。 哪个主机界面看到 Inspector 是由您如何发布端口决定的：

<details class="mcp-en"><summary>英文对照</summary><p>Inside the container the Inspector must bind &#96;0.0.0.0&#96; to be reachable through &#96;-p&#96;, so the image sets &#96;DANGEROUSLY_BIND_ALL_INTERFACES=true&#96;. That opt-in governs the container's interfaces, not the host's. Which host interfaces see the Inspector is decided by how you publish the port:</p></details>

| 发布旗舰<br><small>Publish flag</small> | 可从<br><small>Reachable from</small> |
| --- | --- |
| `-p 127.0.0.1:6274:6274` | 这机器就只有这个了<br><small>This machine only.</small> |
| `-p 6274:6274` (空)<br><small>-p 6274:6274 (bare)</small> | 每个主机接口，所以你的整个网络。<br><small>Every host interface, so your whole network.</small> |

赤色的 `-p` 将一个进程喷发的后端，和披露其标志的页面，放在您的本地网络上。 在每个已公布的端口上保留 `127.0.0.1:` 的前缀( `6274` ，如果发布 MCP Apps 的听众，则保留 `6275` / `6278` .

<details class="mcp-en"><summary>英文对照</summary><p>A bare &#96;-p&#96; puts a process-spawning backend, and the page that discloses its token, on your local network. Keep the &#96;127.0.0.1:&#96; prefix on every published port (&#96;6274&#96;, and &#96;6275&#96; / &#96;6278&#96; if you publish the MCP Apps listeners).</p></details>

### 数据卷将秘密放入磁盘

容器没有OS键链。 缺少卷 `/home/node/.mcp-inspector` ，机密保留在会话记忆中，当容器退出时丢失。 挂载该卷以保存您的服务器列表也会切换到卷上的 `secrets.json` 文件，该文件是纯文本，除非您提供密钥。 然后，它可由root和每个主机组 `docker` 成员(相当于root)，以及任何获得备份，快照或副本的卷子来读取。

<details class="mcp-en"><summary>英文对照</summary><p>A container has no OS keychain. Without a volume on &#96;/home/node/.mcp-inspector&#96;, secrets stay in memory for the session and are lost when the container exits. Mounting that volume to keep your server list also switches secrets to a &#96;secrets.json&#96; file on the volume, and that file is plaintext unless you supply a key. It is then readable by root and every member of the host's &#96;docker&#96; group (which is equivalent to root), and by anyone who obtains a backup, snapshot or copy of the volume.</p></details>

将密钥作为文件提供 `MCP_INSPECTOR_SECRET_KEY_FILE` (一个Docker或Compose秘诀)，而不是环境变量：与 `-e MCP_INSPECTOR_SECRET_KEY=…` 相传的密钥，可以运行 `docker inspect` 或 `docker exec` 的任何人都可以看到。 食谱上显示两种形式。

<details class="mcp-en"><summary>英文对照</summary><p>Supply the key as a file with &#96;MCP_INSPECTOR_SECRET_KEY_FILE&#96; (a Docker or Compose secret) rather than as an environment variable: a key passed with &#96;-e MCP_INSPECTOR_SECRET_KEY=…&#96; is visible to anyone who can run &#96;docker inspect&#96; or &#96;docker exec&#96;. The recipe shows both forms.</p></details>

## 秘密存储

Inspector 将证书保留在 `mcp.json` , `client.json` 和 `oauth.json` 之外，这样共享，承诺或同步这些文件就不会泄露。 这些都作为秘密保存：

<details class="mcp-en"><summary>英文对照</summary><p>The Inspector keeps credentials out of &#96;mcp.json&#96;, &#96;client.json&#96; and &#96;oauth.json&#96; so that sharing, committing or syncing those files does not leak them. These are stored as secrets:</p></details>

- 获得 OAuth 个令牌(访问、刷新和ID令牌)，但需符合 `MCP_INSPECTOR_PERSIST_TOKENS` ，以及企业管理授权的IDP会话令牌;

[Inspector 配置与参数](/mcp/zh/docs/2026-07-28/tools/inspector/configuration)

<details class="mcp-en"><summary>英文对照</summary><p>- acquired OAuth tokens (access, refresh and ID tokens), subject to &#96;MCP_INSPECTOR_PERSIST_TOKENS&#96;, and IdP session tokens from enterprise-managed authorization;</p></details>

-每个服务器的 OAuth 客户端秘密，以及企业IDP客户端秘密;

<details class="mcp-en"><summary>英文对照</summary><p>- each server's OAuth client secret, and the enterprise IdP client secret;</p></details>

- 动态注册客户秘密及其注册访问证;

<details class="mcp-en"><summary>英文对照</summary><p>- dynamically registered client secrets and their registration access tokens;</p></details>

-每个 stdio 服务器的 `env:` 值。

<details class="mcp-en"><summary>英文对照</summary><p>- each stdio server's &#96;env:&#96; values.</p></details>

`headers` 不是秘密。 它们保存在 `mcp.json` 中，完全按照写法，所以一个带证书(一个API密钥，一个静态 `Authorization` 值)的页眉会留在文件中。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;headers&#96; are not secrets. They are saved in &#96;mcp.json&#96; exactly as written, so a header that carries a credential (an API key, a static &#96;Authorization&#96; value) stays in the file.</p></details>

如何选择商店以及如何改变它，是在秘密存储的地方。 本节涵盖风险。

[Inspector 配置与参数](/mcp/zh/docs/2026-07-28/tools/inspector/configuration)

<details class="mcp-en"><summary>英文对照</summary><p>How the store is selected, and how to change it, is under Where secrets are stored. This section covers the risks.</p></details>

### 自动折返的简单文字

**警告**

在无法到达OS键链的主机上(Linux没有libsecret或运行中的特勤，无头服务器或SSH会话没有D-Bus会话，Android/Termux), Inspector 自动存储机密于 `~/.mcp-inspector/secrets.json` . 您不必要求它，除非您提供未加密文件的密钥。

<details class="mcp-en"><summary>英文对照</summary><p>On a host where the OS keychain cannot be reached (Linux without libsecret or a running Secret Service, a headless server or SSH session with no D-Bus session, Android/Termux), the Inspector automatically stores secrets in &#96;~/.mcp-inspector/secrets.json&#96;. You do not have to ask for it, and unless you supply a key that file is unencrypted.</p></details>

唯一的标志是选择商店时在stderr上的警告，以及网络客户端设置对话框中的页脚。

<details class="mcp-en"><summary>英文对照</summary><p>The only signs are a warning on stderr when the store is selected and a footer in the web client's settings dialogs.</p></details>

把它当作一种风险，不只是一个配置事实。 文件使用模式写 `0600` ，它使其他非根用户无法使用，其他的也无。 要关闭它，请做以下一项：

<details class="mcp-en"><summary>英文对照</summary><p>Treat that as a risk, not just a configuration fact. The file is written with mode &#96;0600&#96;, which keeps out other non-root users and nothing else. To close it, do one of the following:</p></details>

- 将密钥链带回(安装 libsecret 并运行诸如 `gnome-keyring` 等特勤局，或运行在桌面会话内);

<details class="mcp-en"><summary>英文对照</summary><p>- get a keychain back (install libsecret and run a Secret Service such as &#96;gnome-keyring&#96;, or run inside a desktop session);</p></details>

-用生成的密钥加密文件 `MCP_INSPECTOR_SECRET_KEY_FILE` ;

<details class="mcp-en"><summary>英文对照</summary><p>- encrypt the file with a generated key in &#96;MCP_INSPECTOR_SECRET_KEY_FILE&#96;;</p></details>

-或者设定 `MCP_INSPECTOR_SECRET_STORE=memory` ，并且每场会话都重输入机密。

<details class="mcp-en"><summary>英文对照</summary><p>- or set &#96;MCP_INSPECTOR_SECRET_STORE=memory&#96; and re-enter secrets each session.</p></details>

### 文件店保护的是什么

文件存储器为没有键链的机器而存在，并且它比一个更弱。 将保密，甚至加密视为一种中度风险。

<details class="mcp-en"><summary>英文对照</summary><p>The file store exists for machines without a keychain, and it is weaker than one. Treat keeping secrets in it, even encrypted, as a moderate risk.</p></details>

没有密钥( 平面文本，模式 `0600` ):

<details class="mcp-en"><summary>英文对照</summary><p>Without a key (plaintext, mode &#96;0600&#96;):</p></details>

| 威胁<br><small>Threat</small> | 保护?<br><small>Protected?</small> |
| --- | --- |
| 机器上的其他非根基用户，而模式持有<br><small>Other non-root users on the machine, while the mode holds</small> | 是<br><small>Yes</small> |
| 根，和在容器主机上每个成员 `docker` 组<br><small>Root, and on a container host every member of the docker group</small> | 否<br><small>No</small> |
| 任何有文件副本的人：备份、快照、同步主目录、承诺<br><small>Anyone with a copy of the file: a backup, a snapshot, a synced home directory, a commit</small> | 否<br><small>No</small> |
| 任何运行于您的用户的程序，包括 stdio 服务器，启动 Inspector<br><small>Any program running as your user, including the stdio servers the Inspector starts</small> | 否<br><small>No</small> |

键(AES-256-GCM，按键按每字随机盐键的键伸缩):

<details class="mcp-en"><summary>英文对照</summary><p>With a key (AES-256-GCM, key stretched with scrypt against a per-write random salt):</p></details>

| 威胁<br><small>Threat</small> | 保护?<br><small>Protected?</small> |
| --- | --- |
| 文件自行泄露(备份、快照、复制或承诺)，但密钥必须是高通度且不随其泄露<br><small>The file leaking on its own (a backup, snapshot, copy or commit), provided the key is high-entropy and did not leak with it</small> | 是<br><small>Yes</small> |
| 任何能读到钥匙的人<br><small>Anyone who can read the key where it lives</small> | 否<br><small>No</small> |
| 根在主机上，或 `docker` 组：他们可以读取文件，密钥，或进程内存，持有解密的值<br><small>Root on the host, or the docker group: they can read the file, the key, or the process memory holding decrypted values</small> | 否<br><small>No</small> |
| 代码作为同一个用户运行<br><small>Code running as the same user</small> | 否<br><small>No</small> |
| 弱密码句：持有文件的人可以快速猜测下线，因为每部分的生成成本都保持低水平<br><small>A weak passphrase: anyone holding the file can guess offline, quickly, because the scrypt cost is kept low for per-save derivation</small> | 否<br><small>No</small> |

关键人生决定第二行的地方。 与 `MCP_INSPECTOR_SECRET_KEY` ，键在 Inspector 的环境中，可以通过同一用户或根读取 `/proc/<pid>/environ` ，通过 `docker inspect` / `docker exec` 用于容器，以及无论在何处存储用于发射(一个 shell profile，一个 `.env` 文件，一个 Compose文件). `MCP_INSPECTOR_SECRET_KEY_FILE` 将这个缩写缩小到谁能读到密钥文件，但 Inspector 需要读到，所以同一个用户也可以读到。 如果密钥坐在密件文件旁边，在同一备份，音量或寄存器中，加密不会买到任何东西。

<details class="mcp-en"><summary>英文对照</summary><p>Where the key lives decides the second row. With &#96;MCP_INSPECTOR_SECRET_KEY&#96;, the key is in the Inspector's environment, readable through &#96;/proc/&lt;pid&gt;/environ&#96; by the same user or root, through &#96;docker inspect&#96; / &#96;docker exec&#96; for a container, and wherever you stored it for launching (a shell profile, an &#96;.env&#96; file, a Compose file). &#96;MCP_INSPECTOR_SECRET_KEY_FILE&#96; narrows that to whoever can read the key file, but the Inspector has to read it, so the same user can too. If the key sits beside the secrets file, in the same backup, volume or repository, encryption buys nothing.</p></details>

简言之，加密将"文件泄露"变为"文件和密钥泄露". 不利于任何已经拥有根的，或 Inspector 自己的用户，在机器或容器中。 如果无法接受，请使用键链或存储器。

<details class="mcp-en"><summary>英文对照</summary><p>In short, encryption turns "the file leaked" into "the file and the key leaked". It does not help against anyone who already has root, or the Inspector's own user, on the machine or in the container. When that is not acceptable, use a keychain or the memory store.</p></details>

两种失败模式故意发出响亮而不是沉默：

<details class="mcp-en"><summary>英文对照</summary><p>Two failure modes are deliberately loud rather than silent:</p></details>

-如果密钥文件缺失，无法读取或空，如果 `MCP_INSPECTOR_SECRET_KEY_FILE` 被设定为空值，或者如果两个关键变量被设定，商店拒绝读取或写，而不是倒回纯文本。

<details class="mcp-en"><summary>英文对照</summary><p>- If the key file is missing, unreadable or empty, if &#96;MCP_INSPECTOR_SECRET_KEY_FILE&#96; is set to an empty value, or if both key variables are set, the store refuses to read or write rather than falling back to plaintext.</p></details>

-如果密码句更改或丢失，则已经存在的文件就不能再解密。 Inspector 读作空，拒绝覆盖，故恢复密码句，或删除文件并重新输入值。

<details class="mcp-en"><summary>英文对照</summary><p>- If the passphrase changes or is lost, the existing file can no longer be decrypted. The Inspector reads it as empty and refuses to overwrite it, so restore the passphrase, or delete the file and re-enter the values.</p></details>

## 测试中的服务器是不信任输入

Inspector 存在是为了连接到您尚未审查过的服务器，所以它把发送的视为敌对。

<details class="mcp-en"><summary>英文对照</summary><p>The Inspector exists to connect to servers you have not vetted, so it treats what they send as hostile.</p></details>

- OAuth 请求不能指向云元数据。 一个服务器名称，用于 OAuth 发现，注册，信使交换和撤销，因此每个节点客户端和网络后端都会通过目的地守护发送流量。 它只允许 `http` 和 `https` ，并拒绝链接-局部和元数据地址： `169.254.0.0/16` ，它以外的元数据服务( `100.100.100.200` , `192.0.0.192` )，它们的IPv4-mapped和NAT64 IPv6形式， `fe80::/10` 和 `fd00:ec2::254` . 循环回路，私用( RFC 1918 )和CGNAT地址可达，因为本地和局域网服务器是合法的目标。 每个重定向的hop都会重新检查，一个hop到另一个来源只能保存内容-谈判头，所检查的地址是连接到的地址，因此一个DNS重订的名称不能在两者之间切换。 安全只覆盖 OAuth 交通，从不包含你配置的 MCP 终点。 `HTTPS_PROXY` 代理解决主机名后，所以不让元数据接触是它的工作。

<details class="mcp-en"><summary>英文对照</summary><p>- OAuth requests cannot be pointed at cloud metadata. A server names the URLs used for OAuth discovery, registration, token exchange and revocation, so every Node client and the web backend send that traffic through a destination guard. It allows &#96;http&#96; and &#96;https&#96; only, and refuses link-local and metadata addresses: &#96;169.254.0.0/16&#96;, the metadata services outside it (&#96;100.100.100.200&#96;, &#96;192.0.0.192&#96;), their IPv4-mapped and NAT64 IPv6 forms, &#96;fe80::/10&#96; and &#96;fd00:ec2::254&#96;. Loopback, private (RFC 1918) and CGNAT addresses stay reachable, because local and LAN servers are legitimate targets. Each redirect hop is re-checked, a hop to another origin keeps only content-negotiation headers, and the address checked is the address connected to, so a DNS-rebinding name cannot switch between the two. The guard covers OAuth traffic only, never the MCP endpoint you configured. Behind &#96;HTTPS_PROXY&#96; the proxy resolves hostnames, so keeping metadata out of reach is its job.</p></details>

- 终端输出被逃脱了 CLI,mcpdo和TUI在服务器发送的任意信息(名称，描述，结果，资源和错误消息)中显示控制字符为可见的逃逸，因此服务器无法用逃逸序列驱动您的终端。

<details class="mcp-en"><summary>英文对照</summary><p>- Terminal output is escaped. The CLI, mcpdo and the TUI show control characters in anything a server sends (names, descriptions, results, resources and error messages) as visible escapes, so a server cannot drive your terminal with escape sequences.</p></details>

- MCP Apps 留在他们的沙盒里。 应用的帧被持有在从CSP授权中构建的政策上，它被批准用于：如果它开始从文件上传，主机加载， Inspector 关闭中继，删除帧并说原因。 应用程序的 `tools/call` ，用于服务器未列出的工具，或 `_meta.ui.visibility` 排除 `"app"` ，在到达服务器前用 JSON-RPC `-32602` 被拒绝。

<details class="mcp-en"><summary>英文对照</summary><p>- MCP Apps stay inside their sandbox. An app's frame is held to a policy built from the CSP grants it was approved for: if it starts to navigate away from the document the host loaded, the Inspector closes the relay, removes the frame and says why. An app's &#96;tools/call&#96; for a tool that the server does not list, or whose &#96;_meta.ui.visibility&#96; excludes &#96;"app"&#96;, is refused with JSON-RPC &#96;-32602&#96; before it reaches the server.</p></details>

- URL引申只打开 `http` 和 `https` URL. 任何其他计划都被拒绝，理由已经说明。

<details class="mcp-en"><summary>英文对照</summary><p>- URL elicitations open only &#96;http&#96; and &#96;https&#96; URLs. Any other scheme is refused, with the reason shown.</p></details>

- 进口 `server.json` 发射先经审查。 网页客户端在保存前显示准确的指令和每个环境变量，标记运行时间控制变量，如 `NODE_OPTIONS` 和 `npm_config_registry` ，需要确认。 带有无效的环境可变名称或不安全的符号的软件包被否决。

<details class="mcp-en"><summary>英文对照</summary><p>- Imported &#96;server.json&#96; launches are reviewed first. The web client shows the exact command and every environment-variable value before saving, flags runtime-control variables such as &#96;NODE_OPTIONS&#96; and &#96;npm_config_registry&#96;, and requires confirmation. A package with an invalid environment-variable name or unsafe tokens is rejected.</p></details>

- 服务器大小的工作是固定的 服务器的Schema图案在每幅和每幅图限下用线性时间匹配器检查，超过时的图案则报告为未经核实。 内容查看器中相当的打印被封顶，超过256KiB的载荷显示为未格式化。 网络日志封顶它记录的用于流化响应的消息体，因此一个没有端的服务器流不能耗尽网络后端的内存。

<details class="mcp-en"><summary>英文对照</summary><p>- Server-sized work is bounded. Schema patterns from a server are checked with a linear-time matcher under per-pattern and per-schema limits, and one beyond them is reported as unverified. Pretty-printing in the content viewer is capped, and a payload over 256 KiB is shown unformatted. The Network log caps the body it records for a streamed response, so a server streaming without end cannot exhaust the web backend's memory.</p></details>

- 网络标签上的证书是蒙面的，而不是去掉的。 日志保持了发送的值，证书头和身体显示为 `••••••••` 背面的启示切换。

<details class="mcp-en"><summary>英文对照</summary><p>- Credentials in the Network tab are masked, not removed. The log keeps values as sent, and credential headers and bodies show as &#96;••••••••&#96; behind a Reveal toggle.</p></details>

## stdio 服务器运行于您

A stdio MCP 服务器是一个过程， Inspector 开始于您的用户权限，与任何 MCP 主机完全相同。

<details class="mcp-en"><summary>英文对照</summary><p>A stdio MCP server is a process the Inspector starts with your user's privileges, exactly as any MCP host would.</p></details>

- 环境： Inspector 人没有通过自己的环境。 A stdio 服务器在macOS和Linux上获得一个简短的许可列表( `HOME` , `LOGNAME` , `PATH` , `SHELL` , `TERM` , `USER` 加上其配置的 `env:` . 因此 `MCP_INSPECTOR_SECRET_KEY` 中的密钥没有直接交给它。

<details class="mcp-en"><summary>英文对照</summary><p>- Environment: the Inspector does not pass its own environment through. A stdio server gets a short allowlist (&#96;HOME&#96;, &#96;LOGNAME&#96;, &#96;PATH&#96;, &#96;SHELL&#96;, &#96;TERM&#96;, &#96;USER&#96; on macOS and Linux) plus its configured &#96;env:&#96;. So a key in &#96;MCP_INSPECTOR_SECRET_KEY&#96; is not handed to it directly.</p></details>

-但还是同一个用户 一个服务器可以打开 `secrets.json` 本身，读 `oauth.json` 和你的目录，通常读 Inspector 的环境通过 `/proc/<pid>/environ` . 环境许可书是卫生，而不是隔离。

<details class="mcp-en"><summary>英文对照</summary><p>- But it is the same user. A server can open &#96;secrets.json&#96; itself, read &#96;oauth.json&#96; and your catalog, and usually read the Inspector's environment through &#96;/proc/&lt;pid&gt;/environ&#96;. The environment allowlist is hygiene, not isolation.</p></details>

只连接 stdio 您信任的服务器与这些秘密。 为了孤立一个你没有的，将其命令包在一个容器中，例如 `docker run -i --rm --network none <image>` 作为 stdio 命令。 HTTP和SSE服务器运行不本地代码，因此不需要程序隔离。

<details class="mcp-en"><summary>英文对照</summary><p>Only connect stdio servers you would trust with these secrets. To isolate one you don't, wrap its command in a container, for example &#96;docker run -i --rm --network none &lt;image&gt;&#96; as the stdio command. HTTP and SSE servers run no local code, so they need no process isolation.</p></details>

## mcpdo 连接守护进程

mcpdo通过将连接交给背景守护进程来保持命令之间的连接开放， `mcpdod` . 它在命令第一次需要它时自动启动( `mcpdo connect` ，或任何针对连接的命令). 没有单独的“ 启动守护进程” 步骤可以选择。 本节介绍这一过程暴露出什么。

[mcpdo 连接客户端](/mcp/zh/docs/2026-07-28/tools/inspector/mcpdo)

<details class="mcp-en"><summary>英文对照</summary><p>mcpdo keeps connections open between commands by handing them to a background daemon, &#96;mcpdod&#96;. It is started automatically the first time a command needs it (&#96;mcpdo connect&#96;, or any command against a connection). There is no separate "start the daemon" step to opt into. This section describes what that process exposes.</p></details>

### 客户怎么找到的还有谁能

| 平台<br><small>Platform</small> | 终点<br><small>Endpoint</small> |
| --- | --- |
| macOS / Linux 数据<br><small>macOS / Linux</small> | 守护进程目录内的一个 Unix socket, `mcpdod.sock` (默认 `~/.mcp-inspector` )。<br><small>A Unix socket, mcpdod.sock, inside the daemon directory (default ~/.mcp-inspector).</small> |
| Windows | 一个命名的管， `\\.\pipe\mcp-conn-<hash>` ，来源于守护进程目录。 没有目录权限包围它，所以信使是守护者。<br><small>A named pipe, \\.\pipe\mcp-conn-&lt;hash&gt;, derived from the daemon directory. No directory permissions surround it, so the token is the guard.</small> |

没有任何TCP端口，所以机器上的任何设备都无法到达守护进程。 在Unix上，守护进程目录被创建，或者如果它已经存在，收紧到模式 `0700` ，属于你所有，必须是真正的目录而不是一个共鸣链接。 里面的套接字和锁文件是 `0600` . 因此，其他非终端用户无法到达套接字。 根，以及任何运行过程中，你能够。

<details class="mcp-en"><summary>英文对照</summary><p>There is no TCP port, so nothing off the machine can reach the daemon. On Unix, the daemon directory is created, or tightened if it already exists, to mode &#96;0700&#96;, owned by you, and must be a real directory rather than a symlink. The socket and lock file inside it are &#96;0600&#96;. Other non-root users therefore cannot reach the socket. Root, and any process running as you, can.</p></details>

目录按此顺序选择： `MCP_INSPECTOR_DAEMON_DIR` ，然后 `MCP_STORAGE_DIR` ，然后 `~/.mcp-inspector` . 超过平台极限的套接字路径(在macOS上大约104字节，在Linux上大约108字节)在前面被拒绝，错误地命名变量以缩短。

<details class="mcp-en"><summary>英文对照</summary><p>The directory is chosen in this order: &#96;MCP_INSPECTOR_DAEMON_DIR&#96;, then &#96;MCP_STORAGE_DIR&#96;, then &#96;~/.mcp-inspector&#96;. A socket path longer than the platform's limit (about 104 bytes on macOS, 108 on Linux) is refused up front with an error naming the variable to shorten.</p></details>

### 如何认证命令

每一份申请都必须携带无记名证。 没有未经认证的请求路径。

<details class="mcp-en"><summary>英文对照</summary><p>Every request must carry a bearer token. There is no unauthenticated request path.</p></details>

- 共享模式(默认):启动守护进程的命令 `mcpdo` 生成随机256位符号，并在其环境中传递给守护进程。 守护进程在守护进程目录中将其发布到 `mcpdod.token` (mode `0600` )，这样由同一用户运行的任何 `mcpdo` 命令都可以读取。 文件上的文件系统权限是信任边界，这是套接字的同一用户边界。

<details class="mcp-en"><summary>英文对照</summary><p>- Shared mode (the default): the &#96;mcpdo&#96; command that starts the daemon generates a random 256-bit token and passes it to the daemon in its environment. The daemon publishes it to &#96;mcpdod.token&#96; (mode &#96;0600&#96;) in the daemon directory, so that any &#96;mcpdo&#96; command run by the same user can read it. Filesystem permissions on that file are the trust boundary, which is the same same-user boundary the socket has.</p></details>

- 私人模式： `eval "$(mcpdo private)"` 在 `$TMPDIR/mcp-conn-<uid>/` 下创建一个新鲜的 `0700` 目录，并将 `MCP_INSPECTOR_DAEMON_DIR` 和 `MCP_INSPECTOR_DAEMON_TOKEN` 输出到该 shell，因此 shell 获得自己的守护进程和它自己的连接。 母 `mcp-conn-<uid>` 目录在使用前会检查所有者和共鸣链接，因为 `$TMPDIR` 可以共享。

<details class="mcp-en"><summary>英文对照</summary><p>- Private mode: &#96;eval "$(mcpdo private)"&#96; creates a fresh &#96;0700&#96; directory under &#96;$TMPDIR/mcp-conn-&lt;uid&gt;/&#96; and exports &#96;MCP_INSPECTOR_DAEMON_DIR&#96; and &#96;MCP_INSPECTOR_DAEMON_TOKEN&#96; into that shell, so the shell gets its own daemon and its own connections. The parent &#96;mcp-conn-&lt;uid&gt;&#96; directory is checked for ownership and symlinks before use, because &#96;$TMPDIR&#96; can be shared.</p></details>

常时比较托肯斯。 大于1 MiB的请求行被拒绝。 向一个活守护进程显示错误符号的命令会大声失败。 它永远不能取代那个守护进程。

<details class="mcp-en"><summary>英文对照</summary><p>Tokens are compared in constant time. A request line larger than 1 MiB is rejected. A command presenting the wrong token to a live daemon fails loudly. It never replaces that daemon.</p></details>

支票是双向的 在发送任何信息之前，每个 `mcpdo` 命令都会使守护进程证明它持有同样的同义符(a `hello` 挑战，每个连接)，因此一个在它的套接字或管子上冒充守护进程不会收到任何证书。 另一 Inspector 守护进程拒绝以 `daemon_version_mismatch` 发布; 停止以 `mcpdo daemon stop` 发布。 挑战前的发行版本中有一个以 `daemon_unverified` 失败， `mcpdo daemon stop` 也无法达到，所以以 `pkill mcpdod` 结尾(Windows上的任务管理器).

<details class="mcp-en"><summary>英文对照</summary><p>The check runs both ways. Before sending anything, every &#96;mcpdo&#96; command makes the daemon prove it holds the same token (a &#96;hello&#96; challenge on each connection), so a process impersonating the daemon on its socket or pipe receives no credentials. A daemon from another Inspector release is refused with &#96;daemon_version_mismatch&#96;; stop it with &#96;mcpdo daemon stop&#96;. One from a release that predates the challenge fails it with &#96;daemon_unverified&#96;, and &#96;mcpdo daemon stop&#96; cannot reach it either, so end it with &#96;pkill mcpdod&#96; (Task Manager on Windows).</p></details>

**说明**

私有模式将连接和守护进程状态分隔在 shells 之间。 它不是一个安全边界，以对抗您作为用户运行的其他进程：任何学习守护进程目录的 UID 都可以读取它的符号。 对于硬边界，使用单独的用户账户或容器。

<details class="mcp-en"><summary>英文对照</summary><p>Private mode separates connections and daemon state between shells. It is not a security boundary against other processes running as your user: anything with your UID that learns the daemon directory can read its token. For a hard boundary, use a separate user account or a container.</p></details>

### 记忆中的东西

只要它运行，守护进程就持有，对于每一个开放的连接：

<details class="mcp-en"><summary>英文对照</summary><p>For as long as it runs, the daemon holds, for each open connection:</p></details>

- 直播 MCP 连接，对于 stdio 服务器，孩子进程，以守护进程为家长开始;

<details class="mcp-en"><summary>英文对照</summary><p>- the live MCP connection, and for stdio servers the child process, started with the daemon as its parent;</p></details>

- 连接的解析配置，包括 stdio `env:` 从秘密商店提取的值;

<details class="mcp-en"><summary>英文对照</summary><p>- the connection's resolved configuration, including stdio &#96;env:&#96; values pulled from the secret store;</p></details>

- OAuth 用于HTTP连接的符号，它也从商店重新读取，以重新拨打一个投放的传输;

<details class="mcp-en"><summary>英文对照</summary><p>- the OAuth tokens in use for HTTP connections, which it also re-reads from the store to re-dial a dropped transport;</p></details>

- 任何未互动命令被停在停车处，直至10分钟后得到答复或失效。

<details class="mcp-en"><summary>英文对照</summary><p>- any elicitation a non-interactive command left parked, until it is answered or expires after 10 minutes.</p></details>

守护进程起源于 `mcpdo` 令其产卵的环境。 它继承了该 shell 的变量(包括 `MCP_INSPECTOR_SECRET_KEY` ，如果设置在那里，以及它自己的 IP 令牌在 `MCP_INSPECTOR_DAEMON_TOKEN` )，并保存了它们整个生命周期，即使你改变这些变量在你的 shell 中。 stdio 它开始的服务器仍然只接收上面的许可列表加上他们的 `env:` , 从跑的炮弹上被拍下来 `mcpdo connect` .

<details class="mcp-en"><summary>英文对照</summary><p>The daemon is started with the environment of the &#96;mcpdo&#96; command that spawned it. It inherits that shell's variables (including &#96;MCP_INSPECTOR_SECRET_KEY&#96;, if set there, and its own IPC token in &#96;MCP_INSPECTOR_DAEMON_TOKEN&#96;) and keeps them for its whole lifetime, even after you change them in your shell. stdio servers it starts still receive only the allowlist above plus their &#96;env:&#96;, snapshotted from the shell that ran &#96;mcpdo connect&#96;.</p></details>

在无键链主机上，mcpdo从未使用内存商店作为其自动倒置。 它的前端命令和守护进程是独立的进程，因此每个进程存储无法将一个令牌从一个到另一个。mcpdo使用共享的文件 `secrets.json` ，而使用与上面相同的平话-非按键的提醒。 `MCP_INSPECTOR_SECRET_STORE=memory` 设定明确仍然获胜。mcpdo每 `connect` 打印一次商店警告，而不是在每个命令上打印一次。

<details class="mcp-en"><summary>英文对照</summary><p>On a keychain-less host, mcpdo never uses the memory store as its automatic fallback. Its front-end commands and the daemon are separate processes, so a per-process store could not carry a token from one to the other. mcpdo uses the shared &#96;secrets.json&#96; file instead, with the same plaintext-unless-keyed caveat as above. &#96;MCP_INSPECTOR_SECRET_STORE=memory&#96; set explicitly still wins. mcpdo prints the store warning once per &#96;connect&#96; rather than on every command.</p></details>

### 终身

- 开始：以第一个需要它的命令。 如果两个同时开始，一个 `O_EXCL` 锁( `mcpdod.lock` )让一个完全胜利。 死神守护神留下的锁被收回，一个活神守护神从未被接管。

<details class="mcp-en"><summary>英文对照</summary><p>- Start: on the first command that needs it. If two start at once, an &#96;O_EXCL&#96; lock (&#96;mcpdod.lock&#96;) lets exactly one win. The lock left by a dead daemon is reclaimed, and a live daemon is never taken over.</p></details>

- 停止： `mcpdo daemon stop` ，或 `SIGINT` / `SIGTERM` . 它在最后的连接关闭后约60秒内自行退出。 没有最长的寿命：在任何连接打开时，守护进程会保持上升。

<details class="mcp-en"><summary>英文对照</summary><p>- Stop: &#96;mcpdo daemon stop&#96;, or &#96;SIGINT&#96; / &#96;SIGTERM&#96;. It also exits by itself about 60 seconds after its last connection closes. There is no maximum lifetime: while any connection is open, the daemon stays up.</p></details>

-在干净的停留站：新工作被拒绝，飞行请求获得一个短暂的宽限期，所有连接都被关闭，套接字，令牌文件和锁被移除。

<details class="mcp-en"><summary>英文对照</summary><p>- On a clean stop: new work is refused, in-flight requests get a short grace period, every connection is closed, and the socket, token file and lock are removed.</p></details>

- 坠机时：它持有的每一个连接都消失了， stdio 服务器失去它们的sdin，这通常结束它们。 存储 OAuth 符和秘密不受影响。 下 `mcpdo` 命令启动新守护进程，它清除了僵硬的套接字，重新打开锁并写出新的符号。 连接必须重新建立 `mcpdo connect` 。

<details class="mcp-en"><summary>英文对照</summary><p>- On a crash: every connection it held is gone, and stdio servers lose their stdin, which normally ends them. Stored OAuth tokens and secrets are unaffected. The next &#96;mcpdo&#96; command starts a fresh daemon, which clears the stale socket, reclaims the lock and writes a new token. Connections must be re-established with &#96;mcpdo connect&#96;.</p></details>

与 `pgrep mcpdod` 一起寻找一个流浪守护进程。 将流程标题设定为 `mcpdod` .

<details class="mcp-en"><summary>英文对照</summary><p>Find a stray daemon with &#96;pgrep mcpdod&#96;. It sets its process title to &#96;mcpdod&#96;.</p></details>

### 写到磁盘上的是什么

全部在守护进程目录中，即 `0700` :

<details class="mcp-en"><summary>英文对照</summary><p>All in the daemon directory, which is &#96;0700&#96;:</p></details>

| 文件<br><small>File</small> | 模式<br><small>Mode</small> | 目录<br><small>Contents</small> |
| --- | --- | --- |
| `mcpdod.sock` | `0600` | IPC 套接字( 仅限 Unix)。<br><small>The IPC socket (Unix only).</small> |
| `mcpdod.lock` | `0600` | 单音锁，握住守护神的皮条。<br><small>The single-instance lock, holding the daemon&#x27;s pid.</small> |
| `mcpdod.token` | `0600` | IPC无记名符号。 开始时写入，清除时删除。<br><small>The IPC bearer token. Written at start, removed at clean shutdown.</small> |
| `mcpdod.log` | `0600` | 守护进程在每个开始时重现 启动失败和秘密仓库的警告着陆地在这里。<br><small>The daemon&#x27;s stderr, recreated on each start. Startup failures and the secret-store warning land here.</small> |

守护进程写 OAuth 通过相同的 `oauth.json` 和秘密商店与其他客户端一样，秘密存储下的一切内容都适用于它。

[Secret storage](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector/security#secret-storage)

<details class="mcp-en"><summary>英文对照</summary><p>The daemon writes OAuth state and secrets through the same &#96;oauth.json&#96; and secret store as the other clients, so everything under Secret storage applies to it unchanged.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
