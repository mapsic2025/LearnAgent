---
title: "工具指纹"
editLink: false
prev: false
next: false
outline: 2
---

# 工具指纹

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/tool-fingerprinting.mdx) · [中文站对照](https://fastmcp.cn/servers/tool-fingerprinting)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>建立稳定的指纹，用于工具身份和计划变化检测</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Build stable fingerprints for tool identity and schema change detection</p></details>

**引入版本**　3.0.0

<p v-pre>下游系统如路由器，网关，审计日志员往往需要检测一个工具的策略在部署之间是否发生变化。 与其说每个系统发明自己的JSON正常化和散列逻辑，不如从 FastMCP 现有的API表面建立稳定的指纹。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Downstream systems like routers, gateways, and audit loggers often need to detect whether a tool's schema changed between deployments. Rather than each system inventing its own JSON normalization and hashing logic, you can build stable fingerprints from FastMCP's existing API surface.</p></details>

<p v-pre>FastMCP 没有定义单一的"合同散列"，因为包含政策必然是应用程序的特异性：有些系统只关心输入方案，其他系统包括描述，元数据，标记，或版本。 相反，这个配方显示如何从你关心的零件中组装指纹载荷，然后用确定性的方法将其散开。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP does not define a single "contract hash" because the inclusion policy is necessarily application-specific: some systems care only about the input schema, others include the description, metadata, tags, or version. Instead, this recipe shows how to assemble a fingerprint payload from the parts you care about, then hash it deterministically.</p></details>

## 食谱

<p v-pre>两个主要组成部分是：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The two key building blocks are:</p></details>

<p v-pre>- <code>tool.key</code> — FastMCP 的犬形元件身份，编码类型，名称，和版本(例如。 <code>tool:greet@1.0</code> 或 <code>tool:greet@</code> (中文(简体) ).</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>tool.key</code> — FastMCP's canonical component identity, encoding type, name, and version (e.g. <code>tool:greet@1.0</code> or <code>tool:greet@</code>)</p></details>

<p v-pre>- <code>tool.to_mcp_tool()</code> — MCP 客户端看到的协议构建工具对象，包括输入方案</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- <code>tool.to_mcp_tool()</code> — the protocol-facing tool object that MCP clients see, including the input schema</p></details>

<p v-pre>把它们组合成载荷，按顺序排列定型，并散列：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Combine them into a payload, serialize deterministically, and hash:</p></details>

`python`

<pre v-pre><code>import hashlib&#10;import json&#10;&#10;from fastmcp import FastMCP&#10;&#10;mcp = FastMCP("demo")&#10;&#10;&#10;@mcp.tool()&#10;def greet(name: str) -&gt; str:&#10;    """Say hello."""&#10;    return f"Hello {name}"&#10;&#10;&#10;async def fingerprint_tool(server: FastMCP, tool_name: str) -&gt; str:&#10;    tool = await server.get_tool(tool_name)&#10;    if tool is None:&#10;        raise ValueError(f"Tool {tool_name!r} not found")&#10;&#10;    mcp_tool = tool.to_mcp_tool()&#10;    dumped = mcp_tool.model_dump(mode="json", by_alias=True, exclude_none=True)&#10;&#10;    payload = {&#10;        "key": tool.key,&#10;        "inputSchema": dumped["inputSchema"],&#10;    }&#10;&#10;    canonical = json.dumps(payload, sort_keys=True, separators=(",", ":"))&#10;    return hashlib.sha256(canonical.encode("utf-8")).hexdigest()</code></pre>

<p v-pre>只要工具的名称，版本，和输入方案保持不变，指纹就在整个进程重启时稳定。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The fingerprint is stable across process restarts as long as the tool's name, version, and input schema remain the same.</p></details>

## 为什么 `tool.key` ?

<p v-pre><code>tool.key</code> 是 FastMCP 的规范成分特性。 它将组件类型、标识符和版本编码为单一字符串：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>tool.key</code> is FastMCP's canonical component identity. It encodes the component type, identifier, and version into a single string:</p></details>

`text`

<pre v-pre><code>tool:greet@1.0    # versioned tool&#10;tool:greet@       # unversioned tool</code></pre>

<p v-pre>使用 <code>key</code> 而非仅仅使用工具名称，确保同一工具的两个版本产生不同的指纹，一个工具与一个同名的资源无法碰撞。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Using <code>key</code> rather than just the tool name ensures that two versions of the same tool produce distinct fingerprints, and that a tool and a resource with the same name cannot collide.</p></details>

## 为什么 `to_mcp_tool()` ?

<p v-pre><code>to_mcp_tool()</code> 返回协议的成像表示—— MCP 客户端实际得到的形状。 这很重要，因为路由器和网关一般在协议层上运行，而不是 FastMCP 内部。 <code>model_dump(mode="json", by_alias=True, exclude_none=True)</code> 调用使用 MCP 协议字段名称生成一个干净，可序列化的字典。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>to_mcp_tool()</code> returns the protocol-facing representation — the shape that MCP clients actually receive. This matters because routers and gateways typically operate on the protocol layer, not FastMCP internals. The <code>model_dump(mode="json", by_alias=True, exclude_none=True)</code> call produces a clean, serializable dictionary using the MCP protocol field names.</p></details>

## 自定义载荷

<p v-pre>包容政策由你负责 视系统内“合同”的构成情况，添加或删除字段：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>You own the inclusion policy. Add or remove fields depending on what constitutes a "contract" in your system:</p></details>

`python`

<pre v-pre><code>import hashlib&#10;import json&#10;&#10;from fastmcp import FastMCP&#10;&#10;&#10;async def custom_fingerprint(server: FastMCP, tool_name: str) -&gt; str:&#10;    tool = await server.get_tool(tool_name)&#10;    if tool is None:&#10;        raise ValueError(f"Tool {tool_name!r} not found")&#10;&#10;    mcp_tool = tool.to_mcp_tool()&#10;    dumped = mcp_tool.model_dump(mode="json", by_alias=True, exclude_none=True)&#10;&#10;    # Include description to detect documentation drift&#10;    payload = {&#10;        "key": tool.key,&#10;        "inputSchema": dumped["inputSchema"],&#10;        "description": dumped.get("description"),&#10;    }&#10;&#10;    canonical = json.dumps(payload, sort_keys=True, separators=(",", ":"))&#10;    return hashlib.sha256(canonical.encode("utf-8")).hexdigest()</code></pre>

<p v-pre>常见的变异：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Common variations:</p></details>

<table v-pre><tbody><tr><th>字段</th><th>何时包括</th></tr><tr><td><code>inputSchema</code></td><td>总是这样，这是核心合同</td></tr><tr><td><code>description</code></td><td>当文件漂移时(例如： LLM 路由决定取决于它).</td></tr><tr><td><code>outputSchema</code></td><td>当下游消费者验证反应形状时</td></tr><tr><td><code>annotations</code></td><td>当行为提示(只读，破坏性) 影响路由时</td></tr><tr><td><code>_meta</code></td><td>当自定义元数据驱动政策决策时</td></tr></tbody></table>

## 在CI中检测Schema Drift

<p v-pre>将指纹作为文物存放，并比较部署情况：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Store fingerprints as artifacts and compare between deployments:</p></details>

`python`

<pre v-pre><code>import hashlib&#10;import json&#10;from pathlib import Path&#10;&#10;from fastmcp import FastMCP&#10;&#10;&#10;async def generate_manifest(server: FastMCP) -&gt; dict[str, str]:&#10;    """Generate a fingerprint manifest for all tools."""&#10;    manifest = {}&#10;&#10;    for tool in await server.list_tools():&#10;        mcp_tool = tool.to_mcp_tool()&#10;        dumped = mcp_tool.model_dump(mode="json", by_alias=True, exclude_none=True)&#10;&#10;        payload = {&#10;            "key": tool.key,&#10;            "inputSchema": dumped["inputSchema"],&#10;        }&#10;&#10;        canonical = json.dumps(payload, sort_keys=True, separators=(",", ":"))&#10;        manifest[tool.key] = hashlib.sha256(canonical.encode("utf-8")).hexdigest()&#10;&#10;    return manifest&#10;&#10;&#10;async def check_drift(server: FastMCP, baseline_path: Path) -&gt; list[str]:&#10;    """Compare current fingerprints against a stored baseline."""&#10;    current = await generate_manifest(server)&#10;    baseline = json.loads(baseline_path.read_text())&#10;&#10;    changed = []&#10;    for key, fingerprint in current.items():&#10;        if baseline.get(key) != fingerprint:&#10;            changed.append(key)&#10;&#10;    for key in baseline:&#10;        if key not in current:&#10;            changed.append(key)&#10;&#10;    return changed</code></pre>

<p v-pre>在每次构建后运行 <code>generate_manifest</code> 在CI中运行，并与之前的运行进行比较。 任何差异都表明下游消费者应该意识到的变迁。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Run <code>generate_manifest</code> in CI after each build and compare against the previous run. Any differences indicate a schema change that downstream consumers should be aware of.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
