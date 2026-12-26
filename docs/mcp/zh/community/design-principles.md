---
title: "设计原则"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 设计原则

[译文目录](/mcp/official)　/　社区与治理　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/community/design-principles.mdx)

> Design Principles
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

指导" "发展的核心设计原则 模型上下文协议 .

<details class="mcp-en"><summary>英文对照</summary><p>The core design principles that guide the development of the Model Context Protocol.</p></details>

这些原则指导我们如何评价议定书提案，权衡权衡，并进化 MCP . 它们适用于规范增强提议( SEPs )和扩展，与规范的建筑设计原理不同，后者描述了服务器和客户端的构建方式。 Core维护者在接受或拒绝时引用 SEPs . 一项违背原则的建议应该这样说，并争论为什么。 当两个原则发生冲突时，它们相互权衡，而不是排位。

[SEP 编写指南](/mcp/zh/community/sep-guidelines) · [扩展概览](/mcp/zh/extensions/overview) · [参考链接](https://modelcontextprotocol.io/specification/latest/architecture#design-principles)

<details class="mcp-en"><summary>英文对照</summary><p>These principles guide how we evaluate protocol proposals, weigh tradeoffs, and evolve MCP. They apply to Specification Enhancement Proposals (SEPs) and extensions, and are distinct from the specification's architectural design principles, which describe how servers and clients are built. Core Maintainers cite them when accepting or rejecting SEPs. A proposal that cuts against a principle should say so and argue why. When two principles conflict, they are weighed against each other, not ranked.</p></details>

## 选择的趋同

解决问题的方法应该有一条 MCP . 我们不支持分割生态系统的多种办法，而是选择一条设计良好的单一道路，接受更艰难的决定，以达成更协调一致的议定书。

<details class="mcp-en"><summary>英文对照</summary><p>There should be one way to solve a problem in MCP. Rather than supporting multiple approaches that fragment the ecosystem, we choose a single well-designed path, accepting harder decisions upfront to deliver a more cohesive protocol.</p></details>

扩展是测试趋同之处;规范是承诺之处。

[扩展概览](/mcp/zh/extensions/overview)

<details class="mcp-en"><summary>英文对照</summary><p>Extensions are where convergence gets tested; the specification is where it gets committed.</p></details>

## 具体性比可构成性

MCP 提供了基础原始：资源，工具和提示。 我们不添加协议特性用于使用能够构建从这些现有的构件。 这使得表面积小，执行简单。 扩展像 MCP Apps 和任务捕捉到出现的图案。

[MCP Apps 概览](/mcp/zh/extensions/apps/overview) · [任务扩展](/mcp/zh/extensions/tasks/overview)

<details class="mcp-en"><summary>英文对照</summary><p>MCP provides foundational primitives: resources, tools, and prompts. We don't add protocol features for use cases that can be constructed from these existing building blocks. This keeps the surface area small and implementations simple. Extensions like MCP Apps and Tasks capture the patterns that emerge.</p></details>

## 互操作性超过优化

MCP 横跨客户端，服务器，以及高度差异巨大的模型。 我们赞成优雅地贬低那些只有在每个参与者都具有同等能力的情况下才能工作的特征。 能力谈判使这一具体因素：参与者宣布他们所支持的，协议是调整而不是假设。

<details class="mcp-en"><summary>英文对照</summary><p>MCP runs across clients, servers, and models of widely varying sophistication. We favor features that degrade gracefully over those that only work when every participant is equally capable. Capability negotiation makes this concrete: participants declare what they support, and the protocol adapts rather than assumes.</p></details>

## 稳定在速度之上

加入到一项广泛通过如 MCP 的议定书中很容易。 几乎不可能从中清除。 每项增加都是长期承诺，也是客户实施者支持的费用。 我们故意移动，知道今天"不"让门敞开，而"是"则永远关上。 我们优化了几十年，而不是四季。 发生清除时，会遵循特性生命周期和弃用。

[功能生命周期与弃用](/mcp/zh/community/feature-lifecycle)

<details class="mcp-en"><summary>英文对照</summary><p>Adding to a protocol as widely adopted as MCP is easy. Removing from it is nearly impossible. Every addition is a permanent commitment and a cost for client implementers to support. We move deliberately, knowing that "no" today leaves the door open while "yes" closes it forever. We optimize for decades, not quarters. Removal, when it happens, follows Feature Lifecycle and Deprecation.</p></details>

## 赔偿的能力

模型的改进速度比协议的演化快。 我们避免增加永久性结构来围绕可能暂时存在的限制开展工作：限制逐渐消失，但复杂性依然存在。

<details class="mcp-en"><summary>英文对照</summary><p>Models improve faster than protocols evolve. We avoid adding permanent structure to work around limitations that are likely temporary: the limitation fades, but the complexity remains.</p></details>

这不能无视今天的现实。 较弱的模型忽略的可选背景， 但是，当一个提案之所以存在，主要是因为目前的模型没有它而挣扎时，我们问它们是否会超越需要，然后我们才能减轻压力。

<details class="mcp-en"><summary>英文对照</summary><p>This is not license to ignore today's reality. Optional context that weaker models lean on and stronger ones ignore costs nothing. But when a proposal exists primarily because current models struggle without it, we ask whether they will outgrow the need before we can shed the weight.</p></details>

## 以示威方式胜诉

MCP 重视工作实施而不是理论辩论，重视实际使用的证据而不是假设论证。 我们鼓励捐助者先做原型，而不是由委员会设计。 A SEP 需要工作原型才能被接受。

[SEP 编写指南](/mcp/zh/community/sep-guidelines)

<details class="mcp-en"><summary>英文对照</summary><p>MCP values working implementations over theoretical debates, and evidence from real usage over hypothetical arguments. We encourage contributors to prototype rather than design by committee. A SEP needs a working prototype before it can be accepted.</p></details>

## 实用主义与纯洁主义

MCP 以实际取舍为收养服务，并做到可用。 我们不以现实世界的效用为代价追求理论优雅。 当一个"正确"的设计给执行者制造摩擦时，我们考虑一个"足够好的"设计是否更有利于生态系统。 这意味着接受一些不一致，一些历史事故，以及一些我们可能与事后观察不同的决定。

<details class="mcp-en"><summary>英文对照</summary><p>MCP makes practical tradeoffs in service of adoption and usability. We don't pursue theoretical elegance at the cost of real-world utility. When a "correct" design creates friction for implementers, we consider whether a "good enough" design better serves the ecosystem. This means accepting some inconsistency, some historical accidents, and some decisions we might make differently with hindsight.</p></details>

## 标准化优先于创新

MCP 将已经证明有价值的模式标准化。 我们寻找能够跨越多个执行过程并编纂成文的公约，而不是发明新的范式，希望它们能被采纳。 新的模式最好先在扩展中尝试。

[扩展概览](/mcp/zh/extensions/overview)

<details class="mcp-en"><summary>英文对照</summary><p>MCP standardizes patterns that have already proven valuable. We look for conventions that work across multiple implementations and codify them, rather than inventing new paradigms and hoping they'll be adopted. New patterns are best tried in extensions first.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
