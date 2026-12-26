---
title: "fastmcp.cli.apps_dev_security"
editLink: false
prev: false
next: false
outline: 2
search: false
---

# fastmcp.cli.apps_dev_security

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/python-sdk/fastmcp-cli-apps_dev_security.mdx) · [中文站对照](https://fastmcp.cn/python-sdk/fastmcp-cli-apps_dev_security)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>浏览器会话，主机，和源码检查 setmcp dev apps主机。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Browser session, Host, and Origin checks for the fastmcp dev apps host.</p></details>

<p v-pre>浏览器会话，主机，和源码检查 <code>fastmcp dev apps</code> 主机。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Browser session, Host, and Origin checks for the <code>fastmcp dev apps</code> host.</p></details>

## 类

### `DevSessionMiddleware`

<p v-pre>需要从私有启动 URL 开始浏览器会话。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Require a browser session started from the private startup URL.</p></details>

<p v-pre><code>GET /?token=...</code> 与启动符设置了HttpOnly,SameSite=Strict cookie并重定向到 <code>/</code> . 其它要求都需要那块饼干 饼干持有单独的会话秘密：浏览器将饼干发送到主机上的每一端口，启动符绝不能到达其他服务。 每个请求也必须在主机头中给此服务器命名，浏览器请求必须来自此来源：cookie不区分同一主机上的端口，因此，对源头和获取元数据头也进行了检查。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p><code>GET /?token=...</code> with the startup token sets an HttpOnly, SameSite=Strict cookie and redirects to <code>/</code>. Every other request needs that cookie. The cookie holds a separate session secret: browsers send cookies to every port on the host, and the startup token must not reach other services. Every request must also name this server in its Host header, and browser requests must come from this origin: cookies do not distinguish ports on the same host, so the Origin and Fetch Metadata headers are checked too.</p></details>

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
