import{_ as t,o,c as a,a2 as n}from"./chunks/framework.B3-UceDD.js";const u=JSON.parse('{"title":"工具指纹","description":"","frontmatter":{"title":"工具指纹","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/servers/tool-fingerprinting.md","filePath":"mcp/fastmcp/servers/tool-fingerprinting.md"}'),s={name:"mcp/fastmcp/servers/tool-fingerprinting.md"};function r(i,e,c,d,l,p){return o(),a("div",null,[...e[0]||(e[0]=[n(`<h1 id="工具指纹" tabindex="-1">工具指纹 <a class="header-anchor" href="#工具指纹" aria-label="Permalink to &quot;工具指纹&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/tool-fingerprinting.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/servers/tool-fingerprinting" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>建立稳定的指纹，用于工具身份和计划变化检测</p><details class="mcp-en"><summary>英文对照</summary><p>Build stable fingerprints for tool identity and schema change detection</p></details><p><strong>引入版本</strong>　3.0.0</p><p>下游系统如路由器，网关，审计日志员往往需要检测一个工具的策略在部署之间是否发生变化。 与其说每个系统发明自己的JSON正常化和散列逻辑，不如从 FastMCP 现有的API表面建立稳定的指纹。</p><details class="mcp-en"><summary>英文对照</summary><p>Downstream systems like routers, gateways, and audit loggers often need to detect whether a tool&#39;s schema changed between deployments. Rather than each system inventing its own JSON normalization and hashing logic, you can build stable fingerprints from FastMCP&#39;s existing API surface.</p></details><p>FastMCP 没有定义单一的&quot;合同散列&quot;，因为包含政策必然是应用程序的特异性：有些系统只关心输入方案，其他系统包括描述，元数据，标记，或版本。 相反，这个配方显示如何从你关心的零件中组装指纹载荷，然后用确定性的方法将其散开。</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP does not define a single &quot;contract hash&quot; because the inclusion policy is necessarily application-specific: some systems care only about the input schema, others include the description, metadata, tags, or version. Instead, this recipe shows how to assemble a fingerprint payload from the parts you care about, then hash it deterministically.</p></details><h2 id="食谱" tabindex="-1">食谱 <a class="header-anchor" href="#食谱" aria-label="Permalink to &quot;食谱&quot;">​</a></h2><p>两个主要组成部分是：</p><details class="mcp-en"><summary>英文对照</summary><p>The two key building blocks are:</p></details><p>- <code>tool.key</code> — FastMCP 的犬形元件身份，编码类型，名称，和版本(例如。 <code>tool:greet@1.0</code> 或 <code>tool:greet@</code> (中文(简体) ).</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>tool.key</code> — FastMCP&#39;s canonical component identity, encoding type, name, and version (e.g. <code>tool:greet@1.0</code> or <code>tool:greet@</code>)</p></details><p>- <code>tool.to_mcp_tool()</code> — MCP 客户端看到的协议构建工具对象，包括输入方案</p><details class="mcp-en"><summary>英文对照</summary><p>- <code>tool.to_mcp_tool()</code> — the protocol-facing tool object that MCP clients see, including the input schema</p></details><p>把它们组合成载荷，按顺序排列定型，并散列：</p><details class="mcp-en"><summary>英文对照</summary><p>Combine them into a payload, serialize deterministically, and hash:</p></details><p><code>python</code></p><pre><code>import hashlib
import json

from fastmcp import FastMCP

mcp = FastMCP(&quot;demo&quot;)


@mcp.tool()
def greet(name: str) -&gt; str:
    &quot;&quot;&quot;Say hello.&quot;&quot;&quot;
    return f&quot;Hello {name}&quot;


async def fingerprint_tool(server: FastMCP, tool_name: str) -&gt; str:
    tool = await server.get_tool(tool_name)
    if tool is None:
        raise ValueError(f&quot;Tool {tool_name!r} not found&quot;)

    mcp_tool = tool.to_mcp_tool()
    dumped = mcp_tool.model_dump(mode=&quot;json&quot;, by_alias=True, exclude_none=True)

    payload = {
        &quot;key&quot;: tool.key,
        &quot;inputSchema&quot;: dumped[&quot;inputSchema&quot;],
    }

    canonical = json.dumps(payload, sort_keys=True, separators=(&quot;,&quot;, &quot;:&quot;))
    return hashlib.sha256(canonical.encode(&quot;utf-8&quot;)).hexdigest()</code></pre><p>只要工具的名称，版本，和输入方案保持不变，指纹就在整个进程重启时稳定。</p><details class="mcp-en"><summary>英文对照</summary><p>The fingerprint is stable across process restarts as long as the tool&#39;s name, version, and input schema remain the same.</p></details><h2 id="为什么-tool-key" tabindex="-1">为什么 <code>tool.key</code> ? <a class="header-anchor" href="#为什么-tool-key" aria-label="Permalink to &quot;为什么 \`tool.key\` ?&quot;">​</a></h2><p><code>tool.key</code> 是 FastMCP 的规范成分特性。 它将组件类型、标识符和版本编码为单一字符串：</p><details class="mcp-en"><summary>英文对照</summary><p><code>tool.key</code> is FastMCP&#39;s canonical component identity. It encodes the component type, identifier, and version into a single string:</p></details><p><code>text</code></p><pre><code>tool:greet@1.0    # versioned tool
tool:greet@       # unversioned tool</code></pre><p>使用 <code>key</code> 而非仅仅使用工具名称，确保同一工具的两个版本产生不同的指纹，一个工具与一个同名的资源无法碰撞。</p><details class="mcp-en"><summary>英文对照</summary><p>Using <code>key</code> rather than just the tool name ensures that two versions of the same tool produce distinct fingerprints, and that a tool and a resource with the same name cannot collide.</p></details><h2 id="为什么-to-mcp-tool" tabindex="-1">为什么 <code>to_mcp_tool()</code> ? <a class="header-anchor" href="#为什么-to-mcp-tool" aria-label="Permalink to &quot;为什么 \`to_mcp_tool()\` ?&quot;">​</a></h2><p><code>to_mcp_tool()</code> 返回协议的成像表示—— MCP 客户端实际得到的形状。 这很重要，因为路由器和网关一般在协议层上运行，而不是 FastMCP 内部。 <code>model_dump(mode=&quot;json&quot;, by_alias=True, exclude_none=True)</code> 调用使用 MCP 协议字段名称生成一个干净，可序列化的字典。</p><details class="mcp-en"><summary>英文对照</summary><p><code>to_mcp_tool()</code> returns the protocol-facing representation — the shape that MCP clients actually receive. This matters because routers and gateways typically operate on the protocol layer, not FastMCP internals. The <code>model_dump(mode=&quot;json&quot;, by_alias=True, exclude_none=True)</code> call produces a clean, serializable dictionary using the MCP protocol field names.</p></details><h2 id="自定义载荷" tabindex="-1">自定义载荷 <a class="header-anchor" href="#自定义载荷" aria-label="Permalink to &quot;自定义载荷&quot;">​</a></h2><p>包容政策由你负责 视系统内“合同”的构成情况，添加或删除字段：</p><details class="mcp-en"><summary>英文对照</summary><p>You own the inclusion policy. Add or remove fields depending on what constitutes a &quot;contract&quot; in your system:</p></details><p><code>python</code></p><pre><code>import hashlib
import json

from fastmcp import FastMCP


async def custom_fingerprint(server: FastMCP, tool_name: str) -&gt; str:
    tool = await server.get_tool(tool_name)
    if tool is None:
        raise ValueError(f&quot;Tool {tool_name!r} not found&quot;)

    mcp_tool = tool.to_mcp_tool()
    dumped = mcp_tool.model_dump(mode=&quot;json&quot;, by_alias=True, exclude_none=True)

    # Include description to detect documentation drift
    payload = {
        &quot;key&quot;: tool.key,
        &quot;inputSchema&quot;: dumped[&quot;inputSchema&quot;],
        &quot;description&quot;: dumped.get(&quot;description&quot;),
    }

    canonical = json.dumps(payload, sort_keys=True, separators=(&quot;,&quot;, &quot;:&quot;))
    return hashlib.sha256(canonical.encode(&quot;utf-8&quot;)).hexdigest()</code></pre><p>常见的变异：</p><details class="mcp-en"><summary>英文对照</summary><p>Common variations:</p></details><table><tbody><tr><th>字段</th><th>何时包括</th></tr><tr><td><code>inputSchema</code></td><td>总是这样，这是核心合同</td></tr><tr><td><code>description</code></td><td>当文件漂移时(例如： LLM 路由决定取决于它).</td></tr><tr><td><code>outputSchema</code></td><td>当下游消费者验证反应形状时</td></tr><tr><td><code>annotations</code></td><td>当行为提示(只读，破坏性) 影响路由时</td></tr><tr><td><code>_meta</code></td><td>当自定义元数据驱动政策决策时</td></tr></tbody></table><h2 id="在ci中检测schema-drift" tabindex="-1">在CI中检测Schema Drift <a class="header-anchor" href="#在ci中检测schema-drift" aria-label="Permalink to &quot;在CI中检测Schema Drift&quot;">​</a></h2><p>将指纹作为文物存放，并比较部署情况：</p><details class="mcp-en"><summary>英文对照</summary><p>Store fingerprints as artifacts and compare between deployments:</p></details><p><code>python</code></p><pre><code>import hashlib
import json
from pathlib import Path

from fastmcp import FastMCP


async def generate_manifest(server: FastMCP) -&gt; dict[str, str]:
    &quot;&quot;&quot;Generate a fingerprint manifest for all tools.&quot;&quot;&quot;
    manifest = {}

    for tool in await server.list_tools():
        mcp_tool = tool.to_mcp_tool()
        dumped = mcp_tool.model_dump(mode=&quot;json&quot;, by_alias=True, exclude_none=True)

        payload = {
            &quot;key&quot;: tool.key,
            &quot;inputSchema&quot;: dumped[&quot;inputSchema&quot;],
        }

        canonical = json.dumps(payload, sort_keys=True, separators=(&quot;,&quot;, &quot;:&quot;))
        manifest[tool.key] = hashlib.sha256(canonical.encode(&quot;utf-8&quot;)).hexdigest()

    return manifest


async def check_drift(server: FastMCP, baseline_path: Path) -&gt; list[str]:
    &quot;&quot;&quot;Compare current fingerprints against a stored baseline.&quot;&quot;&quot;
    current = await generate_manifest(server)
    baseline = json.loads(baseline_path.read_text())

    changed = []
    for key, fingerprint in current.items():
        if baseline.get(key) != fingerprint:
            changed.append(key)

    for key in baseline:
        if key not in current:
            changed.append(key)

    return changed</code></pre><p>在每次构建后运行 <code>generate_manifest</code> 在CI中运行，并与之前的运行进行比较。 任何差异都表明下游消费者应该意识到的变迁。</p><details class="mcp-en"><summary>英文对照</summary><p>Run <code>generate_manifest</code> in CI after each build and compare against the previous run. Any differences indicate a schema change that downstream consumers should be aware of.</p></details><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,50)])])}const h=t(s,[["render",r]]);export{u as __pageData,h as default};
