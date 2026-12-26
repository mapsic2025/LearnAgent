---
title: "社区贡献模块"
editLink: false
prev: false
next: false
outline: 2
---

# 社区贡献模块

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/patterns/contrib.mdx) · [中文站对照](https://fastmcp.cn/patterns/contrib)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>社区促进模块扩展 FastMCP</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Community-contributed modules extending FastMCP</p></details>

**引入版本**　2.2.1

<p v-pre>FastMCP 包括一个 <code>contrib</code> 包，它持有社区贡献模块。 这些模块扩展了 FastMCP 的功能，但并没有被核心团队正式维护。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP includes a <code>contrib</code> package that holds community-contributed modules. These modules extend FastMCP's functionality but aren't officially maintained by the core team.</p></details>

<p v-pre>Contrib模块提供了补充核心的功能，集成，或模式 FastMCP 库。 它们为社区提供了一个分享有用扩展的方法，同时保持核心库的焦点和可维护性。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Contrib modules provide additional features, integrations, or patterns that complement the core FastMCP library. They offer a way for the community to share useful extensions while keeping the core library focused and maintainable.</p></details>

<p v-pre>可用的模块可以在缩写目录中查看。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The available modules can be viewed in the contrib directory.</p></details>

[contrib directory](https://github.com/PrefectHQ/fastmcp/tree/main/fastmcp_slim/fastmcp/contrib)

## 用法

<p v-pre>要使用缩写模块，请从它的子包中导入 <code>fastmcp.contrib</code> . 例如， <code>mcp_mixin</code> 模块：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>To use a contrib module, import it from its subpackage under <code>fastmcp.contrib</code>. For example, the <code>mcp_mixin</code> module:</p></details>

`python`

<pre v-pre><code>from fastmcp.contrib.mcp_mixin import MCPMixin, mcp_tool</code></pre>

## 重要考虑

<p v-pre>- 稳定性： <code>contrib</code> 中的模块可能与核心库相比有不同的测试要求或稳定性保证。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Stability: Modules in <code>contrib</code> may have different testing requirements or stability guarantees compared to the core library.</p></details>

<p v-pre>-兼容性：对核心的修改 FastMCP 可能会在 <code>contrib</code> 中中断模块，而不会在主更改日志中明确警告。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Compatibility: Changes to core FastMCP might break modules in <code>contrib</code> without explicit warnings in the main changelog.</p></details>

<p v-pre>- 依赖性：Contrabit模块可能具有核心库不需要的额外依赖性。 这些依赖性通常在模块的README或单独的要求文件中记录。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Dependencies: Contrib modules may have additional dependencies not required by the core library. These dependencies are typically documented in the module's README or separate requirements files.</p></details>

## 参与贡献

<p v-pre>屈折模块被有选择地接受。 在开启PR之前，首先打开一个问题的问题，意图维护模式，以及为什么图案属于repo而不是独立的包。 如果维护者同意它属于 <code>contrib</code> ，则准备模块，其内容为：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Contrib modules are accepted selectively. Before opening a PR, first open an issue with the problem, intended maintenance model, and why the pattern belongs in-repo instead of a standalone package. If maintainers agree it belongs in <code>contrib</code>, prepare the module with:</p></details>

<p v-pre>1. 在 <code>fastmcp_slim/fastmcp/contrib/</code> 中为您的模块创建新目录</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Create a new directory in <code>fastmcp_slim/fastmcp/contrib/</code> for your module</p></details>

<p v-pre>2. 在模块中添加适当的测试 <code>tests/contrib/</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Add proper tests for your module in <code>tests/contrib/</code></p></details>

<p v-pre>3. 在 README.md文件中列入全面的文档，包括使用和示例，以及任何额外的依赖或安装指令</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Include comprehensive documentation in a README.md file, including usage and examples, as well as any additional dependencies or installation instructions</p></details>

<p v-pre>4. 提交与维护者核准问题有关的有重点拉动请求</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. Submit a focused pull request linked to the maintainer-approved issue</p></details>

<p v-pre>理想的编组模块：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The ideal contrib module:</p></details>

<p v-pre>- 解决具体使用情况或整合需要</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Solves a specific use case or integration need</p></details>

<p v-pre>- 遵循 FastMCP 编码标准</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Follows FastMCP coding standards</p></details>

<p v-pre>- 包括详尽的文件和实例</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Includes thorough documentation and examples</p></details>

<p v-pre>- 进行综合测试;</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Has comprehensive tests</p></details>

<p v-pre>- 指定任何额外的依赖关系</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Specifies any additional dependencies</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
