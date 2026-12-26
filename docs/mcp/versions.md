# 五个正式版本对照

理解五版差异，先看第一条请求。**2024-11 到 2025-11 的四版靠初始化握手建立上下文。2026-07-28 把版本和能力放到了每个请求上。** 这里按官网列出的五个正式版本比较，Draft 是仍在变化的草案。

## 同一任务如何发起

在下方切换版本，观察首次调用同一工具前需要做什么。示例假设已知道工具名和参数，不额外请求工具清单。步骤是协议示意，不访问网络。

<script setup>
import VersionLab from './VersionLab.vue'
</script>

<VersionLab />

## 每一版改变了什么

| 协议日期 | 传输与生命周期 | 新能力与实际影响 |
|---|---|---|
| [2024-11-05](https://modelcontextprotocol.io/specification/2024-11-05/basic/lifecycle) | stdio 或旧式 HTTP+SSE。initialize 协商版本与能力，客户端再发 initialized 通知 | 奠定工具、资源、提示、采样和根目录等基础。老教程常先打开 SSE，再从事件中获知发送地址 |
| [2025-03-26](https://modelcontextprotocol.io/specification/2025-03-26/changelog) | Streamable HTTP 取代旧 HTTP+SSE 作为主方案。保留握手，支持 JSON-RPC 批处理 | 引入授权框架与工具注解。可描述只读、破坏性等特征，执行前仍须独立核验 |
| [2025-06-18](https://modelcontextprotocol.io/specification/2025-06-18/changelog) | 移除批处理。HTTP 初始化后的请求要带协商出的协议版本头 | 结构化工具输出、资源链接、向用户征询信息。明确 MCP 服务是 OAuth 资源服务器，引入资源指示符 |
| [2025-11-25](https://modelcontextprotocol.io/specification/2025-11-25/changelog) | 仍握手，保留会话机制，细化流式轮询与恢复 | 实验性 Tasks、URL 模式征询、采样调用工具、增量授权、客户端 ID 元数据文档。默认采用 JSON Schema 2020-12 |
| [2026-07-28](https://modelcontextprotocol.io/specification/2026-07-28/changelog) | 无协议级会话或初始化握手。请求自带版本与能力。HTTP 以 POST 为中心 | 引入服务发现、多轮补充输入、订阅与缓存规则。Tasks 拆成扩展。网关、客户端与服务端都要检查兼容性 |

## 最容易判断错的四个地方

1. **批处理只在中间一版出现**。2025-03 引入，2025-06 移除。并发查询三个告警时发送三个独立请求，别把 JSON 数组当作新版批处理。
2. **SSE 仍然有用**。旧的 HTTP+SSE 传输已弃用。现代 Streamable HTTP 的 POST 响应仍可以是 `text/event-stream`，客户端要能处理 JSON 和 SSE。
3. **Tasks 有两套接口**。2025-11 的实验性核心方法和 2026-07 的官方扩展不能直接混用。检查双方的 `extensions`。
4. **弃用和移除有不同后果**。Roots、Sampling、Logging 在 2026-07 进入弃用阶段，兼容期仍可用。`ping`、`logging/setLevel` 和 `notifications/roots/list_changed` 已移除。不要给新版探活继续发送 MCP ping。

## 五个日期如何与 SDK 对上

协议版本是双方传输的日期字符串。`mcp==2.4.1` 是 Python 包版本。AWS Labs 每个服务还有自身的包版本。三组编号独立变化。先记录运行时选中的协议，再核对具体能力。

我们用 [同一份 Python 服务](./python.md) 依次启动五个独立 stdio 进程。前四版逐一确认握手返回的日期与提议相同。最新版验证 `server/discover` 宣告支持该日期。每轮列出工具，再查询 checkout。结果见 [实测记录与复现方法](./migration.md)。

::: tip 自测
如果抓包中看见 `structuredContent`，能否断定协议至少是 2025-06？不能。本例 SDK 在更早的协议模式下也输出了这个字段。严格依赖旧版本时应读取握手结果，处理现代请求则检查 `params._meta`。
:::
