---
title: "安装与验证"
editLink: false
prev: false
next: false
outline: 2
---

# 安装与验证

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/getting-started/installation.mdx) · [中文站对照](https://fastmcp.cn/getting-started/installation)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>安装 FastMCP 并验证环境。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Install FastMCP and verify your setup</p></details>

## 安装 FastMCP

<p v-pre>推荐使用 uv 安装和管理 FastMCP。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>We recommend using uv to install and manage FastMCP.</p></details>

[uv](https://docs.astral.sh/uv/getting-started/installation/)

`bash`

<pre v-pre><code>uv add fastmcp</code></pre>

<p v-pre>也可以使用 pip。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Or with pip:</p></details>

`bash`

<pre v-pre><code>pip install fastmcp</code></pre>

### 可选依赖

<p v-pre>特定功能有独立的可选依赖，例如后台任务需要这样安装。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP provides optional extras for specific features. For example, to install the background tasks extra:</p></details>

`bash`

<pre v-pre><code>pip install "fastmcp[tasks]"</code></pre>

<p v-pre>任务系统详见后台任务指南。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See Background Tasks for details on the task system.</p></details>

[后台任务](/mcp/fastmcp/servers/tasks)

### 验证安装

<p v-pre>运行以下命令检查安装是否成功。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To verify that FastMCP is installed correctly, you can run the following command:</p></details>

`bash`

<pre v-pre><code>fastmcp version</code></pre>

<p v-pre>输出格式大致如下。这里保留上游示例的版本号，实际以当前环境为准。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You should see output like the following:</p></details>

`bash`

<pre v-pre><code>$ fastmcp version&#10;&#10;FastMCP version:                           4.0.0&#10;MCP version:                                2.0.0&#10;Python version:                            3.12.2&#10;Platform:            macOS-15.3.1-arm64-arm-64bit&#10;FastMCP root path:            ~/Developer/fastmcp</code></pre>

### 依赖许可

**提示**

<p v-pre>FastMCP 命令行依赖 Cyclopts。较早的 Cyclopts 通过 rich-rst 1.x 引入 docutils，其许可可能触发合规审查。rich-rst 2 已移除这项依赖，全新安装会解析到第 2 版。如果现有环境扫描出 docutils，请同时升级以下两个包。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP depends on Cyclopts for its CLI. Older Cyclopts installs pull in docutils through rich-rst 1.x, and docutils has licensing that can trigger compliance reviews. rich-rst 2 no longer depends on docutils, and a fresh install resolves to rich-rst 2. If a scan flags docutils in an existing environment, upgrade both packages:</p></details>

`bash`

<pre v-pre><code>pip install -U cyclopts rich-rst</code></pre>

<p v-pre>背景见相关问题讨论。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See this issue for background.</p></details>

[this issue](https://github.com/BrianPugh/cyclopts/issues/672)

## 升级

### 从 FastMCP 3.0 升级

<p v-pre>多数 FastMCP 3 服务器无需改动即可在第 4 版运行。详见迁移指南。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Most FastMCP 3 servers run on 4 without changes. See Upgrading from FastMCP 3 for the breaks that do exist, and What's New for what the new version adds.</p></details>

[从 FastMCP 3 迁移](/mcp/fastmcp/getting-started/upgrading/from-fastmcp-3) · [FastMCP 4 新特性](/mcp/fastmcp/getting-started/whats-new)

### 从 FastMCP 2.0 升级

<p v-pre>请按迁移指南核对变更。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See the Upgrade Guide for a complete list of breaking changes and migration steps.</p></details>

[从 FastMCP 2 迁移](/mcp/fastmcp/getting-started/upgrading/from-fastmcp-2)

### 从 MCP SDK 迁移

<p v-pre>先确认你使用的 <code>mcp</code> 版本和服务端 API，再选择对应的指南。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Which guide you want depends on which <code>mcp</code> version you're on and which of its two server APIs you used.</p></details>

#### 从高层服务端 API 迁移

<p v-pre>若通过 SDK v1 的 <code>from mcp.server.fastmcp import FastMCP</code> 使用 FastMCP 1.0，大多数服务器只需修改导入语句。SDK v1 迁移指南也说明了这条路线通常比直接迁移到 SDK v2 更简单的原因。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you're using FastMCP 1.0 via SDK v1 (meaning you import FastMCP as <code>from mcp.server.fastmcp import FastMCP</code>), upgrading is straightforward — for most servers it's a single import change. See Upgrading from MCP SDK v1, which also explains why that route is usually easier than moving to MCP SDK v2.</p></details>

[从 MCP SDK v1 迁移](/mcp/fastmcp/getting-started/upgrading/from-mcp-sdk-v1)

<p v-pre>如果已经使用 SDK v2 的 <code>MCPServer</code>，迁移主要涉及重命名，详见 SDK v2 迁移指南。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you already moved to SDK v2 and write against <code>MCPServer</code>, see Upgrading from MCP SDK v2 — that migration is mostly renaming.</p></details>

[从 MCP SDK v2 迁移](/mcp/fastmcp/getting-started/upgrading/from-mcp-sdk-v2)

#### 从底层服务端 API 迁移

<p v-pre>若直接使用 <code>mcp</code> 包里的 <code>Server</code> 类，查看处理器注册方式。使用 <code>@server.list_tools()</code> 等装饰器的属于 SDK v1，构造时传入 <code>on_list_tools=</code> 的属于 SDK v2。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you built your server directly on the <code>mcp</code> package's <code>Server</code> class, the guide you want depends on how its handlers are registered. Decorators like <code>@server.list_tools()</code> mean SDK v1 — see Upgrading from the Low-Level SDK v1. Handlers passed to the constructor as <code>on_list_tools=</code> mean SDK v2 — see Upgrading from the Low-Level SDK v2.</p></details>

[从底层 SDK v1 迁移](/mcp/fastmcp/getting-started/upgrading/from-low-level-sdk-v1) · [从底层 SDK v2 迁移](/mcp/fastmcp/getting-started/upgrading/from-low-level-sdk-v2)

## 故障排查

### 用 pip 升级后无法导入 fastmcp

<p v-pre>仅影响用 <code>pip</code> 从 FastMCP 3.2 或更早版本升级至 3.3 及以上版本的情况。全新安装和 uv 升级不受影响。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This affects one specific case: upgrading to FastMCP 3.3 or later from FastMCP 3.2 or earlier with <code>pip</code>. Fresh installs and <code>uv</code> upgrades are unaffected, so you can skip this unless you did exactly that.</p></details>

<p v-pre>如果升级后立即出现 <code>import fastmcp</code> 报 <code>ModuleNotFoundError</code>，或 <code>from fastmcp import FastMCP</code> 报 <code>ImportError</code>，可能有部分文件被误删。先强制重装。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If <code>import fastmcp</code> raises <code>ModuleNotFoundError</code>, or <code>from fastmcp import FastMCP</code> raises <code>ImportError</code>, immediately after the upgrade, your install is in a half-removed state. Reinstall in a single step:</p></details>

`bash`

<pre v-pre><code>pip install --force-reinstall fastmcp</code></pre>

<p v-pre>若仍无法解决，卸载两个发行包，再重新安装。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If that doesn't resolve it, remove both distributions and reinstall from a clean state:</p></details>

`bash`

<pre v-pre><code>pip uninstall -y fastmcp fastmcp-slim&#10;pip install fastmcp</code></pre>

<p v-pre>从 3.3 开始，可导入的代码从 <code>fastmcp</code> 发行包移到了 <code>fastmcp-slim</code>。pip 可能先安装新文件，再依据旧包清单删除相同路径的文件。uv 先卸载再安装，因此不受影响。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP 3.3 moved the importable code from the <code>fastmcp</code> distribution into <code>fastmcp-slim</code>. During a single-command <code>pip</code> upgrade, pip can install the new files and then delete them while uninstalling the old <code>fastmcp</code> distribution, whose file manifest still lists those paths. <code>uv</code> uninstalls before it installs, so it is unaffected.</p></details>

## 版本策略

<p v-pre>FastMCP 基于语义化版本管理。为跟上 MCP 协议演进，必要时次版本升级也会引入不兼容变更，例如从 4.1.x 升到 4.2.0。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP follows semantic versioning with pragmatic adaptations for the rapidly evolving MCP ecosystem. Breaking changes may occur in minor versions (e.g., 4.1.x to 4.2.0) when necessary to stay current with the MCP Protocol.</p></details>

<p v-pre>生产环境请使用锁文件或固定精确版本。下面是上游展示的两种依赖写法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For production use, use a lockfile or pin an exact version:</p></details>

`text`

<pre v-pre><code>fastmcp==4.0.5    # Good - an exact version&#10;fastmcp&gt;=4.0.0    # Bad - may install breaking changes</code></pre>

<p v-pre>公开 API 范围、弃用和不兼容变更的处理方式详见版本与发布策略。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>See the full versioning and release policy for details on our public API, deprecation practices, and breaking change philosophy.</p></details>

[版本与发布](/mcp/fastmcp/development/releases)

## 参与 FastMCP 开发

<p v-pre>贡献指南涵盖开发环境、测试套件、提交前钩子和代码标准。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The Contributing Guide covers setting up a development environment, running the test suite and pre-commit hooks, and the standards we hold contributed code to.</p></details>

[参与贡献](/mcp/fastmcp/development/contributing)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
