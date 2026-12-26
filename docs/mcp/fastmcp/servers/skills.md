---
title: "通过 MCP 分发 Skills"
editLink: false
prev: false
next: false
outline: 2
---

# 通过 MCP 分发 Skills

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/skills.mdx)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>用 Python 定义技能，在运行时动态生成技能，并通过 MCP 向不同用户提供相应的操作指令。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Define agent skills in Python, generate dynamic skills at runtime, and serve user-specific instructions over MCP.</p></details>

**引入版本**　4.2.0

<p v-pre>技能是智能体按需加载的一组指令。描述告诉智能体何时使用，入口文件 <code>SKILL.md</code> 说明如何执行，并可引用模板、脚本和参考文档等辅助文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An agent skill is a set of instructions an agent can load when a task calls for it. The skill's description tells the agent when to use it. Its entry file, <code>SKILL.md</code>, explains how to do the work and can refer to supporting files such as templates, scripts, and reference documents. Agent Skills specification</p></details>

[Agent Skills specification](https://agentskills.io/specification)

<p v-pre>FastMCP 允许服务器同时发布工具和技能。例如，工单系统提供分派工具，技能解释团队如何选择负责人。客户端先通过描述发现技能，收到分流请求时再读步骤，真正分派时才获取团队路由表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP lets an MCP server publish skills alongside its tools. For example, an issue tracker can expose a tool for assigning issues and a skill that explains how the team chooses an owner. A client can discover the skill from its description, read the procedure when a triage request comes in, and fetch the team's routing table only when it needs to assign an issue.</p></details>

<p v-pre>服务器控制指令来源。FastMCP 将技能表示为 Python 对象，可从目录加载、随包分发或依据应用数据生成。同一技能 URI 还可以根据调用者身份返回不同指令。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The server controls where those instructions come from. FastMCP represents a skill as a Python value. You can load one from a directory, ship one in a package, or build one from application data. A server can even publish different instructions at the same skill URI depending on who is asking.</p></details>

## 定义技能

<p v-pre>一个 <code>Skill</code> 包含一项技能的文件。用 Python 构建时，<code>name</code> 和 <code>description</code> 会写入 <code>SKILL.md</code> 的 YAML 前置元数据，<code>instructions</code> 作为 Markdown 正文。辅助文件的名称和内容放入 <code>files</code> 字典，在指令中按文件名引用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A <code>Skill</code> contains the files for one skill. When you construct it in Python, FastMCP renders the <code>name</code> and <code>description</code> as YAML frontmatter in <code>SKILL.md</code> and uses <code>instructions</code> as the Markdown body. For each supporting file, put its filename and contents in the <code>files</code> dictionary. Use that filename in the instructions so the agent can find it. Save this example as <code>server.py</code> to define and serve the skill in one file.</p></details>

`python server.py`

<pre v-pre><code>from fastmcp import FastMCP, Skill&#10;from fastmcp.skills.provider import SkillCatalogProvider&#10;&#10;triage = Skill(&#10;    name="issue-triage",&#10;    description="Assign an incoming bug report to the team that owns it.",&#10;    instructions="Check for duplicates. For a new issue, choose an owner from routing.md.\n",&#10;    files={"routing.md": "Login failures go to Identity. Invoice errors go to Billing.\n"},&#10;)&#10;mcp = FastMCP("Issue tracker", providers=[SkillCatalogProvider([triage])])</code></pre>

`bash`

<pre v-pre><code>fastmcp list server.py --skills</code></pre>

<p v-pre>列表中显示 <code>skill://issue-triage/SKILL.md</code> 以及两个文件的清单，包含 URI、大小和内容摘要，供客户端验证。运行后面的客户端示例前，用 <code>fastmcp run server.py --transport http</code> 在 <code>http://localhost:8000/mcp</code> 启动服务。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The listing shows <code>skill://issue-triage/SKILL.md</code> and a manifest for both files. The manifest lists their URIs, sizes, and content digests so the client can verify what it reads. To run the client examples below, start the server at <code>http://localhost:8000/mcp</code> with <code>fastmcp run server.py --transport http</code>.</p></details>

<p v-pre>描述出现在发现结果中，所以写给一个代理人，决定是否打开技能。 说明和辅助文件分别提供。 在此，代理可以读取重复检查程序，而无需同时加载路由表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The description appears in discovery results, so write it for an agent deciding whether to open the skill. The instructions and supporting files are available separately. Here an agent can read the duplicate-checking procedure without also loading the routing table.</p></details>

### 加载现有技能目录

<p v-pre>如果您已经维护了代理技能目录，您可以以书面方式提供。 文件夹名称与条目文件前题中的名称匹配。 上面的分门别类技能在其文件夹中有两个文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you already maintain an Agent Skills directory, you can serve it as written. The folder name matches the name in the entry file's frontmatter. The triage skill above has two files in its folder.</p></details>

`markdown skills/issue-triage/SKILL.md`

<pre v-pre><code>---&#10;name: issue-triage&#10;description: Assign an incoming bug report to the team that owns it.&#10;---&#10;Check for duplicates. For a new issue, choose an owner from routing.md.</code></pre>

`markdown skills/issue-triage/routing.md`

<pre v-pre><code>Login failures go to Identity. Invoice errors go to Billing.</code></pre>

<p v-pre>将文件夹传递到 <code>Skill.from_directory()</code> ，将两个文件读为 one <code>Skill</code> . 每个支持文件都保留着相对路径和精确的字节。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Pass the folder to <code>Skill.from_directory()</code> to read both files into one <code>Skill</code>. Every supporting file keeps its relative path and exact bytes.</p></details>

`python`

<pre v-pre><code>from fastmcp import Skill&#10;&#10;triage = Skill.from_directory("skills/issue-triage")&#10;print(sorted(triage.files))  # ['SKILL.md', 'routing.md']</code></pre>

<p v-pre><code>Skill</code> 在构造时读取内容，之后修改源目录要到下次加载才会生效。使用 <code>Skill.from_package("my_package", "skills/issue-triage")</code> 可加载 Python 包中随附的技能目录。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A <code>Skill</code> captures its contents when you construct it. Editing the source directory later affects the next load. Use <code>Skill.from_package("my_package", "skills/issue-triage")</code> to load a directory distributed as Python package data.</p></details>

<p v-pre>如果您的应用程序已经拥有文件的内容，您可以跳过写入磁盘。 Pass <code>Skill.from_files()</code> a Python 词典。 每个密钥相对于技能文件夹是一个文件名，其值是代理器应该从该文件读取的文本或字节。 包含完整 <code>SKILL.md</code> ，并带有 YAML前题：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your application already has the contents of the files, you can skip writing them to disk. Pass <code>Skill.from_files()</code> a Python dictionary. Each key is a filename relative to the skill folder, and its value is the text or bytes the agent should read from that file. Include the full <code>SKILL.md</code>, with its YAML frontmatter:</p></details>

`python`

<pre v-pre><code>from fastmcp import Skill&#10;&#10;triage = Skill.from_files({&#10;    "SKILL.md": """---&#10;name: issue-triage&#10;description: Assign incoming bugs to the right team.&#10;---&#10;Choose an owner from references/routing.md.&#10;""",&#10;    "references/routing.md": "Login failures go to Identity.",&#10;})</code></pre>

#### 名称、前置元数据与文件限制

<p v-pre>名称必须和技能目录同名，长度为 1–64 个字符，仅可包含小写字母、数字和连字符，不能以连字符开头或结尾，也不能连续使用连字符。描述长度为 1–1,024 个字符。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The name must match the skill directory's name. It can contain 1–64 lowercase letters, digits, and hyphens, with no leading, trailing, or consecutive hyphens. The description must contain 1–1,024 characters.</p></details>

<p v-pre>构造时可传入 <code>frontmatter=&#123;"license": "MIT"&#125;</code> 等附加字段。辅助文件内容使用 <code>str</code> 或 <code>bytes</code>。每项技能含 <code>SKILL.md</code> 在内最多 512 个文件、总大小最多 16 MiB。<code>skill.files</code> 将路径映射到字节数据，<code>skill.manifest</code> 记录前置元数据和文件大小与摘要。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When constructing a skill, pass additional fields such as <code>frontmatter=&#123;"license": "MIT"&#125;</code> and use <code>str</code> or <code>bytes</code> for supporting file contents. FastMCP accepts up to 512 files and 16 MiB total per skill, including <code>SKILL.md</code>. On the resulting object, <code>skill.files</code> maps paths to bytes and <code>skill.manifest</code> contains the frontmatter and each file's size and SHA-256 digest. Skill API reference</p></details>

[fastmcp.skills.skill](/mcp/fastmcp/api/skills-skill)

## 发布技能

<p v-pre>一个技能提供者决定一个 FastMCP 服务器公布的哪些技能以及每个文件可以读到的地方。 提供者自动注册技能扩展。 客户端使用相同的发现并读取操作，无论提供者是否为目录服务，为当前用户构建目录，还是从对象存储中检索文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A skill provider determines which skills a FastMCP server publishes and where each file can be read. Providers register the Skills extension automatically. Clients use the same discovery and read operations whether the provider serves a directory, builds a catalog for the current user, or retrieves files from object storage.</p></details>

### 技能提供方

<p v-pre>当您的应用程序提供 <code>Skill</code> 对象时使用 <code>SkillCatalogProvider</code> 。 启动时通过一个固定目录的集合，或者覆盖其动态目录的加载器。 为了服务于磁盘上保持的技能，在目录中通过 <code>Skill.from_directory("skills/issue-triage")</code> 的结果，就像你将构建在 Python 中的技能一样。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use <code>SkillCatalogProvider</code> when your application supplies the <code>Skill</code> objects. Pass a collection at startup for a fixed catalog, or override its loader for a dynamic catalog. To serve a skill maintained on disk, pass the result of <code>Skill.from_directory("skills/issue-triage")</code> in the catalog just as you would a skill constructed in Python.</p></details>

<p v-pre>该目录使用每个技能的名称作为其默认路径。 对前缀下的群技能，通过路径和技能的词典，例如 <code>SkillCatalogProvider(&#123;"support/issue-triage": triage&#125;)</code> . 最终路径段必须匹配技能名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The catalog uses each skill's name as its default path. To group skills under a prefix, pass a dictionary of paths and skills, for example <code>SkillCatalogProvider(&#123;"support/issue-triage": triage&#125;)</code>. The final path segment must match the skill name.</p></details>

<p v-pre>技能目录集。 使用 <code>SkillsDirectoryProvider</code> 发布一个或多个根以下的每个技能。 相对路径成为已公布路径，因此一个 <code>skills/ops/deploy/</code> 的文件夹产生 <code>skill://ops/deploy/SKILL.md</code> . 当同一路径出现在多个根下时，第一个根胜。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A collection of skill directories. Use <code>SkillsDirectoryProvider</code> to publish every skill below one or more roots. The relative path becomes the published path, so a folder at <code>skills/ops/deploy/</code> produces <code>skill://ops/deploy/SKILL.md</code>. When the same path appears under multiple roots, the first root wins.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.skills.provider import SkillsDirectoryProvider&#10;&#10;mcp = FastMCP("Team skills", providers=[SkillsDirectoryProvider("skills")])</code></pre>

<p v-pre>提供者跳过隐藏目录，并在启动时验证收藏。 无效的技巧会引发识别文件夹的错误。 Set <code>reload=True</code> 以在开发期间对每个请求重新扫描。 如果一个技能变成无效的中版，提供者会记录错误并继续服务最后一份有效的收藏。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The provider skips hidden directories and validates the collection at startup. An invalid skill raises an error identifying the folder. Set <code>reload=True</code> to rescan on each request during development. If a skill becomes invalid mid-edit, the provider logs the error and continues serving the last valid collection.</p></details>

<p v-pre>数据库或对象存储中的文件。 子类 <code>SkillManifestProvider</code> 当您可以描述一个技能而不加载其文件时。 执行 <code>load_manifests()</code> 返回按技能路径键的调用者运算表，并 <code>read_file()</code> 获取一个请求文件的字节。 这样可以让客户端在文件保存期间浏览一个大型目录。 返回每个文件的字节必须与其表单中的大小和摘要相符。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Files in a database or object store. Subclass <code>SkillManifestProvider</code> when you can describe a skill without loading its files. Implement <code>load_manifests()</code> to return the caller's manifests keyed by skill path, and <code>read_file()</code> to fetch the bytes of one requested file. This lets a client browse a large catalog while the files remain in storage. The bytes returned for each file must match the size and digest in its manifest.</p></details>

#### 示例显示提供者

<p v-pre>这个内存商店说明了储存合同。 在对象商店中，同样的摘要可以作为对象键，所以读取了由运算表命名的版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This in-memory store illustrates the storage contract. In an object store, the same digest can serve as the object key so a read retrieves the version named by the manifest.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP, Skill&#10;from fastmcp.skills import SkillManifest&#10;from fastmcp.skills.provider import SkillFileResource, SkillManifestProvider&#10;&#10;triage = Skill.from_directory("skills/issue-triage")&#10;manifest = triage.manifest&#10;blobs = {file.digest: triage.files[path] for path, file in manifest.files.items()}&#10;&#10;&#10;class StoredSkills(SkillManifestProvider):&#10;    async def load_manifests(self) -&gt; dict[str, SkillManifest]:&#10;        return {"issue-triage": manifest}&#10;&#10;    async def read_file(self, resource: SkillFileResource) -&gt; bytes:&#10;        return blobs[resource.file.digest]&#10;&#10;&#10;mcp = FastMCP("Stored skills", providers=[StoredSkills()])</code></pre>

### 动态生成技能

<p v-pre>您可以在运行时定义技能。 覆盖 <code>SkillCatalogProvider.load_skills()</code> 构建您应用程序当前状态的目录。 方法返回普通 <code>Skill</code> 对象，因此你的代码控制了指令，辅助文件，以及哪些技能是完全可用的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can define a skill at runtime. Override <code>SkillCatalogProvider.load_skills()</code> to build the catalog from the current state of your application. The method returns ordinary <code>Skill</code> objects, so your code controls the instructions, the supporting files, and which skills are available at all.</p></details>

<p v-pre>例如，假设您的问题跟踪器将服务所有权保留在 JSON文件里。 这个提供者将这些记录变成路线表需要分解 当一个服务更改团队时，下一个请求会接取新所有者。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For example, suppose your issue tracker keeps service ownership in a JSON file. This provider turns those records into the routing table an agent needs for triage. When a service changes teams, the next request picks up the new owner.</p></details>

`json owners.json`

<pre v-pre><code>{&#10;  "login": "Identity",&#10;  "invoices": "Billing"&#10;}</code></pre>

`python`

<pre v-pre><code>import json&#10;&#10;from anyio import Path&#10;&#10;from fastmcp import FastMCP, Skill&#10;from fastmcp.skills.provider import SkillCatalogProvider&#10;&#10;&#10;class TriageSkills(SkillCatalogProvider):&#10;    async def load_skills(self) -&gt; list[Skill]:&#10;        owners = json.loads(await Path("owners.json").read_text())&#10;        routing = "\n".join(&#10;            f"- {service}: {team}" for service, team in sorted(owners.items())&#10;        )&#10;        return [&#10;            Skill(&#10;                name="issue-triage",&#10;                description="Assign a new issue to its service owner.",&#10;                instructions="Identify the affected service and assign its owner from routing.md.",&#10;                files={"routing.md": routing},&#10;            )&#10;        ]&#10;&#10;&#10;mcp = FastMCP("Issue tracker", providers=[TriageSkills()])</code></pre>

<p v-pre>每次 MCP 请求只运行一次加载器。发现与读取文件是不同的请求。客户端会对照发现时取得的清单验证下载内容，因此底层数据未变时应生成相同内容。示例对服务排序，避免 JSON 键顺序影响路由表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP evaluates the loader once within each MCP request. Discovery and file reads are separate requests. Clients verify the bytes they download against the manifest they discovered, so produce the same content while the underlying data is unchanged. In the example, sorting the services keeps the routing table stable even if the JSON keys are reordered.</p></details>

#### 按用户生成技能

<p v-pre>在经过认证的HTTP服务器上，加载器可以使用经过验证的访问符选择一个团队或工作空间。 在这个例子中，每个团队都采用相同的分级程序。 仅 <code>routing.md</code> 的内容取决于调用者。 代理可以跟随每个用户的相同相对引用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>On an authenticated HTTP server, the loader can use the verified access token to select a team or workspace. In this example, every team uses the same triage procedure. Only the contents of <code>routing.md</code> depend on the caller. The agent can follow the same relative reference for every user.</p></details>

`python`

<pre v-pre><code>from fastmcp import Skill&#10;from fastmcp.server.dependencies import get_access_token&#10;from fastmcp.skills.provider import SkillCatalogProvider&#10;&#10;routing_by_user = {&#10;    "alice": "For a production outage, page the on-call engineer.",&#10;    "bob": "For a broken quickstart, assign the docs maintainer.",&#10;}&#10;&#10;&#10;class ProjectSkills(SkillCatalogProvider):&#10;    async def load_skills(self) -&gt; list[Skill]:&#10;        token = get_access_token()&#10;        if token is None or token.subject is None:&#10;            return []&#10;&#10;        routing = routing_by_user.get(token.subject)&#10;        if routing is None:&#10;            return []&#10;&#10;        return [&#10;            Skill(&#10;                name="issue-triage",&#10;                description="Assign a new issue in your project.",&#10;                instructions="Check for duplicates, then assign an owner using routing.md.",&#10;                files={"routing.md": routing},&#10;            )&#10;        ]</code></pre>

<p v-pre>注册 <code>ProjectSkills()</code> 在服务器上，有一个HTTP认证提供者。 要改变代理商能够发现的技巧，请更改您返回的收藏。 例如，只为具有 <code>releases:write</code> 范围标志的用户列入发行笔记技能。 可运行的例子显示了两个认证客户端的两种行为。 从寄存器根运行 <code>uv run python -m examples.skills.user_specific</code> . 服务器和客户端示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Register <code>ProjectSkills()</code> on a server with an HTTP authentication provider. To vary which skills the agent can discover, change the collection you return. For example, include a release notes skill only for users whose token has the <code>releases:write</code> scope. The runnable example demonstrates both behaviors with two authenticated clients. Run <code>uv run python -m examples.skills.user_specific</code> from the repository root. Server and client example</p></details>

[身份认证](/mcp/fastmcp/servers/auth/authentication) · [Server and client example](https://github.com/PrefectHQ/fastmcp/blob/main/examples/skills/user_specific.py)

### 访问控制

<p v-pre>将整个技能限制在一个团队，在提供者中选择。 由URI直接读取的通过提供商来给那个调用者，就像发现一样。 如果提供者只返回爱丽丝的分身技能，那么即使她知道他们的URI，也没有发布注释文件来服务她。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To restrict an entire skill to a team, select it in the provider. A direct read by URI goes through the provider for that caller, just as discovery does. If the provider returns only the triage skill for Alice, it has no release notes files to serve her, even if she knows their URIs.</p></details>

<p v-pre>当某项规则适用于单个文件或跨越多个提供者时使用资源授权。 FastMCP 检查调用者在将技能包含在 <code>skills/list</code> 之前是否能够读取清单中的每个文件，或者从 <code>skills/get</code> 返回其条目。 如果 <code>routing.md</code> 受到限制，整个分身技巧就从那个调用者的发现中消失。 直接读取 <code>routing.md</code> 被拒绝，而直接读取 <code>SKILL.md</code> 仍然遵循条目文件自己的政策。 如果指示本身是私人的，这种区别就很重要。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use resource authorization when a rule applies to individual files or across multiple providers. FastMCP checks whether the caller can read every file in the manifest before including a skill in <code>skills/list</code> or returning its entry from <code>skills/get</code>. If <code>routing.md</code> is restricted, the whole triage skill drops out of discovery for that caller. A direct read of <code>routing.md</code> is denied, while a direct read of <code>SKILL.md</code> still follows the entry file's own policy. This distinction matters if the instructions themselves are private.</p></details>

<p v-pre>以下的HTTP服务器将一个路由策略附加到一个固定的技能目录中。 它使用两个本地开发符号，这样你就可以尝试这个政策： <code>reader-token</code> 可以读取一般的指令， <code>router-token</code> 还可以发现完整的技能，读取路由表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The following HTTP server attaches a routing policy to a fixed skill catalog. It uses two local development tokens so you can try the policy: <code>reader-token</code> can read the general instructions, and <code>router-token</code> can also discover the complete skill and read the routing table.</p></details>

`python auth_server.py`

<pre v-pre><code>from fastmcp import FastMCP, Skill&#10;from fastmcp.resources import Resource&#10;from fastmcp.server.auth import AuthContext&#10;from fastmcp.server.auth.providers.jwt import StaticTokenVerifier&#10;from fastmcp.server.middleware import AuthMiddleware&#10;from fastmcp.skills.provider import SkillCatalogProvider&#10;&#10;routing_uri = "skill://issue-triage/routing.md"&#10;&#10;&#10;def can_read_routing(ctx: AuthContext) -&gt; bool:&#10;    resource = ctx.component&#10;    if isinstance(resource, Resource) and str(resource.uri) == routing_uri:&#10;        return ctx.token is not None and "triage:route" in ctx.token.scopes&#10;    return True&#10;&#10;&#10;triage = Skill(&#10;    name="issue-triage",&#10;    description="Assign an incoming bug report.",&#10;    instructions="Check for duplicates. Use routing.md to find the owner.",&#10;    files={"routing.md": "Login failures go to Identity."},&#10;)&#10;auth = StaticTokenVerifier(tokens={&#10;    "reader-token": {"client_id": "demo", "sub": "alice", "scopes": []},&#10;    "router-token": {"client_id": "demo", "sub": "bob", "scopes": ["triage:route"]},&#10;})&#10;mcp = FastMCP("Issue tracker", auth=auth, providers=[SkillCatalogProvider([triage])])&#10;mcp.add_middleware(AuthMiddleware(auth=can_read_routing))&#10;&#10;if __name__ == "__main__":&#10;    mcp.run(transport="http", host="127.0.0.1", port=8000)</code></pre>

<p v-pre>自行运行 <code>python auth_server.py</code> ，然后列出技能为每个调用者。 仅次指令列表 <code>issue-triage</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Run <code>python auth_server.py</code> on its own, then list the skills as each caller. Only the second command lists <code>issue-triage</code>.</p></details>

`bash`

<pre v-pre><code>fastmcp list http://127.0.0.1:8000/mcp --skills --auth reader-token&#10;fastmcp list http://127.0.0.1:8000/mcp --skills --auth router-token</code></pre>

<p v-pre><code>AuthMiddleware</code> 在发现和阅读时使用相同的资源检查。 对于自定义的中间软件，执行 <code>check_resource_access</code> . 指示中提到的工具独立授权他们的调用。 授权资源存取检查</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>AuthMiddleware</code> uses the same resource check during discovery and reads. For custom middleware, implement <code>check_resource_access</code>. Tools mentioned in instructions authorize their calls independently. Authorization · Resource access checks</p></details>

[授权](/mcp/fastmcp/servers/authorization) · [中间件](/mcp/fastmcp/servers/middleware)

### 挂载和代理

<p v-pre>一个网关可以从它在同一过程中挂载的服务器和远程 MCP 后端发布技能广告。 无论哪种情况，发现条目中的URI必须解决通过网关公布的文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A gateway can advertise skills from servers it mounts in the same process and from remote MCP backends. In either case, the URIs in a discovery entry must resolve to the advertised files through the gateway.</p></details>

#### 挂载服务器

<p v-pre>挂载服务器向父服务器贡献其技能。 使用 <code>gateway.mount(child, namespace="team")</code> 在 <code>skill://team/issue-triage/SKILL.md</code> 发布 <code>skill://issue-triage/SKILL.md</code> . FastMCP 在同一前缀下重写支持文件URI，并在登广告该条目前检查母方的资源政策。 使用挂载来进行命名间隔。 发现跳过提供商，其提供者级变换，省略了需要的文件被隐藏，重新命名，或阴影化的技巧。 服务器组成</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A mounted server contributes its skills to its parent. Use <code>gateway.mount(child, namespace="team")</code> to publish <code>skill://issue-triage/SKILL.md</code> at <code>skill://team/issue-triage/SKILL.md</code>. FastMCP rewrites supporting file URIs under the same prefix and checks the parent's resource policies before advertising the entry. Use a mount for namespacing. Discovery skips providers with provider-level transforms and omits skills whose required files are hidden, renamed, or shadowed. Server composition</p></details>

[组合服务器](/mcp/fastmcp/servers/composition)

#### 代理服务器

<p v-pre>代理转发资源已读。 Pass <code>skills=True</code> 也可以从支持技能扩展的后端发布广告条目。 例如，这个网关从一个远程问题跟踪器中发现技能 <code>team</code> 命名空间：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A proxy forwards resource reads. Pass <code>skills=True</code> to also advertise entries from a backend that supports the Skills extension. For example, this gateway discovers skills from a remote issue tracker under the <code>team</code> namespace:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server import create_proxy&#10;&#10;gateway = FastMCP("Gateway")&#10;tracker = create_proxy("https://tracker.example/mcp", skills=True)&#10;gateway.mount(tracker, namespace="team")</code></pre>

#### 网关配置和发现限制

<p v-pre>对于一个未命名的后端，注册 <code>ProxyProvider(..., skills=True)</code> 直接。 定制客户端工厂应该使用 <code>ProxyClient(url, mode="auto")</code> 来谈判技能公司所使用的协议。 <code>create_proxy</code> 为你处理协议谈判。 代理供应商</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For an unnamespaced backend, register <code>ProxyProvider(..., skills=True)</code> directly. A custom client factory should use <code>ProxyClient(url, mode="auto")</code> to negotiate the protocol used by Skills. <code>create_proxy</code> handles protocol negotiation for you. Proxy providers</p></details>

[MCP 代理提供方](/mcp/fastmcp/servers/providers/proxy)

<p v-pre>一个网关只为从后端到调用者的所有列出文件服务，才会为条目做广告。 它跳过其列表为协议字面 <code>"dynamic"</code> 的条目，因为这些条目没有文件列表可以验证。 A Python 每个请求生成的技能有具体的表征，可以被代用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A gateway advertises an entry only if it serves all the listed files from that backend to the caller. It skips entries whose manifest is the protocol literal <code>"dynamic"</code>, because those entries have no file list to verify. A Python skill generated per request has a concrete manifest and can be proxied.</p></details>

<p v-pre>列出和查寻后续 <code>provider_error_strategy</code> . 默认 <code>"warn"</code> ，日志一个失败源，并保持健康源可用。 使用 <code>"raise"</code> 以失败操作。 为了将发现限制在一个服务器上明确选择的提供者，先注册，然后从 <code>fastmcp.skills.extension</code> 添加 <code>SkillsExtension(providers=[...])</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Listing and lookup follow <code>provider_error_strategy</code>. The default, <code>"warn"</code>, logs a failing source and keeps healthy sources available. Use <code>"raise"</code> to fail the operation. To limit discovery to explicitly selected providers on one server, register them first, then add <code>SkillsExtension(providers=[...])</code> from <code>fastmcp.skills.extension</code>.</p></details>

## 发现和读取技能

<p v-pre>MCP Skills 扩展把发现技能和读取文件分开。发现条目描述技能并列出文件。包括 <code>SKILL.md</code> 在内，每个文件都是可单独读取的 MCP 资源。何时向用户提供或激活技能由宿主决定。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The MCP Skills extension separates discovering a skill from reading its files. A discovery entry describes the skill and lists its files. Each file, including <code>SKILL.md</code>, is an MCP resource that the client can read individually. The host application decides when to offer or activate a skill. MCP Skills extension and host support</p></details>

[MCP Skills extension and host support](https://modelcontextprotocol.io/extensions/skills/overview)

### 使用 Skills 扩展发现技能

<p v-pre>为客户端启用 <code>SkillsClientExtension()</code>，用 <code>list_skills()</code> 获取当前连接的目录。每个条目包含 <code>SKILL.md</code> 的 URI、前置元数据和文件清单。已知入口 URI 时可调用 <code>get_skill(uri)</code>。两种方式都只返回元数据。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Enable <code>SkillsClientExtension()</code> on a FastMCP client and call <code>list_skills()</code> to retrieve the catalog for that connection. Each entry includes the URI of <code>SKILL.md</code>, its frontmatter, and the manifest. Use <code>get_skill(uri)</code> when you already know the entry URI. Both operations return metadata without downloading the files.</p></details>

`python`

<pre v-pre><code>import asyncio&#10;&#10;from fastmcp import Client&#10;from fastmcp.skills import SkillsClientExtension&#10;&#10;&#10;async def main() -&gt; None:&#10;    client = Client("http://localhost:8000/mcp", extensions=[SkillsClientExtension()])&#10;    async with client:&#10;        for entry in await client.list_skills():&#10;            print(entry.uri, entry.frontmatter.description)&#10;&#10;&#10;asyncio.run(main())</code></pre>

<p v-pre>要发现跨越多个服务器的技能，请使用 <code>ClientGroup.list_skills()</code> . 客户群体</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To discover skills across several servers, use <code>ClientGroup.list_skills()</code>. Client groups</p></details>

[客户端组](/mcp/fastmcp/clients/client-groups)

### 读取技能文件

<p v-pre>单独读取路由表用 <code>await client.read_resource("skill://issue-triage/routing.md")</code>。下载完整技能用 <code>await client.read_skill("skill://issue-triage/SKILL.md")</code>。后者返回定义技能时使用的 <code>Skill</code> 对象，可检查文件、写入磁盘或由另一台服务器发布。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To read the routing table alone, call <code>await client.read_resource("skill://issue-triage/routing.md")</code>. To retrieve the entire skill, call <code>await client.read_skill("skill://issue-triage/SKILL.md")</code>. The latter returns the same Python <code>Skill</code> type you use to define a skill, so you can inspect its files, write it to disk, or publish it on another server.</p></details>

<p v-pre>启用扩展后，<code>read_skill()</code> 通过 <code>skills/get</code> 取得清单。客户端下载前检查文件数量和总大小，随后逐个核对字节数、SHA-256 摘要，以及下载的前置元数据是否与条目一致。获取清单后文件发生变化会导致验证失败。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>With the Skills extension enabled, <code>read_skill()</code> gets the manifest via <code>skills/get</code>. The client checks the declared size and file count before downloading, verifies each file against its byte size and SHA-256 digest, and compares the downloaded frontmatter with the extension entry. A file that has changed since the manifest was retrieved fails verification. The manifest also supplies the file listing for clients browsing a skill. FastMCP 4.2 supports file reads without the optional <code>directoryRead</code> capability.</p></details>

### 安装到本地智能体

<p v-pre>从本地目录中加载技能的代理可以使用从一个 MCP 服务器下载的复制件。 这个例子发现了客户端可用的技能，将每个技能都下载到验证后，并写入 Claude Code 的技能目录。 每个目标文件夹必须匹配技能的名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An agent that loads skills from a local directory can use copies downloaded from an MCP server. This example discovers the skills available to the client, downloads each one with verification, and writes it into Claude Code's skills directory. Each target folder must match the skill's name.</p></details>

`python`

<pre v-pre><code>import asyncio&#10;from pathlib import Path&#10;&#10;from fastmcp import Client&#10;from fastmcp.skills import SkillsClientExtension&#10;&#10;&#10;async def main() -&gt; None:&#10;    skills_dir = Path.home() / ".claude" / "skills"&#10;    client = Client("http://localhost:8000/mcp", extensions=[SkillsClientExtension()])&#10;    async with client:&#10;        for entry in await client.list_skills():&#10;            skill = await client.read_skill(entry.uri)&#10;            skill.to_directory(skills_dir / skill.name)&#10;&#10;&#10;asyncio.run(main())</code></pre>

<p v-pre>安装副本反映下载时调用者有权获取的内容。更新需重新下载，对 <code>to_directory()</code> 传入 <code>overwrite=True</code> 会替换整个目录，包括本地修改和额外文件。默认遇到已有目录会抛出 <code>FileExistsError</code>。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An installed copy captures the contents available to the caller at download time. To update it, download again and pass <code>overwrite=True</code> to <code>to_directory()</code>. This replaces the directory, including any local edits or additional files. By default an existing directory raises <code>FileExistsError</code>.</p></details>

### 仅支持调用工具的客户端

<p v-pre>若宿主只向模型提供工具，可从 <code>fastmcp.server.transforms</code> 导入 <code>ResourcesAsTools</code>，注册 <code>mcp.add_transform(ResourcesAsTools(mcp))</code>，将 <code>list_resources</code> 和 <code>read_resource</code> 暴露为工具。即使宿主没有技能界面，模型也能找到 <code>SKILL.md</code> 并读取其中引用的文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For a host that exposes only tools to the model, register <code>mcp.add_transform(ResourcesAsTools(mcp))</code>, importing <code>ResourcesAsTools</code> from <code>fastmcp.server.transforms</code>. This exposes <code>list_resources</code> and <code>read_resource</code> as tools. The model can call them to find a <code>SKILL.md</code> and follow its file references even when the host has no native skills UI. Resources as tools</p></details>

[将资源转为工具](/mcp/fastmcp/servers/transforms/resources-as-tools)

#### 从 FastMCP 4.1 技能 API 迁移

<p v-pre>FastMCP 4.2 将提供方在 <code>fastmcp.server.providers.skills</code> 中弃用，帮助方在 <code>fastmcp.utilities.skills</code> 中弃用，以在4.3中清除。 他们的警告是替补 对于目录提供者，警告还识别出在新提供者可以加载之前需要修复的文件夹。 将服务器迁移到一个4.2个技能提供者，并让 <code>SkillsClientExtension()</code> 在客户端上使用下面的发现方法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP 4.2 deprecates the providers in <code>fastmcp.server.providers.skills</code> and the helpers in <code>fastmcp.utilities.skills</code> for removal in 4.3. Their warnings name the replacement. For directory providers, the warning also identifies folders that need fixing before the new provider can load them. Migrate the server to a 4.2 skill provider and enable <code>SkillsClientExtension()</code> on the client to use the discovery methods below.</p></details>

<table v-pre><tbody><tr><th>4.1</th><th>4.2</th></tr><tr><td><code>SkillsDirectoryProvider(root)</code> 发自 <code>fastmcp.server.providers.skills</code></td><td><code>SkillsDirectoryProvider(root)</code> 发自 <code>fastmcp.skills.provider</code></td></tr><tr><td><code>ClaudeSkillsProvider()</code> 和其他供应商预设</td><td><code>SkillsDirectoryProvider(Path.home() / ".claude" / "skills")</code> 带有预设文件夹</td></tr><tr><td><code>SkillProvider(path)</code></td><td><code>SkillCatalogProvider([Skill.from_directory(path)])</code></td></tr><tr><td><code>SkillsDirectoryProvider(root, experimental_skills=True)</code></td><td><code>SkillsDirectoryProvider(root)</code> 来自 <code>fastmcp.skills.provider</code> (旧的调用已经返回)</td></tr><tr><td><code>list_skills(client)</code></td><td><code>client.list_skills()</code></td></tr><tr><td><code>get_skill_manifest(client, name)</code></td><td><code>client.get_skill(uri)</code> 技术的元数据与显示</td></tr><tr><td><code>Skill(uri=..., frontmatter=..., resources=...)</code> 发自 <code>fastmcp.skills</code></td><td><code>MCPSkill(...)</code> ; <code>Skill</code> 现在的作者类</td></tr><tr><td><code>download_skill()</code> / <code>sync_skills()</code></td><td><code>client.read_skill(uri)</code> 然后 <code>skill.to_directory(path)</code> (安装示例)</td></tr></tbody></table>

<p v-pre>4.2提供者使用 <code>SKILL.md</code> 作为条目文件，并公开所有支持文件作为资源。 旧 <code>main_file_name</code> 和 <code>supporting_files</code> 设置没有对应的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The 4.2 provider uses <code>SKILL.md</code> as its entry file and exposes all supporting files as resources. The old <code>main_file_name</code> and <code>supporting_files</code> settings have no equivalents.</p></details>

<p v-pre>如果在 Pydantic 字段中使用旧 <code>Skill</code> 类型来验证协议条目，则将该注释改为 <code>MCPSkill</code> 。 FastMCP 4.2 接受旧拼法的兼容性。 提供者获取作者 <code>Skill</code> 包含实际文件字节的值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you used the old <code>Skill</code> type in a Pydantic field to validate protocol entries, change that annotation to <code>MCPSkill</code>. FastMCP 4.2 accepts the old spelling for compatibility. Providers take authored <code>Skill</code> values containing the actual file bytes.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
