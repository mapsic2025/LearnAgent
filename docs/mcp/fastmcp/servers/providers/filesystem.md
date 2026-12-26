---
title: "文件系统提供方"
editLink: false
prev: false
next: false
outline: 2
---

# 文件系统提供方

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/providers/filesystem.mdx) · [中文站对照](https://fastmcp.cn/servers/providers/filesystem)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>从 Python 文件自动发现组件</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Automatic component discovery from Python files</p></details>

**引入版本**　3.0.0

<p v-pre><code>FileSystemProvider</code> 扫描一个目录，用于 Python 文件，并自动注册以 <code>@tool</code> , <code>@resource</code> ，或 <code>@prompt</code> 装饰的函数。 这使得基于文件的组织模式类似于Next.js的路由，其中您的项目结构成为您的组件注册。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>FileSystemProvider</code> scans a directory for Python files and automatically registers functions decorated with <code>@tool</code>, <code>@resource</code>, or <code>@prompt</code>. This enables a file-based organization pattern similar to Next.js routing, where your project structure becomes your component registry.</p></details>

## 为什么文件系统发现

<p v-pre>传统 FastMCP 服务器需要文件之间的协调。 要么您的工具文件导入服务器以调用 <code>@server.tool()</code> ，要么您的服务器文件导入所有的工具模块。 这两种方法都创造了一些开发者所希望避免的耦合。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Traditional FastMCP servers require coordination between files. Either your tool files import the server to call <code>@server.tool()</code>, or your server file imports all the tool modules. Both approaches create coupling that some developers prefer to avoid.</p></details>

<p v-pre><code>FileSystemProvider</code> 取消了这种协调。 每个文件都是自成一体的——它使用独立的装饰器( <code>@tool</code> , <code>@resource</code> , <code>@prompt</code> )，不需要访问服务器实例。 提供者在启动时发现这些文件，这样就可以添加新的工具，而无需修改您的服务器文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>FileSystemProvider</code> eliminates this coordination. Each file is self-contained—it uses standalone decorators (<code>@tool</code>, <code>@resource</code>, <code>@prompt</code>) that don't require access to a server instance. The provider discovers these files at startup, so you can add new tools without modifying your server file.</p></details>

<p v-pre>这是一种一些团队喜欢的公约，不一定对所有项目都更好。 权衡：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is a convention some teams prefer, not necessarily better for all projects. The tradeoffs:</p></details>

<p v-pre>-没有协调：文件不导入服务器;服务器不导入文件</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- No coordination: Files don't import the server; server doesn't import files</p></details>

<p v-pre>- 可预测的命名：函数名称成为组件名称(除非被覆盖)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Predictable naming: Function names become component names (unless overridden)</p></details>

<p v-pre>- 开发模式：可选地重新扫描每个快速迭代请求的文件</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Development mode: Optionally re-scan files on every request for rapid iteration</p></details>

## 快速启动

<p v-pre>创建指向您的组件目录的提供者，然后将其传递到您的服务器。 使用 <code>Path(__file__).parent</code> 来制作相对于您的服务器文件的路径。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a provider pointing to your components directory, then pass it to your server. Use <code>Path(__file__).parent</code> to make the path relative to your server file.</p></details>

`python`

<pre v-pre><code>from pathlib import Path&#10;&#10;from fastmcp import FastMCP&#10;from fastmcp.server.providers import FileSystemProvider&#10;&#10;mcp = FastMCP("MyServer", providers=[FileSystemProvider(Path(__file__).parent / "components")])</code></pre>

<p v-pre>在您的 <code>components/</code> 目录中，创建带有装饰功能的 Python 文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In your <code>components/</code> directory, create Python files with decorated functions.</p></details>

`python`

<pre v-pre><code># components/tools/greet.py&#10;from fastmcp.tools import tool&#10;&#10;@tool&#10;def greet(name: str) -&gt; str:&#10;    """Greet someone by name."""&#10;    return f"Hello, {name}!"</code></pre>

<p v-pre>当服务器启动时， <code>FileSystemProvider</code> 扫描目录，导入所有 Python 文件，并注册它找到的任何装饰功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When the server starts, <code>FileSystemProvider</code> scans the directory, imports all Python files, and registers any decorated functions it finds.</p></details>

## 装饰器

<p v-pre>FastMCP 提供了独立的装饰，标记用于发现的功能： <code>@tool</code> 从 <code>fastmcp.tools</code> , <code>@resource</code> 从 <code>fastmcp.resources</code> , <code>@prompt</code> 从 <code>fastmcp.prompts</code> . 这些支持服务器绑定的装饰器的完整语法——所有相同的参数都一样工作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP provides standalone decorators that mark functions for discovery: <code>@tool</code> from <code>fastmcp.tools</code>, <code>@resource</code> from <code>fastmcp.resources</code>, and <code>@prompt</code> from <code>fastmcp.prompts</code>. These support the full syntax of server-bound decorators—all the same parameters work identically.</p></details>

### @tool

<p v-pre>将函数标为工具。 函数名称默认成为工具名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Mark a function as a tool. The function name becomes the tool name by default.</p></details>

`python`

<pre v-pre><code>from fastmcp.tools import tool&#10;&#10;@tool&#10;def calculate_sum(a: float, b: float) -&gt; float:&#10;    """Add two numbers together."""&#10;    return a + b</code></pre>

<p v-pre>以可选参数自定义工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Customize the tool with optional parameters.</p></details>

`python`

<pre v-pre><code>from fastmcp.tools import tool&#10;&#10;@tool(&#10;    name="add-numbers",&#10;    description="Add two numbers together.",&#10;    tags={"math", "arithmetic"},&#10;)&#10;def add(a: float, b: float) -&gt; float:&#10;    return a + b</code></pre>

<p v-pre>装饰器支持标准工具选项： <code>name</code> , <code>title</code> , <code>description</code> , <code>icons</code> , <code>tags</code> , <code>output_schema</code> , <code>annotations</code> , <code>meta</code> , <code>version</code> , <code>timeout</code> , <code>auth</code> , <code>task</code> , <code>run_in_thread</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The decorator supports the standard tool options: <code>name</code>, <code>title</code>, <code>description</code>, <code>icons</code>, <code>tags</code>, <code>output_schema</code>, <code>annotations</code>, <code>meta</code>, <code>version</code>, <code>timeout</code>, <code>auth</code>, <code>task</code>, and <code>run_in_thread</code>.</p></details>

### @resource

<p v-pre>将函数标为资源。 与 <code>@tool</code> 不同， <code>@resource</code> 装饰器需要URI的论证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Mark a function as a resource. Unlike <code>@tool</code>, the <code>@resource</code> decorator requires a URI argument.</p></details>

`python`

<pre v-pre><code>from fastmcp.resources import resource&#10;&#10;@resource("config://app")&#10;def get_app_config() -&gt; str:&#10;    """Get application configuration."""&#10;    return '{"version": "1.0"}'</code></pre>

<p v-pre>带有模板参数的URI创建了资源模板。 提供者根据URI是否包含 <code>&#123;parameters&#125;</code> 或函数是否有参数，自动检测是注册静态资源还是模板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>URIs with template parameters create resource templates. The provider automatically detects whether to register a static resource or a template based on whether the URI contains <code>&#123;parameters&#125;</code> or the function has arguments.</p></details>

`python`

<pre v-pre><code>from fastmcp.resources import resource&#10;&#10;@resource("users://{user_id}/profile")&#10;def get_user_profile(user_id: str) -&gt; str:&#10;    """Get a user's profile by ID."""&#10;    return f'{{"id": "{user_id}", "name": "User"}}'</code></pre>

<p v-pre>装饰器支持： <code>uri</code> (需要), <code>name</code> , <code>title</code> , <code>description</code> , <code>icons</code> , <code>mime_type</code> , <code>tags</code> , <code>annotations</code> , <code>meta</code> , <code>version</code> , <code>auth</code> , <code>security</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The decorator supports: <code>uri</code> (required), <code>name</code>, <code>title</code>, <code>description</code>, <code>icons</code>, <code>mime_type</code>, <code>tags</code>, <code>annotations</code>, <code>meta</code>, <code>version</code>, <code>auth</code>, and <code>security</code>.</p></details>

### @prompt

<p v-pre>将函数标为快速模板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Mark a function as a prompt template.</p></details>

`python testskip`

<pre v-pre><code>from fastmcp.prompts import prompt&#10;&#10;@prompt&#10;def code_review(code: str, language: str = "python") -&gt; str:&#10;    """Generate a code review prompt."""&#10;    return f"Please review this {language} code:\n\n```{language}\n{code}\n```"</code></pre>

`python`

<pre v-pre><code>from fastmcp.prompts import prompt&#10;&#10;@prompt(name="explain-concept", tags={"education"})&#10;def explain(topic: str) -&gt; str:&#10;    """Generate an explanation prompt."""&#10;    return f"Explain {topic} using clear examples and analogies."</code></pre>

<p v-pre>装饰器支持： <code>name</code> , <code>title</code> , <code>description</code> , <code>icons</code> , <code>tags</code> , <code>meta</code> , <code>version</code> , <code>auth</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The decorator supports: <code>name</code>, <code>title</code>, <code>description</code>, <code>icons</code>, <code>tags</code>, <code>meta</code>, <code>version</code>, and <code>auth</code>.</p></details>

## 目录结构

<p v-pre>目录结构纯粹是组织性的。 提供者对全部 <code>.py</code> 文件进行递归扫描，无论它们都包含在哪个子目录中。 子目录如 <code>tools/</code> , <code>resources/</code> , <code>prompts/</code> 都是帮助你组织代码的可选公约。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The directory structure is purely organizational. The provider recursively scans all <code>.py</code> files regardless of which subdirectory they're in. Subdirectories like <code>tools/</code>, <code>resources/</code>, and <code>prompts/</code> are optional conventions that help you organize code.</p></details>

`text`

<pre v-pre><code>components/&#10;├── tools/&#10;│   ├── greeting.py      # @tool functions&#10;│   └── calculator.py    # @tool functions&#10;├── resources/&#10;│   └── config.py        # @resource functions&#10;└── prompts/&#10;    └── assistant.py     # @prompt functions</code></pre>

<p v-pre>也可以将所有组件放入一个单一文件，或者按照特性而不是类型来组织。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can also put all components in a single file or organize by feature rather than type.</p></details>

`text`

<pre v-pre><code>components/&#10;├── user_management.py   # @tool, @resource, @prompt for users&#10;├── billing.py           # @tool, @resource for billing&#10;└── analytics.py         # @tool for analytics</code></pre>

## 发现规则

<p v-pre>提供者在扫描时遵循这些规则：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The provider follows these rules when scanning:</p></details>

<table v-pre><tbody><tr><th>第 11 条</th><th>行为</th></tr><tr><td>文件扩展名</td><td>只有 <code>.py</code> 文件被扫描</td></tr><tr><td><code>__init__.py</code></td><td>跳过( 用于包结构，而非组件)</td></tr><tr><td><code>__pycache__</code></td><td>跳过</td></tr><tr><td>私人名称</td><td>模块属性，以 <code>_</code> 开头，即使装饰，也会被忽略</td></tr><tr><td>无装饰器</td><td>没有 <code>@tool</code> , <code>@resource</code> ，或 <code>@prompt</code> 的文件被默默跳过</td></tr><tr><td>多个组件</td><td>单个文件可以包含任何多个装饰功能</td></tr></tbody></table>

### 软件包导入

<p v-pre>如果您的目录包含一个 <code>__init__.py</code> 文件，提供者导入文件为 proper Python 包成员。 这意味着在您的组件目录中相对导入的工作正确。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If your directory contains an <code>__init__.py</code> file, the provider imports files as proper Python package members. This means relative imports work correctly within your components directory.</p></details>

`python`

<pre v-pre><code># components/__init__.py exists&#10;&#10;# components/tools/greeting.py&#10;from fastmcp.tools import tool&#10;&#10;from ..helpers import format_name  # Relative imports work&#10;&#10;&#10;@tool&#10;def greet(name: str) -&gt; str:&#10;    return f"Hello, {format_name(name)}!"</code></pre>

<p v-pre>没有 <code>__init__.py</code> ，文件直接使用 <code>importlib.util.spec_from_file_location</code> 导入。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Without <code>__init__.py</code>, files are imported directly using <code>importlib.util.spec_from_file_location</code>.</p></details>

## 重新装入模式

<p v-pre>在开发过程中，您可能希望组件文件的更改不重新启动服务器而生效。 启用重新装入模式，可以在每次请求中重新扫描目录。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>During development, you may want changes to component files to take effect without restarting the server. Enable reload mode to re-scan the directory on every request.</p></details>

`python`

<pre v-pre><code>from pathlib import Path&#10;&#10;from fastmcp.server.providers import FileSystemProvider&#10;&#10;provider = FileSystemProvider(Path(__file__).parent / "components", reload=True)</code></pre>

<p v-pre>与 <code>reload=True</code> ，提供方：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>With <code>reload=True</code>, the provider:</p></details>

<p v-pre>1. 重新发现每个请求中的全部文件 Python</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Re-discovers all Python files on each request</p></details>

<p v-pre>2. 将发现自有模块装入新的命名空间，并在同一扫描过程中进行兄弟进口</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Loads discovery-owned modules into fresh namespaces and reuses sibling imports made during the same scan</p></details>

<p v-pre>3. 更新组件登记册，使之包含任何新的、修改的或已删除的组件</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Updates the component registry with any new, modified, or removed components</p></details>

<p v-pre>发现集外的宿主应用程序和依赖性已经导入的模块缓存。 重新启动服务器以接收这些模块的更改。 如果您的应用程序在提供者装入后从提供者目录中导入一个模块，则您的引用在重新装入新鲜副本时保留该版本，因此在创建提供者之前导入共享的帮助器，或者将其保存在目录之外。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Modules already imported by the host application and dependencies outside the discovery set stay cached. Restart the server to pick up changes in those modules. If your application imports a module from the provider's directory after the provider has loaded it, your reference keeps that version while reloads load fresh copies, so import shared helpers before creating the provider or keep them outside its directory.</p></details>

**警告**

<p v-pre>重新装入模式会给每个请求增加间接费用。 只在开发期间使用，不在生产中使用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Reload mode adds overhead to every request. Use it only during development, not in production.</p></details>

## 错误处理

<p v-pre>当文件无法导入或构建其组件(语法错误，缺失依赖，不支持的工具签名等)时，提供者会登录一个警告，跳过该文件，并继续扫描其他文件。 其他文件的组件在启动和重新装入时仍然可用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When a file fails to import or construct its components (syntax error, missing dependency, unsupported tool signature, etc.), the provider logs a warning, skips that file, and continues scanning other files. Components from other files remain available at startup and during reloads.</p></details>

`text`

<pre v-pre><code>WARNING - Failed to load /path/to/broken.py: No module named 'missing_dep'</code></pre>

<p v-pre>提供者跟踪文件失败，并且只有在文件修改时间变化时重新登录警告。 这可以防止在重装模式下反复扫描破损文件时的日志垃圾邮件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The provider tracks which files have failed and only re-logs warnings when the file's modification time changes. This prevents log spam when a broken file is repeatedly scanned in reload mode.</p></details>

<p v-pre>检查 <code>provider.failed_files</code> 以显示最近负载的故障，包括组件注册错误的快照。 每个条目都绘制出文件路径，以查看其错误消息。 您可以使用此程序执行更严格的启动政策，而无需再次导入文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Inspect <code>provider.failed_files</code> for a snapshot of failures from the most recent load, including component registration errors. Each entry maps a file path to its error message. You can use this to enforce a stricter startup policy without importing the files again.</p></details>

## 示例项目

<p v-pre>完整的例子可在 <code>examples/filesystem-provider/</code> 的存储器中找到。 结构表明建议的组织。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A complete example is available in the repository at <code>examples/filesystem-provider/</code>. The structure demonstrates the recommended organization.</p></details>

`text`

<pre v-pre><code>examples/filesystem-provider/&#10;├── server.py                    # Server entry point&#10;└── components/&#10;    ├── tools/&#10;    │   ├── greeting.py          # greet, farewell tools&#10;    │   └── calculator.py        # add, multiply tools&#10;    ├── resources/&#10;    │   └── config.py            # Static and templated resources&#10;    └── prompts/&#10;        └── assistant.py         # code_review, explain prompts</code></pre>

<p v-pre>服务器入口最小。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The server entry point is minimal.</p></details>

`python`

<pre v-pre><code>from pathlib import Path&#10;&#10;from fastmcp import FastMCP&#10;from fastmcp.server.providers import FileSystemProvider&#10;&#10;provider = FileSystemProvider(&#10;    root=Path(__file__).parent / "components",&#10;    reload=True,&#10;)&#10;&#10;mcp = FastMCP("FilesystemDemo", providers=[provider])</code></pre>

<p v-pre>与 <code>fastmcp run examples/filesystem-provider/server.py</code> 运行或与 <code>fastmcp inspect examples/filesystem-provider/server.py</code> 检查。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Run with <code>fastmcp run examples/filesystem-provider/server.py</code> or inspect with <code>fastmcp inspect examples/filesystem-provider/server.py</code>.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
