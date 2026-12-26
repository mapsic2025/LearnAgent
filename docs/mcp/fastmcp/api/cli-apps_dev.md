---
title: "fastmcp.cli.apps_dev"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.cli.apps_dev

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-cli-apps_dev.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-cli-apps_dev)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>本地预览 FastMCPApp UIs 的 Dev 服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Dev server for previewing FastMCPApp UIs locally.</p></details>

<p v-pre>在可配置端口上启动用户的 MCP 服务器，然后启动轻量级 Starlette dev服务器，该服务器：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Starts the user's MCP server on a configurable port, then starts a lightweight Starlette dev server that:</p></details>

<p v-pre>- 服务于一个基于预发工具的拾取器在GET/</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Serves a Prefab-based tool picker at GET /</p></details>

<p v-pre>- 用户服务器的代理/mcp(避免浏览器 CORS 限制)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Proxies /mcp to the user's server (avoids browser CORS restrictions)</p></details>

<p v-pre>- 服务于 AppBridge主机页面获取/启动</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Serves the AppBridge host page at GET /launch</p></details>

<p v-pre>主机页面使用@modelcontextprotocol/ext-apps连接到 MCP 服务器，并在iframe内使选定的UI工具生效。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The host page uses @modelcontextprotocol/ext-apps to connect to the MCP server and render the selected UI tool inside an iframe.</p></details>

<p v-pre>启动序列 -- --</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Startup sequence ----------------</p></details>

<p v-pre>1. 从 npm 下载 ext-apps app-bridge.js 并补补丁其赤 <code>@modelcontextprotocol/sdk/…</code> 进口，使用混凝土 esm.sh URLs.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Download ext-apps app-bridge.js from npm and patch its bare <code>@modelcontextprotocol/sdk/…</code> imports to use concrete esm.sh URLs.</p></details>

<p v-pre>2. 检测为 SDK 版本服务的精确 Zod v4 模块 URL，并构建一个导入- 映射条目，将断裂的 <code>v4.mjs</code> (仅再导 <code>&#123;z, default&#125;</code> ) 重导到 <code>v4/classic/index.mjs</code> (正确导出每个命名的 Zod v4 函数)。 导入地图适用于文档中的完整模块图，包括跨原产地的esm.sh模块。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Detect the exact Zod v4 module URL that esm.sh serves for that SDK version and build an import-map entry that redirects the broken <code>v4.mjs</code> (which only re-exports <code>&#123;z, default&#125;</code>) to <code>v4/classic/index.mjs</code> (which correctly exports every named Zod v4 function). Import maps apply to the full module graph in the document, including cross-origin esm.sh modules.</p></details>

<p v-pre>3. 既服务于补丁JS，又服务于从dev服务器导入-map JSON.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Serve both the patched JS and the import-map JSON from the dev server.</p></details>

## 函数

### `run_dev_apps`

`python`

<pre v-pre><code>run_dev_apps(server_spec: str) -&gt; None</code></pre>

<p v-pre>启动 FastMCPAPpp 服务器的全 Dev 环境。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Start the full dev environment for a FastMCPApp server.</p></details>

<p v-pre>在*mcp_port* 上启动用户的 MCP 服务器，在*dev_port* 上启动 Prefab dev UI(在用户服务器上使用 /mcp 代理)，然后打开浏览器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Starts the user's MCP server on *mcp_port*, starts the Prefab dev UI on *dev_port* (with an /mcp proxy to the user's server), then opens the browser.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
