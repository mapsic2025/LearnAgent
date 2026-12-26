---
title: "4.2.11 变更日志"
editLink: false
prev: false
next: false
outline: 2
---

# 4.2.11 变更日志

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/changelog.mdx) · [中文站对照](https://fastmcp.cn/changelog)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>本页只保留 FastMCP 4.2.11 的发布记录。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Release notes for every FastMCP version, with the changes, fixes, and contributors in each release.</p></details>

<p v-pre>v4.2.11：身份识别修复</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>v4.2.11: Mistaken Identity</p></details>

[v4.2.11: Mistaken Identity](https://github.com/PrefectHQ/fastmcp/releases/tag/v4.2.11)

<p v-pre>本次发布修复了客户端、后台任务、OAuth 服务器、资源模板和响应缓存中的安全问题。将工具作为任务运行时，请同步升级 <code>fastmcp-tasks</code> 和 <code>fastmcp</code>。仍在使用 3.x 的用户应升级到 3.4.17。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This release ships security fixes for the client, background tasks, OAuth servers, resource templates and response caching. Upgrade <code>fastmcp-tasks</code> along with <code>fastmcp</code> if you run tools as tasks. FastMCP 3.x users should upgrade to 3.4.17.</p></details>

<p v-pre>挂载服务器上的后台任务现在与直接调用使用相同的中间件、工具版本和名称查找流程。有两种情况仅支持直接调用。其一是挂载的中间件改写转换后工具的参数或切换版本，其二是调用命中多个同名工具中排在首位以外的工具。挂载时可用 <code>namespace</code> 区分名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Background tasks on mounted servers now go through the same middleware, tool version and name lookup as a direct call. Two setups are refused as tasks and still work as direct calls: mounted middleware that rewrites a transformed tool's arguments or switches its version, and a call that resolves to a tool other than the first of several sharing a name. Mount with a <code>namespace</code> to keep names apart.</p></details>

<p v-pre>没有主体标识的令牌不再让同一 OAuth 客户端下的不同用户共享状态。会话和任务绑定到具体令牌，换令牌即开启新会话。带 <code>sub</code> 的令牌不受影响。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tokens without a subject no longer share anything between users of one OAuth client. Their sessions and tasks belong to that exact token, so a client that gets a new token starts a new session. Tokens that carry <code>sub</code> are unaffected.</p></details>

<p v-pre><code>/token</code>、<code>/authorize</code>、<code>/register</code> 和 <code>/consent</code> 对超过 4 MiB 的请求体返回 413。客户端只向签发服务器刷新已存令牌，重启后无法发现该服务器时会重新登录。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OAuth. FastMCP's <code>/token</code>, <code>/authorize</code>, <code>/register</code> and <code>/consent</code> routes answer request bodies over 4 MiB with 413. The client refreshes a stored token only at the server that issued it, and starts a new login when it can't discover that server after a restart.</p></details>

<p v-pre><code>ResponseCachingMiddleware</code> 返回缓存前重新查询组件，禁用和隐藏操作立即生效。代理拒绝路径段含 <code>.</code> 或 <code>..</code> 的资源 URI。重复使用同一通配符名的模板（如 <code>x://&#123;a*&#125;/&#123;b*&#125;/&#123;a*&#125;</code>）不再匹配长度超过几百字符的 URI。生成式界面代码每次调用在独立沙箱运行，60 秒后停止。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>ResponseCachingMiddleware</code> looks a component up again before serving its cached result, so disabling or hiding it takes effect immediately. A proxy refuses resource URIs with <code>.</code> or <code>..</code> path segments. A template that uses one wildcard name twice, like <code>x://&#123;a*&#125;/&#123;b*&#125;/&#123;a*&#125;</code>, no longer matches URIs longer than a few hundred characters. Generative UI code runs in its own sandbox for each call and stops after 60 seconds.</p></details>

<p v-pre><code>mcp</code> 可选依赖要求 <code>truststore</code> 至少为 0.10.5。<code>fastmcp-tasks</code> 要求 <code>pydocket</code> 至少为 0.34.0，避免列表或字典默认值导致工作进程停止。OpenAPI 工具将 <code>text/plain</code> 按文本返回，即使内容看起来像数字或布尔值。代码模式下工具向客户端请求输入会报错。<code>fastmcp-events</code> 新增 <code>RemoteEventLog</code>，可通过 HTTP 跨服务器共享事件。运行事件源的自定义日志必须继承 <code>SourceLog</code>。<code>OAuthProxy</code> 实验性支持工作负载授权，使无人值守的智能体能以自身身份调用服务。4.2.11a1 中的代理会话改动未包含在这次发布中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>mcp</code> extra now requires <code>truststore</code> 0.10.5 or newer, and <code>fastmcp-tasks</code> requires <code>pydocket</code> 0.34.0 or newer, so a list or dict default can't stop the worker. OpenAPI tools return <code>text/plain</code> responses as text even when they look like numbers or booleans, and code mode raises an error when a tool asks the client for input. <code>fastmcp-events</code> adds <code>RemoteEventLog</code> for sharing events between servers over HTTP; a custom event log that runs sources must now subclass <code>SourceLog</code>. <code>OAuthProxy</code> can accept workload authorization grants, an experimental way for an unattended agent to call a server as itself. The proxy session change in 4.2.11a1 is not part of this release.</p></details>

<p v-pre>感谢 30 位贡献者，其中 21 位是首次贡献。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Thanks to our 30 contributors, including 21 first-time contributors.</p></details>

### 增强 ++++

<p v-pre>* Exempt urllib3 from the dependency cooldown and lock 2.8.1 by @zzstoatzz in #7512</p>

[@zzstoatzz](https://github.com/zzstoatzz) · [#7512](https://github.com/PrefectHQ/fastmcp/pull/7512)

<p v-pre>由@zzstoatzz在#7449中显示，</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Show one current triage review per PR by @zzstoatzz in #7449</p></details>

[@zzstoatzz](https://github.com/zzstoatzz) · [#7449](https://github.com/PrefectHQ/fastmcp/pull/7449)

<p v-pre>* 接受由@zzstoatzz在#7517中代理的工作量授权 OAuth</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Accept workload authorization grants on the OAuth proxy by @zzstoatzz in #7517</p></details>

[@zzstoatzz](https://github.com/zzstoatzz) · [#7517](https://github.com/PrefectHQ/fastmcp/pull/7517)

<p v-pre>显示 SDK 兼容性为单元格网格由@zzstoatzz 于# 7557</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Show SDK conformance as a grid of cells by @zzstoatzz in #7557</p></details>

[@zzstoatzz](https://github.com/zzstoatzz) · [#7557](https://github.com/PrefectHQ/fastmcp/pull/7557)

<p v-pre>* 支持 MCP 事件扩展 TypeScript 由@jakekaplan在#7574中提供</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Support the MCP Events extension in the TypeScript client by @jakekaplan in #7574</p></details>

[@jakekaplan](https://github.com/jakekaplan) · [#7574](https://github.com/PrefectHQ/fastmcp/pull/7574)

<p v-pre>由@jakekaplan在#7576中发布</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Release fastmcp-ts 1.20.0 by @jakekaplan in #7576</p></details>

[@jakekaplan](https://github.com/jakekaplan) · [#7576](https://github.com/PrefectHQ/fastmcp/pull/7576)

<p v-pre>* 添加远程EventLog，分享HTTP上发布的事件，由@jakekaplan在# 7546</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Add RemoteEventLog for sharing emitted events over HTTP by @jakekaplan in #7546</p></details>

[@jakekaplan](https://github.com/jakekaplan) · [#7546](https://github.com/PrefectHQ/fastmcp/pull/7546)

<p v-pre>* 限制请求体 OAuth 由@zzstoatzz,@visexstack,@frostyhand，和#7615的@gmyuval所组成的网络网络。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Limit request bodies on every OAuth route by @zzstoatzz, @visionxstack, @frostyhand, and @gmyuval in #7615</p></details>

[@zzstoatzz](https://github.com/zzstoatzz) · [@visionxstack](https://github.com/visionxstack) · [@frostyhand](https://github.com/frostyhand) · [@gmyuval](https://github.com/gmyuval) · [#7615](https://github.com/PrefectHQ/fastmcp/pull/7615)

<p v-pre>* 匹配线性时间的资源模板，并筛选URI的代理服务器，由@zzstoatzz,@visexstack,@alpaylan，和#7616中的@rishid转发</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Match resource templates in linear time and screen the URI a proxy forwards by @zzstoatzz, @visionxstack, @alpaylan, and @rishid in #7616</p></details>

[@zzstoatzz](https://github.com/zzstoatzz) · [@visionxstack](https://github.com/visionxstack) · [@alpaylan](https://github.com/alpaylan) · [@rishid](https://github.com/rishid) · [#7616](https://github.com/PrefectHQ/fastmcp/pull/7616)

### 修补 QQ

<p v-pre>@tstoatzz在#7439中将内检机构与核查人的最后期限绑定在了一起</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* ts: bound the introspection body read with the verifier's deadline by @zzstoatzz in #7439</p></details>

[@zzstoatzz](https://github.com/zzstoatzz) · [#7439](https://github.com/PrefectHQ/fastmcp/pull/7439)

<p v-pre>由@zzstoatzz在#7441中发布</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Release fastmcp-ts 1.19.1 by @zzstoatzz in #7441</p></details>

[@zzstoatzz](https://github.com/zzstoatzz) · [#7441](https://github.com/PrefectHQ/fastmcp/pull/7441)

<p v-pre>* 硬性类型列表 CLI 值，如# 7387 中的@ 1SS28 等值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Coerce type-list CLI values like the equivalent anyOf by @1SS28 in #7387</p></details>

[@1SS28](https://github.com/1SS28) · [#7387](https://github.com/PrefectHQ/fastmcp/pull/7387)

<p v-pre>”不要将空 OpenAPI 响应体作为blob 由@DavitGamtenadze 于#7488</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Do not return an empty OpenAPI response body as a blob by @DavitGamtenadze in #7488</p></details>

[@DavitGamtenadze](https://github.com/DavitGamtenadze) · [#7488](https://github.com/PrefectHQ/fastmcp/pull/7488)

<p v-pre>* 需要信托0.10.5或更新，</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Require truststore 0.10.5 or newer with the mcp extra by @zzstoatzz in #7509</p></details>

[@zzstoatzz](https://github.com/zzstoatzz) · [#7509](https://github.com/PrefectHQ/fastmcp/pull/7509)

<p v-pre>* 包含未订阅参数的事件的输入Schema，由@jakekaplan在# 7580中提供</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Include inputSchema for events without subscription parameters by @jakekaplan in #7580</p></details>

[@jakekaplan](https://github.com/jakekaplan) · [#7580](https://github.com/PrefectHQ/fastmcp/pull/7580)

<p v-pre>* 接受备选对象变体 OpenAPI 成功回应，由@asts-top在#7584中</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Accept object variants in alternate OpenAPI success responses by @asts-top in #7584</p></details>

[@asts-top](https://github.com/asts-top) · [#7584](https://github.com/PrefectHQ/fastmcp/pull/7584)

<p v-pre>* 拒绝在# 7592中由@ DavitGamtenadze 缓存后被禁用的组件的缓存结果</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Refuse cached results for components disabled after caching by @DavitGamtenadze in #7592</p></details>

[@DavitGamtenadze](https://github.com/DavitGamtenadze) · [#7592](https://github.com/PrefectHQ/fastmcp/pull/7592)

<p v-pre>* 修复代理 ping for 2025-11-25 客户端对现代后端(#7082),</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Fix proxy ping for 2025-11-25 clients against a modern backend (#7082) by @ar70n in #7454</p></details>

[@ar70n](https://github.com/ar70n) · [#7454](https://github.com/PrefectHQ/fastmcp/pull/7454)

<p v-pre>* 固定(任务):在完成后，由@ BlueX888在# 7409中重新验证腿部</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* fix(tasks): revalidate leg before inlining completed result by @BlueX888 in #7409</p></details>

[@BlueX888](https://github.com/BlueX888) · [#7409](https://github.com/PrefectHQ/fastmcp/pull/7409)

<p v-pre>*固定(code_mode):当一个工具返回输入时，大声失败_ 需要由@Mandy8639 和@ jacob-villar 于# 7301</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* fix(code_mode): fail loudly when a tool returns input_required by @Mandy8639 and @jacob-villar in #7301</p></details>

[@Mandy8639](https://github.com/Mandy8639) · [@jacob-villar](https://github.com/jacob-villar) · [#7301](https://github.com/PrefectHQ/fastmcp/pull/7301)

<p v-pre>* 发送一个选项的引领选择，作为一个项目 enum 由@zzstoatzz 于#7310</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Send one-option elicitation choices as a one-item enum by @zzstoatzz in #7310</p></details>

[@zzstoatzz](https://github.com/zzstoatzz) · [#7310](https://github.com/PrefectHQ/fastmcp/pull/7310)

<p v-pre>要求pydocket 0. 33.1，所以列表或dect默认不能通过#6935的@azain47阻止工作进程。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Require pydocket 0.33.1 so a list or dict default cannot stop the worker by @azain47 in #6935</p></details>

[@azain47](https://github.com/azain47) · [#6935](https://github.com/PrefectHQ/fastmcp/pull/6935)

<p v-pre>* 保持命名空间文件URI通过代理读取，</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Keep namespaced file URIs readable through proxies and re-mounts by @AshtonScalise in #7473</p></details>

[@AshtonScalise](https://github.com/AshtonScalise) · [#7473](https://github.com/PrefectHQ/fastmcp/pull/7473)

<p v-pre>由@zzstoatzz 和@lj116 共同制作，</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Handle boolean property schemas in the CLI by @zzstoatzz and @lj1166 in #7609</p></details>

[@zzstoatzz](https://github.com/zzstoatzz) · [@lj1166](https://github.com/lj1166) · [#7609](https://github.com/PrefectHQ/fastmcp/pull/7609)

<p v-pre>校对：Soup</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Fix client exits ignored after contexts cross long-lived tasks by @zzstoatzz, @cavalcanticampos, and @dsfaccini in #7606</p></details>

[@zzstoatzz](https://github.com/zzstoatzz) · [@cavalcanticampos](https://github.com/cavalcanticampos) · [@dsfaccini](https://github.com/dsfaccini) · [#7606](https://github.com/PrefectHQ/fastmcp/pull/7606)

<p v-pre>* 返回文本 OpenAPI 回应似乎JSON的标语，</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Return text OpenAPI responses that look like JSON scalars as text by @zzstoatzz and @DavitGamtenadze in #7607</p></details>

[@zzstoatzz](https://github.com/zzstoatzz) · [@DavitGamtenadze](https://github.com/DavitGamtenadze) · [#7607](https://github.com/PrefectHQ/fastmcp/pull/7607)

<p v-pre>校对：Soup</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Accept the updated issuer in AWSCognitoProvider by @zzstoatzz and @ItsSpirax in #7608</p></details>

[@zzstoatzz](https://github.com/zzstoatzz) · [@ItsSpirax](https://github.com/ItsSpirax) · [#7608](https://github.com/PrefectHQ/fastmcp/pull/7608)

<p v-pre>由@zzstoatzz在#7611中列出4.2.10服务器上的事件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Let the events client list events from 4.2.10 servers by @zzstoatzz in #7611</p></details>

[@zzstoatzz](https://github.com/zzstoatzz) · [#7611](https://github.com/PrefectHQ/fastmcp/pull/7611)

<p v-pre>由@zzstoatzz 和@ar-ramcandra 于#7613 解析生成类的根图解</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Resolve root schema references to the generated class by @zzstoatzz and @ar-ramchandra in #7613</p></details>

[@zzstoatzz](https://github.com/zzstoatzz) · [@ar-ramchandra](https://github.com/ar-ramchandra) · [#7613](https://github.com/PrefectHQ/fastmcp/pull/7613)

<p v-pre>* 刷新存储 OAuth 由@zzstoatzz 和@yedlurisrinu在#7614 发行的服务器上发售的符牌</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Refresh stored OAuth tokens at the server that issued them by @zzstoatzz and @yedlurisrinu in #7614</p></details>

[@zzstoatzz](https://github.com/zzstoatzz) · [@yedlurisrinu](https://github.com/yedlurisrinu) · [#7614](https://github.com/PrefectHQ/fastmcp/pull/7614)

<p v-pre>*请检查access-date=中的日期值 (帮助)@zstoatzz,@ZSH402,@DavitGamtenadze,@andivlad-talentia,@Prawira97，和#7617的@Epsilon0xCell在服务结果前仍可见。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Check that a component is still visible before serving results derived from it by @zzstoatzz, @ZSH402, @DavitGamtenadze, @andivlad-talentia, @Prawira97, and @Epsilon0xCell in #7617</p></details>

[@zzstoatzz](https://github.com/zzstoatzz) · [@ZSH402](https://github.com/ZSH402) · [@DavitGamtenadze](https://github.com/DavitGamtenadze) · [@andivlad-talentia](https://github.com/andivlad-talentia) · [@Prawira97](https://github.com/Prawira97) · [@Epsilon0xCell](https://github.com/Epsilon0xCell) · [#7617](https://github.com/PrefectHQ/fastmcp/pull/7617)

<p v-pre>校对：Soup</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Keep sessions and background tasks with the caller and tool they belong to by @zzstoatzz, @visionxstack, @deepakrbharadwaj, @adityasunny06help-coder, and @lukmansaputra in #7612</p></details>

[@zzstoatzz](https://github.com/zzstoatzz) · [@visionxstack](https://github.com/visionxstack) · [@deepakrbharadwaj](https://github.com/deepakrbharadwaj) · [@adityasunny06help-coder](https://github.com/adityasunny06help-coder) · [@lukmansaputra](https://github.com/lukmansaputra) · [#7612](https://github.com/PrefectHQ/fastmcp/pull/7612)

### 医生

<p v-pre>* Docs:比较 FastMCP 授权和Arcade工具权限(CON-272)，由@C00ludeNoonan在#7432中表示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Docs: compare FastMCP authorization and Arcade tool permissions (CON-272) by @C00ldudeNoonan in #7432</p></details>

[@C00ldudeNoonan](https://github.com/C00ldudeNoonan) · [#7432](https://github.com/PrefectHQ/fastmcp/pull/7432)

<p v-pre>* Docs:连接 FastMCP 工具与微软副驾驶工作室(CON-274)，由@C00LudeNoonan在#7434中发布</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Docs: connect FastMCP tools to Microsoft Copilot Studio (CON-274) by @C00ldudeNoonan in #7434</p></details>

[@C00ldudeNoonan](https://github.com/C00ldudeNoonan) · [#7434](https://github.com/PrefectHQ/fastmcp/pull/7434)

<p v-pre>* 转回Arcade比较文件页，</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Revert the Arcade comparison docs page by @zzstoatzz in #7510</p></details>

[@zzstoatzz](https://github.com/zzstoatzz) · [#7510](https://github.com/PrefectHQ/fastmcp/pull/7510)

<p v-pre>* 将副驾驶工作室的页面和修剪工具页面的应用实例删除，由@zzstoatzz 于# 7511</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Remove the Copilot Studio page and trim Tools page app examples by @zzstoatzz in #7511</p></details>

[@zzstoatzz](https://github.com/zzstoatzz) · [#7511](https://github.com/PrefectHQ/fastmcp/pull/7511)

<p v-pre>@docs:请说这些文件用在#7514的@zzstoatzz上。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* docs: say what the docs are for by @zzstoatzz in #7514</p></details>

[@zzstoatzz](https://github.com/zzstoatzz) · [#7514](https://github.com/PrefectHQ/fastmcp/pull/7514)

<p v-pre>* 更新文件横幅 FastMCP 由@zzstoatzz 于#7447 提供</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Update docs banner for FastMCP 4.2 by @zzstoatzz in #7447</p></details>

[@zzstoatzz](https://github.com/zzstoatzz) · [#7447](https://github.com/PrefectHQ/fastmcp/pull/7447)

<p v-pre>* 校对：Soup</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Trim the client timeout tutorial and a pinned version from the docs by @zzstoatzz in #7513</p></details>

[@zzstoatzz](https://github.com/zzstoatzz) · [#7513](https://github.com/PrefectHQ/fastmcp/pull/7513)

<p v-pre>* 文档：在#7595中增加 v4.2.11a1 更改日志条目。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* docs: add v4.2.11a1 changelog entries by @jakekaplan in #7595</p></details>

[@jakekaplan](https://github.com/jakekaplan) · [#7595](https://github.com/PrefectHQ/fastmcp/pull/7595)

### 其他变化 ___

<p v-pre>以@zzstoatzz为主，</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Flag issues and PRs that miss the issue and PR format by @zzstoatzz in #7465</p></details>

[@zzstoatzz](https://github.com/zzstoatzz) · [#7465](https://github.com/PrefectHQ/fastmcp/pull/7465)

<p v-pre>* 更新实例、分类和CI依赖性针头，</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Refresh example, triage and CI dependency pins by @zzstoatzz in #7508</p></details>

[@zzstoatzz](https://github.com/zzstoatzz) · [#7508](https://github.com/PrefectHQ/fastmcp/pull/7508)

<p v-pre>将计划移到0.5计划，</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Cut unused triage pieces and move every plan to schema 0.5 by @zzstoatzz in #7527</p></details>

[@zzstoatzz](https://github.com/zzstoatzz) · [#7527](https://github.com/PrefectHQ/fastmcp/pull/7527)

<p v-pre>以@zzstoatzz在#7556中显示SDK的兼容性表</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* Show the SDK conformance table on the status page by @zzstoatzz in #7556</p></details>

[@zzstoatzz](https://github.com/zzstoatzz) · [#7556](https://github.com/PrefectHQ/fastmcp/pull/7556)

## 新贡献者

<p v-pre>*@1SS28在7387号中首次献出。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* @1SS28 made their first contribution in #7387</p></details>

[#7387](https://github.com/PrefectHQ/fastmcp/pull/7387)

<p v-pre>」@DavitGamtenadze在#7488中首次献出献礼。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* @DavitGamtenadze made their first contribution in #7488</p></details>

[#7488](https://github.com/PrefectHQ/fastmcp/pull/7488)

<p v-pre>@ar70n在7454年首次献出献礼。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* @ar70n made their first contribution in #7454</p></details>

[#7454](https://github.com/PrefectHQ/fastmcp/pull/7454)

<p v-pre>@Mandy8639在#7301中首次献出献礼。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* @Mandy8639 made their first contribution in #7301</p></details>

[#7301](https://github.com/PrefectHQ/fastmcp/pull/7301)

<p v-pre>@azain47在6935号中首次献出，</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* @azain47 made their first contribution in #6935</p></details>

[#6935](https://github.com/PrefectHQ/fastmcp/pull/6935)

<p v-pre>@AshtonScalise在#7473中首次献出献礼。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* @AshtonScalise made their first contribution in #7473</p></details>

[#7473](https://github.com/PrefectHQ/fastmcp/pull/7473)

<p v-pre>@Jacob-vilar在7301中首次献出献词，</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* @jacob-villar made their first contribution in #7301</p></details>

[#7301](https://github.com/PrefectHQ/fastmcp/pull/7301)

<p v-pre>@lj116在#7609中首次献出。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* @lj1166 made their first contribution in #7609</p></details>

[#7609](https://github.com/PrefectHQ/fastmcp/pull/7609)

<p v-pre>@cavalcanticampos在#7606中首次献出献礼。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* @cavalcanticampos made their first contribution in #7606</p></details>

[#7606](https://github.com/PrefectHQ/fastmcp/pull/7606)

<p v-pre>@ItsSpirax在#7608中首次献出献礼。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* @ItsSpirax made their first contribution in #7608</p></details>

[#7608](https://github.com/PrefectHQ/fastmcp/pull/7608)

<p v-pre>@visexstack在#7612中首次献出献礼。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* @visionxstack made their first contribution in #7612</p></details>

[#7612](https://github.com/PrefectHQ/fastmcp/pull/7612)

<p v-pre>@deepakrbharadwaj在7612号中首次献出献礼。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* @deepakrbharadwaj made their first contribution in #7612</p></details>

[#7612](https://github.com/PrefectHQ/fastmcp/pull/7612)

<p v-pre>@adityasunny06help-coder在#7612中首次贡献，</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* @adityasunny06help-coder made their first contribution in #7612</p></details>

[#7612](https://github.com/PrefectHQ/fastmcp/pull/7612)

<p v-pre>也为这些博客提供资讯。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* @lukmansaputra made their first contribution in #7612</p></details>

[#7612](https://github.com/PrefectHQ/fastmcp/pull/7612)

<p v-pre>@yedlurisrinu在#7614中首次献出献词。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* @yedlurisrinu made their first contribution in #7614</p></details>

[#7614](https://github.com/PrefectHQ/fastmcp/pull/7614)

<p v-pre>@frostyhand在7615号中首次献身，</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* @frostyhand made their first contribution in #7615</p></details>

[#7615](https://github.com/PrefectHQ/fastmcp/pull/7615)

<p v-pre>@gmyuval在7615号中首次献出献词。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* @gmyuval made their first contribution in #7615</p></details>

[#7615](https://github.com/PrefectHQ/fastmcp/pull/7615)

<p v-pre>@ZSH402在#7617中首次献出献礼。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* @ZSH402 made their first contribution in #7617</p></details>

[#7617](https://github.com/PrefectHQ/fastmcp/pull/7617)

<p v-pre>@andivlad-talentia在#7617中首次献身，</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* @andivlad-talentia made their first contribution in #7617</p></details>

[#7617](https://github.com/PrefectHQ/fastmcp/pull/7617)

<p v-pre>@Prawira97在7617号中首次献出献礼。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* @Prawira97 made their first contribution in #7617</p></details>

[#7617](https://github.com/PrefectHQ/fastmcp/pull/7617)

<p v-pre>@Epsilon0xCell在#7617中首次献出献礼。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>* @Epsilon0xCell made their first contribution in #7617</p></details>

[#7617](https://github.com/PrefectHQ/fastmcp/pull/7617)

<p v-pre>完整 Changelog: v4.2.10...v4.2.11 互联网档案馆的存檔，存档日期2013-09-02.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Full Changelog: v4.2.10...v4.2.11</p></details>

[v4.2.10...v4.2.11](https://github.com/PrefectHQ/fastmcp/compare/v4.2.10...v4.2.11)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
