# FastMCP 中文文档

**[打开 FastMCP 中文站](https://fastmcp.cn/getting-started/welcome)**　·　[中文站快速开始](https://fastmcp.cn/getting-started/quickstart)　·　[本版变更](./fastmcp/changelog.md)

接入时中文站首页标注 **v4.0.5**。本站根据 GitHub 和 PyPI 的稳定版本 **v4.2.11** 整理译文。表格左栏为本站译文，右栏直达中文站对应主题。新版功能优先看左栏。

## 从 Python 开始

| 目标 | 推荐顺序 |
|---|---|
| 第一次构建服务 | [安装](./fastmcp/getting-started/installation.md) → [运行问候工具](./fastmcp/getting-started/quickstart.md) → [测试服务器](./fastmcp/servers/testing.md) |
| 从官方 MCP SDK 迁移 | [核对 SDK 导入方式](./fastmcp/getting-started/installation.md) → [FastMCP 4 的变化](./fastmcp/getting-started/whats-new.md) |
| 在 AWS 上提供服务 | [HTTP 部署](./fastmcp/deployment/http.md) → [Cognito 认证](./fastmcp/integrations/aws-cognito.md) → [按权限控制工具](./fastmcp/servers/authorization.md) |
| 复用团队操作手册 | [Skills 与 MCP 如何分工](../skills/compare.md) → [通过服务器分发技能](./fastmcp/servers/skills.md) |

### 在本机调用一次模拟告警工具

下面是 LearnAgent 编写的独立示例。官方 SDK 的[原有实验](./python.md)与这里的独立 `fastmcp` 包采用不同的导入路径。请为本例单独创建虚拟环境，避免改变原实验的依赖。

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install "fastmcp==4.2.11"
```

保存为 `check_alarm.py`，运行 `python check_alarm.py`。客户端直接连接同一进程中的服务器，无需端口或 AWS 凭据。

```python
import asyncio
from fastmcp import Client, FastMCP

server = FastMCP("DevOps lab")

@server.tool
def alarm_state(name: str) -> str:
    """读取模拟告警的状态。"""
    return {"checkout-5xx": "ALARM"}.get(name, "UNKNOWN")

async def main():
    async with Client(server) as client:
        for name in ("checkout-5xx", "missing"):
            result = await client.call_tool("alarm_state", {"name": name})
            print(name, result.data)

if __name__ == "__main__":
    asyncio.run(main())
```

预期依次看到 `checkout-5xx ALARM` 和 `missing UNKNOWN`。没有找到告警时保留未知状态，避免误报恢复。接入真实云环境前，请先核对 [IAM 授权范围](./iam.md)。

## 入门与升级 {#getting-started}

| 本站译文 | 中文站对照 |
|---|---|
| [认识 FastMCP](./fastmcp/getting-started/welcome.md) | [中文站](https://fastmcp.cn/getting-started/welcome) |
| [安装与验证](./fastmcp/getting-started/installation.md) | [中文站](https://fastmcp.cn/getting-started/installation) |
| [快速入门](./fastmcp/getting-started/quickstart.md) | [中文站](https://fastmcp.cn/getting-started/quickstart) |
| [FastMCP 4 新特性](./fastmcp/getting-started/whats-new.md) | [中文站](https://fastmcp.cn/getting-started/whats-new) |
| [AI 辅助开发](./fastmcp/getting-started/ai-assisted-development.md) | [中文站](https://fastmcp.cn/getting-started/ai-assisted-development) |
| [从 FastMCP 2 迁移](./fastmcp/getting-started/upgrading/from-fastmcp-2.md) | [中文站](https://fastmcp.cn/getting-started/upgrading/from-fastmcp-2) |
| [从 FastMCP 3 迁移](./fastmcp/getting-started/upgrading/from-fastmcp-3.md) | [中文站](https://fastmcp.cn/getting-started/upgrading/from-fastmcp-3) |
| [从 FastMCP 4.1 迁移](./fastmcp/getting-started/upgrading/from-fastmcp-4-1.md) | — |
| [从底层 SDK v1 迁移](./fastmcp/getting-started/upgrading/from-low-level-sdk-v1.md) | [中文站](https://fastmcp.cn/getting-started/upgrading/from-low-level-sdk-v1) |
| [从底层 SDK v2 迁移](./fastmcp/getting-started/upgrading/from-low-level-sdk-v2.md) | [中文站](https://fastmcp.cn/getting-started/upgrading/from-low-level-sdk-v2) |
| [从 MCP SDK v1 迁移](./fastmcp/getting-started/upgrading/from-mcp-sdk-v1.md) | [中文站](https://fastmcp.cn/getting-started/upgrading/from-mcp-sdk-v1) |
| [从 MCP SDK v2 迁移](./fastmcp/getting-started/upgrading/from-mcp-sdk-v2.md) | [中文站](https://fastmcp.cn/getting-started/upgrading/from-mcp-sdk-v2) |

## 服务端 {#servers}

| 本站译文 | 中文站对照 |
|---|---|
| [FastMCP 服务器](./fastmcp/servers/server.md) | [中文站](https://fastmcp.cn/servers/server) |
| [定义工具](./fastmcp/servers/tools.md) | [中文站](https://fastmcp.cn/servers/tools) |
| [资源与资源模板](./fastmcp/servers/resources.md) | [中文站](https://fastmcp.cn/servers/resources) |
| [提示模板](./fastmcp/servers/prompts.md) | [中文站](https://fastmcp.cn/servers/prompts) |
| [通过 MCP 分发 Skills](./fastmcp/servers/skills.md) | — |
| [智能体反馈（上游标注未发布）](./fastmcp/servers/agent-feedback.md) | — |
| [身份认证](./fastmcp/servers/auth/authentication.md) | [中文站](https://fastmcp.cn/servers/auth/authentication) |
| [完整 OAuth 服务器](./fastmcp/servers/auth/full-oauth-server.md) | [中文站](https://fastmcp.cn/servers/auth/full-oauth-server) |
| [多种认证来源](./fastmcp/servers/auth/multi-auth.md) | [中文站](https://fastmcp.cn/servers/auth/multi-auth) |
| [OAuth 代理](./fastmcp/servers/auth/oauth-proxy.md) | [中文站](https://fastmcp.cn/servers/auth/oauth-proxy) |
| [OIDC 代理](./fastmcp/servers/auth/oidc-proxy.md) | [中文站](https://fastmcp.cn/servers/auth/oidc-proxy) |
| [远程 OAuth](./fastmcp/servers/auth/remote-oauth.md) | [中文站](https://fastmcp.cn/servers/auth/remote-oauth) |
| [验证令牌](./fastmcp/servers/auth/token-verification.md) | [中文站](https://fastmcp.cn/servers/auth/token-verification) |
| [授权](./fastmcp/servers/authorization.md) | [中文站](https://fastmcp.cn/servers/authorization) |
| [参数补全](./fastmcp/servers/completions.md) | [中文站](https://fastmcp.cn/servers/completions) |
| [组合服务器](./fastmcp/servers/composition.md) | [中文站](https://fastmcp.cn/servers/composition) |
| [MCP 上下文](./fastmcp/servers/context.md) | [中文站](https://fastmcp.cn/servers/context) |
| [依赖注入](./fastmcp/servers/dependency-injection.md) | [中文站](https://fastmcp.cn/servers/dependency-injection) |
| [向用户征询输入](./fastmcp/servers/elicitation.md) | [中文站](https://fastmcp.cn/servers/elicitation) |
| [事件](./fastmcp/servers/events.md) | — |
| [服务器扩展](./fastmcp/servers/extensions.md) | [中文站](https://fastmcp.cn/servers/extensions) |
| [图标](./fastmcp/servers/icons.md) | [中文站](https://fastmcp.cn/servers/icons) |
| [生命周期](./fastmcp/servers/lifespan.md) | [中文站](https://fastmcp.cn/servers/lifespan) |
| [向客户端发送日志](./fastmcp/servers/logging.md) | [中文站](https://fastmcp.cn/servers/logging) |
| [中间件](./fastmcp/servers/middleware.md) | [中文站](https://fastmcp.cn/servers/middleware) |
| [分页](./fastmcp/servers/pagination.md) | [中文站](https://fastmcp.cn/servers/pagination) |
| [报告进度](./fastmcp/servers/progress.md) | [中文站](https://fastmcp.cn/servers/progress) |
| [自定义提供方](./fastmcp/servers/providers/custom.md) | [中文站](https://fastmcp.cn/servers/providers/custom) |
| [文件系统提供方](./fastmcp/servers/providers/filesystem.md) | [中文站](https://fastmcp.cn/servers/providers/filesystem) |
| [本地提供方](./fastmcp/servers/providers/local.md) | [中文站](https://fastmcp.cn/servers/providers/local) |
| [组件提供方概览](./fastmcp/servers/providers/overview.md) | [中文站](https://fastmcp.cn/servers/providers/overview) |
| [MCP 代理提供方](./fastmcp/servers/providers/proxy.md) | [中文站](https://fastmcp.cn/servers/providers/proxy) |
| [采样](./fastmcp/servers/sampling.md) | [中文站](https://fastmcp.cn/servers/sampling) |
| [会话状态](./fastmcp/servers/sessions.md) | [中文站](https://fastmcp.cn/servers/sessions) |
| [存储后端](./fastmcp/servers/storage-backends.md) | [中文站](https://fastmcp.cn/servers/storage-backends) |
| [后台任务](./fastmcp/servers/tasks.md) | [中文站](https://fastmcp.cn/servers/tasks) |
| [OpenTelemetry 可观测性](./fastmcp/servers/telemetry.md) | [中文站](https://fastmcp.cn/servers/telemetry) |
| [测试 FastMCP 服务器](./fastmcp/servers/testing.md) | [中文站](https://fastmcp.cn/servers/testing) |
| [工具指纹](./fastmcp/servers/tool-fingerprinting.md) | [中文站](https://fastmcp.cn/servers/tool-fingerprinting) |
| [代码模式](./fastmcp/servers/transforms/code-mode.md) | [中文站](https://fastmcp.cn/servers/transforms/code-mode) |
| [命名空间转换](./fastmcp/servers/transforms/namespace.md) | [中文站](https://fastmcp.cn/servers/transforms/namespace) |
| [将提示模板转为工具](./fastmcp/servers/transforms/prompts-as-tools.md) | [中文站](https://fastmcp.cn/servers/transforms/prompts-as-tools) |
| [将资源转为工具](./fastmcp/servers/transforms/resources-as-tools.md) | [中文站](https://fastmcp.cn/servers/transforms/resources-as-tools) |
| [工具搜索](./fastmcp/servers/transforms/tool-search.md) | [中文站](https://fastmcp.cn/servers/transforms/tool-search) |
| [工具转换](./fastmcp/servers/transforms/tool-transformation.md) | [中文站](https://fastmcp.cn/servers/transforms/tool-transformation) |
| [转换机制概览](./fastmcp/servers/transforms/transforms.md) | [中文站](https://fastmcp.cn/servers/transforms/transforms) |
| [组件版本管理](./fastmcp/servers/versioning.md) | [中文站](https://fastmcp.cn/servers/versioning) |
| [组件可见性](./fastmcp/servers/visibility.md) | [中文站](https://fastmcp.cn/servers/visibility) |

## 客户端 {#clients}

| 本站译文 | 中文站对照 |
|---|---|
| [FastMCP 客户端](./fastmcp/clients/client.md) | [中文站](https://fastmcp.cn/clients/client) |
| [调用工具](./fastmcp/clients/tools.md) | [中文站](https://fastmcp.cn/clients/tools) |
| [Bearer 令牌认证](./fastmcp/clients/auth/bearer.md) | [中文站](https://fastmcp.cn/clients/auth/bearer) |
| [CIMD 认证](./fastmcp/clients/auth/cimd.md) | [中文站](https://fastmcp.cn/clients/auth/cimd) |
| [机器间认证](./fastmcp/clients/auth/client-credentials.md) | [中文站](https://fastmcp.cn/clients/auth/client-credentials) |
| [OAuth 认证](./fastmcp/clients/auth/oauth.md) | [中文站](https://fastmcp.cn/clients/auth/oauth) |
| [客户端组](./fastmcp/clients/client-groups.md) | [中文站](https://fastmcp.cn/clients/client-groups) |
| [仅安装客户端](./fastmcp/clients/client-only-package.md) | [中文站](https://fastmcp.cn/clients/client-only-package) |
| [征询用户输入](./fastmcp/clients/elicitation.md) | [中文站](https://fastmcp.cn/clients/elicitation) |
| [fastmcp-remote](./fastmcp/clients/fastmcp-remote.md) | [中文站](https://fastmcp.cn/clients/fastmcp-remote) |
| [接收服务器日志](./fastmcp/clients/logging.md) | [中文站](https://fastmcp.cn/clients/logging) |
| [通知](./fastmcp/clients/notifications.md) | [中文站](https://fastmcp.cn/clients/notifications) |
| [监控进度](./fastmcp/clients/progress.md) | [中文站](https://fastmcp.cn/clients/progress) |
| [获取提示模板](./fastmcp/clients/prompts.md) | [中文站](https://fastmcp.cn/clients/prompts) |
| [读取资源](./fastmcp/clients/resources.md) | [中文站](https://fastmcp.cn/clients/resources) |
| [客户端根目录](./fastmcp/clients/roots.md) | [中文站](https://fastmcp.cn/clients/roots) |
| [大模型采样](./fastmcp/clients/sampling.md) | [中文站](https://fastmcp.cn/clients/sampling) |
| [客户端后台任务](./fastmcp/clients/tasks.md) | [中文站](https://fastmcp.cn/clients/tasks) |
| [客户端传输方式](./fastmcp/clients/transports.md) | [中文站](https://fastmcp.cn/clients/transports) |

## 部署 {#deployment}

| 本站译文 | 中文站对照 |
|---|---|
| [运行你的服务器](./fastmcp/deployment/running-server.md) | [中文站](https://fastmcp.cn/deployment/running-server) |
| [FastMCP Gateway](./fastmcp/deployment/fastmcp-gateway.md) | — |
| [HTTP 部署](./fastmcp/deployment/http.md) | [中文站](https://fastmcp.cn/deployment/http) |
| [沙箱中的智能体](./fastmcp/deployment/sandboxed-agents.md) | [中文站](https://fastmcp.cn/deployment/sandboxed-agents) |
| [项目配置](./fastmcp/deployment/server-configuration.md) | [中文站](https://fastmcp.cn/deployment/server-configuration) |

## 命令行 {#cli}

| 本站译文 | 中文站对照 |
|---|---|
| [命令行概览](./fastmcp/cli/overview.md) | [中文站](https://fastmcp.cn/cli/overview) |
| [认证工具](./fastmcp/cli/auth.md) | [中文站](https://fastmcp.cn/cli/auth) |
| [客户端命令](./fastmcp/cli/client.md) | [中文站](https://fastmcp.cn/cli/client) |
| [生成命令行工具](./fastmcp/cli/generate-cli.md) | [中文站](https://fastmcp.cn/cli/generate-cli) |
| [检查服务器](./fastmcp/cli/inspecting.md) | [中文站](https://fastmcp.cn/cli/inspecting) |
| [安装 MCP 服务器](./fastmcp/cli/install-mcp.md) | [中文站](https://fastmcp.cn/cli/install-mcp) |
| [运行服务器](./fastmcp/cli/running.md) | [中文站](https://fastmcp.cn/cli/running) |

## 集成 {#integrations}

| 本站译文 | 中文站对照 |
|---|---|
| [Anthropic API 集成](./fastmcp/integrations/anthropic.md) | [中文站](https://fastmcp.cn/integrations/anthropic) |
| [Auth0 OAuth 集成](./fastmcp/integrations/auth0.md) | [中文站](https://fastmcp.cn/integrations/auth0) |
| [AuthKit 集成](./fastmcp/integrations/authkit.md) | [中文站](https://fastmcp.cn/integrations/authkit) |
| [Authplane OAuth 集成](./fastmcp/integrations/authplane.md) | — |
| [AWS Cognito OAuth 集成](./fastmcp/integrations/aws-cognito.md) | [中文站](https://fastmcp.cn/integrations/aws-cognito) |
| [Azure (Microsoft Entra ID) OAuth 集成](./fastmcp/integrations/azure.md) | [中文站](https://fastmcp.cn/integrations/azure) |
| [ChatGPT 集成](./fastmcp/integrations/chatgpt.md) | [中文站](https://fastmcp.cn/integrations/chatgpt) |
| [Claude Code 集成](./fastmcp/integrations/claude-code.md) | [中文站](https://fastmcp.cn/integrations/claude-code) |
| [Claude Desktop 集成](./fastmcp/integrations/claude-desktop.md) | [中文站](https://fastmcp.cn/integrations/claude-desktop) |
| [Codex CLI 集成](./fastmcp/integrations/codex-cli.md) | — |
| [Cursor 集成](./fastmcp/integrations/cursor.md) | [中文站](https://fastmcp.cn/integrations/cursor) |
| [Descope 集成](./fastmcp/integrations/descope.md) | [中文站](https://fastmcp.cn/integrations/descope) |
| [Discord OAuth 集成](./fastmcp/integrations/discord.md) | [中文站](https://fastmcp.cn/integrations/discord) |
| [Eunomia Authorization 集成](./fastmcp/integrations/eunomia-authorization.md) | [中文站](https://fastmcp.cn/integrations/eunomia-authorization) |
| [FastAPI 集成](./fastmcp/integrations/fastapi.md) | [中文站](https://fastmcp.cn/integrations/fastapi) |
| [Gemini CLI 集成](./fastmcp/integrations/gemini-cli.md) | [中文站](https://fastmcp.cn/integrations/gemini-cli) |
| [Gemini SDK 集成](./fastmcp/integrations/gemini.md) | [中文站](https://fastmcp.cn/integrations/gemini) |
| [GitHub OAuth 集成](./fastmcp/integrations/github.md) | [中文站](https://fastmcp.cn/integrations/github) |
| [Google OAuth 集成](./fastmcp/integrations/google.md) | [中文站](https://fastmcp.cn/integrations/google) |
| [Goose 集成](./fastmcp/integrations/goose.md) | [中文站](https://fastmcp.cn/integrations/goose) |
| [Hugging Face OAuth 集成](./fastmcp/integrations/huggingface.md) | [中文站](https://fastmcp.cn/integrations/huggingface) |
| [Keycloak OAuth 集成](./fastmcp/integrations/keycloak.md) | [中文站](https://fastmcp.cn/integrations/keycloak) |
| [MCP JSON Configuration 集成](./fastmcp/integrations/mcp-json-configuration.md) | [中文站](https://fastmcp.cn/integrations/mcp-json-configuration) |
| [OCI IAM OAuth 集成](./fastmcp/integrations/oci.md) | [中文站](https://fastmcp.cn/integrations/oci) |
| [OpenAI API 集成](./fastmcp/integrations/openai.md) | [中文站](https://fastmcp.cn/integrations/openai) |
| [OpenAPI 集成](./fastmcp/integrations/openapi.md) | [中文站](https://fastmcp.cn/integrations/openapi) |
| [Permit.io Authorization 集成](./fastmcp/integrations/permit.md) | [中文站](https://fastmcp.cn/integrations/permit) |
| [PropelAuth 集成](./fastmcp/integrations/propelauth.md) | [中文站](https://fastmcp.cn/integrations/propelauth) |
| [Pydantic AI 集成](./fastmcp/integrations/pydantic-ai.md) | [中文站](https://fastmcp.cn/integrations/pydantic-ai) |
| [Scalekit 集成](./fastmcp/integrations/scalekit.md) | [中文站](https://fastmcp.cn/integrations/scalekit) |
| [Supabase 集成](./fastmcp/integrations/supabase.md) | [中文站](https://fastmcp.cn/integrations/supabase) |
| [WorkOS 集成](./fastmcp/integrations/workos.md) | [中文站](https://fastmcp.cn/integrations/workos) |

## 交互应用 {#apps}

| 本站译文 | 中文站对照 |
|---|---|
| [应用概览](./fastmcp/apps/overview.md) | [中文站](https://fastmcp.cn/apps/overview) |
| [应用架构](./fastmcp/apps/architecture.md) | [中文站](https://fastmcp.cn/apps/architecture) |
| [开发应用](./fastmcp/apps/development.md) | [中文站](https://fastmcp.cn/apps/development) |
| [应用示例](./fastmcp/apps/examples.md) | [中文站](https://fastmcp.cn/apps/examples) |
| [FastMCPApp](./fastmcp/apps/fastmcp-app.md) | [中文站](https://fastmcp.cn/apps/fastmcp-app) |
| [生成式界面](./fastmcp/apps/generative.md) | [中文站](https://fastmcp.cn/apps/generative) |
| [自定义 HTML 应用](./fastmcp/apps/low-level.md) | [中文站](https://fastmcp.cn/apps/low-level) |
| [交互式工具](./fastmcp/apps/prefab.md) | [中文站](https://fastmcp.cn/apps/prefab) |
| [审批](./fastmcp/apps/providers/approval.md) | [中文站](https://fastmcp.cn/apps/providers/approval) |
| [选择器](./fastmcp/apps/providers/choice.md) | [中文站](https://fastmcp.cn/apps/providers/choice) |
| [上传文件](./fastmcp/apps/providers/file-upload.md) | [中文站](https://fastmcp.cn/apps/providers/file-upload) |
| [表单输入](./fastmcp/apps/providers/form.md) | [中文站](https://fastmcp.cn/apps/providers/form) |
| [应用快速入门](./fastmcp/apps/quickstart.md) | [中文站](https://fastmcp.cn/apps/quickstart) |

## 教程 {#tutorials}

| 本站译文 | 中文站对照 |
|---|---|
| [用 Python 创建 MCP 服务器](./fastmcp/tutorials/create-mcp-server.md) | — |
| [认识 MCP 协议](./fastmcp/tutorials/mcp.md) | — |
| [让大模型调用 REST API](./fastmcp/tutorials/rest-api.md) | — |

## 扩展模式 {#patterns}

| 本站译文 | 中文站对照 |
|---|---|
| [社区贡献模块](./fastmcp/patterns/contrib.md) | [中文站](https://fastmcp.cn/patterns/contrib) |

## 设置与常见问题 {#more}

| 本站译文 | 中文站对照 |
|---|---|
| [常见问题](./fastmcp/more/faq.md) | [中文站](https://fastmcp.cn/more/faq) |
| [全局设置](./fastmcp/more/settings.md) | [中文站](https://fastmcp.cn/more/settings) |

## 开发与发布 {#development}

| 本站译文 | 中文站对照 |
|---|---|
| [参与贡献](./fastmcp/development/contributing.md) | [中文站](https://fastmcp.cn/development/contributing) |
| [版本与发布](./fastmcp/development/releases.md) | [中文站](https://fastmcp.cn/development/releases) |
| [运行测试](./fastmcp/development/tests.md) | [中文站](https://fastmcp.cn/development/tests) |

## 社区 {#community}

| 本站译文 | 中文站对照 |
|---|---|
| [社区项目展示](./fastmcp/community/showcase.md) | — |

## 版本动态 {#changes}

| 本站译文 | 中文站对照 |
|---|---|
| [4.2.11 变更日志](./fastmcp/changelog.md) | [中文站](https://fastmcp.cn/changelog) |
| [4.2.11 更新摘要](./fastmcp/updates.md) | [中文站](https://fastmcp.cn/updates) |

## Python API 参考 {#api}

用浏览器页面查找搜索模块名，点击模块进入中文参考页。签名保留 Python 原文。

- [`fastmcp.apps`](./fastmcp/api/apps-index-module.md)

- [`fastmcp.apps.app`](./fastmcp/api/apps-app.md)

- [`fastmcp.apps.approval`](./fastmcp/api/apps-approval.md)

- [`fastmcp.apps.choice`](./fastmcp/api/apps-choice.md)

- [`fastmcp.apps.config`](./fastmcp/api/apps-config.md)

- [`fastmcp.apps.file_upload`](./fastmcp/api/apps-file_upload.md)

- [`fastmcp.apps.form`](./fastmcp/api/apps-form.md)

- [`fastmcp.apps.generative`](./fastmcp/api/apps-generative.md)

- [`fastmcp.cli`](./fastmcp/api/cli-index-module.md)

- [`fastmcp.cli.apps_dev`](./fastmcp/api/cli-apps_dev.md)

- [`fastmcp.cli.apps_dev_log`](./fastmcp/api/cli-apps_dev_log.md)

- [`fastmcp.cli.apps_dev_security`](./fastmcp/api/cli-apps_dev_security.md)

- [`fastmcp.cli.auth`](./fastmcp/api/cli-auth.md)

- [`fastmcp.cli.cimd`](./fastmcp/api/cli-cimd.md)

- [`fastmcp.cli.cli`](./fastmcp/api/cli-cli.md)

- [`fastmcp.cli.client`](./fastmcp/api/cli-client.md)

- [`fastmcp.cli.deploy`](./fastmcp/api/cli-deploy-index-module.md)

- [`fastmcp.cli.deploy.authentication`](./fastmcp/api/cli-deploy-authentication.md)

- [`fastmcp.cli.deploy.command`](./fastmcp/api/cli-deploy-command.md)

- [`fastmcp.cli.deploy.configuration`](./fastmcp/api/cli-deploy-configuration.md)

- [`fastmcp.cli.deploy.credentials`](./fastmcp/api/cli-deploy-credentials.md)

- [`fastmcp.cli.deploy.horizon_client`](./fastmcp/api/cli-deploy-horizon_client.md)

- [`fastmcp.cli.deploy.output`](./fastmcp/api/cli-deploy-output.md)

- [`fastmcp.cli.deploy.state`](./fastmcp/api/cli-deploy-state.md)

- [`fastmcp.cli.discovery`](./fastmcp/api/cli-discovery.md)

- [`fastmcp.cli.generate`](./fastmcp/api/cli-generate.md)

- [`fastmcp.cli.install`](./fastmcp/api/cli-install-index-module.md)

- [`fastmcp.cli.install.claude_code`](./fastmcp/api/cli-install-claude_code.md)

- [`fastmcp.cli.install.claude_desktop`](./fastmcp/api/cli-install-claude_desktop.md)

- [`fastmcp.cli.install.cursor`](./fastmcp/api/cli-install-cursor.md)

- [`fastmcp.cli.install.gemini_cli`](./fastmcp/api/cli-install-gemini_cli.md)

- [`fastmcp.cli.install.goose`](./fastmcp/api/cli-install-goose.md)

- [`fastmcp.cli.install.mcp_json`](./fastmcp/api/cli-install-mcp_json.md)

- [`fastmcp.cli.install.shared`](./fastmcp/api/cli-install-shared.md)

- [`fastmcp.cli.install.stdio`](./fastmcp/api/cli-install-stdio.md)

- [`fastmcp.cli.run`](./fastmcp/api/cli-run.md)

- [`fastmcp.client.auth.bearer`](./fastmcp/api/client-auth-bearer.md)

- [`fastmcp.client.auth.client_credentials`](./fastmcp/api/client-auth-client_credentials.md)

- [`fastmcp.client.auth.oauth`](./fastmcp/api/client-auth-oauth.md)

- [`fastmcp.client.caching`](./fastmcp/api/client-caching.md)

- [`fastmcp.client.client`](./fastmcp/api/client-client.md)

- [`fastmcp.client.dependencies`](./fastmcp/api/client-dependencies.md)

- [`fastmcp.client.elicitation`](./fastmcp/api/client-elicitation.md)

- [`fastmcp.client.extension_hooks`](./fastmcp/api/client-extension_hooks.md)

- [`fastmcp.client.group`](./fastmcp/api/client-group.md)

- [`fastmcp.client.logging`](./fastmcp/api/client-logging.md)

- [`fastmcp.client.messages`](./fastmcp/api/client-messages.md)

- [`fastmcp.client.mixins`](./fastmcp/api/client-mixins-index-module.md)

- [`fastmcp.client.mixins.prompts`](./fastmcp/api/client-mixins-prompts.md)

- [`fastmcp.client.mixins.resources`](./fastmcp/api/client-mixins-resources.md)

- [`fastmcp.client.mixins.skills`](./fastmcp/api/client-mixins-skills.md)

- [`fastmcp.client.mixins.tools`](./fastmcp/api/client-mixins-tools.md)

- [`fastmcp.client.oauth_callback`](./fastmcp/api/client-oauth_callback.md)

- [`fastmcp.client.progress`](./fastmcp/api/client-progress.md)

- [`fastmcp.client.roots`](./fastmcp/api/client-roots.md)

- [`fastmcp.client.sampling`](./fastmcp/api/client-sampling-index-module.md)

- [`fastmcp.client.sampling.handlers.anthropic`](./fastmcp/api/client-sampling-handlers-anthropic.md)

- [`fastmcp.client.sampling.handlers.google_genai`](./fastmcp/api/client-sampling-handlers-google_genai.md)

- [`fastmcp.client.sampling.handlers.openai`](./fastmcp/api/client-sampling-handlers-openai.md)

- [`fastmcp.client.telemetry`](./fastmcp/api/client-telemetry.md)

- [`fastmcp.client.transports.base`](./fastmcp/api/client-transports-base.md)

- [`fastmcp.client.transports.config`](./fastmcp/api/client-transports-config.md)

- [`fastmcp.client.transports.http`](./fastmcp/api/client-transports-http.md)

- [`fastmcp.client.transports.inference`](./fastmcp/api/client-transports-inference.md)

- [`fastmcp.client.transports.memory`](./fastmcp/api/client-transports-memory.md)

- [`fastmcp.client.transports.sse`](./fastmcp/api/client-transports-sse.md)

- [`fastmcp.client.transports.stdio`](./fastmcp/api/client-transports-stdio.md)

- [`fastmcp.decorators`](./fastmcp/api/decorators.md)

- [`fastmcp.dependencies`](./fastmcp/api/dependencies.md)

- [`fastmcp.exceptions`](./fastmcp/api/exceptions.md)

- [`fastmcp.experimental.client.code_mode`](./fastmcp/api/experimental-client-code_mode.md)

- [`fastmcp.experimental.transforms.code_mode`](./fastmcp/api/experimental-transforms-code_mode.md)

- [`fastmcp.experimental.transforms.jev_search`](./fastmcp/api/experimental-transforms-jev_search.md)

- [`fastmcp.mcp_config`](./fastmcp/api/mcp_config.md)

- [`fastmcp.prompts.base`](./fastmcp/api/prompts-base.md)

- [`fastmcp.prompts.function_prompt`](./fastmcp/api/prompts-function_prompt.md)

- [`fastmcp.resources.base`](./fastmcp/api/resources-base.md)

- [`fastmcp.resources.function_resource`](./fastmcp/api/resources-function_resource.md)

- [`fastmcp.resources.security`](./fastmcp/api/resources-security.md)

- [`fastmcp.resources.template`](./fastmcp/api/resources-template.md)

- [`fastmcp.resources.types`](./fastmcp/api/resources-types.md)

- [`fastmcp.server.auth.auth`](./fastmcp/api/server-auth-auth.md)

- [`fastmcp.server.auth.cimd`](./fastmcp/api/server-auth-cimd.md)

- [`fastmcp.server.auth.handlers.authorize`](./fastmcp/api/server-auth-handlers-authorize.md)

- [`fastmcp.server.auth.identity_assertion`](./fastmcp/api/server-auth-identity_assertion.md)

- [`fastmcp.server.auth.jwt_issuer`](./fastmcp/api/server-auth-jwt_issuer.md)

- [`fastmcp.server.auth.middleware`](./fastmcp/api/server-auth-middleware.md)

- [`fastmcp.server.auth.oauth_proxy`](./fastmcp/api/server-auth-oauth_proxy-index-module.md)

- [`fastmcp.server.auth.oauth_proxy.consent`](./fastmcp/api/server-auth-oauth_proxy-consent.md)

- [`fastmcp.server.auth.oauth_proxy.models`](./fastmcp/api/server-auth-oauth_proxy-models.md)

- [`fastmcp.server.auth.oauth_proxy.proxy`](./fastmcp/api/server-auth-oauth_proxy-proxy.md)

- [`fastmcp.server.auth.oauth_proxy.revocation`](./fastmcp/api/server-auth-oauth_proxy-revocation.md)

- [`fastmcp.server.auth.oauth_proxy.ui`](./fastmcp/api/server-auth-oauth_proxy-ui.md)

- [`fastmcp.server.auth.oauth_proxy.upstream`](./fastmcp/api/server-auth-oauth_proxy-upstream.md)

- [`fastmcp.server.auth.oidc_proxy`](./fastmcp/api/server-auth-oidc_proxy.md)

- [`fastmcp.server.auth.providers.auth0`](./fastmcp/api/server-auth-providers-auth0.md)

- [`fastmcp.server.auth.providers.aws`](./fastmcp/api/server-auth-providers-aws.md)

- [`fastmcp.server.auth.providers.azure`](./fastmcp/api/server-auth-providers-azure.md)

- [`fastmcp.server.auth.providers.clerk`](./fastmcp/api/server-auth-providers-clerk.md)

- [`fastmcp.server.auth.providers.debug`](./fastmcp/api/server-auth-providers-debug.md)

- [`fastmcp.server.auth.providers.descope`](./fastmcp/api/server-auth-providers-descope.md)

- [`fastmcp.server.auth.providers.discord`](./fastmcp/api/server-auth-providers-discord.md)

- [`fastmcp.server.auth.providers.github`](./fastmcp/api/server-auth-providers-github.md)

- [`fastmcp.server.auth.providers.google`](./fastmcp/api/server-auth-providers-google.md)

- [`fastmcp.server.auth.providers.huggingface`](./fastmcp/api/server-auth-providers-huggingface.md)

- [`fastmcp.server.auth.providers.in_memory`](./fastmcp/api/server-auth-providers-in_memory.md)

- [`fastmcp.server.auth.providers.introspection`](./fastmcp/api/server-auth-providers-introspection.md)

- [`fastmcp.server.auth.providers.jwt`](./fastmcp/api/server-auth-providers-jwt.md)

- [`fastmcp.server.auth.providers.keycloak`](./fastmcp/api/server-auth-providers-keycloak.md)

- [`fastmcp.server.auth.providers.oci`](./fastmcp/api/server-auth-providers-oci.md)

- [`fastmcp.server.auth.providers.propelauth`](./fastmcp/api/server-auth-providers-propelauth.md)

- [`fastmcp.server.auth.providers.scalekit`](./fastmcp/api/server-auth-providers-scalekit.md)

- [`fastmcp.server.auth.providers.supabase`](./fastmcp/api/server-auth-providers-supabase.md)

- [`fastmcp.server.auth.providers.workos`](./fastmcp/api/server-auth-providers-workos.md)

- [`fastmcp.server.auth.redirect_validation`](./fastmcp/api/server-auth-redirect_validation.md)

- [`fastmcp.server.auth.ssrf`](./fastmcp/api/server-auth-ssrf.md)

- [`fastmcp.server.caching`](./fastmcp/api/server-caching.md)

- [`fastmcp.server.completions`](./fastmcp/api/server-completions.md)

- [`fastmcp.server.context`](./fastmcp/api/server-context.md)

- [`fastmcp.server.dependencies`](./fastmcp/api/server-dependencies.md)

- [`fastmcp.server.elicitation`](./fastmcp/api/server-elicitation.md)

- [`fastmcp.server.event_store`](./fastmcp/api/server-event_store.md)

- [`fastmcp.server.extensions`](./fastmcp/api/server-extensions.md)

- [`fastmcp.server.http`](./fastmcp/api/server-http.md)

- [`fastmcp.server.lifespan`](./fastmcp/api/server-lifespan.md)

- [`fastmcp.server.low_level`](./fastmcp/api/server-low_level.md)

- [`fastmcp.server.middleware.authorization`](./fastmcp/api/server-middleware-authorization.md)

- [`fastmcp.server.middleware.caching`](./fastmcp/api/server-middleware-caching.md)

- [`fastmcp.server.middleware.dereference`](./fastmcp/api/server-middleware-dereference.md)

- [`fastmcp.server.middleware.error_handling`](./fastmcp/api/server-middleware-error_handling.md)

- [`fastmcp.server.middleware.logging`](./fastmcp/api/server-middleware-logging.md)

- [`fastmcp.server.middleware.middleware`](./fastmcp/api/server-middleware-middleware.md)

- [`fastmcp.server.middleware.ping`](./fastmcp/api/server-middleware-ping.md)

- [`fastmcp.server.middleware.rate_limiting`](./fastmcp/api/server-middleware-rate_limiting.md)

- [`fastmcp.server.middleware.response_limiting`](./fastmcp/api/server-middleware-response_limiting.md)

- [`fastmcp.server.middleware.timing`](./fastmcp/api/server-middleware-timing.md)

- [`fastmcp.server.middleware.tool_injection`](./fastmcp/api/server-middleware-tool_injection.md)

- [`fastmcp.server.middleware.usage`](./fastmcp/api/server-middleware-usage.md)

- [`fastmcp.server.mixins`](./fastmcp/api/server-mixins-index-module.md)

- [`fastmcp.server.mixins.extensions`](./fastmcp/api/server-mixins-extensions.md)

- [`fastmcp.server.mixins.lifespan`](./fastmcp/api/server-mixins-lifespan.md)

- [`fastmcp.server.mixins.mcp_operations`](./fastmcp/api/server-mixins-mcp_operations.md)

- [`fastmcp.server.mixins.transport`](./fastmcp/api/server-mixins-transport.md)

- [`fastmcp.server.providers`](./fastmcp/api/server-providers-index-module.md)

- [`fastmcp.server.providers.addressing`](./fastmcp/api/server-providers-addressing.md)

- [`fastmcp.server.providers.aggregate`](./fastmcp/api/server-providers-aggregate.md)

- [`fastmcp.server.providers.base`](./fastmcp/api/server-providers-base.md)

- [`fastmcp.server.providers.fastmcp_provider`](./fastmcp/api/server-providers-fastmcp_provider.md)

- [`fastmcp.server.providers.filesystem`](./fastmcp/api/server-providers-filesystem.md)

- [`fastmcp.server.providers.filesystem_discovery`](./fastmcp/api/server-providers-filesystem_discovery.md)

- [`fastmcp.server.providers.local_provider`](./fastmcp/api/server-providers-local_provider-index-module.md)

- [`fastmcp.server.providers.local_provider.decorators`](./fastmcp/api/server-providers-local_provider-decorators-index-module.md)

- [`fastmcp.server.providers.local_provider.decorators.prompts`](./fastmcp/api/server-providers-local_provider-decorators-prompts.md)

- [`fastmcp.server.providers.local_provider.decorators.resources`](./fastmcp/api/server-providers-local_provider-decorators-resources.md)

- [`fastmcp.server.providers.local_provider.decorators.tools`](./fastmcp/api/server-providers-local_provider-decorators-tools.md)

- [`fastmcp.server.providers.local_provider.local_provider`](./fastmcp/api/server-providers-local_provider-local_provider.md)

- [`fastmcp.server.providers.openapi`](./fastmcp/api/server-providers-openapi-index-module.md)

- [`fastmcp.server.providers.openapi.components`](./fastmcp/api/server-providers-openapi-components.md)

- [`fastmcp.server.providers.openapi.provider`](./fastmcp/api/server-providers-openapi-provider.md)

- [`fastmcp.server.providers.openapi.routing`](./fastmcp/api/server-providers-openapi-routing.md)

- [`fastmcp.server.providers.prefab_payload`](./fastmcp/api/server-providers-prefab_payload.md)

- [`fastmcp.server.providers.prefab_synthesis`](./fastmcp/api/server-providers-prefab_synthesis.md)

- [`fastmcp.server.providers.proxy`](./fastmcp/api/server-providers-proxy.md)

- [`fastmcp.server.providers.skills`](./fastmcp/api/server-providers-skills-index-module.md)

- [`fastmcp.server.providers.skills.claude_provider`](./fastmcp/api/server-providers-skills-claude_provider.md)

- [`fastmcp.server.providers.skills.directory_provider`](./fastmcp/api/server-providers-skills-directory_provider.md)

- [`fastmcp.server.providers.skills.skill_provider`](./fastmcp/api/server-providers-skills-skill_provider.md)

- [`fastmcp.server.providers.skills.vendor_providers`](./fastmcp/api/server-providers-skills-vendor_providers.md)

- [`fastmcp.server.providers.wrapped_provider`](./fastmcp/api/server-providers-wrapped_provider.md)

- [`fastmcp.server.server`](./fastmcp/api/server-server.md)

- [`fastmcp.server.session_scoped_event_store`](./fastmcp/api/server-session_scoped_event_store.md)

- [`fastmcp.server.sessions`](./fastmcp/api/server-sessions.md)

- [`fastmcp.server.telemetry`](./fastmcp/api/server-telemetry.md)

- [`fastmcp.server.transforms`](./fastmcp/api/server-transforms-index-module.md)

- [`fastmcp.server.transforms.catalog`](./fastmcp/api/server-transforms-catalog.md)

- [`fastmcp.server.transforms.namespace`](./fastmcp/api/server-transforms-namespace.md)

- [`fastmcp.server.transforms.prompts_as_tools`](./fastmcp/api/server-transforms-prompts_as_tools.md)

- [`fastmcp.server.transforms.resources_as_tools`](./fastmcp/api/server-transforms-resources_as_tools.md)

- [`fastmcp.server.transforms.search`](./fastmcp/api/server-transforms-search-index-module.md)

- [`fastmcp.server.transforms.search.base`](./fastmcp/api/server-transforms-search-base.md)

- [`fastmcp.server.transforms.search.bm25`](./fastmcp/api/server-transforms-search-bm25.md)

- [`fastmcp.server.transforms.search.regex`](./fastmcp/api/server-transforms-search-regex.md)

- [`fastmcp.server.transforms.tool_transform`](./fastmcp/api/server-transforms-tool_transform.md)

- [`fastmcp.server.transforms.version_filter`](./fastmcp/api/server-transforms-version_filter.md)

- [`fastmcp.server.transforms.visibility`](./fastmcp/api/server-transforms-visibility.md)

- [`fastmcp.settings`](./fastmcp/api/settings.md)

- [`fastmcp.skills`](./fastmcp/api/skills-index-module.md)

- [`fastmcp.skills.client`](./fastmcp/api/skills-client.md)

- [`fastmcp.skills.extension`](./fastmcp/api/skills-extension.md)

- [`fastmcp.skills.models`](./fastmcp/api/skills-models.md)

- [`fastmcp.skills.provider`](./fastmcp/api/skills-provider.md)

- [`fastmcp.skills.skill`](./fastmcp/api/skills-skill.md)

- [`fastmcp.telemetry`](./fastmcp/api/telemetry.md)

- [`fastmcp.tools.base`](./fastmcp/api/tools-base.md)

- [`fastmcp.tools.function_parsing`](./fastmcp/api/tools-function_parsing.md)

- [`fastmcp.tools.function_tool`](./fastmcp/api/tools-function_tool.md)

- [`fastmcp.tools.tool_transform`](./fastmcp/api/tools-tool_transform.md)

- [`fastmcp.types`](./fastmcp/api/types.md)

- [`fastmcp.utilities`](./fastmcp/api/utilities-index-module.md)

- [`fastmcp.utilities.asgi_transport`](./fastmcp/api/utilities-asgi_transport.md)

- [`fastmcp.utilities.async_utils`](./fastmcp/api/utilities-async_utils.md)

- [`fastmcp.utilities.auth`](./fastmcp/api/utilities-auth.md)

- [`fastmcp.utilities.authorization`](./fastmcp/api/utilities-authorization.md)

- [`fastmcp.utilities.cli`](./fastmcp/api/utilities-cli.md)

- [`fastmcp.utilities.components`](./fastmcp/api/utilities-components.md)

- [`fastmcp.utilities.docstring_parsing`](./fastmcp/api/utilities-docstring_parsing.md)

- [`fastmcp.utilities.exceptions`](./fastmcp/api/utilities-exceptions.md)

- [`fastmcp.utilities.http`](./fastmcp/api/utilities-http.md)

- [`fastmcp.utilities.inspect`](./fastmcp/api/utilities-inspect.md)

- [`fastmcp.utilities.json_schema`](./fastmcp/api/utilities-json_schema.md)

- [`fastmcp.utilities.json_schema_type`](./fastmcp/api/utilities-json_schema_type.md)

- [`fastmcp.utilities.lifespan`](./fastmcp/api/utilities-lifespan.md)

- [`fastmcp.utilities.logging`](./fastmcp/api/utilities-logging.md)

- [`fastmcp.utilities.mcp_server_config`](./fastmcp/api/utilities-mcp_server_config-index-module.md)

- [`fastmcp.utilities.mcp_server_config.v1.environments`](./fastmcp/api/utilities-mcp_server_config-v1-environments-index-module.md)

- [`fastmcp.utilities.mcp_server_config.v1.environments.base`](./fastmcp/api/utilities-mcp_server_config-v1-environments-base.md)

- [`fastmcp.utilities.mcp_server_config.v1.environments.uv`](./fastmcp/api/utilities-mcp_server_config-v1-environments-uv.md)

- [`fastmcp.utilities.mcp_server_config.v1.mcp_server_config`](./fastmcp/api/utilities-mcp_server_config-v1-mcp_server_config.md)

- [`fastmcp.utilities.mcp_server_config.v1.sources.base`](./fastmcp/api/utilities-mcp_server_config-v1-sources-base.md)

- [`fastmcp.utilities.mcp_server_config.v1.sources.filesystem`](./fastmcp/api/utilities-mcp_server_config-v1-sources-filesystem.md)

- [`fastmcp.utilities.mime`](./fastmcp/api/utilities-mime.md)

- [`fastmcp.utilities.openapi`](./fastmcp/api/utilities-openapi-index-module.md)

- [`fastmcp.utilities.openapi.director`](./fastmcp/api/utilities-openapi-director.md)

- [`fastmcp.utilities.openapi.formatters`](./fastmcp/api/utilities-openapi-formatters.md)

- [`fastmcp.utilities.openapi.json_schema_converter`](./fastmcp/api/utilities-openapi-json_schema_converter.md)

- [`fastmcp.utilities.openapi.models`](./fastmcp/api/utilities-openapi-models.md)

- [`fastmcp.utilities.openapi.parser`](./fastmcp/api/utilities-openapi-parser.md)

- [`fastmcp.utilities.openapi.schemas`](./fastmcp/api/utilities-openapi-schemas.md)

- [`fastmcp.utilities.pagination`](./fastmcp/api/utilities-pagination.md)

- [`fastmcp.utilities.prefab`](./fastmcp/api/utilities-prefab.md)

- [`fastmcp.utilities.skills`](./fastmcp/api/utilities-skills.md)

- [`fastmcp.utilities.tasks`](./fastmcp/api/utilities-tasks.md)

- [`fastmcp.utilities.tests`](./fastmcp/api/utilities-tests.md)

- [`fastmcp.utilities.timeout`](./fastmcp/api/utilities-timeout.md)

- [`fastmcp.utilities.token_cache`](./fastmcp/api/utilities-token_cache.md)

- [`fastmcp.utilities.types`](./fastmcp/api/utilities-types.md)

- [`fastmcp.utilities.ui`](./fastmcp/api/utilities-ui.md)

- [`fastmcp.utilities.version_check`](./fastmcp/api/utilities-version_check.md)

- [`fastmcp.utilities.versions`](./fastmcp/api/utilities-versions.md)

## 来源与版本 {#source}

译自 [PrefectHQ/fastmcp v4.2.11](https://github.com/PrefectHQ/fastmcp/tree/v4.2.11/docs)，原作者为 FastMCP 项目贡献者。本站保留 [Apache 2.0 许可](/fastmcp-license.txt)。收录发布标签下的 148 篇主文档和 239 篇 Python 参考，不收录 v2、v3 归档。升级指南说明如何迁移到当前版本，更新日志只保留本次发布。特性旁的版本数字代表上游的引入版本。未发布标记以原文为准。

本站用本地 Argos Translate 英中模型辅助翻译，校订了安装、快速入门和部分重点章节，未逐句审校全部内容。MDX 标签页已展开，部分交互演示请在原站查看。可展开英文对照，涉及参数、权限或生产部署请核对对应版本的英文源文件。中文站为外部阅读入口，其版本与更新节奏独立。

[社区目录说明](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/community/README.md)提到，`showcase.mdx` 用于展示社区项目。新增内容时需创建 MDX 文件，更新 `docs.json` 导航并沿用现有格式。示例应体现最佳实践、有教学价值、附带文档并持续维护。
