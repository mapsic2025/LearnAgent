---
title: "fastmcp.server.providers.base"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.providers.base

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-providers-base.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-providers-base)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>动态 MCP 组件的基建提供商类。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Base Provider class for dynamic MCP components.</p></details>

<p v-pre>本模块提供了 <code>Provider</code> 抽象的功能，用于提供工具，资源，并在运行时动态提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides the <code>Provider</code> abstraction for providing tools, resources, and prompts dynamically at runtime.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from fastmcp.server.providers import Provider&#10;from fastmcp.tools import Tool&#10;&#10;class DatabaseProvider(Provider):&#10;    def __init__(self, db_url: str):&#10;        super().__init__()&#10;        self.db = Database(db_url)&#10;&#10;    async def _list_tools(self) -&gt; list[Tool]:&#10;        rows = await self.db.fetch("SELECT * FROM tools")&#10;        return [self._make_tool(row) for row in rows]&#10;&#10;    async def _get_tool(self, name: str) -&gt; Tool | None:&#10;        row = await self.db.fetchone("SELECT * FROM tools WHERE name = ?", name)&#10;        return self._make_tool(row) if row else None&#10;&#10;mcp = FastMCP("Server", providers=[DatabaseProvider(db_url)])</code></pre>

## 函数

### `hashed_lookup_target`

`python`

<pre v-pre><code>hashed_lookup_target(provider: Provider) -&gt; Tool | None</code></pre>

<p v-pre>在 <code>provider</code> 上找到的工具 a running <code>get_tool_by_hash()</code> ，如果有的话。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The tool a running <code>get_tool_by_hash()</code> on <code>provider</code> found, if any.</p></details>

## 类

### `Provider`

<p v-pre>动态组件提供者的基础类。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Base class for dynamic component providers.</p></details>

<p v-pre>亚类和超级任何你需要的方法。 默认执行返回空列表 /无，因此您只需要执行提供者支持的内容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Subclass and override whichever methods you need. Default implementations return empty lists / None, so you only need to implement what your provider supports.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `required_extensions`

`python`

<pre v-pre><code>required_extensions(self) -&gt; Sequence[ServerExtension]</code></pre>

<p v-pre>扩展名已与此提供者捆绑。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Extensions bundled with this provider.</p></details>

<p v-pre>FastMCP 自动在接收服务器上注册每个扩展的单独实例。 包装扩展必须选择与 <code>auto_register = True</code> 。 明确登记的具有相同识别特征的扩展优先，而不论登记令如何。 综合提供者应包括其子女的延长。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP automatically registers a separate instance of each extension on the receiving server. Bundled extensions must opt in with <code>auto_register = True</code>. An explicitly registered extension with the same identifier takes precedence, regardless of registration order. Composite providers should include their children's extensions.</p></details>

#### `transforms`

`python`

<pre v-pre><code>transforms(self) -&gt; list[Transform]</code></pre>

<p v-pre>所有转换都应用到来自此提供者的组件上。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>All transforms applied to components from this provider.</p></details>

#### `add_transform`

`python`

<pre v-pre><code>add_transform(self, transform: Transform) -&gt; None</code></pre>

<p v-pre>添加到此提供者的变换。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Add a transform to this provider.</p></details>

<p v-pre>变换在流经提供者时修改组件(工具，资源，提示). 它们是按顺序应用的——首先添加的是内在的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Transforms modify components (tools, resources, prompts) as they flow through the provider. They're applied in order - first added is innermost.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>transform</code> :要加的变换。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>transform</code>: The transform to add.</p></details>

#### `wrap_transform`

`python`

<pre v-pre><code>wrap_transform(self, transform: Transform) -&gt; Provider</code></pre>

<p v-pre>返回一个新提供者，并应用此变换( 不可变换)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Return a new provider with this transform applied (immutable).</p></details>

<p v-pre>与添加_ transform () 使此提供者变异不同，包_ transform () 返回一个新提供者，将这个提供者包起来。 原供养者无不现。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Unlike add_transform() which mutates this provider, wrap_transform() returns a new provider that wraps this one. The original provider is unchanged.</p></details>

<p v-pre>这样做在您想要应用没有副作用的变换时有用，例如在多个集合器中添加相同的提供者，命名空间不同。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is useful when you want to apply transforms without side effects, such as adding the same provider to multiple aggregators with different namespaces.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>transform</code> :要应用的变换。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>transform</code>: The transform to apply.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 一个新的供应商，用应用的变换包扎这个。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A new provider that wraps this one with the transform applied.</p></details>

#### `list_tools`

`python`

<pre v-pre><code>list_tools(self) -&gt; Sequence[Tool]</code></pre>

<p v-pre>列出所有应用的变换工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List tools with all transforms applied.</p></details>

<p v-pre>应用变换顺序：基 → 变换(按顺序). 每个变换都收到前一次变换的结果。 组件可能标记为禁用，但在此不过滤 - 过滤发生在服务器级别，以便让会话转换覆盖。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Applies transforms sequentially: base → transforms (in order). Each transform receives the result from the previous transform. Components may be marked as disabled but are NOT filtered here - filtering happens at the server level to allow session transforms to override.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 工具的变换序列(包括残废工具)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Transformed sequence of tools (including disabled ones).</p></details>

#### `get_tool`

`python`

<pre v-pre><code>get_tool(self, name: str, version: VersionSpec | None = None) -&gt; Tool | None</code></pre>

<p v-pre>用已应用的所有变换的变换名称获取工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get tool by transformed name with all transforms applied.</p></details>

<p v-pre>注意：此方法不过滤已禁用的组件。 服务器 ( FastMCP ) 在所有变换完成后进行启用过滤，允许会话级变换来覆盖提供者级的禁用功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Note: This method does NOT filter disabled components. The Server (FastMCP) performs enabled filtering after all transforms complete, allowing session-level transforms to override provider-level disables.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>name</code> :变身工具名以抬头。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: The transformed tool name to look up.</p></details>

<p v-pre>- <code>version</code> :可选版本过滤器。 如果无，请返回最高版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>version</code>: Optional version filter. If None, returns highest version.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-如果找到工具(可标记为禁用)，如果找不到，则无工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The tool if found (may be marked disabled), None if not found.</p></details>

#### `get_app_tool`

`python`

<pre v-pre><code>get_app_tool(self, app_name: str, tool_name: str) -&gt; Tool | None</code></pre>

<p v-pre>以原名查找一个可应用的可见工具，绕过变形。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Look up an app-visible tool by original name, bypassing transforms.</p></details>

<p v-pre>搜索一个名为 <code>tool_name</code> 的工具，并用给定的应用程序名称标记。 完全跳过变换链。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Searches for a tool named <code>tool_name</code> tagged with the given app name. Skips the transform chain entirely.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-如果找到工具并用指定的应用程序名称标记，否则将无。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The tool if found and tagged with the given app name, else None.</p></details>

#### `get_tool_by_hash`

`python`

<pre v-pre><code>get_tool_by_hash(self, tool_hash: str, tool_name: str) -&gt; Tool | None</code></pre>

<p v-pre>凭借其身份散列获得一个可应用的可见工具，通过 <code>get_tool()</code> .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get an app-visible tool by its identity hash, through <code>get_tool()</code>.</p></details>

<p v-pre>身份散列存活下来的重命名，因此 <code>_get_tool_by_hash()</code> 在这个提供者的变形下找到工具。 它在变身之上的名字来自他们的上市，工具随后被以 <code>get_tool()</code> 在那个名字下查看 <code>get_tool()</code> ，同样的公众查询一个名字调用。 当那个搜索运行时，链条的下方会为自己的名字回答找到的工具，并照常向上查找其他名称，因此变换和 <code>get_tool()</code> 会完全按照自己对一个名字的呼唤的决定，而分享这个名字的不同工具不能取代找到的工具的位置。 找到的工具未遇到的版本约束会被照常查寻，并且只为同一身份接受。 在同一提供者上嵌入同一名称的搜索，而散列搜索则运行到找到的工具中; 搜索结束后，任务会像往常一样在搜索过程中解析名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The identity hash survives renaming, so <code>_get_tool_by_hash()</code> finds the tool beneath this provider's transforms. Its name above the transforms comes from their listing, and the tool is then looked up under that name with <code>get_tool()</code>, the same public lookup a name call uses. While that lookup runs, the bottom of the chain answers the found tool for its own name and looks up every other name as usual, so transforms and <code>get_tool()</code> overrides decide exactly as they would for a name call, while a different tool sharing the name cannot take the found tool's place. A version constraint the found tool does not meet is looked up as usual and accepted only for the same identity. A nested lookup of that same name on this provider while the hashed lookup runs resolves to the found tool; tasks started during the lookup resolve names as usual once it finishes.</p></details>

<p v-pre>注：和 <code>get_tool()</code> 一样，此选项不过滤已禁用的组件。 服务器 ( FastMCP ) 在所有变换后执行启用过滤。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Note: Like <code>get_tool()</code>, this does NOT filter disabled components. The Server (FastMCP) performs enabled filtering after all transforms.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>tool_hash</code> :从 <code>__&lt;hash&gt;_&lt;local_name&gt;</code> 名称中获取的身份散列。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>tool_hash</code>: The identity hash from a <code>__&lt;hash&gt;_&lt;local_name&gt;</code> name.</p></details>

<p v-pre>- <code>tool_name</code> :同名的本地工具名称。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>tool_name</code>: The local tool name from the same name.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-如果找到工具而不隐藏(可标记为禁用)，否则无。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The tool if found and not hidden (may be marked disabled), else None.</p></details>

#### `list_resources`

`python`

<pre v-pre><code>list_resources(self) -&gt; Sequence[Resource]</code></pre>

<p v-pre>列出所有应用的变换资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List resources with all transforms applied.</p></details>

<p v-pre>组件可标为禁用，但在此不过滤。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Components may be marked as disabled but are NOT filtered here.</p></details>

#### `get_resource`

`python`

<pre v-pre><code>get_resource(self, uri: str, version: VersionSpec | None = None) -&gt; Resource | None</code></pre>

<p v-pre>通过所有应用的变换器转换的URI来获取资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get resource by transformed URI with all transforms applied.</p></details>

<p v-pre>注意：此方法不过滤已禁用的组件。 服务器 ( FastMCP ) 在所有变换完成后进行启用过滤。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Note: This method does NOT filter disabled components. The Server (FastMCP) performs enabled filtering after all transforms complete.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>uri</code> :变身资源URI向上看。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>uri</code>: The transformed resource URI to look up.</p></details>

<p v-pre>- <code>version</code> :可选版本过滤器。 如果无，请返回最高版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>version</code>: Optional version filter. If None, returns highest version.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-如果找到资源(可标记为禁用)，如果找不到，则无资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The resource if found (may be marked disabled), None if not found.</p></details>

#### `list_resource_templates`

`python`

<pre v-pre><code>list_resource_templates(self) -&gt; Sequence[ResourceTemplate]</code></pre>

<p v-pre>列出所有应用的变换的资源模板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List resource templates with all transforms applied.</p></details>

<p v-pre>组件可标为禁用，但在此不过滤。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Components may be marked as disabled but are NOT filtered here.</p></details>

#### `get_resource_template`

`python`

<pre v-pre><code>get_resource_template(self, uri: str, version: VersionSpec | None = None) -&gt; ResourceTemplate | None</code></pre>

<p v-pre>通过所有应用的变换器的变换URI来获取资源模板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get resource template by transformed URI with all transforms applied.</p></details>

<p v-pre>注意：此方法不过滤已禁用的组件。 服务器 ( FastMCP ) 在所有变换完成后进行启用过滤。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Note: This method does NOT filter disabled components. The Server (FastMCP) performs enabled filtering after all transforms complete.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>uri</code> :变形模板URI向上看。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>uri</code>: The transformed template URI to look up.</p></details>

<p v-pre>- <code>version</code> :可选版本过滤器。 如果无，请返回最高版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>version</code>: Optional version filter. If None, returns highest version.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-如果找到模板(可标记为禁用)，如果找不到，则无模板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The template if found (may be marked disabled), None if not found.</p></details>

#### `list_prompts`

`python`

<pre v-pre><code>list_prompts(self) -&gt; Sequence[Prompt]</code></pre>

<p v-pre>列出所有应用的变换的提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List prompts with all transforms applied.</p></details>

<p v-pre>组件可标为禁用，但在此不过滤。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Components may be marked as disabled but are NOT filtered here.</p></details>

#### `get_prompt`

`python`

<pre v-pre><code>get_prompt(self, name: str, version: VersionSpec | None = None) -&gt; Prompt | None</code></pre>

<p v-pre>通过所有应用的变换名称获得快速。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get prompt by transformed name with all transforms applied.</p></details>

<p v-pre>注意：此方法不过滤已禁用的组件。 服务器 ( FastMCP ) 在所有变换完成后进行启用过滤。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Note: This method does NOT filter disabled components. The Server (FastMCP) performs enabled filtering after all transforms complete.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>name</code> :变身的快速名称向上看。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>name</code>: The transformed prompt name to look up.</p></details>

<p v-pre>- <code>version</code> :可选版本过滤器。 如果无，请返回最高版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>version</code>: Optional version filter. If None, returns highest version.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-如果找到提示(可标记为禁用)，如果找不到提示，则无提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The prompt if found (may be marked disabled), None if not found.</p></details>

#### `get_tasks`

`python`

<pre v-pre><code>get_tasks(self) -&gt; Sequence[FastMCPComponent]</code></pre>

<p v-pre>返回应登记为后台任务的组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Return components that should be registered as background tasks.</p></details>

<p v-pre>取代定制哪些组件符合任务要求。 默认调用列表QQ方法，应用提供者转换，以及带有 jobs_ config. mode!=“ forbidden” 的组件过滤器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Override to customize which components are task-eligible. Default calls list_* methods, applies provider transforms, and filters for components with task_config.mode != 'forbidden'.</p></details>

<p v-pre>服务器在启动时用于注册函数，使用 Docket .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Used by the server during startup to register functions with Docket.</p></details>

#### `lifespan`

`python`

<pre v-pre><code>lifespan(self) -&gt; AsyncGenerator[None, None]</code></pre>

<p v-pre>用户覆盖的生命周期用于自定义设置和拆解。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>User-overridable lifespan for custom setup and teardown.</p></details>

<p v-pre>取代这种方法来进行针对提供者的初始化，如打开数据库连接，设置外部资源，或者提供者一生所需的其他状态管理。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Override this method to perform provider-specific initialization like opening database connections, setting up external resources, or other state management needed for the provider's lifetime.</p></details>

<p v-pre>生命周期范围与服务器的生命周期范围匹配 - 启动时输出前代码，关闭时输出后代码运行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The lifespan scope matches the server's lifespan - code before yield runs at startup, code after yield runs at shutdown.</p></details>

#### `enable`

`python`

<pre v-pre><code>enable(self) -&gt; Self</code></pre>

<p v-pre>启用匹配所有指定标准的组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Enable components matching all specified criteria.</p></details>

<p v-pre>添加一个显示匹配组件的可见度转换，以显示启用时的匹配组件。 后期的变换会超越前期的变换，因此在禁用后启用，使组件启用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Adds a visibility transform that marks matching components as enabled. Later transforms override earlier ones, so enable after disable makes the component enabled.</p></details>

<p v-pre>仅使用=True，开关即可允许列表模式 -首先禁用所有部件，然后启用匹配组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>With only=True, switches to allowlist mode - first disables everything, then enables matching components.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>names</code> :组件名称或URI以启用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>names</code>: Component names or URIs to enable.</p></details>

<p v-pre>- <code>keys</code> :要启用的组件密钥(例如&#123;'tool\:my_tool@v1&#125;)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>keys</code>: Component keys to enable (e.g., &#123;"tool\:my_tool@v1"&#125;).</p></details>

<p v-pre>- <code>version</code> :组件版本 spec to exerforce(例如版本Spec(eq="v1")或版本Spec(gte="v2")). 未转换组件将不匹配。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>version</code>: Component version spec to enable (e.g., VersionSpec(eq="v1") or VersionSpec(gte="v2")). Unversioned components will not match.</p></details>

<p v-pre>- <code>tags</code> :启用带有这些标记的组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>tags</code>: Enable components with these tags.</p></details>

<p v-pre>- <code>components</code> :要包括的组件类型(如&#123;'工具',"即时"&#125;).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>components</code>: Component types to include (e.g., &#123;"tool", "prompt"&#125;).</p></details>

<p v-pre>- <code>only</code> :如果True，则只允许匹配组件(ALLOLLS模式).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>only</code>: If True, ONLY enable matching components (allowlist mode).</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 自我为方法链。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Self for method chaining.</p></details>

#### `disable`

`python`

<pre v-pre><code>disable(self) -&gt; Self</code></pre>

<p v-pre>禁用匹配所有指定标准的组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Disable components matching all specified criteria.</p></details>

<p v-pre>添加一个能见度转换，将匹配的组件标记为已禁用。 组件可以通过调用具备匹配标准的()功能(后期变换胜出)重新启用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Adds a visibility transform that marks matching components as disabled. Components can be re-enabled by calling enable() with matching criteria (the later transform wins).</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>names</code> :组件名称或URI以禁用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>names</code>: Component names or URIs to disable.</p></details>

<p v-pre>- <code>keys</code> : 禁用组件密钥(例如&#123;'tool\:my_tool@v1&#125;)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>keys</code>: Component keys to disable (e.g., &#123;"tool\:my_tool@v1"&#125;).</p></details>

<p v-pre>- <code>version</code> :组件版本 spe to depulacy(例如版本Spec(eq="v1")或版本Spec(gte="v2")). 未转换组件将不匹配。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>version</code>: Component version spec to disable (e.g., VersionSpec(eq="v1") or VersionSpec(gte="v2")). Unversioned components will not match.</p></details>

<p v-pre>- <code>tags</code> :用这些标记禁用组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>tags</code>: Disable components with these tags.</p></details>

<p v-pre>- <code>components</code> :要包括的组件类型(如&#123;'工具',"即时"&#125;).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>components</code>: Component types to include (e.g., &#123;"tool", "prompt"&#125;).</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 自我为方法链。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Self for method chaining.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
