---
title: "fastmcp.server.transforms.visibility"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.server.transforms.visibility

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-server-transforms-visibility.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-server-transforms-visibility)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>可见度转换用于标记组件可见度状态。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Visibility transform for marking component visibility state.</p></details>

<p v-pre>每个可见度实例通过内部元数据标记组件。 多重可见度变换可以堆叠，- 后期变换可以凌驾于前期的变换。 最终过滤在提供方一级进行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Each Visibility instance marks components via internal metadata. Multiple visibility transforms can be stacked - later transforms override earlier ones. Final filtering happens at the Provider level.</p></details>

## 函数

### `is_enabled`

`python`

<pre v-pre><code>is_enabled(component: FastMCPComponent) -&gt; bool</code></pre>

<p v-pre>检查组件是否启用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Check if component is enabled.</p></details>

<p v-pre>返回True，如果：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns True if:</p></details>

<p v-pre>-没有可见标记( 启用默认)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- No visibility mark exists (default is enabled)</p></details>

<p v-pre>- 可见标记是真实的</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Visibility mark is True</p></details>

<p v-pre>如果可见标记为 False，返回 False。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns False if visibility mark is False.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>component</code> :组件待查。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>component</code>: Component to check.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-如果组件应启用/可被客户所使用，则真实性。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- True if component should be enabled/visible to clients.</p></details>

### `get_visibility_rules`

`python`

<pre v-pre><code>get_visibility_rules(context: Context) -&gt; list[dict[str, Any]]</code></pre>

<p v-pre>从会话状态装入可见规则令。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Load visibility rule dicts from session state.</p></details>

<p v-pre>没有会话或客户身份可将其范围扩展至此时，不返回规则。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns no rules when there is no session or no client identity to scope them to.</p></details>

### `save_visibility_rules`

`python`

<pre v-pre><code>save_visibility_rules(context: Context, rules: list[dict[str, Any]]) -&gt; None</code></pre>

<p v-pre>保存可见规则令为会话状态并发送通知。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Save visibility rule dicts to session state and send notifications.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>context</code> :用于保存规则的上下文。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>context</code>: The context to save rules for.</p></details>

<p v-pre>- <code>rules</code> :要保存的能见度规则。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>rules</code>: The visibility rules to save.</p></details>

<p v-pre>- <code>components</code> :关于哪些组件类型受到影响的可选提示。 如果没有，请发送所有类型的通知(安全默认)。 如果提供，只发送特定类型的通知。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>components</code>: Optional hint about which component types are affected. If None, sends notifications for all types (safe default). If provided, only sends notifications for specified types.</p></details>

### `create_visibility_transforms`

`python`

<pre v-pre><code>create_visibility_transforms(rules: list[dict[str, Any]]) -&gt; list[Visibility]</code></pre>

<p v-pre>将规则 dicts 转换为可见性。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Convert rule dicts to Visibility transforms.</p></details>

### `get_session_transforms`

`python`

<pre v-pre><code>get_session_transforms(context: Context) -&gt; list[Visibility]</code></pre>

<p v-pre>从 Statestore 获取会话特定可见度的变换。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get session-specific Visibility transforms from state store.</p></details>

### `enable_components`

`python`

<pre v-pre><code>enable_components(context: Context) -&gt; None</code></pre>

<p v-pre>只启用此会话的匹配标准。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Enable components matching criteria for this session only.</p></details>

<p v-pre>届会规则凌驾于全球变换之上。 规则累积——每次调用都会为会话增加一条新规则。 后标记凌驾于前一种标记(可见性转换语义).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Session rules override global transforms. Rules accumulate - each call adds a new rule to the session. Later marks override earlier ones (Visibility transform semantics).</p></details>

<p v-pre>只向本会话发送通知：工具列表更改通知，资源列表更改通知，以及快速列表更改通知。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Sends notifications to this session only: ToolListChangedNotification, ResourceListChangedNotification, and PromptListChangedNotification.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>context</code> :本届会议的背景。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>context</code>: The context for this session.</p></details>

<p v-pre>- <code>names</code> :组件名称或URI匹配。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>names</code>: Component names or URIs to match.</p></details>

<p v-pre>- <code>keys</code> :要匹配的组件密钥(例如&#123;'tool\:my_tool@v1&#125;)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>keys</code>: Component keys to match (e.g., &#123;"tool\:my_tool@v1"&#125;).</p></details>

<p v-pre>- <code>version</code> :组件版本 spec tomatch.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>version</code>: Component version spec to match.</p></details>

<p v-pre>- <code>tags</code> :要匹配的标记(组件必须至少有一个).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>tags</code>: Tags to match (component must have at least one).</p></details>

<p v-pre>- <code>components</code> :要匹配的组件类型(例如&#123;'工具',"即时"&#125;).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>components</code>: Component types to match (e.g., &#123;"tool", "prompt"&#125;).</p></details>

<p v-pre>- <code>match_all</code> :如果真，无论其他标准如何，都匹配所有组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>match_all</code>: If True, matches all components regardless of other criteria.</p></details>

### `disable_components`

`python`

<pre v-pre><code>disable_components(context: Context) -&gt; None</code></pre>

<p v-pre>只禁用此会话的匹配标准组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Disable components matching criteria for this session only.</p></details>

<p v-pre>届会规则凌驾于全球变换之上。 规则累积——每次调用都会为会话增加一条新规则。 后标记凌驾于前一种标记(可见性转换语义).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Session rules override global transforms. Rules accumulate - each call adds a new rule to the session. Later marks override earlier ones (Visibility transform semantics).</p></details>

<p v-pre>只向本会话发送通知：工具列表更改通知，资源列表更改通知，以及快速列表更改通知。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Sends notifications to this session only: ToolListChangedNotification, ResourceListChangedNotification, and PromptListChangedNotification.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>context</code> :本届会议的背景。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>context</code>: The context for this session.</p></details>

<p v-pre>- <code>names</code> :组件名称或URI匹配。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>names</code>: Component names or URIs to match.</p></details>

<p v-pre>- <code>keys</code> :要匹配的组件密钥(例如&#123;'tool\:my_tool@v1&#125;)。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>keys</code>: Component keys to match (e.g., &#123;"tool\:my_tool@v1"&#125;).</p></details>

<p v-pre>- <code>version</code> :组件版本 spec tomatch.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>version</code>: Component version spec to match.</p></details>

<p v-pre>- <code>tags</code> :要匹配的标记(组件必须至少有一个).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>tags</code>: Tags to match (component must have at least one).</p></details>

<p v-pre>- <code>components</code> :要匹配的组件类型(例如&#123;'工具',"即时"&#125;).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>components</code>: Component types to match (e.g., &#123;"tool", "prompt"&#125;).</p></details>

<p v-pre>- <code>match_all</code> :如果真，无论其他标准如何，都匹配所有组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>match_all</code>: If True, matches all components regardless of other criteria.</p></details>

### `reset_visibility`

`python`

<pre v-pre><code>reset_visibility(context: Context) -&gt; None</code></pre>

<p v-pre>清除全部会话可见度规则。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Clear all session visibility rules.</p></details>

<p v-pre>使用此选项可以重置会话的可见度，以返回全局默认值。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use this to reset session visibility back to global defaults.</p></details>

<p v-pre>只向本会话发送通知：工具列表更改通知，资源列表更改通知，以及快速列表更改通知。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Sends notifications to this session only: ToolListChangedNotification, ResourceListChangedNotification, and PromptListChangedNotification.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>context</code> :本届会议的背景。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>context</code>: The context for this session.</p></details>

### `apply_session_transforms`

`python`

<pre v-pre><code>apply_session_transforms(components: Sequence[ComponentT]) -&gt; Sequence[ComponentT]</code></pre>

<p v-pre>应用会话特定可见度转换到组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Apply session-specific visibility transforms to components.</p></details>

<p v-pre>此帮助者应用会话级的启用/ 失效规则，将组件标记为可见状态。 会话变换由于基于标记的语义(后标记胜出)而压倒了全局变换。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This helper applies session-level enable/disable rules by marking components with their visibility state. Session transforms override global transforms due to mark-based semantics (later marks win).</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>components</code> :应用会话的组件转换为。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>components</code>: The components to apply session transforms to.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 应用了会话转换的组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The components with session transforms applied.</p></details>

## 类

### `Visibility`

<p v-pre>设置匹配组件的可见度状态。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Sets visibility state on matching components.</p></details>

<p v-pre>不过滤内含 - 仅标记有可见度状态的组件。 链中的后期变换可以覆盖更早的标记。 最终过滤在提供方一级进行，所有变换运行后进行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Does NOT filter inline - just marks components with visibility state. Later transforms in the chain can override earlier marks. Final filtering happens at the Provider level after all transforms run.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `list_tools`

`python`

<pre v-pre><code>list_tools(self, tools: Sequence[Tool]) -&gt; Sequence[Tool]</code></pre>

<p v-pre>以可见度状态标记工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Mark tools by visibility state.</p></details>

#### `get_tool`

`python`

<pre v-pre><code>get_tool(self, name: str, call_next: GetToolNext) -&gt; Tool | None</code></pre>

<p v-pre>如果找到，请标记工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Mark tool if found.</p></details>

#### `list_resources`

`python`

<pre v-pre><code>list_resources(self, resources: Sequence[Resource]) -&gt; Sequence[Resource]</code></pre>

<p v-pre>按能见度状态标记资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Mark resources by visibility state.</p></details>

#### `get_resource`

`python`

<pre v-pre><code>get_resource(self, uri: str, call_next: GetResourceNext) -&gt; Resource | None</code></pre>

<p v-pre>如果找到，请标记资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Mark resource if found.</p></details>

#### `list_resource_templates`

`python`

<pre v-pre><code>list_resource_templates(self, templates: Sequence[ResourceTemplate]) -&gt; Sequence[ResourceTemplate]</code></pre>

<p v-pre>以可见度状态标记资源模板。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Mark resource templates by visibility state.</p></details>

#### `get_resource_template`

`python`

<pre v-pre><code>get_resource_template(self, uri: str, call_next: GetResourceTemplateNext) -&gt; ResourceTemplate | None</code></pre>

<p v-pre>找到资源模板时标记。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Mark resource template if found.</p></details>

#### `list_prompts`

`python`

<pre v-pre><code>list_prompts(self, prompts: Sequence[Prompt]) -&gt; Sequence[Prompt]</code></pre>

<p v-pre>以可见度状态标记提示。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Mark prompts by visibility state.</p></details>

#### `get_prompt`

`python`

<pre v-pre><code>get_prompt(self, name: str, call_next: GetPromptNext) -&gt; Prompt | None</code></pre>

<p v-pre>找到后立即标记。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Mark prompt if found.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
