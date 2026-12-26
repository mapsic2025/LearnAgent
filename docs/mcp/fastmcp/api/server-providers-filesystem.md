---
title: "fastmcp.server.providers.filesystem"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.providers.filesystem

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-providers-filesystem.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-providers-filesystem)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>文件系统提供器用于基于文件系统的组件的发现。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FileSystemProvider for filesystem-based component discovery.</p></details>

<p v-pre>FileSystem Provider扫描一个目录，用于 Python 文件，导入它们，并注册任何找到的工具，资源，资源调试，或快速对象。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FileSystemProvider scans a directory for Python files, imports them, and registers any Tool, Resource, ResourceTemplate, or Prompt objects found.</p></details>

<p v-pre>组件使用自立方块工具、立方块资源以及立方块的立方块：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Components are created using the standalone decorators from fastmcp.tools, fastmcp.resources, and fastmcp.prompts:</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example:</p></details>

`python`

<pre v-pre><code># In mcp/tools.py&#10;from fastmcp.tools import tool&#10;&#10;@tool&#10;def greet(name: str) -&gt; str:&#10;    return f"Hello, {name}!"&#10;&#10;# In main.py&#10;from pathlib import Path&#10;&#10;from fastmcp import FastMCP&#10;from fastmcp.server.providers import FileSystemProvider&#10;&#10;mcp = FastMCP("MyServer", providers=[FileSystemProvider(Path(__file__).parent / "mcp")])</code></pre>

## 类

### `FileSystemProvider`

<p v-pre>从文件系统中发现组件的提供方。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Provider that discovers components from the filesystem.</p></details>

<p v-pre>扫描一个目录 Python 文件，并登记找到的任何工具、资源、资源模板或提示对象。 使用独立的装饰器创建组件：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Scans a directory for Python files and registers any Tool, Resource, ResourceTemplate, or Prompt objects found. Components are created using the standalone decorators:</p></details>

<p v-pre>-@ 工具来自 fastmcp.tools (英语)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- @tool from fastmcp.tools</p></details>

<p v-pre>-@ 资源来自 fastmcp.resources</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- @resource from fastmcp.resources</p></details>

<p v-pre>-@ prompt from fastmcp.promps (英语).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- @prompt from fastmcp.prompts</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>root</code> :要扫描的根目录。 默认为当前目录。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>root</code>: Root directory to scan. Defaults to current directory.</p></details>

<p v-pre>- <code>reload</code> :如果True，则在每个请求(dev模式)上重新扫描文件。 默认为 False( 扫描一次，缓存结果)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>reload</code>: If True, re-scan files on every request (dev mode). Defaults to False (scan once at init, cache results).</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `failed_files`

`python`

<pre v-pre><code>failed_files(self) -&gt; Mapping[Path, str]</code></pre>

<p v-pre>无法导入、构建或注册组件的文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Files that failed to import, construct, or register components.</p></details>

<p v-pre>返回的映射是最近负载的快照。 进口和施工失败被记录为警告，注册失败被记录为错误。 需要严格启动策略的应用程序可以检查此属性，而无需再次导入模块。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The returned mapping is a snapshot of the most recent load. Import and construction failures are logged as warnings, registration failures as errors. Applications that need a strict startup policy can inspect this property without importing the modules again.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
