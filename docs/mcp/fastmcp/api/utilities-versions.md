---
title: "fastmcp.utilities.versions"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.utilities.versions

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-utilities-versions.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-utilities-versions)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>版本比较组件版本的效用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Version comparison utilities for component versioning.</p></details>

<p v-pre>本单元提供各种设施，用于比较组件版本。 版本是首先尝试解析为PEP 440版本的字符串(使用 <code>packaging</code> 库)，倒回到词典字符串比较。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides utilities for comparing component versions. Versions are strings that are first attempted to be parsed as PEP 440 versions (using the <code>packaging</code> library), falling back to lexicographic string comparison.</p></details>

<p v-pre>示例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Examples:</p></details>

<p v-pre>- "1","2","10" → 解析为PEP 440，比较成语化(1&lt; 2&lt; 10)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- "1", "2", "10" → parsed as PEP 440, compared semantically (1 &lt; 2 &lt; 10)</p></details>

<p v-pre>- "1.0", "2.0" → parsed as PEP 440</p>

<p v-pre>- "v1.0" → 'v' prefix stripped, parsed as "1.0"</p>

<p v-pre>- "2025-01-15" → not valid PEP 440, compared as strings</p>

<p v-pre>-无 − 最低种类(未转换组件)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- None → sorts lowest (unversioned components)</p></details>

## 函数

### `parse_version_key`

`python`

<pre v-pre><code>parse_version_key(version: str | None) -&gt; VersionKey</code></pre>

<p v-pre>将版本字符串分析为可排序键。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Parse a version string into a sortable key.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>version</code> :版本字符串，或无用于未转录。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>version</code>: The version string, or None for unversioned.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 适合排序的版本Key。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A VersionKey suitable for sorting.</p></details>

### `version_sort_key`

`python`

<pre v-pre><code>version_sort_key(component: FastMCPComponent) -&gt; tuple[VersionKey, str]</code></pre>

<p v-pre>获取基于其版本的组件的排序键。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Get a sort key for a component based on its version.</p></details>

<p v-pre>用排序( ) 或最大( ) 来按版本排序组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use with sorted() or max() to order components by version.</p></details>

<p v-pre>键是 <code>(VersionKey, raw)</code> 拖拉。 <code>VersionKey</code> 由PEP440语义(或用于非PEP440字符串的词典)所下达的命令;原始版本字符串是一种定型的断线器，这样，其版本为PEP440等效但拼写不同的两个组件(例如。 <code>"1"</code> 和 <code>"1.0"</code> )被按登记令重制而成。 原始的领带断层只影响等效的版本链接，从不影响主版本顺序，因此范围/平等匹配(直接使用 <code>VersionKey</code> )不变。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The key is a <code>(VersionKey, raw)</code> tuple. The <code>VersionKey</code> orders by PEP 440 semantics (or lexicographically for non-PEP 440 strings); the raw version string is a deterministic tie-breaker so that two components whose versions are PEP 440-equivalent but spelled differently (e.g. <code>"1"</code> and <code>"1.0"</code>) are ordered reproducibly instead of by registration order. The raw tie-breaker only affects equivalent-version ties and never the primary version order, so range/equality matching (which uses <code>VersionKey</code> directly) is unchanged.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>component</code> :获取排序键的组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>component</code>: The component to get a sort key for.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 确定性，可分类 <code>(VersionKey, raw)</code> 拖拉机。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A deterministic, sortable <code>(VersionKey, raw)</code> tuple.</p></details>

### `compare_versions`

`python`

<pre v-pre><code>compare_versions(a: str | None, b: str | None) -&gt; int</code></pre>

<p v-pre>比较两个版本的字符串。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Compare two version strings.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>a</code> :第一版字符串(或无).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>a</code>: First version string (or None).</p></details>

<p v-pre>- <code>b</code> :第二版字符串(或无).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>b</code>: Second version string (or None).</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-1如果&lt; b, 0如果 , 1如果 , 1如果 , 1如果 , .</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- -1 if a &lt; b, 0 if a == b, 1 if a &gt; b.</p></details>

### `is_version_greater`

`python`

<pre v-pre><code>is_version_greater(a: str | None, b: str | None) -&gt; bool</code></pre>

<p v-pre>请检查a版本是否大于b版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Check if version a is greater than version b.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>a</code> :第一版字符串(或无).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>a</code>: First version string (or None).</p></details>

<p v-pre>- <code>b</code> :第二版字符串(或无).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>b</code>: Second version string (or None).</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-如果a&gt; b，假的除外。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- True if a &gt; b, False otherwise.</p></details>

### `max_version`

`python`

<pre v-pre><code>max_version(a: str | None, b: str | None) -&gt; str | None</code></pre>

<p v-pre>返回两个版本中最大的版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Return the greater of two versions.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>a</code> :第一版字符串(或无).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>a</code>: First version string (or None).</p></details>

<p v-pre>- <code>b</code> :第二版字符串(或无).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>b</code>: Second version string (or None).</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 更大的版本，或者说，如果两者都是无的，就无。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The greater version, or None if both are None.</p></details>

### `min_version`

`python`

<pre v-pre><code>min_version(a: str | None, b: str | None) -&gt; str | None</code></pre>

<p v-pre>返回两个版本中较小的版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Return the lesser of two versions.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>a</code> :第一版字符串(或无).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>a</code>: First version string (or None).</p></details>

<p v-pre>- <code>b</code> :第二版字符串(或无).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>b</code>: Second version string (or None).</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 更小的版本，或者如果两者都是无的，则无。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- The lesser version, or None if both are None.</p></details>

### `dedupe_with_versions`

`python`

<pre v-pre><code>dedupe_with_versions(components: Sequence[C], key_fn: Callable[[C], str]) -&gt; list[C]</code></pre>

<p v-pre>按键复制组件，保持最高版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Deduplicate components by key, keeping highest version.</p></details>

<p v-pre>按键分组组件，从每个组中选择最高版本，如果有组件被版本，则将可用版本注入元。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Groups components by key, selects the highest version from each group, and injects available versions into meta if any component is versioned.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>components</code> :组件的顺序来调试。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>components</code>: Sequence of components to deduplicate.</p></details>

<p v-pre>- <code>key_fn</code> :从组件中提取分组密钥的函数。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>key_fn</code>: Function to extract the grouping key from a component.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 复制列表，并注入元的版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Deduplicated list with versions injected into meta.</p></details>

## 类

### `VersionSpec`

<p v-pre>按版本过滤组件的规范。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Specification for filtering components by version.</p></details>

<p v-pre>用于转换和提供商过滤组件到特定版本或版本范围。 未转换组件(version=None)总是匹配任意的光谱。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Used by transforms and providers to filter components to a specific version or version range. Unversioned components (version=None) always match any spec.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>gte</code> :如果设定，只有版本QQ此值匹配。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>gte</code>: If set, only versions &gt;= this value match.</p></details>

<p v-pre>- <code>lt</code> :如果设定，只有版本&lt;此值匹配。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>lt</code>: If set, only versions &lt; this value match.</p></details>

<p v-pre>- <code>eq</code> :如果设定，只有这个精确的版本匹配(gte/lt忽略). 匹配是PEP 440-正态化和 <code>v</code> -前缀不敏感，因此 <code>eq="v1.0"</code> 匹配一个版本为 <code>"1.0"</code> 的组件， <code>eq="1.0"</code> 匹配 <code>"1"</code> (PEP 440将 <code>1</code> 和 <code>1.0</code> 作为同一个版本). 如果一个服务器注册了两个PEP 440等效的相同组件的拼写(如 <code>"1"</code> 和 <code>"1.0"</code> )，它们就是这个谱下的相同版本;其中的选择是决定性(见 <code>version_sort_key</code> )，而不是注册顺序依赖性。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>eq</code>: If set, only this exact version matches (gte/lt ignored). Matching is PEP 440-normalized and <code>v</code>-prefix insensitive, so <code>eq="v1.0"</code> matches a component versioned <code>"1.0"</code>, and <code>eq="1.0"</code> matches <code>"1"</code> (PEP 440 treats <code>1</code> and <code>1.0</code> as the same version). If a server registers two PEP 440-equivalent spellings of the same component (e.g. both <code>"1"</code> and <code>"1.0"</code>), they are the same version under this spec; selection among them is deterministic (see <code>version_sort_key</code>), not registration-order dependent.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `matches`

`python`

<pre v-pre><code>matches(self, version: str | None) -&gt; bool</code></pre>

<p v-pre>检查一个版本是否匹配此规范。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Check if a version matches this spec.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>version</code> :要检查的版本，或无未版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>version</code>: The version to check, or None for unversioned.</p></details>

<p v-pre>- <code>match_none</code> :未变换(无)组件是否匹配。 默认为True 与检索操作的向后兼容性。 过滤时设定为 False(例如，启用/失效)，以排除版本特定规则中未转换组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>match_none</code>: Whether unversioned (None) components match. Defaults to True for backward compatibility with retrieval operations. Set to False when filtering (e.g., enable/disable) to exclude unversioned components from version-specific rules.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>-如果版本符合规范，那么就是真的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- True if the version matches the spec.</p></details>

#### `intersect`

`python`

<pre v-pre><code>intersect(self, other: VersionSpec | None) -&gt; VersionSpec</code></pre>

<p v-pre>返回一个既满足这个规范又满足其他规范的规范。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Return a spec that satisfies both this spec and other.</p></details>

<p v-pre>用于转换，将调用器约束与滤波器约束相结合。 例如，如果一个版本Filter有lt="3.0"，而调用者请求eq="1.0"，则交叉验证"1.0"在范围，并返回准确的谱。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Used by transforms to combine caller constraints with filter constraints. For example, if a VersionFilter has lt="3.0" and caller requests eq="1.0", the intersection validates "1.0" is in range and returns the exact spec.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>other</code> :另一个与"切"相交的谱，或无。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>other</code>: Another spec to intersect with, or None.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 版本Spec，只匹配满足两种规范的版本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- A VersionSpec that matches only versions satisfying both specs.</p></details>

### `VersionKey`

<p v-pre>一个处理None,PEP 440版本，以及字符串的可比版本密钥。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A comparable version key that handles None, PEP 440 versions, and strings.</p></details>

<p v-pre>比较顺序：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Comparison order:</p></details>

<p v-pre>1. 无(未转换) 类型最低</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. None (unversioned) sorts lowest</p></details>

<p v-pre>2. PEP 440 版本按语义版本顺序排序</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. PEP 440 versions sort by semantic version order</p></details>

<p v-pre>3. 无效的版本( 字符串)按词典排序</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Invalid versions (strings) sort lexicographically</p></details>

<p v-pre>4. 比较 PEP 440 vs 字符串时，PEP 440 将首先出现</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. When comparing PEP 440 vs string, PEP 440 comes first</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
