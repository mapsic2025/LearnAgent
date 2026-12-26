---
title: "沙箱中的智能体"
editLink: false
prev: false
next: false
outline: 2
---

# 沙箱中的智能体

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/deployment/sandboxed-agents.mdx) · [中文站对照](https://fastmcp.cn/deployment/sandboxed-agents)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>Expose MCP 工具给隔离的特工，而不给沙盒长寿的证书。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Expose MCP tools to isolated agents without giving the sandbox long-lived credentials.</p></details>

<p v-pre>本指南用于部署一个代理在孤立的容器，子进程，或远程工作进程内运行，并且仍然需要 MCP 访问的部署。 在那个场景中，沙盒本身成为你信任的一部分。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This guide is for deployments where an agent runs inside an isolated container, subprocess, or remote worker and still needs MCP access. In that setup, the sandbox itself becomes part of your trust boundary.</p></details>

<p v-pre>核心建议很简单：使用 FastMCP 作为能力界限。 运行远程 FastMCP 服务器，以短生命周期的测距合格证认证沙盒，并保留服务器一侧的特权合格证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The core recommendation is simple: use FastMCP as the capability boundary. Run a remote FastMCP server, authenticate the sandbox with short-lived scoped credentials, and keep privileged credentials on the server side.</p></details>

## 何时使用此模式

<p v-pre>用于下列情况时，此模式是有用的：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This pattern is useful when:</p></details>

<p v-pre>-你的代理人在电流容器或子程序中运行</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- your agent runs in an ephemeral container or subprocess</p></details>

<p v-pre>-你不想要长寿的证书里面的沙盒</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- you do not want long-lived credentials inside that sandbox</p></details>

<p v-pre>-你需要每个月运行，每个租户，或每个工作范围</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- you need per-run, per-tenant, or per-job scoping</p></details>

<p v-pre>- 沙盒必须间接调用内部API，数据库，或上游 MCP 服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- the sandbox must call internal APIs, databases, or upstream MCP servers indirectly</p></details>

<p v-pre>如果您正在构建本地桌面集成，STIO 和正常本地配置可能就足够了。 这个指南用于沙盒被隔离到足够深的地方，以至于秘密的分布，证书的生命周期，和特权界限成为设计的一部分。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you are building a local desktop integration, STDIO and normal local configuration may be enough. This guide is for cases where the sandbox is isolated enough that secret distribution, credential lifetimes, and privilege boundaries become part of the design.</p></details>

## 沙箱部署中的变化

<p v-pre>一个桌面 MCP 客户端通常运行在开发者的机器上，并发射本地服务器，配置开发者控制。 沙盒式的代理是不同的：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A desktop MCP client usually runs on a developer's machine and launches local servers with configuration the developer controls. A sandboxed agent is different:</p></details>

<p v-pre>- 经常在电流容器或子工艺中运行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- It often runs in an ephemeral container or subprocess.</p></details>

<p v-pre>- 事后可以检查其文件系统。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Its filesystem may be inspected after the fact.</p></details>

<p v-pre>-它的环境变量可能比你想象的要大。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Its environment variables may be broader than you intend.</p></details>

<p v-pre>-你可以同时推出许多沙盒不同的用户，租户，或工作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- You may launch many sandboxes concurrently for different users, tenants, or jobs.</p></details>

<p v-pre>这意味着当地可接受的便利模式在沙箱中变得危险。 直接将一个 GitHub 的符号，数据库密码，或云卡直接传入沙盒，造成了一个不需要有的秘密分发问题。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>That means convenience patterns that are acceptable locally become risky in sandboxes. Passing a GitHub token, database password, or cloud credentials directly into the sandbox creates a secret distribution problem you do not need to have.</p></details>

<p v-pre>更安全的方法是使您的 FastMCP 服务器成为唯一具有特权访问的组件，让沙盒将其调用 MCP .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The safer approach is to make your FastMCP server the only component with privileged access and let the sandbox call it over MCP.</p></details>

## 建议的建筑

<p v-pre>默认使用此形状：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use this shape by default:</p></details>

`mermaid`

<pre v-pre><code>flowchart LR&#10;    A["Sandboxed agent"] --&gt;|"short-lived token"| B["FastMCP server"]&#10;    B --&gt; C["internal APIs"]&#10;    B --&gt; D["databases"]&#10;    B --&gt; E["other MCP servers"]</code></pre>

<p v-pre>沙盒会得到：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The sandbox gets:</p></details>

<p v-pre>- MCP 服务器 URL</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- the MCP server URL</p></details>

<p v-pre>- 用于其工作、租户或经营的短期象征性物品</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- a short-lived token scoped to its job, tenant, or run</p></details>

<p v-pre>-没有长期存在的上游证书</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- no long-lived upstream credentials</p></details>

<p v-pre>FastMCP 服务器执行特权工作：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The FastMCP server does the privileged work:</p></details>

<p v-pre>- 验证沙盒的代币</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- verifies the sandbox token</p></details>

<p v-pre>- 授权从象征性索赔、范围或其他服务器侧政策提出的请求</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- authorizes the request from token claims, scopes, or other server-side policy</p></details>

<p v-pre>- 只能揭露沙盒应该看到的工具</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- exposes only the tools that sandbox should see</p></details>

<p v-pre>- 代表沙盒与内部API、数据库或上游 MCP 服务器交谈</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- talks to internal APIs, databases, or upstream MCP servers on the sandbox's behalf</p></details>

<p v-pre>关键设计规则很简单：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The key design rule is simple:</p></details>

**提示**

<p v-pre>提供沙盒的能力，而不是证书。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Give the sandbox capabilities, not credentials.</p></details>

<p v-pre>随着边界的建立，接下来的问题是沙盒是如何连接的，服务器如何验证和授权它，以及你如何设计沙盒可以调用的工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>With that boundary in place, the next questions are how the sandbox connects, how the server verifies and authorizes it, and how you design the tools the sandbox is allowed to call.</p></details>

## 沙箱代理首选 HTTP

<p v-pre>对于沙盒，更喜欢远程的HTTP服务器，而不是本地的STIO服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For sandboxes, prefer a remote HTTP server over a local STDIO server.</p></details>

<p v-pre>STIO对于本地开发来说仍然非常出色，但是远程的HTTP服务器通常对沙盒代理来说是更好的生产边界，因为：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>STDIO is still excellent for local development, but a remote HTTP server is usually the better production boundary for sandboxed agents because:</p></details>

<p v-pre>- 认证是明确的</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- authentication is explicit</p></details>

<p v-pre>- 服务器的生命周期独立于沙盒的生命周期</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- the server lifecycle is independent from the sandbox lifecycle</p></details>

<p v-pre>- 服务器上的秘密</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- secrets stay on the server</p></details>

<p v-pre>- 一次部署可以安全地为许多沙盒服务</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- one deployment can safely serve many sandboxes</p></details>

<p v-pre>- 审计和撤销发生在一个地方</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- auditing and revocation happen in one place</p></details>

<p v-pre>这意味着沙盒应该作为客户端连接：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This means the sandbox should connect as a client:</p></details>

`python`

<pre v-pre><code>from fastmcp import Client&#10;from fastmcp.client.auth import BearerAuth&#10;&#10;client = Client(&#10;    "https://sandbox-tools.example.com/mcp",&#10;    auth=BearerAuth("short-lived-sandbox-token"),&#10;)</code></pre>

<p v-pre>FastMCP 服务器应该远程运行：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>And your FastMCP server should run remotely:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("Sandbox Tools")&#10;&#10;if __name__ == "__main__":&#10;    mcp.run(transport="http", host="0.0.0.0", port=8000)</code></pre>

<p v-pre>关于生产传输装置，见HTTP部署。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For production transport setup, see HTTP Deployment.</p></details>

[HTTP 部署](/mcp/fastmcp/deployment/http)

## 使用短寿，范围化的证书

<p v-pre>对于沙盒剂，通常更清洁的是，为沙盒会话签发证书，而不是将长寿的上游证书直接放在容器内。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For sandboxed agents, it is usually cleaner to issue credentials for the sandbox session than to place long-lived upstream credentials directly inside the container.</p></details>

<p v-pre>在实践中，这通常意味着为每个沙盒，跑步，或租户发放一个短生命周期的无记名代号，并在你的 FastMCP 服务器上以一个符号验证器验证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In practice, that usually means issuing a short-lived bearer token for each sandbox, run, or tenant and validating it on your FastMCP server with a token verifier.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth.providers.jwt import JWTVerifier&#10;&#10;auth = JWTVerifier(&#10;    jwks_uri="https://auth.example.com/.well-known/jwks.json",&#10;    issuer="https://auth.example.com",&#10;    audience="sandbox-mcp",&#10;)&#10;&#10;mcp = FastMCP("Sandbox Tools", auth=auth)</code></pre>

<p v-pre>信物应当标明沙盒的瞄准镜。 视您所使用系统而定，它可能代表工作、租户、跑步或用户授权的会话。 有用的索赔往往包括：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The token should identify the sandbox's scope. Depending on your system, it may represent a job, a tenant, a run, or a user-authorized session. Useful claims often include:</p></details>

<p v-pre>- 沙盒或运行ID</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- sandbox or run id</p></details>

<p v-pre>- 租户或安置户</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- tenant or installation id</p></details>

<p v-pre>- 用户或行为者的代号(如果适用)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- user or actor id when applicable</p></details>

<p v-pre>- 过期</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- expiration</p></details>

<p v-pre>-可选能力范围</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- optional capability scopes</p></details>

<p v-pre>避免在许多沙盒上出现共享的静态符号。 如果一个沙盒的标志泄露，你希望爆炸半径小，生命周期短。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Avoid shared static tokens across many sandboxes. If one sandbox token leaks, you want the blast radius to be small and the lifetime to be short.</p></details>

<p v-pre>托肯核查只是边界的一半。 授权仍然属于 FastMCP 服务器：使用范围，要求，中间软件，或自定义认证检查，以决定沙盒可以实际访问哪些工具和资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Token verification is only one half of the boundary. Authorization still belongs on the FastMCP server: use scopes, claims, middleware, or custom auth checks to decide which tools and resources that sandbox can actually access.</p></details>

<p v-pre>例如，您可以在全球范围内验证器号，并且仍然需要在具体工具上缩小范围：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For example, you can verify the token globally and still require a narrower scope on a specific tool:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.auth import require_scopes&#10;from fastmcp.server.auth.providers.jwt import JWTVerifier&#10;&#10;auth = JWTVerifier(&#10;    jwks_uri="https://auth.example.com/.well-known/jwks.json",&#10;    issuer="https://auth.example.com",&#10;    audience="sandbox-mcp",&#10;)&#10;&#10;mcp = FastMCP("Sandbox Tools", auth=auth)&#10;&#10;@mcp.tool(auth=require_scopes("write:summary"))&#10;def write_summary(content: str) -&gt; str:&#10;    return f"Stored summary with {len(content)} characters"</code></pre>

<p v-pre>关于验证模式，请参见Token 校验。 关于政策执行，见授权。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For validation patterns, see Token Verification. For policy enforcement, see Authorization.</p></details>

[验证令牌](/mcp/fastmcp/servers/auth/token-verification) · [授权](/mcp/fastmcp/servers/authorization)

## 公开能力，不原始访问

<p v-pre>沙盒不需要：沙盒，沙盒</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The sandbox should not need:</p></details>

<p v-pre>- GitHub 应用私钥</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- GitHub app private keys</p></details>

<p v-pre>- 数据库密码</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- database passwords</p></details>

<p v-pre>- 上游 OAuth 客户秘密</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- upstream OAuth client secrets</p></details>

<p v-pre>- 云提供商证书</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- cloud provider credentials</p></details>

<p v-pre>相反，揭露 MCP 在服务器方面执行特权工作的工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Instead, expose MCP tools that perform privileged work on the server side.</p></details>

<p v-pre>沙盒的好工具往往是这样的：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Good sandbox-facing tools tend to look like this:</p></details>

<p v-pre>- <code>get_recent_updates</code></p>

<p v-pre>- <code>write_summary</code></p>

<p v-pre>- <code>fetch_repo_context</code></p>

<p v-pre>- <code>publish_review_comment</code></p>

<p v-pre>这些工具描述了沙盒所需要的能力，而不是执行所需的低级认证行动。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>These tools describe the capability the sandbox needs, not the low-level credentialed action required to perform it.</p></details>

<p v-pre>这种区别很重要。 类似 <code>write_summary</code> 的工具让服务器决定在哪里以及如何坚持摘要。 类似 <code>run_sql</code> 或 <code>call_internal_api</code> 的工具将特权和政策推向沙盒，在那里他们更难控制。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>That distinction matters. A tool like <code>write_summary</code> lets the server decide where and how to persist the summary. A tool like <code>run_sql</code> or <code>call_internal_api</code> pushes privilege and policy into the sandbox where they are much harder to control.</p></details>

<p v-pre>沙盒代理商在那些工具狭窄且结构化时表现最好：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Sandboxed agents behave best when those tools are narrow and structured:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("Sandbox Tools")&#10;&#10;@mcp.tool&#10;def write_summary(content: str) -&gt; str:&#10;    """Store the final summary for the current run."""&#10;    return f"Stored summary with {len(content)} characters"&#10;&#10;@mcp.tool&#10;def publish_review_comment(pr_number: int, body: str) -&gt; str:&#10;    """Queue a review comment for a specific pull request."""&#10;    return f"Queued comment for PR #{pr_number}"</code></pre>

<p v-pre>审计这些工具较容易，核准也较容易，而且比广泛全面的工具(如： <code>mutate_state(kind: str, payload: dict)</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>These are easier to audit, easier to authorize, and easier for agents to use reliably than a broad catch-all tool like <code>mutate_state(kind: str, payload: dict)</code>.</p></details>

<p v-pre>窄工具也让你表达每个工具的不同政策，而不是创建一个大型特权的逃生舱门。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Narrow tools also let you express different policies per tool instead of creating one large privileged escape hatch.</p></details>

## 当上游系统更加谨慎时使用代理服务器

<p v-pre>如果沙盒需要访问其他 MCP 服务器或内部系统，就把 FastMCP 放在它们前面，而不是将秘密转发到沙盒中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If the sandbox needs access to other MCP servers or internal systems, put FastMCP in front of them instead of forwarding secrets into the sandbox.</p></details>

<p v-pre>代理在这里变得有用。  FastMCP  竟靡  礛р倒倒 Τ </p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is where proxying becomes useful. Your public-facing FastMCP server can authenticate the sandbox, then forward allowed capabilities to upstream systems with stronger credentials.</p></details>

<p v-pre>典型例子：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Typical examples:</p></details>

<p v-pre>-一个沙盒安全 MCP 内部 MCP 服务器前的网关</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- a sandbox-safe MCP gateway in front of internal MCP servers</p></details>

<p v-pre>- FastMCP 内部HTTP API前的一层</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- a FastMCP layer in front of internal HTTP APIs</p></details>

<p v-pre>- 工作范围服务器，为 Git 供应商、 发行跟踪器或存储系统前置</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- a job-scoped server that fronts a Git provider, issue tracker, or storage system</p></details>

<p v-pre>如果上游系统本身是 MCP 服务器， FastMCP 的代理支持是自然的适合。 见 MCP 代理。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If the upstream system is itself an MCP server, FastMCP's proxy support is a natural fit. See MCP Proxy.</p></details>

[MCP 代理提供方](/mcp/fastmcp/servers/providers/proxy)

## 用于 Sandbox 客户端的mcp.json 客户端

<p v-pre>如果您的沙盒代理被配置通过 <code>mcp.json</code> ，请将配置最小化。 指向远程 FastMCP 服务器，并仅通过沙盒实际需要的值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your sandboxed agent is configured through <code>mcp.json</code>, keep that configuration minimal. Point it at the remote FastMCP server and pass only the values the sandbox actually needs.</p></details>

`json`

<pre v-pre><code>{&#10;  "mcpServers": {&#10;    "sandbox-tools": {&#10;      "url": "https://sandbox-tools.example.com/mcp",&#10;      "transport": "http"&#10;    }&#10;  }&#10;}</code></pre>

<p v-pre>在许多系统中，认证是由发射装置或环境注入的，而不是在 <code>mcp.json</code> 中硬码。 通常这是正确的交换沙盒。 避免将长寿证书直接烘制成生成的配置文件，避免将 <code>mcp.json</code> 作为秘密材料应该居住的地方。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In many systems, authentication is injected by the launcher or environment rather than hardcoded in <code>mcp.json</code>. That is usually the right tradeoff for sandboxes. Avoid baking long-lived credentials directly into generated config files, and avoid treating <code>mcp.json</code> as the place where secret material should live.</p></details>

<p v-pre>这部分只需要做这些：告诉沙盒服务器的住址。 保持授权和秘密处理别处。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>That is all this section needs to do: tell the sandbox where the server lives. Keep auth and secret handling elsewhere.</p></details>

<p v-pre>配置细节见 MCP .json.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For configuration details, see MCP.json.</p></details>

[MCP JSON Configuration 集成](/mcp/fastmcp/integrations/mcp-json-configuration)

## 常见错误

<p v-pre>同样的少数错误在沙盒部署中反复出现：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The same few mistakes show up again and again in sandboxed deployments:</p></details>

<p v-pre>- 将长寿的API键直接传递到沙盒中</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- passing long-lived API keys directly into the sandbox</p></details>

<p v-pre>- 将沙盒中的帮助脚本作为安全边界</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- treating helper scripts in the sandbox as a security boundary</p></details>

<p v-pre>- 揭露广泛的变异工具，而不是狭隘的能力</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- exposing broad mutation tools instead of narrow capabilities</p></details>

<p v-pre>-每件沙盒都使用一个共享的代号</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- using one shared token for every sandbox</p></details>

<p v-pre>- 依靠科技创新组织继承来进行生产配置</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- relying on STDIO inheritance for configuration in production</p></details>

<p v-pre>起初每个都可行。 一旦你拥有多个租户，多个工作，或者发生需要迅速取消准入的事件，每个租户都会变得痛苦。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each of these works at first. Each becomes painful once you have multiple tenants, multiple jobs, or an incident that requires revoking access quickly.</p></details>

## 生产核对清单

<p v-pre>在运送沙盒-发光器 FastMCP 服务器前，请检查这些：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Before shipping a sandbox-facing FastMCP server, check these:</p></details>

<p v-pre>- 沙盒连接HTTP，没有特权的本地证书。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The sandbox connects over HTTP, not with privileged local credentials.</p></details>

<p v-pre>- 托肯人生命周期短，而且被限制在跑步、租户或工作上。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Tokens are short-lived and scoped to a run, tenant, or job.</p></details>

<p v-pre>- 说 FastMCP 服务器在每次请求中都验证器号。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The FastMCP server verifies tokens on every request.</p></details>

<p v-pre>- 服务器那边有很长的生机</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Long-lived secrets stay on the server side.</p></details>

<p v-pre>- 工具狭窄、明确和结构化。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Tools are narrow, explicit, and structured.</p></details>

<p v-pre>- 上游特权系统坐落在 FastMCP 服务器或代理机后。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Upstream privileged systems sit behind the FastMCP server or proxy.</p></details>

<p v-pre>- 撤销和审计在服务器边界，而不是沙盒内。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Revocation and audit live at the server boundary, not inside the sandbox.</p></details>

<p v-pre>如果采用这些默认，沙盒支持就不再是一个特殊的情况，而成为正常的部署模式：孤立的工作进程与受限制的 FastMCP 表面交谈，服务器集中处理特权部分。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you adopt those defaults, sandbox support stops being a special case and becomes a normal deployment pattern: isolated workers talk to a constrained FastMCP surface, and the server handles the privileged parts centrally.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
