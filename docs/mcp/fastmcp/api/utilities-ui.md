---
title: "fastmcp.utilities.ui"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.utilities.ui

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-utilities-ui.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-utilities-ui)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>共享的UI 公用设施 FastMCP HTML 页面。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Shared UI utilities for FastMCP HTML pages.</p></details>

<p v-pre>本模块为 OAuth 调用回调，同意页，以及其他用户界面提供可重复使用的HTML/CSS组件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This module provides reusable HTML/CSS components for OAuth callbacks, consent pages, and other user-facing interfaces.</p></details>

## 函数

### `create_page`

`python`

<pre v-pre><code>create_page(content: str, title: str = 'FastMCP', additional_styles: str = '', csp_policy: str = "default-src 'none'; style-src 'unsafe-inline'; img-src https: data:; base-uri 'none'") -&gt; str</code></pre>

<p v-pre>创建一个完整的HTML页面，带有 FastMCP 样式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a complete HTML page with FastMCP styling.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>content</code> : HTML 内容，放在页面中</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>content</code>: HTML content to place inside the page</p></details>

<p v-pre>- <code>title</code> :页标题</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>title</code>: Page title</p></details>

<p v-pre>- <code>additional_styles</code> :包括额外CSS</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>additional_styles</code>: Extra CSS to include</p></details>

<p v-pre>- <code>csp_policy</code> :内容安全政策头值。 如果空字符串", CSP meta 标记会被完全省略。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>csp_policy</code>: Content Security Policy header value. If empty string "", the CSP meta tag is omitted entirely.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 以字符串形式完成 HTML 页面</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Complete HTML page as string</p></details>

### `create_logo`

`python`

<pre v-pre><code>create_logo(icon_url: str | None = None, alt_text: str = 'FastMCP') -&gt; str</code></pre>

<p v-pre>创建标志 HTML。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create logo HTML.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>icon_url</code> :可选自定义图标 URL. 如果未提供，则使用 FastMCP 标志。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>icon_url</code>: Optional custom icon URL. If not provided, uses the FastMCP logo.</p></details>

<p v-pre>- <code>alt_text</code> :用于标志图像的备选文本。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>alt_text</code>: Alt text for the logo image.</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 标识图像标记的 HTML。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- HTML for logo image tag.</p></details>

### `create_status_message`

`python`

<pre v-pre><code>create_status_message(message: str, is_success: bool = True) -&gt; str</code></pre>

<p v-pre>创建带有图标的状态消息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a status message with icon.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>message</code> :状态消息文本</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>message</code>: Status message text</p></details>

<p v-pre>- <code>is_success</code> :成功是真( )，错误是假( )</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>is_success</code>: True for success (✓), False for error (✕)</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 状态消息的 HTML</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- HTML for status message</p></details>

### `create_info_box`

`python`

<pre v-pre><code>create_info_box(content: str, is_error: bool = False, centered: bool = False, monospace: bool = False) -&gt; str</code></pre>

<p v-pre>创建信息框。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create an info box.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>content</code> :信息框的HTML内容</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>content</code>: HTML content for the info box</p></details>

<p v-pre>- <code>is_error</code> :对错误的造型是真实的，对正常的是虚实的</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>is_error</code>: True for error styling, False for normal</p></details>

<p v-pre>- <code>centered</code> : 文本中点的真伪，左对齐的假真</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>centered</code>: True to center the text, False for left-aligned</p></details>

<p v-pre>- <code>monospace</code> :真用灰色单空间字体样式而非蓝色</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>monospace</code>: True to use gray monospace font styling instead of blue</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- HTML 用于信息框</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- HTML for info box</p></details>

### `create_detail_box`

`python`

<pre v-pre><code>create_detail_box(rows: list[tuple[str, str]]) -&gt; str</code></pre>

<p v-pre>创建带有密钥值对的详细框。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a detail box with key-value pairs.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>rows</code> :拖曳物(标签，值)清单</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>rows</code>: List of (label, value) tuples</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- HTML 细节框</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- HTML for detail box</p></details>

### `create_button_group`

`python`

<pre v-pre><code>create_button_group(buttons: list[tuple[str, str, str]]) -&gt; str</code></pre>

<p v-pre>创建一组按钮。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create a group of buttons.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>buttons</code> : 拖曳物(文本、值、cs_类)列表</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>buttons</code>: List of (text, value, css_class) tuples</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- 按钮组的 HTML</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- HTML for button group</p></details>

### `create_secure_html_response`

`python`

<pre v-pre><code>create_secure_html_response(html: str, status_code: int = 200) -&gt; HTMLResponse</code></pre>

<p v-pre>创建带有安全头的 HTML 响应。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Create an HTMLResponse with security headers.</p></details>

<p v-pre>添加X-Frame-Options:DENY 防止每 MCP 次点击劫持攻击安全最佳做法。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Adds X-Frame-Options: DENY to prevent clickjacking attacks per MCP security best practices.</p></details>

<p v-pre>参数</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Args:</p></details>

<p v-pre>- <code>html</code> : HTML 内容返回</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>html</code>: HTML content to return</p></details>

<p v-pre>- <code>status_code</code> : HTTP状态代码</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>status_code</code>: HTTP status code</p></details>

<p v-pre>返回值</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Returns:</p></details>

<p v-pre>- HTML 回复安全请求头</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- HTMLResponse with security headers</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
