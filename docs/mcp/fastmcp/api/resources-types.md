---
title: "fastmcp.resources.types"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.resources.types

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-resources-types.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-resources-types)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>具体资源落实情况。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Concrete resource implementations.</p></details>

## 类

### `TextResource`

<p v-pre>从字符串读取的资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A resource that reads from a string.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `read`

`python`

<pre v-pre><code>read(self) -&gt; ResourceResult</code></pre>

<p v-pre>读读文本内容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Read the text content.</p></details>

### `BinaryResource`

<p v-pre>读取字节的资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A resource that reads from bytes.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `read`

`python`

<pre v-pre><code>read(self) -&gt; ResourceResult</code></pre>

<p v-pre>读取二进制内容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Read the binary content.</p></details>

### `FileResource`

<p v-pre>从文件读取的资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A resource that reads from a file.</p></details>

<p v-pre>设置为_binary=True 以二进制数据读取文件，而不是文本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Set is_binary=True to read file as binary data instead of text.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `validate_absolute_path`

`python`

<pre v-pre><code>validate_absolute_path(cls, path: Path) -&gt; Path</code></pre>

<p v-pre>确保路径是绝对的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Ensure path is absolute.</p></details>

#### `set_binary_from_mime_type`

`python`

<pre v-pre><code>set_binary_from_mime_type(self) -&gt; Self</code></pre>

<p v-pre>设定为基于 mime_ 类型的二进制，如果未明确设置的话。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Set is_binary based on mime_type if not explicitly set.</p></details>

#### `read`

`python`

<pre v-pre><code>read(self) -&gt; ResourceResult</code></pre>

<p v-pre>读取文件内容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Read the file content.</p></details>

### `HttpResource`

<p v-pre>读取 HTTP 端点的资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A resource that reads from an HTTP endpoint.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `read`

`python`

<pre v-pre><code>read(self) -&gt; ResourceResult</code></pre>

<p v-pre>读取 HTTP 内容。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Read the HTTP content.</p></details>

### `DirectoryResource`

<p v-pre>一个在目录中列出文件的资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>A resource that lists files in a directory.</p></details>

<p v-pre>方法：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Methods:</p></details>

#### `validate_absolute_path`

`python`

<pre v-pre><code>validate_absolute_path(cls, path: Path) -&gt; Path</code></pre>

<p v-pre>确保路径是绝对的。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Ensure path is absolute.</p></details>

#### `list_files`

`python`

<pre v-pre><code>list_files(self) -&gt; list[Path]</code></pre>

<p v-pre>在目录中列出文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>List files in the directory.</p></details>

#### `read`

`python`

<pre v-pre><code>read(self) -&gt; ResourceResult</code></pre>

<p v-pre>读取目录列表。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Read the directory listing.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
