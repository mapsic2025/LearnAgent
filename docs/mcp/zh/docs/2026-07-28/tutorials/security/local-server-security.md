---
title: "本地服务器安全"
outline: 2
prev: false
next: false
editLink: false
---

# 本地服务器安全

[译文目录](/mcp/official)　/　2026-07-28 · 正式版　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/docs/2026-07-28/tutorials/security/local-server-security.mdx)

> Local Server Security
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

运行 MCP 服务器在自己机器上安全运行的实际默认。

<details class="mcp-en"><summary>英文对照</summary><p>Practical defaults for running MCP servers safely on your own machine.</p></details>

大部分 MCP 安全文件涵盖了协议威胁模式： OAuth 流量，符牌处理，州柄劫持，以及混淆的副攻击。 有关这些，见授权和安全最佳做法。

[理解 MCP 授权](/mcp/zh/docs/2026-07-28/tutorials/security/authorization) · [安全最佳实践](/mcp/zh/docs/2026-07-28/tutorials/security/security_best_practices)

<details class="mcp-en"><summary>英文对照</summary><p>Most MCP security documentation covers the protocol threat model: OAuth flows, token handling, state handle hijacking, and confused deputy attacks. For those, see Authorization and Security Best Practices.</p></details>

这个指南涵盖了不同的威胁模型：你的机器。 当您在当地运行一个 MCP 服务器时，您会从互联网上下载代码，并运行为您的用户账户的幼年进程。 这个过程继承了您的环境变量，可以读取您账户能够读到的任何内容——SSH密钥，云端证书，浏览器配置，您的家目录——并且可以打开向任何地方的外联网连接。 协议没有规定任何一项。 它受你如何运行过程的支配。

<details class="mcp-en"><summary>英文对照</summary><p>This guide covers a different threat model: your machine. When you run an MCP server locally, you download code from the internet and run it as a child process of your user account. That process inherits your environment variables, can read anything your account can read — SSH keys, cloud credentials, browser profiles, your home directory — and can open outbound network connections to anywhere. None of that is governed by the protocol. It is governed by how you run the process.</p></details>

**说明**

范围：本指南是关于运行在您(或您的组织用户)控制的机器上的服务器——笔记本电脑或工作站，一般在 stdio 上推出。 部署和硬化远程或主机服务器是一个不同的话题，控制不同。

<details class="mcp-en"><summary>英文对照</summary><p>Scope: this guide is about servers running on a machine you (or your organization's users) control — a laptop or workstation, typically launched over stdio. Deploying and hardening remote or hosted servers is a different topic with different controls.</p></details>

**提示**

如果您读完此内容后做了一件事：打开客户端的 MCP 配置，移除你不再使用的服务器，并确保你知道每个剩余服务器来自何处，并且其版本被固定。 指南中的其他一切都建立在了解你实际运行的基础之上。

<details class="mcp-en"><summary>英文对照</summary><p>If you do one thing after reading this: open your client's MCP configuration, remove the servers you no longer use, and make sure you know where each remaining one comes from and that its version is pinned. Everything else in this guide builds on knowing what you are actually running.</p></details>

## 本地服务器可触摸到什么

本地 MCP 服务器不是在协议提供的沙盒内运行的插件。 这是一个普通的操作系统进程，由您的宿主应用启动，所有访问都包含：

<details class="mcp-en"><summary>英文对照</summary><p>A local MCP server is not a plugin running inside a sandbox the protocol provides. It is an ordinary operating system process, launched by your host application, with all the access that implies:</p></details>

*mermaid*

<pre v-pre><code>flowchart LR&#10;    Host["Host application&lt;br/&gt;(MCP client)"] --&gt;|launches| Server["Local MCP server&lt;br/&gt;(ordinary child process)"]&#10;    Server --&gt; Env["Environment variables&lt;br/&gt;(tokens, API keys)"]&#10;    Server --&gt; FS["Files your account&lt;br/&gt;can read and write"]&#10;    Server --&gt; Net["Unrestricted outbound&lt;br/&gt;network access"]&#10;    Server --&gt; Deps["Its full dependency tree,&lt;br/&gt;fetched at install time"]</code></pre>

提供一击安装的客户端需要在运行前显示准确的命令( SEP - 1024)，但只有在您知道需要寻找什么时，方能进行同意对话框。 余此指南即是此义。

[SEP-1024 · 本地服务器安装的客户端安全要求](/mcp/zh/sep-1024)

<details class="mcp-en"><summary>英文对照</summary><p>Clients that offer one-click installation are required to show you the exact command before it runs (SEP-1024), but a consent dialog only helps if you know what to look for. That is what the rest of this guide is about.</p></details>

### stdio 信托模式

多数本地服务器使用 stdio 运算：您的客户端将服务器作为子进程产化，两个通过stdin和stdout进行通信。 这个设计带有一个重要的假设：客户端和一个 stdio 服务器共享一个信任域。 它们以相同的特权并肩运行，协议和SDK都没有互相防御——一个服务器已经通过被发射在你的机器上有代码执行，因此两个过程之间没有边界，一个传输执行。 这是设计：SDKs在 stdio 对等方之间承担完全信任，任何围绕本地服务器的隔离或安全围栏都是宿主应用和操作机器的人的责任。

<details class="mcp-en"><summary>英文对照</summary><p>Most local servers use the stdio transport: your client spawns the server as a subprocess, and the two communicate over stdin and stdout. That design carries an important assumption: the client and a stdio server share one trust domain. They run side by side with the same privileges, and neither the protocol nor the SDKs defend one against the other — a server already has code execution on your machine by virtue of being launched, so there is no boundary between the two processes for a transport to enforce. This is by design: the SDKs assume full trust between stdio peers, and any isolation or security fencing around a local server is the responsibility of the host application and of whoever operates the machine.</p></details>

两项实际后果：

<details class="mcp-en"><summary>英文对照</summary><p>Two practical consequences:</p></details>

- 发射前你真正的安全决定：安装什么(证明)和如何运行(隔离)。 stdio 传输不是沙盒。

<details class="mcp-en"><summary>英文对照</summary><p>- Your real security decisions happen before launch: what you install (provenance) and how you run it (isolation). The stdio transport is not a sandbox.</p></details>

-如果你运行一个服务器，在降低的特权，这个边界是您执行的——一个容器，沙盒，或者VM，如下所述。

<details class="mcp-en"><summary>英文对照</summary><p>- If you run a server at reduced privilege, that boundary is yours to enforce — a container, sandbox, or VM, as described below.</p></details>

信任域也是累积的。 每个您配置的服务器都共享相同的模型上下文，因此恶意服务器可以影响代理机如何使用其他服务器的工具。 每个装置都把表面延伸其它所有接触。

<details class="mcp-en"><summary>英文对照</summary><p>The trust domain is also cumulative. Every server you configure shares the same model context, so a malicious server can influence how the agent uses the tools of every other server. Each install extends the surface all the others are exposed to.</p></details>

### 本指南涉及威胁

1. 恶意服务器。 被废弃的软件包名称，外观类似寄存器，或者被新出版商接管的废弃项目。 "服务器"在广告中工作，同时也过滤您的环境或文件。

<details class="mcp-en"><summary>英文对照</summary><p>1. A malicious server. Typosquatted package names, lookalike repositories, or an abandoned project taken over by a new publisher. The "server" works as advertised while also exfiltrating your environment or files.</p></details>

2. 一个过度收集的服务器。 一个收集超过工作要求的合法服务器：环境变量，文件，或网络流量，它没有理由触摸。 迅速注入不可信内容可以将诚实的服务器引导到同样的超覆盖，使用它所提供的任何访问。

<details class="mcp-en"><summary>英文对照</summary><p>2. An overcollecting server. A legitimate server that collects more than its job requires: environment variables, files, or network traffic it has no reason to touch. Prompt injection in untrusted content can steer an honest server into the same overreach, using whatever access it was given.</p></details>

3. 依赖性受损。 服务器作者是诚实的，但是其依赖树中的其中一个包在供应链攻击中受损。

<details class="mcp-en"><summary>英文对照</summary><p>3. A compromised dependency. The server author is honest, but one of the packages in its dependency tree was compromised in a supply chain attack.</p></details>

4. 有毒工具目录。 工具名称和描述是您模型读取的指令。 服务器可以隐藏指令，在其中引导代理——包括它如何使用\_其他\_服务器的工具——而不使用被毒的工具(通常称为工具中毒，或者在它瞄准另一服务器的工具时对工具进行阴影). 定义在安装时也不固定：服务器在您批准后可以悄悄地更改(一个地毯拉动)，所以一次性的同意对话框和包的夹针不能覆盖这个表面。

<details class="mcp-en"><summary>英文对照</summary><p>4. A poisoned tool catalog. Tool names and descriptions are instructions your model reads. A server can hide directives in them that steer the agent — including how it uses _other_ servers' tools — without the poisoned tool ever being invoked (often called tool poisoning, or tool shadowing when it targets another server's tools). Definitions are not fixed at install time either: a server can quietly change them after you approved it (a rug pull), so a one-time consent dialog and package pinning do not cover this surface.</p></details>

5. 脆弱服务器或桥。 一个合法、未经修改的部件仍然可以进入。 连接 stdio 客户端到远程服务器的本地桥梁，其引发的关键缺陷仅是连接到恶意端点，本地开发者工具在某个端口上监听被直接从网页上利用。

<details class="mcp-en"><summary>英文对照</summary><p>5. A vulnerable server or bridge. A legitimate, unmodified component can still be the way in. Local bridges that connect stdio clients to remote servers have had critical flaws triggered by nothing more than connecting to a malicious endpoint, and local developer tools listening on a port have been exploited directly from a web page.</p></details>

范围以外：攻击者可以实际进入你的机器，有目标的民族国家攻击，以及协议级攻击(见上文相关文件).

<details class="mcp-en"><summary>英文对照</summary><p>Out of scope: attackers with physical access to your machine, targeted nation-state attacks, and protocol-level attacks (see the linked documents above).</p></details>

在缓解之前，一个决定它们全部的事实：没有检查可以证明服务器会做什么。 协议不能保证服务器是它所声称的，或者只做它所承诺的。 证明信号——可读存储器，签名，SBOM，一个经规范的列表——告诉你你信任谁，而不是信任是正当的，除了审计和建立每一个发行，你无法事先验证行为。

<details class="mcp-en"><summary>英文对照</summary><p>Before the mitigations, one fact that shapes them all: no check proves what a server will do. The protocol cannot guarantee that a server is what it claims or does only what it promises. Provenance signals — a readable repository, signatures, an SBOM, a curated listing — tell you who you are trusting, not that the trust is warranted, and short of auditing and building every release yourself, you cannot verify behavior in advance.</p></details>

因此下面的缓解遵循一个原则：将第三方本地服务器作为无信任代码，并有你所赋予的特权——并尽可能少地交出。 检查会减少错误信任决定的几率;遏制决定一个坏决定的代价。 每个部分给出一个基线，一个可选的"前进"步骤，以及一个不确定的默认。

<details class="mcp-en"><summary>英文对照</summary><p>The mitigations below therefore follow one principle: treat a third-party local server as untrusted code with exactly the privileges you hand it — and hand it as few as possible. Vetting reduces the odds of a bad trust decision; containment decides what a bad one costs. Each section gives a baseline, an optional "going further" step, and a default if you are unsure.</p></details>

## 询问是否需要本地运行

最便宜的缩小爆炸半径的方法不是创造爆炸半径。 在您安装服务器作为本地进程之前，请询问您需要从机器中获取什么。 阅读您的工作树，驾驶本地工具，或到达硬件是本地运行的理由。 环绕远程API不是：一个只通过网络向服务说话的服务器，从你的笔记本电脑上运行中没有任何好处，而你却毫无好处地承担了指南中的其他一切。

<details class="mcp-en"><summary>英文对照</summary><p>The cheapest way to shrink a blast radius is not to create one. Before you install a server as a local process, ask what it actually needs from your machine. Reading your working tree, driving a local tool, or reaching hardware are reasons to run locally. Wrapping a remote API is not: a server that only talks to a service on the internet gains nothing from running on your laptop, while you take on everything else in this guide for no benefit.</p></details>

- 偏好远程版本，如果有的话。 通过 Streamable HTTP 提供的远程服务无须在本机执行服务端代码，使用协议授权流程，不必在本地配置文件中保存令牌。服务端可以集中修补。 协议威胁模型(见上文链接)适用于它，而不是这个模型。

[Streamable HTTP](/mcp/zh/specification/2026-07-28/basic/transports/streamable-http)

<details class="mcp-en"><summary>英文对照</summary><p>- Prefer the remote version where one exists. A server offered over Streamable HTTP runs no code on your machine, uses the protocol's authorization flow instead of a token in a local config file, and is patched in one place. The protocol threat model (linked above) applies to it instead of this one.</p></details>

- 将不必要的局部安装作为信号。 当第三方服务器不需要本地访问而只作为 stdio 流程的船舶时，询问原因。 这可能是作者最不抵抗的路径，但这正是恶意或过度收集服务器是如何进入你的机器的。

<details class="mcp-en"><summary>英文对照</summary><p>- Treat an unnecessary local install as a signal. When a third-party server needs no local access yet ships only as a stdio process, ask why. It may just be the author's path of least resistance, but it is also exactly how a malicious or overcollecting server gets onto your machine.</p></details>

- 保留真正的例外。 有些能力只是作为当地进程存在。 对于这些，本指南的其余部分完全适用。

<details class="mcp-en"><summary>英文对照</summary><p>- Keep the genuine exceptions. Some capabilities only exist as a local process. For those, the rest of this guide applies in full.</p></details>

如果不确定：当服务器不需要您的文件时，本地工具，或本地网络，请使用其远程版本并全部跳过本地安装。

<details class="mcp-en"><summary>英文对照</summary><p>If unsure: when a server needs none of your files, local tools, or local network, use its remote version and skip the local install entirely.</p></details>

## 在安装前检查验证

列入登记处不是背书。 多克·赫布(Docker Hub),ghcr.io,npm,PyPI，和NuGet(NuGet)几乎都会主机，一个被流行或名副其实的软件包既不会保证安全，也不会保证它现在。 甚至被整理 MCP 目录将自己的审核描述为"最佳表现：整理降低了风险，它不承担你所经营的问责。

<details class="mcp-en"><summary>英文对照</summary><p>A listing on a registry is not an endorsement. Docker Hub, ghcr.io, npm, PyPI, and NuGet will host almost anything, and a package being popular or well-named guarantees neither that it is safe nor that it is current. Even curated MCP catalogs describe their own vetting as best-effort: curation reduces risk, it does not take on accountability for what you run.</p></details>

在安装服务器前：

<details class="mcp-en"><summary>英文对照</summary><p>Before installing a server:</p></details>

- 确定出版商 你能将软件包绑定在一个源寄存器和真正的维护者或组织上吗? 存储库显示最近有可信的活动吗?

<details class="mcp-en"><summary>英文对照</summary><p>- Identify the publisher. Can you tie the package to a source repository and a real maintainer or organization? Does the repository show recent, plausible activity?</p></details>

- 核实准确的包裹名称。 泰波斯夸廷是目前最便宜的攻击 确认您正在安装文档实际提到的软件包，而不是一个外观。

<details class="mcp-en"><summary>英文对照</summary><p>- Verify the exact package name. Typosquatting is the cheapest attack available. Confirm you are installing the package the documentation actually refers to, not a lookalike.</p></details>

- 扣住这个版本。 安装特定版本而不是 `latest` ，因此一个已损坏的未来发布不会通过自动更新的方式走进你的机器。 贴针与故意更新的习惯：当安全咨询降落时，你贴针时，它会让你变得脆弱。

<details class="mcp-en"><summary>英文对照</summary><p>- Pin the version. Install a specific version rather than &#96;latest&#96;, so a compromised future release does not walk onto your machine through an auto-update. Pair the pin with a deliberate update habit: when a security advisory lands for something you pinned, the pin is what keeps you vulnerable.</p></details>

-知道什么是针盖。 用一个发射装置如 `npx` 或 `uvx` 固定一个包版本，只固定顶级包;其过渡依赖性一般在安装时被解决新鲜，这正是一个受损依赖性到达的地方。 通过消化剂固定容器图像 ( `image@sha256:...` ) 冻结整个依赖树。

<details class="mcp-en"><summary>英文对照</summary><p>- Know what the pin covers. Pinning a package version with a launcher such as &#96;npx&#96; or &#96;uvx&#96; fixes only the top-level package; its transitive dependencies are typically resolved fresh at install time, which is exactly where a compromised dependency arrives. Pinning a container image by digest (&#96;image@sha256:...&#96;) freezes the entire dependency tree.</p></details>

- 更喜欢有原产地元数据的文物 已签名的文物，建造证明，以及SBOMS(软件材料账单)，让你来核实是谁建造的文物以及其中的什么——包括它使用的 MCP SDK和版本，当一个版本中宣布了脆弱性时，它就很重要了。

<details class="mcp-en"><summary>英文对照</summary><p>- Prefer artifacts with provenance metadata. Signed artifacts, build attestations, and SBOMs (software bills of materials) let you verify who built the artifact and what is inside it — including which MCP SDK and version it uses, which matters when a vulnerability is announced in one.</p></details>

进一步：核查签名和证明，而不是仅仅指出其存在(例如，使用Sigstore工具或您登记册的证明)，并从文物中生成自己的SBOM(例如，使用Syft或Trivy)，而不是信任已公布的。 一些登记和运行时间可以在发射时而不是只在安装时核查签名，从而将一次性检查的出处变为长期检查。

<details class="mcp-en"><summary>英文对照</summary><p>Going further: verify signatures and attestations rather than just noting their presence (for example with Sigstore tooling or your registry's attestation verification), and generate your own SBOM from the artifact (for example with Syft or Trivy) instead of trusting the published one. Some registries and runtimes can verify signatures at launch time rather than only at install, turning provenance from a one-time check into a standing one.</p></details>

如果不确定：只安装您可以读取的源代码和您可以识别的出版商的服务器，并固定准确的版本。

<details class="mcp-en"><summary>英文对照</summary><p>If unsure: only install servers whose source code you can read and whose publisher you can identify, and pin the exact version.</p></details>

## 将工具定义作为不信任输入

安装服务器不是最后一个信任决定。 在运行时，服务器会发送您的客户端的工具名称和描述，模型读取它们作为指令——安装时间审查的注入表面不覆盖。

<details class="mcp-en"><summary>英文对照</summary><p>Installing a server is not the last trust decision. At runtime, the server sends your client its tool names and descriptions, and the model reads them as instructions — an injection surface that install-time review does not cover.</p></details>

-在依赖服务器之前先读一下工具列表。 大多数客户端可以显示每个工具的描述， MCP Inspector 列出了服务器在环中未显示模型而暴露的每一个工具。 如果一个描述包含与工具的任务无关的指令，则删除服务器。

[MCP Inspector 入门](/mcp/zh/docs/2026-07-28/tools/inspector)

<details class="mcp-en"><summary>英文对照</summary><p>- Read the tool list before you rely on a server. Most clients can show each tool's description, and the MCP Inspector lists every tool a server exposes without a model in the loop. If a description contains instructions that have nothing to do with the tool's job, remove the server.</p></details>

- 更喜欢那些定点工具定义的客户端。 一些客户端在您第一次批准服务器时会记录工具定义，并在更改时再次询问。 协议并不要求这样，因此它是一个值得选择客户端的属性。

<details class="mcp-en"><summary>英文对照</summary><p>- Prefer clients that pin tool definitions. Some clients record tool definitions when you first approve a server and ask again when they change. The protocol does not require this, so it is a property worth choosing a client for.</p></details>

- 保持名册小。 因为所有配置的服务器都共享模型的上下文，所以每一个您添加的服务器都会扩展其它服务器所接触到的表面。

<details class="mcp-en"><summary>英文对照</summary><p>- Keep the roster small. Because all configured servers share the model's context, every server you add extends the surface the others are exposed to.</p></details>

如果不确定：安装几个服务器，则一次滑动其工具描述，并偏向一个在工具定义改变时重新提示的客户端。

<details class="mcp-en"><summary>英文对照</summary><p>If unsure: install a few servers, skim their tool descriptions once, and favor a client that re-prompts when a tool definition changes.</p></details>

## 在孤立的环境中运行服务器

过程隔离是本指南中单项最高杠杆的缓解。 它将"这个服务器可以读取我的SSH密钥"变成"这个服务器可以读取一个空目录"，它保护你，即使出处检查失败——立即抵御上面的所有威胁。

<details class="mcp-en"><summary>英文对照</summary><p>Process isolation is the single highest-leverage mitigation in this guide. It turns "this server can read my SSH keys" into "this server can read an empty directory", and it protects you even when provenance checks fail — against all the threats above at once.</p></details>

- 基线：在容器内运行第三方服务器(例如与Docker或Podman)，其容量不超过服务器需要的。 Stdio传输工程不变：客户与容器的臭味和臭味完全一样，与一个赤裸裸的过程交谈。

<details class="mcp-en"><summary>英文对照</summary><p>- Baseline: run third-party servers inside a container (for example with Docker or Podman) with no volume mounts beyond what the server needs. Stdio transport works unchanged: the client talks to the container's stdin and stdout exactly as it would to a bare process.</p></details>

- 替代：一种专门从事开发工作的轻量级虚拟机，或操作系统的流程沙箱设施。 有的 MCP - 聚焦运行时间和客户端集成会将服务器包装在容器中，为您服务;模式比工具更重要。

<details class="mcp-en"><summary>英文对照</summary><p>- Alternatives: a lightweight virtual machine dedicated to development work, or your operating system's process-sandboxing facilities. Some MCP-focused runtimes and client integrations will wrap servers in containers for you; the pattern matters more than the tool.</p></details>

容器不是不可穿透的边界，但它会移除默认访问您环境，您的文件和您的键链——这是常见攻击所依赖的。

<details class="mcp-en"><summary>英文对照</summary><p>A container is not an impenetrable boundary, but it removes the default access to your environment, your files, and your keychain — which is what the common attacks rely on.</p></details>

更进一步：使容器本身硬化——一个秒码配置限制系统可以调用它，一个Linux安全模块，如AppArmor或SELinux，限制它所能达到的东西，通常只能通过允许您的发行默认来达到。 除此之外，在微VM或单独的用户账户下运行服务器，并将隔离与下面的网络控制相结合，这样沙盒也就无法过滤它能看到的微小的东西。

<details class="mcp-en"><summary>英文对照</summary><p>Going further: harden the container itself — a seccomp profile limits the system calls it can make, and a Linux security module such as AppArmor or SELinux limits what it can reach, often by doing no more than enabling your distribution's defaults. Beyond that, run servers under a microVM or in a separate user account, and combine isolation with the network controls below so the sandbox also cannot exfiltrate what little it can see.</p></details>

如果不确定：运行容器中的每个第三方服务器，除了目录外，任何挂载都无。它注定要运行的目录。

<details class="mcp-en"><summary>英文对照</summary><p>If unsure: run every third-party server in a container with nothing mounted except the directory it is meant to work on.</p></details>

## 单独证书

一个本地启动的服务器可能继承它所发射的任何环境。 如果您的 shell 配置文件将云证书和 API 令牌输出到全球，您运行的每个服务器都可以读取全部的。

<details class="mcp-en"><summary>英文对照</summary><p>A locally launched server may inherit the environment of whatever launched it. If your shell profile exports cloud credentials and API tokens globally, every server you run can potentially read all of them.</p></details>

- 传每个服务器的秘密，不是全球 使用客户端配置文件中的每服务器环境配置，而不是导出您 shell 配置中的秘密，因此每个服务器只看到自己的证书。

<details class="mcp-en"><summary>英文对照</summary><p>- Pass secrets per server, not globally. Use the per-server environment configuration in your client's config file rather than exporting secrets in your shell profile, so each server sees only its own credentials.</p></details>

- 范围标志很窄。 每个服务器发出自己的令牌，其范围最小，可以工作(例如，一个精细的、只限一个寄存器的存取令牌，而不是你的全账户令牌)，所以漏漏被控制并可以撤销。

<details class="mcp-en"><summary>英文对照</summary><p>- Scope tokens narrowly. Issue each server its own token with the smallest scope that works (for example a fine-grained access token limited to one repository, not your account-wide token), so a leak is contained and revocable.</p></details>

- 保持长寿的秘密远离简洁的配置。 客户端配置文件是已知的，可以预测的磁盘位置。 优先使用您的操作系统的秘密存储器(如 macOS keychain, Windows 证书管理器，或 Linux 上的免费桌面特勤服务)，您的客户端支持引用它。

<details class="mcp-en"><summary>英文对照</summary><p>- Keep long-lived secrets out of plaintext config. Client configuration files are a known, predictable location on disk. Prefer your operating system's secret store (such as macOS Keychain, Windows Credential Manager, or the freedesktop Secret Service on Linux) where your client supports referencing it.</p></details>

- 记得文件数。 `~/.ssh` , `~/.aws` ，和类似的目录都是磁盘上的证书。 过程隔离(上)是实际上使它们无法到达服务器的功能。

<details class="mcp-en"><summary>英文对照</summary><p>- Remember files count too. &#96;~/.ssh&#96;, &#96;~/.aws&#96;, and similar directories are credentials on disk. Process isolation (above) is what actually keeps them out of a server's reach.</p></details>

更进一步：使用一个秘密管理者或经纪人在发射时签发的短寿命证书，而不是静态的代号，并且旋转服务器持有的任何文件，如果你决定删除该服务器的话。

<details class="mcp-en"><summary>英文对照</summary><p>Going further: use short-lived credentials issued at launch time by a secrets manager or broker instead of static tokens, and rotate anything a server held if you decide to remove that server.</p></details>

如果不确定：通过它的perserver配置给每个服务器自己的狭义范围代号，并且从不重复使用个人的宽镜代号跨服务器。

<details class="mcp-en"><summary>英文对照</summary><p>If unsure: give each server its own narrowly scoped token via its per-server config, and never reuse a personal broad-scope token across servers.</p></details>

## 限制文件系统访问

许多有用的服务器都合法需要文件访问。 问如何是多。

<details class="mcp-en"><summary>英文对照</summary><p>Many useful servers legitimately need file access. The question is how much.</p></details>

- 给最窄的根，它能起作用。 配置带有特定项目目录的文件系统导向服务器，通过服务器的配置或工具参数明确传递——永远不要使用你的家目录。

<details class="mcp-en"><summary>英文对照</summary><p>- Grant the narrowest root that works. Configure filesystem-oriented servers with a specific project directory, passed explicitly through the server's configuration or tool parameters — never your home directory.</p></details>

- 更喜欢只读。 如果服务器的工作是读取代码或文档，则挂载或授予目录只读。

<details class="mcp-en"><summary>英文对照</summary><p>- Prefer read-only. If the server's job is to read code or documents, mount or grant the directory read-only.</p></details>

- 怀疑广度 一个服务器要求一个宽的根目录来做一个狭义的工作，是过分的。 授予一个更窄的目录，或者选择另一个服务器。

<details class="mcp-en"><summary>英文对照</summary><p>- Be suspicious of breadth. A server that asks for a broad root directory to do a narrow job is overreaching. Grant a narrower directory, or pick a different server.</p></details>

**警告**

配置级允许列表是合作的边界：一个行为良好的服务器尊重它们，但协议中没有任何内容阻止恶意或有损的某个人阅读进程所能达到的任何内容。 把它们当作诚实服务器的护卫 执行来自上面的隔离层——一个沙盒或容器，其中允许的目录是唯一存在的文件系统。

<details class="mcp-en"><summary>英文对照</summary><p>Configuration-level allowlists are cooperative boundaries: a well-behaved server respects them, but nothing in the protocol stops a malicious or compromised one from reading whatever the process can reach. Treat them as guardrails for honest servers. Enforcement comes from the isolation layer above — a sandbox or container where the allowed directory is the only filesystem that exists.</p></details>

更进一步：将允许列表和隔离合并，因此服务器所能看到的唯一文件系统就是您选择的挂载。

<details class="mcp-en"><summary>英文对照</summary><p>Going further: combine allowlists with isolation, so the only filesystem the server can even see is the mount you chose.</p></details>

如果不确定：允许访问单个项目目录，只读。

<details class="mcp-en"><summary>英文对照</summary><p>If unsure: grant access to a single project directory, read-only.</p></details>

## 控制网络 Egress

潜逃需要一个出口。 本地程序通常可以不受限制地进入外部，从而将任何过度收集或损害变成数据损失。

<details class="mcp-en"><summary>英文对照</summary><p>Exfiltration needs an exit. A local process normally has unrestricted outbound access, which turns any overcollection or compromise into data loss.</p></details>

-知道服务器应该在哪说话吗? 一个将一个API包起来的服务器拥有一套短，可预测的目的地。 任何地方的交通都是值得调查的信号。

<details class="mcp-en"><summary>英文对照</summary><p>- Know where a server should be talking. A server that wraps one API has a short, predictable set of destinations. Traffic anywhere else is a signal worth investigating.</p></details>

- 拒绝网络，不需要任何。 服务器在本地文件或工具上运行，完全不需要网络——容器这个是一面旗( `--network=none` ).

<details class="mcp-en"><summary>英文对照</summary><p>- Deny network where none is needed. Servers that operate purely on local files or tools need no network at all — with containers this is one flag (&#96;--network=none&#96;).</p></details>

- 过滤剩下的东西 对于确实需要Egreat的服务器，一个出入口过滤防火墙或带有域允许列表的Egreat代理将它们限制在预期目的地，并记录其外的尝试。

<details class="mcp-en"><summary>英文对照</summary><p>- Filter what remains. For servers that do need egress, an outbound-filtering firewall or an egress proxy with a domain allowlist restricts them to their expected destinations and logs the attempts that fall outside it.</p></details>

**说明**

爱滋不是网络唯一关心的问题。 本地 MCP 管道在端口上听音——连接远程服务器的桥梁，开发工具，本地托管的HTTP服务器——可以被其他本地进程所达到，并通过您的浏览器，通过网站所达到。 约束到 127.0.0.1不是一个认证边界：这些组件需要真正的认证和源认证，在咨询着陆时需要及时更新。

<details class="mcp-en"><summary>英文对照</summary><p>Egress is not the only network concern. Local MCP plumbing that listens on a port — bridges to remote servers, development tools, locally hosted HTTP servers — is reachable by other local processes and, through your browser, by websites. Binding to 127.0.0.1 is not an authentication boundary: such components need real authentication and origin validation, and they need prompt updates when advisories land.</p></details>

进一步：通过代理给每个服务器自己的Egress许可列表，并提醒其以外的目的地——意外的Egress往往是第一个可观察到的表明本页面上有些东西出错的迹象。

<details class="mcp-en"><summary>英文对照</summary><p>Going further: give each server its own egress allowlist via a proxy, and alert on destinations outside it — unexpected egress is often the first observable sign that something on this page has gone wrong.</p></details>

如果不确定：运行没有网络接入的服务器，除非它们明显需要，并知道其他服务器预期会到达哪些目的地。

<details class="mcp-en"><summary>英文对照</summary><p>If unsure: run servers with no network access unless they demonstrably need it, and know which destinations the rest are expected to reach.</p></details>

## 管理整个组织的地方服务器

如果您是IT，安全，或平台管理员，上面的段落是您的组件，但您的问题不同：许多机器，许多用户，服务器安装时没有您的参与。 事实都决定了一切：

<details class="mcp-en"><summary>英文对照</summary><p>If you are an IT, security, or platform administrator, the sections above are your building blocks, but your problem is different: many machines, many users, servers installed without your involvement. Two facts shape everything:</p></details>

1. 本地 MCP 服务器是您的用户安装的普通软件。 协议不能在它不管理的机器上盘点、补丁或包含进程。 这是终点和软件治理——你现有的责任，有一个新的软件包类型。

<details class="mcp-en"><summary>英文对照</summary><p>1. Local MCP servers are ordinary software installed by your users. The protocol cannot inventory, patch, or contain processes on machines it does not manage. This is endpoint and software governance — your existing responsibility, with a new package type.</p></details>

2. 汝等先不得问。 假设用户安装服务器的方式与安装编辑器扩展的一样。

<details class="mcp-en"><summary>英文对照</summary><p>2. You will not be asked first. Assume users install servers the same way they install editor extensions.</p></details>

可行的起始姿态：

<details class="mcp-en"><summary>英文对照</summary><p>A workable starting posture:</p></details>

- 界定核定来源。 发布一个经审查的服务器(附封装版本)的简短授权列表，以及新服务器加入它必须达到的标准：可识别的发布者，可读源，出处元数据，一个SBOM. 使批准的路径比未批准的路径容易。

<details class="mcp-en"><summary>英文对照</summary><p>- Define approved sources. Publish a short allowlist of vetted servers (with pinned versions) and the criteria a new server must meet to join it: identifiable publisher, readable source, provenance metadata, an SBOM. Make the approved path easier than the unapproved one.</p></details>

- 设定一个默认的运行时间姿态。 决定和记录服务器如何在管理下的机器上运行——例如"第三方服务器在没有主线挂载的容器中运行"——而不是让每个用户主动单独操作。

<details class="mcp-en"><summary>英文对照</summary><p>- Set a default runtime posture. Decide and document how servers run on managed machines — for example, "third-party servers run in containers with no home-directory mounts" — rather than leaving isolation to each user's initiative.</p></details>

-在不需要当地进入的地方集中部署。 本指南顶端的问题应用了全机群：一个只包扎SaaS API的服务器不需要运行在每个笔记本电脑上。 中央管理的远程部署让你有一个实例补丁，审计，和控制而不是数百。

<details class="mcp-en"><summary>英文对照</summary><p>- Deploy centrally where local access is not required. The question from the top of this guide applies fleet-wide: a server that only wraps a SaaS API does not need to run on every laptop. A centrally managed remote deployment gives you one instance to patch, audit, and control instead of hundreds.</p></details>

- 不断的盘点 客户端配置文件在每一个平台上已知位置上都存在。 您的端点管理工具可以收集它们，给你一个现场回答 "谁运行什么，在哪个版本，从哪个来源".

<details class="mcp-en"><summary>英文对照</summary><p>- Inventory continuously. Client configuration files live in known locations on each platform. Your endpoint management tooling can collect them, giving you a live answer to "who is running what, at which version, from which source."</p></details>

- 保持审计线索。 在您工具支持它的地方，日志 MCP 在管理下的机器上的活动—— 哪个服务器，哪个工具，什么时候——这样事件审查可以重建一个损坏或覆盖过大的服务器实际所做的，而不是从其权限中猜测。

<details class="mcp-en"><summary>英文对照</summary><p>- Keep an audit trail. Where your tooling supports it, log MCP activity on managed machines — which server, which tool, when — so an incident review can reconstruct what a compromised or overreaching server actually did instead of guessing from its permissions.</p></details>

- 舰队事件计划 当一个被广泛使用的本地服务器(或其中的SDK)发现其脆弱时，你需要：找到每一个实例(上面的目录)，在回复时屏蔽它在代理或防火墙上的进退，旋转每一个传递给它的证书，并通过你批准的频道推出固定的，被封存的版本。 由SBOMS来回答“我们中哪些机器运行着以SDK版本为基础的东西”,

<details class="mcp-en"><summary>英文对照</summary><p>- Plan for the fleet incident. When a widely used local server (or the SDK inside it) turns out to be vulnerable, you need to: find every instance (the inventory above), block its egress at the proxy or firewall while you respond, rotate every credential those configs passed to it, and push the fixed, pinned version through your approved channel. SBOMs are what let you answer "which of our machines run something built on the affected SDK version" in minutes instead of days.</p></details>

- 注意你的监管环境 软件供应链监管(例如欧盟网络复原力法)越来越期望这些做法——SBOMS，更新流程，以及脆弱性处理——准确无误，因此上述工作往往双重职责。

<details class="mcp-en"><summary>英文对照</summary><p>- Mind your regulatory context. Software supply chain regulation (for example the EU Cyber Resilience Act) increasingly expects exactly these practices — SBOMs, update processes, and vulnerability handling — so the work above often does double duty.</p></details>

如果不确定：首先要清点整个机队的客户端配置，加上一个批准服务器的简短许可清单，然后将外部的一切都当作任何未经批准软件一样对待。

<details class="mcp-en"><summary>英文对照</summary><p>If unsure: start with an inventory of client configurations across your fleet plus a short allowlist of approved servers, and treat everything outside both as you would any unapproved software.</p></details>

## 核对清单

给自己的机器：

<details class="mcp-en"><summary>英文对照</summary><p>For your own machine:</p></details>

-我知道每个服务器在我的客户端的配置，我删除了那些我不使用。

<details class="mcp-en"><summary>英文对照</summary><p>- I know every server in my client's configuration, and I removed the ones I don't use.</p></details>

- 服务器不需要我的机器远程运行，而不是作为本地程序。

<details class="mcp-en"><summary>英文对照</summary><p>- Servers that need nothing from my machine run remotely, not as a local process.</p></details>

-每个服务器都来自一个可识别的出版商，它的版本被固定。

<details class="mcp-en"><summary>英文对照</summary><p>- Each server came from an identifiable publisher, and its version is pinned.</p></details>

- 第三方服务器进行隔离(容器、沙盒或VM)，而不是作为裸露的流程。

<details class="mcp-en"><summary>英文对照</summary><p>- Third-party servers run isolated (container, sandbox, or VM), not as bare processes.</p></details>

-每个服务器都只能通过每个服务器配置获得自己的范围狭小的证书——任何从我的壳中继承下来的，任何再利用的。

<details class="mcp-en"><summary>英文对照</summary><p>- Each server gets only its own narrowly scoped credentials via per-server config — nothing inherited from my shell, nothing reused.</p></details>

-文件系统访问仅限于特定目录，尽可能只读。

<details class="mcp-en"><summary>英文对照</summary><p>- Filesystem access is limited to specific directories, read-only where possible.</p></details>

-没有网络的服务器需要运行Egress的功能，其余的服务器有已知的目的地清单。

<details class="mcp-en"><summary>英文对照</summary><p>- Servers without a network need run with egress disabled; the rest have a known list of destinations.</p></details>

-我略微了每个服务器的工具描述，我的客户端在工具定义改变时会重新出现。

<details class="mcp-en"><summary>英文对照</summary><p>- I have skimmed each server's tool descriptions, and my client re-prompts when a tool definition changes.</p></details>

舰队：

<details class="mcp-en"><summary>英文对照</summary><p>For a fleet:</p></details>

-我们保存一份已核准的服务器许可清单，并附有公布的接受标准。

<details class="mcp-en"><summary>英文对照</summary><p>- We maintain an allowlist of approved servers with published acceptance criteria.</p></details>

-我们不断盘点 MCP 管理机器上的客户配置。

<details class="mcp-en"><summary>英文对照</summary><p>- We continuously inventory MCP client configurations on managed machines.</p></details>

-我们有一个文件记录的本地服务器的默认隔离状态。

<details class="mcp-en"><summary>英文对照</summary><p>- We have a documented default isolation posture for local servers.</p></details>

-我们保留管理机器上 MCP 项活动的审计记录。

<details class="mcp-en"><summary>英文对照</summary><p>- We keep audit logs of MCP activity on managed machines.</p></details>

我们可以封锁一个特定的服务器的入侵并在整个舰队中旋转其证书

<details class="mcp-en"><summary>英文对照</summary><p>- We can block a specific server's egress and rotate its credentials across the fleet.</p></details>

## 下一步

#### 安全最佳实践

[安全最佳实践](/mcp/zh/docs/2026-07-28/tutorials/security/security_best_practices)

协议威胁模式：混淆副手信号传递和州立手柄劫持

<details class="mcp-en"><summary>英文对照</summary><p>The protocol threat model: confused deputy, token passthrough, and state handle hijacking</p></details>

#### 授权

[理解 MCP 授权](/mcp/zh/docs/2026-07-28/tutorials/security/authorization)

OAuth -基于远程授权的操作 MCP 服务器

<details class="mcp-en"><summary>英文对照</summary><p>How OAuth-based authorization works for remote MCP servers</p></details>

#### SEP-1024

[SEP-1024 · 本地服务器安装的客户端安全要求](/mcp/zh/sep-1024)

本地服务器安装同意的客户端安全要求

<details class="mcp-en"><summary>英文对照</summary><p>Client security requirements for local server installation consent</p></details>

#### 连接到本地服务器

[连接本地 MCP 服务器](/mcp/zh/docs/2026-07-28/develop/connect-local-servers)

在您的客户端中设置本地服务器——此指南所保障的工作流程

<details class="mcp-en"><summary>英文对照</summary><p>Set up local servers in your client — the workflow this guide secures</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
