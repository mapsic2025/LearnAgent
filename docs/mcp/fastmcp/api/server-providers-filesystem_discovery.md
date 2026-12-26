---
title: "fastmcp.server.providers.filesystem_discovery"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.providers.filesystem_discovery

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-providers-filesystem_discovery.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-providers-filesystem_discovery)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>文件发现和模块导入用于基于文件系统的路由的效用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>File discovery and module import utilities for filesystem-based routing.</p></details>

<p v-pre>本单元提供以下功能：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides functions to:</p></details>

<p v-pre>1. 在目录树中发现 Python 文件</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Discover Python files in a directory tree</p></details>

<p v-pre>2. 导入模块(如 __ init_. py 存在，否则直接)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Import modules (as packages if __init__.py exists, else directly)</p></details>

<p v-pre>3. 从导入模块中提取装饰组件( 工具、 资源、 提示对象)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Extract decorated components (Tool, Resource, Prompt objects) from imported modules</p></details>

## 函数

### `discover_files`

`python`

<pre v-pre><code>discover_files(root: Path) -&gt; list[Path]</code></pre>

<p v-pre>递归地在一个目录下发现所有 Python 文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Recursively discover all Python files under a directory.</p></details>

<p v-pre>不包括_init_.py文件(它们用于包结构，而不是组件).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Excludes __init__.py files (they're for package structure, not components).</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>root</code> :要扫描的根目录。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>root</code>: Root directory to scan.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-.py文件路径列表，为确定性顺序排序。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- List of .py file paths, sorted for deterministic order.</p></details>

### `import_module_from_file`

`python`

<pre v-pre><code>import_module_from_file(file_path: Path, provider_root: Path | None = None) -&gt; ModuleType</code></pre>

<p v-pre>导入一个 Python 文件为模块。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Import a Python file as a module.</p></details>

<p v-pre>如果文件是包的一部分(目录有 __init_.py)，则导入它作为合适的包成员(相对的导入工作). 否则，直接使用 spec_ from_file_location导入。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If the file is part of a package (directory has __init__.py), imports it as a proper package member (relative imports work). Otherwise, imports directly using spec_from_file_location.</p></details>

<p v-pre>sys.path仅在进口期间进行修改，并在进口之后立即恢复，因此不会发生永久性污染。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>sys.path is modified only for the duration of the import and restored immediately after, so no permanent pollution occurs.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>file_path</code> : 路径 Python 文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>file_path</code>: Path to the Python file.</p></details>

<p v-pre>- <code>provider_root</code> :提供方的根目录。 防止包根发现从这个边界上走过，进入祖先包。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>provider_root</code>: The provider's root directory. Prevents package root discovery from walking above this boundary into ancestor packages.</p></details>

<p v-pre>- <code>reuse_existing</code> :在当前扫描中较早导入的模块重用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>reuse_existing</code>: Reuse modules imported earlier in the current scan.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 进口的模块。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The imported module.</p></details>

<p v-pre>可能抛出的异常</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Raises:</p></details>

<p v-pre>- <code>ImportError</code> :如果模块无法导入。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ImportError</code>: If the module cannot be imported.</p></details>

### `extract_components`

`python`

<pre v-pre><code>extract_components(module: ModuleType) -&gt; list[FastMCPComponent]</code></pre>

<p v-pre>从模块中提取全部 MCP 组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Extract all MCP components from a module.</p></details>

<p v-pre>扫描工具、资源、资源模板或由独立装饰器创建的提示对象的所有模块属性，或由拥有_fastmcp_元数据的@tool/@resource/@prompt 装饰的函数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Scans all module attributes for instances of Tool, Resource, ResourceTemplate, or Prompt objects created by standalone decorators, or functions decorated with @tool/@resource/@prompt that have __fastmcp__ metadata.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>module</code> :用于扫描的导入模块。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>module</code>: The imported module to scan.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 组件对象列表(工具、资源、资源调试、提示)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- List of component objects (Tool, Resource, ResourceTemplate, Prompt).</p></details>

### `discover_and_import`

`python`

<pre v-pre><code>discover_and_import(root: Path) -&gt; DiscoveryResult</code></pre>

<p v-pre>发现文件，导入模块，并提取组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Discover files, import modules, and extract components.</p></details>

<p v-pre>这是基于文件系统发现的主要切入点。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is the main entry point for filesystem-based discovery.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>root</code> :要扫描的根目录。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>root</code>: Root directory to scan.</p></details>

<p v-pre>- <code>reload</code> :将扫描自有的发现文件导入到新鲜模块对象，重新使用扫描过程中制成的姐妹导入。 应用程序装入的模块被保存。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>reload</code>: Import scan-owned discovered files into fresh module objects, reusing sibling imports made during the scan. Modules loaded by the application are preserved.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 含有组件的发现结果和任何失败的文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- DiscoveryResult with components and any failed files.</p></details>

## 类

### `DiscoveryResult`

<p v-pre>文件系统发现的结果。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Result of filesystem discovery.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
