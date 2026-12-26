---
title: "检查服务器"
editLink: false
prev: false
next: false
outline: 2
---

# 检查服务器

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/cli/inspecting.mdx) · [中文站对照](https://fastmcp.cn/cli/inspecting)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>查看服务器的组件和元数据</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>View a server's components and metadata</p></details>

**引入版本**　2.9.0

<p v-pre><code>fastmcp inspect</code> 装入服务器并报告它包含的内容——其工具，资源，提示，版本，以及元数据。 默认输出为人可读摘要：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>fastmcp inspect</code> loads a server and reports what it contains — its tools, resources, prompts, version, and metadata. The default output is a human-readable summary:</p></details>

`bash`

<pre v-pre><code>fastmcp inspect server.py</code></pre>

`text`

<pre v-pre><code>Server&#10;  Name:         MyServer&#10;  Version:      1.0.0&#10;  Generation:   2&#10;  Instructions: A helpful MCP server&#10;&#10;Components&#10;  Tools:        5&#10;  Prompts:      2&#10;  Resources:    3&#10;  Templates:    1&#10;&#10;Environment&#10;  FastMCP:      4.2.0&#10;  MCP:          2.3.0&#10;&#10;Use --format [fastmcp|mcp] for complete JSON output</code></pre>

## JSON 输出

<p v-pre>方案用途有两种JSON格式：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For programmatic use, two JSON formats are available:</p></details>

<p v-pre>FastMCP 格式 (单位：千美元) <code>--format fastmcp</code> 包括一切 FastMCP 了解服务器——组件密钥，标记，输出计划，说明，自定义元数据，以及服务器的能力。 字段名称使用 <code>snake_case</code> . 此格式用于调试和回顾 FastMCP 服务器。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP format (<code>--format fastmcp</code>) includes everything FastMCP knows about the server — component keys, tags, output schemas, annotations, custom metadata, and the server's capabilities. Field names use <code>snake_case</code>. This is the format for debugging and introspecting FastMCP servers.</p></details>

<p v-pre>MCP 协议格式 ( <code>--format mcp</code> ) 准确地显示 MCP 客户端通过协议所看到的——只有标准 MCP 字段， <code>camelCase</code> 名称，没有 FastMCP - 特定的扩展。 这是验证客户端兼容性以及调试客户端实际收到的内容的格式。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>MCP protocol format (<code>--format mcp</code>) shows exactly what MCP clients see through the protocol — only standard MCP fields, <code>camelCase</code> names, no FastMCP-specific extensions. This is the format for verifying client compatibility and debugging what clients actually receive.</p></details>

`bash`

<pre v-pre><code># Full FastMCP metadata to stdout&#10;fastmcp inspect server.py --format fastmcp&#10;&#10;# MCP protocol view saved to file&#10;fastmcp inspect server.py --format mcp -o manifest.json</code></pre>

## 选项

<table v-pre><tbody><tr><th>选项</th><th>参数</th><th>描述</th></tr><tr><td>格式化</td><td><code>--format</code>, <code>-f</code></td><td><code>fastmcp</code> 或 <code>mcp</code> (使用 <code>-o</code> 时需要)</td></tr><tr><td>输出文件</td><td><code>--output</code>, <code>-o</code></td><td>保存到文件而非stdout</td></tr><tr><td>Python</td><td><code>--python</code></td><td>Python 通过 <code>uv</code> 运行时使用的版本</td></tr><tr><td>额外软件包</td><td><code>--with</code></td><td>需要安装的附加软件包(可重用)</td></tr><tr><td>项目</td><td><code>--project</code></td><td>在特定的 uV项目目录中运行</td></tr><tr><td>所需经费</td><td><code>--with-requirements</code></td><td>从要求文件安装</td></tr><tr><td>跳过信封</td><td><code>--skip-env</code></td><td>不要设置一个 uV 环境</td></tr></tbody></table>

## 入口

<p v-pre><code>inspect</code> 命令支持与 <code>fastmcp run</code> 相同的本地切入点：推断实例，明确的切入点，工厂功能，以及 <code>fastmcp.json</code> 配置。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The <code>inspect</code> command supports the same local entrypoints as <code>fastmcp run</code>: inferred instances, explicit entrypoints, factory functions, and <code>fastmcp.json</code> configs.</p></details>

[运行服务器](/mcp/fastmcp/cli/running)

`bash`

<pre v-pre><code>fastmcp inspect server.py                  # inferred instance&#10;fastmcp inspect server.py:my_server        # explicit entrypoint&#10;fastmcp inspect server.py:create_server    # factory function&#10;fastmcp inspect fastmcp.json               # config file</code></pre>

**警告**

<p v-pre><code>inspect</code> 只与本地文件合作，并且 <code>fastmcp.json</code> ——它不连接到远程URL或标准 MCP 配置文件。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>inspect</code> only works with local files and <code>fastmcp.json</code> — it doesn't connect to remote URLs or standard MCP config files.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
