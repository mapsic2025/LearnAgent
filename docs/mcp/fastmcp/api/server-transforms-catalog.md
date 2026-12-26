---
title: "fastmcp.server.transforms.catalog"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.transforms.catalog

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-transforms-catalog.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-transforms-catalog)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>用于需要读取真组件目录的变换的基类。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Base class for transforms that need to read the real component catalog.</p></details>

<p v-pre>一些变换 <code>list_tools()</code> 输出时使用合成组件(如搜索接口)，同时在调用时仍然需要访问*real*(auth-filtered)目录。 <code>CatalogTransform</code> 提供绕行机械，使子类可以调用 <code>get_tool_catalog()</code> 而不会触发自己的替换逻辑。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Some transforms replace <code>list_tools()</code> output with synthetic components (e.g. a search interface) while still needing access to the *real* (auth-filtered) catalog at call time. <code>CatalogTransform</code> provides the bypass machinery so subclasses can call <code>get_tool_catalog()</code> without triggering their own replacement logic.</p></details>

<p v-pre>复入烦恼。曰。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Re-entrancy problem -------------------</p></details>

<p v-pre>当一个合成工具处理器调用 <code>get_tool_catalog()</code> ，即呼唤 <code>ctx.fastmcp.list_tools()</code> ，后者重新进入变换管道——包括*this*变换的 <code>list_tools()</code> . 如果子类直接覆盖 <code>list_tools()</code> ，重新进入的调用会再次击中子类的替换逻辑(返回合成工具而不是真正的目录). A <code>super()</code> 调用无法阻止这一点，因为 Python 调用后不能短路一个方法 <code>super()</code> 返回。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>When a synthetic tool handler calls <code>get_tool_catalog()</code>, that calls <code>ctx.fastmcp.list_tools()</code> which re-enters the transform pipeline — including *this* transform's <code>list_tools()</code>. If the subclass overrides <code>list_tools()</code> directly, the re-entrant call would hit the subclass's replacement logic again (returning synthetic tools instead of the real catalog). A <code>super()</code> call can't prevent this because Python can't short-circuit a method after <code>super()</code> returns.</p></details>

<p v-pre>解： <code>CatalogTransform</code> 拥有 <code>list_tools()</code> ，并使用per-intance <code>ContextVar</code> 来检测再入的调用。 在绕行期间，它通过该基地 <code>Transform.list_tools()</code> (一个无-op). 否则，它代表了 <code>transform_tools()</code> ——取代逻辑所居住的亚类钩子。 资源、提示和资源模板的相同模式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Solution: <code>CatalogTransform</code> owns <code>list_tools()</code> and uses a per-instance <code>ContextVar</code> to detect re-entrant calls. During bypass, it passes through to the base <code>Transform.list_tools()</code> (a no-op). Otherwise, it delegates to <code>transform_tools()</code> — the subclass hook where replacement logic lives. Same pattern for resources, prompts, and resource templates.</p></details>

<p v-pre>这与 <code>Provider._list_tools()</code> 公约(产生原始组件，没有论据)不同。 <code>transform_tools()</code> 接收当前目录并返回一个变换的版本。 鲜明的名称避免了两种模式之间的混淆。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This is *not* the same as the <code>Provider._list_tools()</code> convention (which produces raw components with no arguments). <code>transform_tools()</code> receives the current catalog and returns a transformed version. The distinct name avoids confusion between the two patterns.</p></details>

<p v-pre>用法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Usage::</p></details>

<p v-pre>类 MyTransform( CatalogTransform): async def transform_tools( self，工具): 返回 [self._make_search_tool()]</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>class MyTransform(CatalogTransform): async def transform_tools(self, tools): return [self._make_search_tool()]</p></details>

<p v-pre>def_make_search_tool(self):async def search(ctx:上下文=无): real_tools=等待self.get_tool_catalog(ctx)... return Tool. from_函数(fn=search, name="search") 互联网档案馆的存檔，存档日期2014-03-02.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>def _make_search_tool(self): async def search(ctx: Context = None): real_tools = await self.get_tool_catalog(ctx) ... return Tool.from_function(fn=search, name="search")</p></details>

## 类

### `CatalogTransform`

<p v-pre>需要访问真实组件目录的变换。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Transform that needs access to the real component catalog.</p></details>

<p v-pre>子类比比 <code>transform_tools()</code> / <code>transform_resources()</code> / <code>transform_prompts()</code> / <code>transform_resource_templates()</code> 而不是 <code>list_*()</code> 方法。 基类拥有 <code>list_*()</code> ，并自动处理重入绕行——子类从 <code>get_*_catalog()</code> 中从未看到重入的调用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Subclasses override <code>transform_tools()</code> / <code>transform_resources()</code> / <code>transform_prompts()</code> / <code>transform_resource_templates()</code> instead of the <code>list_*()</code> methods. The base class owns <code>list_*()</code> and handles re-entrant bypass automatically — subclasses never see re-entrant calls from <code>get_*_catalog()</code>.</p></details>

<p v-pre><code>get_*_catalog()</code> 方法通过临时设置绕行旗来获取真实(自动-过滤)的目录，这样这个变换的 <code>list_*()</code> 就可以通过而不调用子类钩。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>get_*_catalog()</code> methods fetch the real (auth-filtered) catalog by temporarily setting a bypass flag so that this transform's <code>list_*()</code> passes through without calling the subclass hook.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `list_tools`

`python`

<pre v-pre><code>list_tools(self, tools: Sequence[Tool]) -&gt; Sequence[Tool]</code></pre>

#### `list_resources`

`python`

<pre v-pre><code>list_resources(self, resources: Sequence[Resource]) -&gt; Sequence[Resource]</code></pre>

#### `list_resource_templates`

`python`

<pre v-pre><code>list_resource_templates(self, templates: Sequence[ResourceTemplate]) -&gt; Sequence[ResourceTemplate]</code></pre>

#### `list_prompts`

`python`

<pre v-pre><code>list_prompts(self, prompts: Sequence[Prompt]) -&gt; Sequence[Prompt]</code></pre>

#### `transform_tools`

`python`

<pre v-pre><code>transform_tools(self, tools: Sequence[Tool]) -&gt; Sequence[Tool]</code></pre>

<p v-pre>变换工具目录。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Transform the tool catalog.</p></details>

<p v-pre>覆盖此方法来替换，过滤，或增强工具列表。 默认执行经过不变。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Override this method to replace, filter, or augment the tool listing. The default implementation passes through unchanged.</p></details>

<p v-pre>Do Not overce <code>list_tools()</code> directly—当 <code>get_tool_catalog()</code> 读取真正的目录时，基类会用它来处理重入绕行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Do NOT override <code>list_tools()</code> directly — the base class uses it to handle re-entrant bypass when <code>get_tool_catalog()</code> reads the real catalog.</p></details>

#### `transform_resources`

`python`

<pre v-pre><code>transform_resources(self, resources: Sequence[Resource]) -&gt; Sequence[Resource]</code></pre>

<p v-pre>变换资源目录。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Transform the resource catalog.</p></details>

<p v-pre>覆盖此方法来替换，过滤，或增强资源列表。 默认执行经过不变。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Override this method to replace, filter, or augment the resource listing. The default implementation passes through unchanged.</p></details>

<p v-pre>Do Not overce <code>list_resources()</code> directly—当 <code>get_resource_catalog()</code> 读取真正的目录时，基类会用它来处理重入绕行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Do NOT override <code>list_resources()</code> directly — the base class uses it to handle re-entrant bypass when <code>get_resource_catalog()</code> reads the real catalog.</p></details>

#### `transform_resource_templates`

`python`

<pre v-pre><code>transform_resource_templates(self, templates: Sequence[ResourceTemplate]) -&gt; Sequence[ResourceTemplate]</code></pre>

<p v-pre>转换资源模板目录。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Transform the resource template catalog.</p></details>

<p v-pre>覆盖此方法来替换，过滤或增强模板列表。 默认执行经过不变。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Override this method to replace, filter, or augment the template listing. The default implementation passes through unchanged.</p></details>

<p v-pre>Do Not overce <code>list_resource_templates()</code> directly—当 <code>get_resource_template_catalog()</code> 读取真正的目录时，基类会用它来处理重入绕行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Do NOT override <code>list_resource_templates()</code> directly — the base class uses it to handle re-entrant bypass when <code>get_resource_template_catalog()</code> reads the real catalog.</p></details>

#### `transform_prompts`

`python`

<pre v-pre><code>transform_prompts(self, prompts: Sequence[Prompt]) -&gt; Sequence[Prompt]</code></pre>

<p v-pre>转换快速目录。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Transform the prompt catalog.</p></details>

<p v-pre>取代、过滤或增强快速列名的方法。 默认执行经过不变。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Override this method to replace, filter, or augment the prompt listing. The default implementation passes through unchanged.</p></details>

<p v-pre>Do Not overce <code>list_prompts()</code> directly—当 <code>get_prompt_catalog()</code> 读取真正的目录时，基类会用它来处理重入绕行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Do NOT override <code>list_prompts()</code> directly — the base class uses it to handle re-entrant bypass when <code>get_prompt_catalog()</code> reads the real catalog.</p></details>

#### `get_tool_catalog`

`python`

<pre v-pre><code>get_tool_catalog(self, ctx: Context) -&gt; Sequence[Tool]</code></pre>

<p v-pre>获取真正的工具目录，绕过这个变换。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Fetch the real tool catalog, bypassing this transform.</p></details>

<p v-pre>结果是按名称来进行调试，这样每个工具只返回最高版本——匹配协议处理器在线上暴露的是什么。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The result is deduplicated by name so that only the highest version of each tool is returned — matching what protocol handlers expose on the wire.</p></details>

<p v-pre>模型可能看不到的工具不包括在内。 一种目录被模型读作工具输出而不是广告为 <code>tools/list</code> ，因此过滤光谱的宿主永远不会对其适用——这是声明可以执行的唯一地点。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tools the model may not see are excluded. A catalog is read by the model as tool output rather than advertised as <code>tools/list</code>, so the host filtering the spec relies on never applies to it — this is the only place the declaration can be enforced.</p></details>

<p v-pre>可见度在分解后检查，在版本上实际到达一个赤裸的名字。 先检查一下会让一个模型可见的旧版本广告一个其最高版本只有app-的版本，而这个调用会运行这个版本，没有人显示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Visibility is checked after deduplication, on the version a bare name actually reaches. Checking first would let a model-visible older version advertise a name whose highest version is app-only, and the call would run the version nobody was shown.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>ctx</code> :当前请求上下文。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ctx</code>: The current request context.</p></details>

<p v-pre>- <code>run_middleware</code> :是否在内部调用中运行中间软件。 默认为True 是因为通常从一个工具处理器中调用，列表_ 工具中间软件尚未运行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>run_middleware</code>: Whether to run middleware on the inner call. Defaults to True because this is typically called from a tool handler where list_tools middleware has not yet run.</p></details>

#### `get_resource_catalog`

`python`

<pre v-pre><code>get_resource_catalog(self, ctx: Context) -&gt; Sequence[Resource]</code></pre>

<p v-pre>获取真实的资源目录，绕过此变换。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Fetch the real resource catalog, bypassing this transform.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>ctx</code> :当前请求上下文。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ctx</code>: The current request context.</p></details>

<p v-pre>- <code>run_middleware</code> :是否在内部调用中运行中间软件。 默认为True 是因为通常从列表_ 资源中间软件尚未运行的工具处理器中调用此功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>run_middleware</code>: Whether to run middleware on the inner call. Defaults to True because this is typically called from a tool handler where list_resources middleware has not yet run.</p></details>

#### `get_prompt_catalog`

`python`

<pre v-pre><code>get_prompt_catalog(self, ctx: Context) -&gt; Sequence[Prompt]</code></pre>

<p v-pre>获取真正的快速目录，绕过这个变换。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Fetch the real prompt catalog, bypassing this transform.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>ctx</code> :当前请求上下文。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ctx</code>: The current request context.</p></details>

<p v-pre>- <code>run_middleware</code> :是否在内部调用中运行中间软件。 默认为True 是因为通常从一个列表_ promps 中间软件尚未运行的工具处理器中调用此功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>run_middleware</code>: Whether to run middleware on the inner call. Defaults to True because this is typically called from a tool handler where list_prompts middleware has not yet run.</p></details>

#### `get_resource_template_catalog`

`python`

<pre v-pre><code>get_resource_template_catalog(self, ctx: Context) -&gt; Sequence[ResourceTemplate]</code></pre>

<p v-pre>获取真实的资源模板目录，绕过此变换。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Fetch the real resource template catalog, bypassing this transform.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>ctx</code> :当前请求上下文。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>ctx</code>: The current request context.</p></details>

<p v-pre>- <code>run_middleware</code> :是否在内部调用中运行中间软件。 默认为True 是因为通常从列表_ reformat_templates 中间软件尚未运行的工具处理器中调用此功能。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>run_middleware</code>: Whether to run middleware on the inner call. Defaults to True because this is typically called from a tool handler where list_resource_templates middleware has not yet run.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
