---
title: "ChatGPT 集成"
editLink: false
prev: false
next: false
outline: 2
---

# ChatGPT 集成

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/integrations/chatgpt.mdx) · [中文站对照](https://fastmcp.cn/integrations/chatgpt)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>连接 FastMCP 服务器到 ChatGPT 聊天和深层研究模式</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Connect FastMCP servers to ChatGPT in Chat and Deep Research modes</p></details>

<p v-pre>ChatGPT 支持 MCP 服务器通过远程HTTP连接，两种模式：交互对话的聊天模式和全面信息检索的深研究模式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>ChatGPT supports MCP servers through remote HTTP connections in two modes: Chat mode for interactive conversations and Deep Research mode for comprehensive information retrieval.</p></details>

[ChatGPT](https://chatgpt.com/)

**提示**

<p v-pre>聊天模式所需的开发者模式：在正则 ChatGPT 对话中使用 MCP 服务器，您必须首先在您的 ChatGPT 设置中启用开发者模式。 OpenAI 的开发者模式指南列表中包含其中的计划。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Developer Mode Required for Chat Mode: To use MCP servers in regular ChatGPT conversations, you must first enable Developer Mode in your ChatGPT settings. OpenAI's Developer Mode guide lists which plans include it.</p></details>

[OpenAI's Developer Mode guide](https://platform.openai.com/docs/guides/developer-mode)

**说明**

<p v-pre>OpenAI官方 MCP 文档和实例用 FastMCP v2 构建! 从他们的 MCP 文档和开发者模式指南中学习更多。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>OpenAI's official MCP documentation and examples are built with FastMCP v2! Learn more from their MCP documentation and Developer Mode guide.</p></details>

[MCP documentation](https://platform.openai.com/docs/mcp) · [Developer Mode guide](https://platform.openai.com/docs/guides/developer-mode)

## 构建服务器

<p v-pre>首先，让我们创建一个简单的 FastMCP 服务器：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>First, let's create a simple FastMCP server:</p></details>

`python server.py`

<pre v-pre><code>from fastmcp import FastMCP&#10;import random&#10;&#10;mcp = FastMCP("Demo Server")&#10;&#10;@mcp.tool&#10;def roll_dice(sides: int = 6) -&gt; int:&#10;    """Roll a dice with the specified number of sides."""&#10;    return random.randint(1, sides)&#10;&#10;if __name__ == "__main__":&#10;    mcp.run(transport="http", port=8000)</code></pre>

### 部署服务器

<p v-pre>您的服务器必须可以从互联网上访问。 用于开发，使用 <code>ngrok</code> :</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Your server must be accessible from the internet. For development, use <code>ngrok</code>:</p></details>

`bash Terminal 1`

<pre v-pre><code>python server.py</code></pre>

`bash Terminal 2`

<pre v-pre><code>ngrok http 8000</code></pre>

<p v-pre>注意您的公开URL(如 <code>https://abc123.ngrok.io</code> ) 用于下一步。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Note your public URL (e.g., <code>https://abc123.ngrok.io</code>) for the next steps.</p></details>

## 聊天模式

<p v-pre>聊天模式允许您在 ChatGPT 对话中直接使用 MCP 工具。 最新要求请参见OpenAI的开发者模式指南。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Chat mode lets you use MCP tools directly in ChatGPT conversations. See OpenAI's Developer Mode guide for the latest requirements.</p></details>

[OpenAI's Developer Mode guide](https://platform.openai.com/docs/guides/developer-mode)

### 添加到 ChatGPT

#### 1. 启用开发者模式

<p v-pre>1. 打开 ChatGPT 并转到设置 ~ 连接器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Open ChatGPT and go to Settings → Connectors</p></details>

<p v-pre>2. 在高级，切换开发者模式以启用</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Under Advanced, toggle Developer Mode to enabled</p></details>

#### 2. 创建连接符

<p v-pre>1. 在设置 → 连接器中，单击“创建”</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. In Settings → Connectors, click Create</p></details>

<p v-pre>2. 输入：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Enter:</p></details>

<p v-pre>- 名称：您的服务器名称</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Name: Your server name</p></details>

<p v-pre>- 服务器 URL: <code>https://your-server.ngrok.io/mcp</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Server URL: <code>https://your-server.ngrok.io/mcp</code></p></details>

<p v-pre>3. 检查一下，我信任这家供应商</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Check I trust this provider</p></details>

<p v-pre>4. 需要时添加认证</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. Add authentication if needed</p></details>

<p v-pre>5. 单击创建</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>5. Click Create</p></details>

**说明**

<p v-pre>没有开发者模式：如果没有搜索/牵引工具， ChatGPT 将拒绝服务器。 启用了开发者模式后，您不需要查特模式的搜索/匹配工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Without Developer Mode: If you don't have search/fetch tools, ChatGPT will reject the server. With Developer Mode enabled, you don't need search/fetch tools for Chat mode.</p></details>

#### 3. 用于聊天

<p v-pre>1. 开始一个新的聊天</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Start a new chat</p></details>

<p v-pre>2. 单击 + 按钮 + 更多 + 开发者模式</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Click the + button → More → Developer Mode</p></details>

<p v-pre>3. 启用您的 MCP 服务器连接器( 需要 - 连接器必须明确添加到每个聊天中)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Enable your MCP server connector (required - the connector must be explicitly added to each chat)</p></details>

<p v-pre>4. 现在，你可以使用你的工具：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. Now you can use your tools:</p></details>

<p v-pre>示例使用情况：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Example usage:</p></details>

<p v-pre>- "掷20边骰子"</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- "Roll a 20-sided dice"</p></details>

<p v-pre>- "掷骰子"(使用默认的6边)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- "Roll dice" (uses default 6 sides)</p></details>

**提示**

<p v-pre>连接器必须在每次聊天会话中通过开发者模式被明确启用。 一旦加入，它仍然活跃于整个对话中。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The connector must be explicitly enabled in each chat session through Developer Mode. Once added, it remains active for the entire conversation.</p></details>

### 跳过确认

<p v-pre>使用 <code>annotations=ToolAnnotations(readOnlyHint=True)</code> 来跳过只读工具的确认提示：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Use <code>annotations=ToolAnnotations(readOnlyHint=True)</code> to skip confirmation prompts for read-only tools:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from mcp_types import ToolAnnotations&#10;&#10;mcp = FastMCP("Demo Server")&#10;&#10;@mcp.tool(annotations=ToolAnnotations(readOnlyHint=True))&#10;def get_status() -&gt; str:&#10;    """Check system status."""&#10;    return "All systems operational"&#10;&#10;@mcp.tool()  # No annotation - ChatGPT may ask for confirmation&#10;def delete_item(id: str) -&gt; str:&#10;    """Delete an item."""&#10;    return f"Deleted {id}"</code></pre>

## 深层研究模式

<p v-pre>深层研究模式提供系统的信息检索和引用。 参见OpenAI的 MCP 最新深层研究规范的文档。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Deep Research mode provides systematic information retrieval with citations. See OpenAI's MCP documentation for the latest Deep Research specifications.</p></details>

[OpenAI's MCP documentation](https://platform.openai.com/docs/mcp)

**警告**

<p v-pre>搜索和获取要求：没有开发者模式， ChatGPT 将拒绝任何同时没有 <code>search</code> 和 <code>fetch</code> 工具的服务器。 即使在开发者模式中，深层研究也只使用这两个工具。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Search and Fetch Required: Without Developer Mode, ChatGPT will reject any server that doesn't have both <code>search</code> and <code>fetch</code> tools. Even in Developer Mode, Deep Research only uses these two tools.</p></details>

### 工具执行

<p v-pre>深入研究工具必须遵循这一模式：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Deep Research tools must follow this pattern:</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("Research Server")&#10;&#10;@mcp.tool()&#10;def search(query: str) -&gt; dict:&#10;    """&#10;    Search for records matching the query.&#10;    Must return {"ids": [list of string IDs]}&#10;    """&#10;    # Your search logic&#10;    matching_ids = ["id1", "id2", "id3"]&#10;    return {"ids": matching_ids}&#10;&#10;@mcp.tool()&#10;def fetch(id: str) -&gt; dict:&#10;    """&#10;    Fetch a complete record by ID.&#10;    Return the full record data for ChatGPT to analyze.&#10;    """&#10;    # Your fetch logic&#10;    return {&#10;        "id": id,&#10;        "title": "Record Title",&#10;        "content": "Full record content...",&#10;        "metadata": {"author": "Jane Doe", "date": "2024"}&#10;    }</code></pre>

### 使用深层研究

<p v-pre>1. 确保您的服务器被添加到 ChatGPT 的连接器( 和聊天模式相同)</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Ensure your server is added to ChatGPT's connectors (same as Chat mode)</p></details>

<p v-pre>2. 开始一个新的聊天</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Start a new chat</p></details>

<p v-pre>3. 点击 + + 深层研究</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Click + → Deep Research</p></details>

<p v-pre>4. 选择您的 MCP 服务器作为源</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. Select your MCP server as a source</p></details>

<p v-pre>5. 询问研究问题</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>5. Ask research questions</p></details>

<p v-pre>ChatGPT 将使用你的 <code>search</code> 和 <code>fetch</code> 工具来查找和引用相关信息。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>ChatGPT will use your <code>search</code> and <code>fetch</code> tools to find and cite relevant information.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
