---
title: "认识 MCP 协议"
editLink: false
prev: false
next: false
outline: 2
---

# 认识 MCP 协议

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/tutorials/mcp.mdx)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>介绍 Model Context Protocol ( MCP )的核心概念，解释其是什么，为什么有用，如何运作。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An introduction to the core concepts of the Model Context Protocol (MCP), explaining what it is, why it's useful, and how it works.</p></details>

<p v-pre>Model Context Protocol ( MCP )是一个开放标准，旨在解决AI开发中的一个根本问题：大语言模型(LLMs)如何可靠和安全地与外部工具，数据，服务互动?</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The Model Context Protocol (MCP) is an open standard designed to solve a fundamental problem in AI development: how can Large Language Models (LLMs) reliably and securely interact with external tools, data, and services?</p></details>

<p v-pre>这是连接AI这个概率论，非定型世界与你的代码和数据决定论，可靠的世界的桥梁。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>It's the bridge between the probabilistic, non-deterministic world of AI and the deterministic, reliable world of your code and data.</p></details>

<p v-pre>虽然你可以为你的LLM构建一个定制的REST API, MCP 提供AI-native通信的专业化，标准化的"port". 把它当作AI的USB-C:一个单一的，定义明确的接口，用于将任何符合的LLM连接到任何符合的工具或数据源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>While you could build a custom REST API for your LLM, MCP provides a specialized, standardized "port" for AI-native communication. Think of it as USB-C for AI: a single, well-defined interface for connecting any compliant LLM to any compliant tool or data source.</p></details>

<p v-pre>本指南对协议本身进行了高级别综述。 我们将使用 FastMCP , MCP 的领先 Python 框架，用简单的代码示例来说明概念。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This guide provides a high-level overview of the protocol itself. We'll use FastMCP, the leading Python framework for MCP, to illustrate the concepts with simple code examples.</p></details>

## 为什么我们需要一个协议?

<p v-pre>已经存在无数API，最常见的问题是："我们为什么需要另一个API?"</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>With countless APIs already in existence, the most common question is: "Why do we need another one?"</p></details>

<p v-pre>答案在于标准化。 AI生态系统支离破碎。 每个模型提供者都有自己的定义和调用工具的方法。 MCP 目标是创造出一种提供几个关键优势的共同语言：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The answer lies in standardization. The AI ecosystem is fragmented. Every model provider has its own way of defining and calling tools. MCP's goal is to create a common language that offers several key advantages:</p></details>

<p v-pre>1. 互操作性：构建一个 MCP 服务器，可以被任何 MCP -符合要求的客户端(Claude，双子座，OpenAI，自定义代理等)使用，而无需自定义集成代码。 这是协议最重要的承诺</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Interoperability: Build one MCP server, and it can be used by any MCP-compliant client (Claude, Gemini, OpenAI, custom agents, etc.) without custom integration code. This is the protocol's most important promise.</p></details>

<p v-pre>2. 发现：客户端可以动态地询问服务器运行时能做些什么。 他们得到一个结构化的，机器可读的"菜单"，工具和资源。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Discoverability: Clients can dynamically ask a server what it's capable of at runtime. They receive a structured, machine-readable "menu" of tools and resources.</p></details>

<p v-pre>3. 明确边界： MCP 给主机和服务器一个他们暴露的能力的打字盘点。 这就为应用授权、用户确认、输入验证和沙箱创建了一个明确的地方;协议定义了接口，而应用程序则提供这些安全政策。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Explicit boundaries: MCP gives hosts and servers a typed inventory of the capabilities they expose. That creates a clear place to apply authorization, user confirmation, input validation, and sandboxing; the protocol defines the interface, while your application supplies those security policies.</p></details>

<p v-pre>4. 编译能力：可以建设小型，专业化的 MCP 服务器，并将其组合起来，以创建强大，复杂的应用程序。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. Composability: You can build small, specialized MCP servers and combine them to create powerful, complex applications.</p></details>

## 核心 MCP 组件

<p v-pre>A MCP 服务器通过三个主要组件——工具，资源，和Points——暴露其能力。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>An MCP server exposes its capabilities through three primary components: Tools, Resources, and Prompts.</p></details>

### 工具：可执行动作

<p v-pre>工具是LLM可以要求服务器执行的功能。 它们是 MCP 中注重行动的部分。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Tools are functions that the LLM can ask the server to execute. They are the action-oriented part of MCP.</p></details>

<p v-pre>以REST API的精神，你可以将Tolves视为像 <code>POST</code> 请求。 它们被用来执行动作*,*更改状态*，或*触发副作用*，例如发送电子邮件，将用户添加到数据库，或者进行计算。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In the spirit of a REST API, you can think of Tools as being like <code>POST</code> requests. They are used to *perform an action*, *change state*, or *trigger a side effect*, like sending an email, adding a user to a database, or making a calculation.</p></details>

<p v-pre>与 FastMCP ，创建工具与装饰 Python 函数一样简单。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>With FastMCP, creating a tool is as simple as decorating a Python function.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP()&#10;&#10;# This function is now an MCP tool named "get_weather"&#10;@mcp.tool&#10;def get_weather(city: str) -&gt; dict:&#10;    """Gets the current weather for a specific city."""&#10;    # In a real app, this would call a weather API&#10;    return {"city": city, "temperature": "72F", "forecast": "Sunny"}</code></pre>

<p v-pre>了解更多工具 –</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Learn more about Tools →</p></details>

[定义工具](/mcp/fastmcp/servers/tools)

### 资源：只读数据

<p v-pre>资源是LLM能够读取的数据源。 它们被用来将信息加载到LLM的背景中，为它提供它没有从培训数据中获得的知识。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Resources are data sources that the LLM can read. They are used to load information into the LLM's context, providing it with knowledge it doesn't have from its training data.</p></details>

<p v-pre>遵循REST API类比，资源就像 <code>GET</code> 请求。 其目的是“获取信息”一手抓，理想的做法是不产生副作用。 一个资源可以是从静态文本文件到数据库中动态数据块的任何内容。 每个资源都由一个独特的URI识别。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Following the REST API analogy, Resources are like <code>GET</code> requests. Their purpose is to *retrieve information* idempotently, ideally without causing side effects. A resource can be anything from a static text file to a dynamic piece of data from a database. Each resource is identified by a unique URI.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP()&#10;&#10;# This function provides a resource at the URI "system://status"&#10;@mcp.resource("system://status")&#10;def get_system_status() -&gt; dict:&#10;    """Returns the current operational status of the service."""&#10;    return {"status": "all systems normal"}</code></pre>

#### 资源模板

<p v-pre>您也可以为动态数据创建资源模板。 一个客户端可以请求 <code>users://42/profile</code> 为特定用户获取配置文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You can also create Resource Templates for dynamic data. A client could request <code>users://42/profile</code> to get the profile for a specific user.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP()&#10;&#10;# This template provides user data for any given user ID&#10;@mcp.resource("users://{user_id}/profile")&#10;def get_user_profile(user_id: str) -&gt; dict:&#10;    """Returns the profile for a specific user."""&#10;    # Fetch user from a database...&#10;    return {"id": user_id, "name": "Zaphod Beeblebrox"}</code></pre>

<p v-pre>更多地了解资源与模板 ^</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Learn more about Resources &amp; Templates →</p></details>

[资源与资源模板](/mcp/fastmcp/servers/resources)

### 提示：可重复使用指令

<p v-pre>提示是可重复使用的，参数化的消息模板。 它们提供了一种定义一致，结构化指令的方法，客户端可以要求这些指令来指导LLM的行为，以完成特定的任务。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Prompts are reusable, parameterized message templates. They provide a way to define consistent, structured instructions that a client can request to guide the LLM's behavior for a specific task.</p></details>

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;&#10;mcp = FastMCP()&#10;&#10;@mcp.prompt&#10;def summarize_text(text_to_summarize: str) -&gt; str:&#10;    """Creates a prompt asking the LLM to summarize a piece of text."""&#10;    return f"""&#10;        Please provide a concise, one-paragraph summary of the following text:&#10;&#10;        {text_to_summarize}&#10;        """</code></pre>

<p v-pre>了解更多关于“提示”的信息 –</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Learn more about Prompts →</p></details>

[提示模板](/mcp/fastmcp/servers/prompts)

## 高级能力

<p v-pre>除了工具，资源和提示， MCP 支持更丰富的交互模式，如通知，进度更新，用户引出，和参数完成。 扩展会增加耐久后台任务等能力。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Beyond tools, resources, and prompts, MCP supports richer interaction patterns such as notifications, progress updates, user elicitation, and argument completion. Extensions add capabilities such as durable background tasks.</p></details>

<p v-pre>FastMCP 通过键入 Python API来暴露这些模式。 例如，引出让工具请求缺失信息或确认，而让长期工作在原始请求返回后继续进行的后台任务。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP exposes these patterns through typed Python APIs. For example, elicitation lets tools request missing information or confirmation, while background tasks let long-running work continue after the original request returns.</p></details>

[向用户征询输入](/mcp/fastmcp/servers/elicitation) · [后台任务](/mcp/fastmcp/servers/tasks)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
