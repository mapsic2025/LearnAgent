---
title: "注册表支持的软件包类型"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 注册表支持的软件包类型

[译文目录](/mcp/official)　/　MCP 注册表　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/registry/package-types.mdx)

> MCP Registry Supported Package Types
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

**说明**

MCP 书记官处目前处于预览阶段。 在普遍提供之前，可能发生中断的改变或数据重排。 遇到任何问题请在 GitHub 上报。

[GitHub](https://github.com/modelcontextprotocol/registry/issues)

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry is currently in preview. Breaking changes or data resets may occur before general availability. If you encounter any issues, please report them on GitHub.</p></details>

## 软件包类型

MCP 注册员支持几种不同的包型，每个包型都有自己的核查方法。

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry supports several different package types, and each package type has its own verification method.</p></details>

## npm 软件包

npm包， MCP 注册目前只支持npm公共注册( `https://registry.npmjs.org` ).

<details class="mcp-en"><summary>英文对照</summary><p>For npm packages, the MCP Registry currently supports the npm public registry (&#96;https://registry.npmjs.org&#96;) only.</p></details>

npm包在 `server.json` 中使用 `"registryType": "npm"` . 例如：

<details class="mcp-en"><summary>英文对照</summary><p>npm packages use &#96;"registryType": "npm"&#96; in &#96;server.json&#96;. For example:</p></details>

*json server.json highlight9*

<pre v-pre><code>{&#10;  "$schema": "https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json",&#10;  "name": "io.github.username/email-integration-mcp",&#10;  "title": "Email Integration",&#10;  "description": "Send emails and manage email accounts",&#10;  "version": "1.0.0",&#10;  "packages": [&#10;    {&#10;      "registryType": "npm",&#10;      "identifier": "@username/email-integration-mcp",&#10;      "version": "1.0.0",&#10;      "transport": {&#10;        "type": "stdio"&#10;      }&#10;    }&#10;  ]&#10;}</code></pre>

### 所有权核查

MCP 注册通过在 `package.json` 中检查 `mcpName` 来验证npm包的所有权。 `mcpName` 属性 必须 匹配服务器名称来自 `server.json` . 例如：

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry verifies ownership of npm packages by checking &#96;mcpName&#96; in &#96;package.json&#96;. The &#96;mcpName&#96; property MUST match the server name from &#96;server.json&#96;. For example:</p></details>

*json package.json*

<pre v-pre><code>{&#10;  "name": "@username/email-integration-mcp",&#10;  "version": "1.0.0",&#10;  "mcpName": "io.github.username/email-integration-mcp"&#10;}</code></pre>

## PyPI 软件包

对于PyPI包， MCP 注册局目前只支持官方的PyPI注册( `https://pypi.org` ).

<details class="mcp-en"><summary>英文对照</summary><p>For PyPI packages, the MCP Registry currently supports the official PyPI registry (&#96;https://pypi.org&#96;) only.</p></details>

PyPI包在 `server.json` 中使用 `"registryType": "pypi"` . 例如：

<details class="mcp-en"><summary>英文对照</summary><p>PyPI packages use &#96;"registryType": "pypi"&#96; in &#96;server.json&#96;. For example:</p></details>

*json server.json highlight9*

<pre v-pre><code>{&#10;  "$schema": "https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json",&#10;  "name": "io.github.username/database-query-mcp",&#10;  "title": "Database Query",&#10;  "description": "Execute SQL queries and manage database connections",&#10;  "version": "1.0.0",&#10;  "packages": [&#10;    {&#10;      "registryType": "pypi",&#10;      "identifier": "database-query-mcp",&#10;      "version": "1.0.0",&#10;      "transport": {&#10;        "type": "stdio"&#10;      }&#10;    }&#10;  ]&#10;}</code></pre>

### 所有权核查

MCP 注册通过检查包 README 中是否存在 `mcp-name: $SERVER_NAME` 字符串(成为PyPI上的数据包描述)来验证PyPI包的所有权。 字符串可能隐藏在注释中，但 `$SERVER_NAME` 部分 必须 与来自 `server.json` 的服务器名称匹配。 例如：

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry verifies ownership of PyPI packages by checking for the existence of an &#96;mcp-name: $SERVER_NAME&#96; string in the package README (which becomes the package description on PyPI). The string may be hidden in a comment, but the &#96;$SERVER_NAME&#96; portion MUST match the server name from &#96;server.json&#96;. For example:</p></details>

*markdown README.md highlight5*

<pre v-pre><code># Database Query MCP Server&#10;&#10;This MCP server executes SQL queries and manages database connections.&#10;&#10;&lt;!-- mcp-name: io.github.username/database-query-mcp --&gt;</code></pre>

`mcp-name:` 符号必须后面有一个边界——换行符，白空格，HTML标记，或者注释关闭 `-->` . 保持其自线或内置的` `; do not glue it directly to trailing characters such as a sentence-ending period (` .../数据库-query-mcp. '，防止了匹配。

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;mcp-name:&#96; token must be followed by a boundary — a newline, whitespace, an HTML tag, or the comment close &#96;--&gt;&#96;. Keep it on its own line or inside &#96;&#96;; do not glue it directly to trailing characters such as a sentence-ending period (&#96;…/database-query-mcp.&#96;), which prevents the match.</p></details>

## 努格软件包

对于NuGet包， MCP 注册系统目前只支持官方的NuGet注册( `https://api.nuget.org/v3/index.json` ).

<details class="mcp-en"><summary>英文对照</summary><p>For NuGet packages, the MCP Registry currently supports the official NuGet registry (&#96;https://api.nuget.org/v3/index.json&#96;) only.</p></details>

NuGet包在 `server.json` 中使用 `"registryType": "nuget"` . 例如：

<details class="mcp-en"><summary>英文对照</summary><p>NuGet packages use &#96;"registryType": "nuget"&#96; in &#96;server.json&#96;. For example:</p></details>

*json server.json highlight9*

<pre v-pre><code>{&#10;  "$schema": "https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json",&#10;  "name": "io.github.username/azure-devops-mcp",&#10;  "title": "Azure DevOps",&#10;  "description": "Manage Azure DevOps work items and pipelines",&#10;  "version": "1.0.0",&#10;  "packages": [&#10;    {&#10;      "registryType": "nuget",&#10;      "identifier": "Username.AzureDevOpsMcp",&#10;      "version": "1.0.0",&#10;      "transport": {&#10;        "type": "stdio"&#10;      }&#10;    }&#10;  ]&#10;}</code></pre>

### 所有权核查

MCP 注册通过检查包中存在 `mcp-name: $SERVER_NAME` 字符串来验证NuGet包的所有权。README. 字符串可能隐藏在注释中，但 `$SERVER_NAME` 部分 必须 与来自 `server.json` 的服务器名称匹配。 例如：

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry verifies ownership of NuGet packages by checking for the existence of an &#96;mcp-name: $SERVER_NAME&#96; string in the package README. The string may be hidden in a comment, but the &#96;$SERVER_NAME&#96; portion MUST match the server name from &#96;server.json&#96;. For example:</p></details>

*markdown README.md highlight5*

<pre v-pre><code># Azure DevOps MCP Server&#10;&#10;This MCP server manages Azure DevOps work items and pipelines.&#10;&#10;&lt;!-- mcp-name: io.github.username/azure-devops-mcp --&gt;</code></pre>

`mcp-name:` 符号必须后面有一个边界——换行符，白空格，HTML标记，或者注释关闭 `-->` . 保持其自线或内线的“ `; do not glue it directly to trailing characters such as a sentence-ending period (` ./azure-devops-mcp.”，防止了比赛。

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;mcp-name:&#96; token must be followed by a boundary — a newline, whitespace, an HTML tag, or the comment close &#96;--&gt;&#96;. Keep it on its own line or inside &#96;&#96;; do not glue it directly to trailing characters such as a sentence-ending period (&#96;…/azure-devops-mcp.&#96;), which prevents the match.</p></details>

## 货物(Rust)包

对于货物包， MCP 登记局目前只支持正式的coxes.io登记( `https://crates.io` ).

<details class="mcp-en"><summary>英文对照</summary><p>For Cargo packages, the MCP Registry currently supports the official crates.io registry (&#96;https://crates.io&#96;) only.</p></details>

货物包使用 `"registryType": "cargo"` 在 `server.json` 中。 例如：

<details class="mcp-en"><summary>英文对照</summary><p>Cargo packages use &#96;"registryType": "cargo"&#96; in &#96;server.json&#96;. For example:</p></details>

*json server.json highlight9*

<pre v-pre><code>{&#10;  "$schema": "https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json",&#10;  "name": "io.github.username/widget-mcp",&#10;  "title": "Widget",&#10;  "description": "Rust-native MCP server",&#10;  "version": "0.3.0",&#10;  "packages": [&#10;    {&#10;      "registryType": "cargo",&#10;      "identifier": "widget-mcp",&#10;      "version": "0.3.0",&#10;      "transport": {&#10;        "type": "stdio"&#10;      }&#10;    }&#10;  ]&#10;}</code></pre>

### 运行时模式

货运运行时间模式与npm/PyPI/NuGet不同。 `cargo install <crate>` 将编译的二进制在PATH上放在 `~/.cargo/bin` ，之后 MCP 客户端直接以名称引用。 不存在相当于 `npx` (npm), `uvx` (PyPI)，或 `dnx` (NuGet,.NET 10 SDK Preview 6+)的每集调用跑车——安装为一次性，执行为二进制名称。 以上"货运例"故意省略 `runtimeHint` ，原因如下。

<details class="mcp-en"><summary>英文对照</summary><p>Cargo's runtime model differs from npm/PyPI/NuGet. &#96;cargo install &lt;crate&gt;&#96; places the compiled binary on PATH at &#96;~/.cargo/bin&#96;, after which MCP clients invoke it directly by name. There is no per-invocation runner equivalent to &#96;npx&#96; (npm), &#96;uvx&#96; (PyPI), or &#96;dnx&#96; (NuGet, .NET 10 SDK Preview 6+) — install is one-time, execution is by binary name. The Cargo example above intentionally omits &#96;runtimeHint&#96; for this reason.</p></details>

Rust MCP 作者有两条一流的发行路径：

<details class="mcp-en"><summary>英文对照</summary><p>Rust MCP authors have two first-class distribution paths:</p></details>

- 货物( `registryType: cargo` )——通过箱型。io进行源头分配。 终端用户需要 Rust 工具链 ( `rustup` ) 运行 `cargo install` . 与通常出版的Rust CLI 方法一致，对 Rust 生态系统来说是奇观的。

<details class="mcp-en"><summary>英文对照</summary><p>- Cargo (&#96;registryType: cargo&#96;) — source-distributed via crates.io. End users need the Rust toolchain (&#96;rustup&#96;) to run &#96;cargo install&#96;. Idiomatic for the Rust ecosystem and consistent with how Rust CLIs are typically published.</p></details>

- MCPB ( `registryType: mcpb` ) ——通过 GitHub 或GitLab发行的预建二进制。 终端用户不需要工具链。 如果优先级是"不需要Rust工具链"，那么正确的选择。

<details class="mcp-en"><summary>英文对照</summary><p>- MCPB (&#96;registryType: mcpb&#96;) — prebuilt binary distributed via GitHub or GitLab Releases. End users need no toolchain. Right choice if the priority is "no Rust toolchain required."</p></details>

两条路径都得到支持;选择是作者的。 货物原生支持的存在，因此Rust作者如果喜欢源头分配，就不会被迫进入MCPB二进制包的工作。

<details class="mcp-en"><summary>英文对照</summary><p>Both paths are supported; the choice is the author's. Cargo native support exists so Rust authors who prefer source distribution are not forced into the MCPB binary-packaging workaround.</p></details>

### 所有权核查

MCP 注册通过检查包RADEME中是否存在 `mcp-name: $SERVER_NAME` 字符串(该字符串被制成HTML，并由kentles.io的静态CDN服务)来验证货物包的所有权。 `$SERVER_NAME` 部分 必须 与 `server.json` 的服务器名称匹配。 例如：

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry verifies ownership of Cargo packages by checking for the existence of an &#96;mcp-name: $SERVER_NAME&#96; string in the package README (which is rendered to HTML and served by crates.io's static CDN). The &#96;$SERVER_NAME&#96; portion MUST match the server name from &#96;server.json&#96;. For example:</p></details>

*markdown README.md highlight5*

<pre v-pre><code># Widget MCP Server&#10;&#10;A Rust-native MCP server for widget operations.&#10;&#10;- MCP Registry name: `mcp-name: io.github.username/widget-mcp`</code></pre>

货物特定获取器：不同于PyPI和NuGet(在它们的README渲染中保留HTML注释),kridges.io在markdown\_HTML转换时会将HTML注释脱落。 用于 PyPI/ NuGet 的“ 隐藏- 注释” 格式对货物不起作用—— 符号不会出现在验证器检查的 HTML 中。 货运作者必须包括 `mcp-name:` 符号作为可见的减值文本。 Links 一节中一个简单的圆形是推荐的图案。

<details class="mcp-en"><summary>英文对照</summary><p>Cargo-specific gotcha: Unlike PyPI and NuGet (which preserve HTML comments in their README rendering), crates.io strips HTML comments during markdown→HTML conversion. The &#96;&#96; hidden-comment form that works for PyPI/NuGet does not work for cargo — the token will not appear in the rendered HTML the validator inspects. Cargo authors must include the &#96;mcp-name:&#96; token as visible markdown text. A simple bullet in the Links section is the recommended pattern.</p></details>

## 挂载/ OCI 图像

对于Docker/OCI图像， MCP 注册处目前支持：

<details class="mcp-en"><summary>英文对照</summary><p>For Docker/OCI images, the MCP Registry currently supports:</p></details>

- 吊顶枢纽 ( `docker.io` )

<details class="mcp-en"><summary>英文对照</summary><p>- Docker Hub (&#96;docker.io&#96;)</p></details>

- GitHub 容器登记( `ghcr.io` )

<details class="mcp-en"><summary>英文对照</summary><p>- GitHub Container Registry (&#96;ghcr.io&#96;)</p></details>

- Quay.io ( `quay.io` ) (中文(简体) ).

<details class="mcp-en"><summary>英文对照</summary><p>- Quay.io (&#96;quay.io&#96;)</p></details>

- Google Artifact Register(任何 `*.pkg.dev` 域)

<details class="mcp-en"><summary>英文对照</summary><p>- Google Artifact Registry (any &#96;*.pkg.dev&#96; domain)</p></details>

- Azure容器登记处( `*.azurecr.io` )

<details class="mcp-en"><summary>英文对照</summary><p>- Azure Container Registry (&#96;*.azurecr.io&#96;)</p></details>

- 微软容器登记簿( `mcr.microsoft.com` )

<details class="mcp-en"><summary>英文对照</summary><p>- Microsoft Container Registry (&#96;mcr.microsoft.com&#96;)</p></details>

Docker/OCI图像在 `server.json` 中使用 `"registryType": "oci"` . 例如：

<details class="mcp-en"><summary>英文对照</summary><p>Docker/OCI images use &#96;"registryType": "oci"&#96; in &#96;server.json&#96;. For example:</p></details>

*json server.json highlight9*

<pre v-pre><code>{&#10;  "$schema": "https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json",&#10;  "name": "io.github.username/kubernetes-manager-mcp",&#10;  "title": "Kubernetes Manager",&#10;  "description": "Deploy and manage Kubernetes resources",&#10;  "version": "1.0.0",&#10;  "packages": [&#10;    {&#10;      "registryType": "oci",&#10;      "identifier": "docker.io/yourusername/kubernetes-manager-mcp:1.0.0",&#10;      "transport": {&#10;        "type": "stdio"&#10;      }&#10;    }&#10;  ]&#10;}</code></pre>

`identifier` 的格式是 `registry/namespace/repository:tag` . 例如 `docker.io/user/app:1.0.0` , `ghcr.io/user/app:1.0.0` ，或 `quay.io/myorg/my-mcp-server:1.0.0` . 标记也可以指定为摘要。

<details class="mcp-en"><summary>英文对照</summary><p>The format of &#96;identifier&#96; is &#96;registry/namespace/repository:tag&#96;. For example, &#96;docker.io/user/app:1.0.0&#96;, &#96;ghcr.io/user/app:1.0.0&#96;, or &#96;quay.io/myorg/my-mcp-server:1.0.0&#96;. The tag can also be specified as a digest.</p></details>

### 所有权核查

MCP 注册通过检查 `io.modelcontextprotocol.server.name` 注释来验证Docker/OCI图像的所有权。 `io.modelcontextprotocol.server.name` 注解 必须 的值与服务器名称来自 `server.json` 的匹配。 例如：

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry verifies ownership of Docker/OCI images by checking for an &#96;io.modelcontextprotocol.server.name&#96; annotation. The value of the &#96;io.modelcontextprotocol.server.name&#96; annotation MUST match the server name from &#96;server.json&#96;. For example:</p></details>

*dockerfile Dockerfile*

<pre v-pre><code>LABEL io.modelcontextprotocol.server.name="io.github.username/kubernetes-manager-mcp"</code></pre>

## MCPB 软件包

对于MCPB包， MCP 登记系统目前支持通过 GitHub 或GitLab发布托管的MCPB文物。

<details class="mcp-en"><summary>英文对照</summary><p>For MCPB packages, the MCP Registry currently supports MCPB artifacts hosted via GitHub or GitLab releases.</p></details>

MCPB包在 `server.json` 中使用 `"registryType": "mcpb"` . 例如：

<details class="mcp-en"><summary>英文对照</summary><p>MCPB packages use &#96;"registryType": "mcpb"&#96; in &#96;server.json&#96;. For example:</p></details>

*json server.json highlight9*

<pre v-pre><code>{&#10;  "$schema": "https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json",&#10;  "name": "io.github.username/image-processor-mcp",&#10;  "title": "Image Processor",&#10;  "description": "Process and transform images with various filters",&#10;  "version": "1.0.0",&#10;  "packages": [&#10;    {&#10;      "registryType": "mcpb",&#10;      "identifier": "https://github.com/username/image-processor-mcp/releases/download/v1.0.0/image-processor.mcpb",&#10;      "fileSha256": "fe333e598595000ae021bd27117db32ec69af6987f507ba7a63c90638ff633ce",&#10;      "transport": {&#10;        "type": "stdio"&#10;      }&#10;    }&#10;  ]&#10;}</code></pre>

### 核查

MCPB包 URL ( `identifier` in `server.json` 必须 包含了字符串"mcp". 这可以作为 `.mcpb` 文件扩展名的一部分，也可以以寄存器的名义。

<details class="mcp-en"><summary>英文对照</summary><p>The MCPB package URL (&#96;identifier&#96; in &#96;server.json&#96;) MUST contain the string "mcp". That can be as part of the &#96;.mcpb&#96; file extension or in the name of the repository.</p></details>

`server.json` 必须 中的包元数据包括一个带有MCPB 文物的 SHA-256 散列的 `fileSha256` 属性，可以使用 `openssl` 命令计算：

<details class="mcp-en"><summary>英文对照</summary><p>The package metadata in &#96;server.json&#96; MUST include a &#96;fileSha256&#96; property with a SHA-256 hash of the MCPB artifact, which can be computed using the &#96;openssl&#96; command:</p></details>

*bash*

<pre v-pre><code>openssl dgst -sha256 image-processor.mcpb</code></pre>

MCP 注册处不验证这种散列;然而， MCP 客户端在安装前确实验证了散列，以确保文件的完整性。 下游登记册也可实施自己的审定。

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry does not validate this hash; however, MCP clients do validate the hash before installation to ensure file integrity. Downstream registries may also implement their own validation.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
