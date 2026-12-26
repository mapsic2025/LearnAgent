import{_ as t,o as a,c as s,a2 as r}from"./chunks/framework.B3-UceDD.js";const u=JSON.parse('{"title":"存储后端","description":"","frontmatter":{"title":"存储后端","editLink":false,"prev":false,"next":false,"outline":2},"headers":[],"relativePath":"mcp/fastmcp/servers/storage-backends.md","filePath":"mcp/fastmcp/servers/storage-backends.md"}'),o={name:"mcp/fastmcp/servers/storage-backends.md"};function i(n,e,p,d,c,m){return a(),s("div",null,[...e[0]||(e[0]=[r(`<h1 id="存储后端" tabindex="-1">存储后端 <a class="header-anchor" href="#存储后端" aria-label="Permalink to &quot;存储后端&quot;">​</a></h1><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/storage-backends.mdx" target="_blank" rel="noreferrer">v4.2.11 英文源文件</a> · <a href="https://fastmcp.cn/servers/storage-backends" target="_blank" rel="noreferrer">中文站对照</a></p><blockquote><p>PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/fastmcp.html#source">版本与许可</a></p></blockquote><p>配置持续和分布式存储，用于缓存和 OAuth 州管理</p><details class="mcp-en"><summary>英文对照</summary><p>Configure persistent and distributed storage for caching and OAuth state management</p></details><p><strong>引入版本</strong>　2.13.0</p><p>FastMCP 使用可插件存储后端进行缓存响应，会话状态，和 OAuth 状态。 默认情况下，所有的存储都是内存，这在开发上是完美的，但不会在重启中持续。 FastMCP 包括支持多个存储后端，您可以轻松地通过自定义执行来扩展。</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP uses pluggable storage backends for caching responses, session state, and OAuth state. By default, all storage is in-memory, which is perfect for development but doesn&#39;t persist across restarts. FastMCP includes support for multiple storage backends, and you can easily extend it with custom implementations.</p></details><p><strong>提示</strong></p><p>存储层由py-key-value-aio供电，一个由核心维护的Aync键值库 FastMCP 维护者。 这个库为多个后端提供了统一的接口，使得根据您的部署需要可以轻松地互换执行。</p><details class="mcp-en"><summary>英文对照</summary><p>The storage layer is powered by py-key-value-aio, an async key-value library maintained by a core FastMCP maintainer. This library provides a unified interface for multiple backends, making it easy to swap implementations based on your deployment needs.</p></details><p><a href="https://github.com/strawgate/py-key-value" target="_blank" rel="noreferrer">py-key-value-aio</a></p><h2 id="可用的后端" tabindex="-1">可用的后端 <a class="header-anchor" href="#可用的后端" aria-label="Permalink to &quot;可用的后端&quot;">​</a></h2><h3 id="记忆存储" tabindex="-1">记忆存储 <a class="header-anchor" href="#记忆存储" aria-label="Permalink to &quot;记忆存储&quot;">​</a></h3><p>最佳用途：开发、测试、单一进程部署</p><details class="mcp-en"><summary>英文对照</summary><p>Best for: Development, testing, single-process deployments</p></details><p>内存存储是所有 FastMCP 存储需要的默认值。 速度快，不需要设置，而且很适合开始。</p><details class="mcp-en"><summary>英文对照</summary><p>In-memory storage is the default for all FastMCP storage needs. It&#39;s fast, requires no setup, and is perfect for getting started.</p></details><p><code>python</code></p><pre><code>from key_value.aio.stores.memory import MemoryStore

# Used by default - no configuration needed
# But you can also be explicit:
cache_store = MemoryStore()</code></pre><p>特征：</p><details class="mcp-en"><summary>英文对照</summary><p>Characteristics:</p></details><p>- 不需要设置</p><details class="mcp-en"><summary>英文对照</summary><p>- ✅ No setup required</p></details><p>- 很快 - 很快 - \\ N</p><details class="mcp-en"><summary>英文对照</summary><p>- ✅ Very fast</p></details><p>- 数据在重启时丢失</p><details class="mcp-en"><summary>英文对照</summary><p>- ❌ Data lost on restart</p></details><p>- 不适合多进程部署</p><details class="mcp-en"><summary>英文对照</summary><p>- ❌ Not suitable for multi-process deployments</p></details><h3 id="文件存储" tabindex="-1">文件存储 <a class="header-anchor" href="#文件存储" aria-label="Permalink to &quot;文件存储&quot;">​</a></h3><p>最佳用途：单服务器生产部署、持续缓存</p><details class="mcp-en"><summary>英文对照</summary><p>Best for: Single-server production deployments, persistent caching</p></details><p>文件存储持续数据到文件系统，作为每个密钥一个JSON文件，使其能在服务器重启后幸存。 OAuth 提供商使用加密文件存储器作为在每个平台的默认存储。</p><details class="mcp-en"><summary>英文对照</summary><p>File storage persists data to the filesystem as one JSON file per key, allowing it to survive server restarts. OAuth providers use an encrypted file store as their default storage on every platform.</p></details><p><code>python</code></p><pre><code>from pathlib import Path
from key_value.aio.stores.filetree import (
    FileTreeStore,
    FileTreeV1KeySanitizationStrategy,
    FileTreeV1CollectionSanitizationStrategy,
)
from fastmcp.server.middleware.caching import ResponseCachingMiddleware

storage_dir = Path(&quot;/var/cache/fastmcp&quot;)
storage_dir.mkdir(parents=True, exist_ok=True)
store = FileTreeStore(
    data_directory=storage_dir,
    key_sanitization_strategy=FileTreeV1KeySanitizationStrategy(storage_dir),
    collection_sanitization_strategy=FileTreeV1CollectionSanitizationStrategy(storage_dir),
)

# Persistent response cache
middleware = ResponseCachingMiddleware(cache_storage=store)</code></pre><p><strong>警告</strong></p><p>使用时需要卫生策略 <code>FileTreeStore</code> . 没有它们，包含特殊字符的密钥(如基于URL的 OAuth 客户端ID如 <code>https://claude.ai/oauth/claude-code-client-metadata</code> )将会在文件系统路径中作为-is使用，导致 <code>FileNotFoundError</code> 崩溃。 上面显示的V1策略是安全的默认——字母数名通过作为-is进行可读性，而特殊字符被散列，以防止路径错误和转动攻击。 数据写入后改变消毒策略是一个突破性的变化，所以先选择策略。</p><details class="mcp-en"><summary>英文对照</summary><p>Sanitization strategies are required when using <code>FileTreeStore</code>. Without them, keys containing special characters (such as URL-based OAuth client IDs like <code>https://claude.ai/oauth/claude-code-client-metadata</code>) will be used as-is in filesystem paths, causing <code>FileNotFoundError</code> crashes. The V1 strategies shown above are safe defaults — alphanumeric names pass through as-is for readability, while special characters are hashed to prevent path errors and traversal attacks. Changing sanitization strategies after data has been written is a breaking change, so choose your strategy upfront.</p></details><p>特征：</p><details class="mcp-en"><summary>英文对照</summary><p>Characteristics:</p></details><p>- 数据在重启时持续</p><details class="mcp-en"><summary>英文对照</summary><p>- ✅ Data persists across restarts</p></details><p>- 不存在外部依赖关系</p><details class="mcp-en"><summary>英文对照</summary><p>- ✅ No external dependencies</p></details><p>- 磁盘上的人类可读文件</p><details class="mcp-en"><summary>英文对照</summary><p>- ✅ Human-readable files on disk</p></details><p>- 不适合分配部署</p><details class="mcp-en"><summary>英文对照</summary><p>- ❌ Not suitable for distributed deployments</p></details><p>- 需要文件系统访问</p><details class="mcp-en"><summary>英文对照</summary><p>- ❌ Filesystem access required</p></details><h3 id="redis" tabindex="-1">Redis <a class="header-anchor" href="#redis" aria-label="Permalink to &quot;Redis&quot;">​</a></h3><p>最佳用途：分配生产部署，在多个服务器之间共享缓存</p><details class="mcp-en"><summary>英文对照</summary><p>Best for: Distributed production deployments, shared caching across multiple servers</p></details><p><strong>说明</strong></p><p>Redis 支持需要可选的依赖性： <code>pip install &#39;py-key-value-aio[redis]&#39;</code></p><details class="mcp-en"><summary>英文对照</summary><p>Redis support requires an optional dependency: <code>pip install &#39;py-key-value-aio[redis]&#39;</code></p></details><p>Redis 提供分布式缓存和状态管理，理想的用于多服务器实例的生产部署。</p><details class="mcp-en"><summary>英文对照</summary><p>Redis provides distributed caching and state management, ideal for production deployments with multiple server instances.</p></details><p><code>python</code></p><pre><code>from key_value.aio.stores.redis import RedisStore
from fastmcp.server.middleware.caching import ResponseCachingMiddleware

# Distributed response cache
middleware = ResponseCachingMiddleware(
    cache_storage=RedisStore(host=&quot;redis.example.com&quot;, port=6379)
)</code></pre><p>认证：</p><details class="mcp-en"><summary>英文对照</summary><p>With authentication:</p></details><p><code>python</code></p><pre><code>from key_value.aio.stores.redis import RedisStore

cache_store = RedisStore(
    host=&quot;redis.example.com&quot;,
    port=6379,
    password=&quot;your-redis-password&quot;
)</code></pre><p>OAuth 令牌存储：</p><details class="mcp-en"><summary>英文对照</summary><p>For OAuth token storage:</p></details><p><code>python</code></p><pre><code>import os
from fastmcp.server.auth.providers.github import GitHubProvider
from key_value.aio.stores.redis import RedisStore

auth = GitHubProvider(
    client_id=os.environ[&quot;GITHUB_CLIENT_ID&quot;],
    client_secret=os.environ[&quot;GITHUB_CLIENT_SECRET&quot;],
    base_url=&quot;https://your-server.com&quot;,
    jwt_signing_key=os.environ[&quot;JWT_SIGNING_KEY&quot;],
    client_storage=RedisStore(host=&quot;redis.example.com&quot;, port=6379)
)</code></pre><p>特征：</p><details class="mcp-en"><summary>英文对照</summary><p>Characteristics:</p></details><p>- 分配和大量使用</p><details class="mcp-en"><summary>英文对照</summary><p>- ✅ Distributed and highly available</p></details><p>- 快速的记忆表演</p><details class="mcp-en"><summary>英文对照</summary><p>- ✅ Fast in-memory performance</p></details><p>- 跨越多个服务器实例的工作</p><details class="mcp-en"><summary>英文对照</summary><p>- ✅ Works across multiple server instances</p></details><p>- 内建 TTL 支持</p><details class="mcp-en"><summary>英文对照</summary><p>- ✅ Built-in TTL support</p></details><p>- 需要 Redis 基础设施</p><details class="mcp-en"><summary>英文对照</summary><p>- ❌ Requires Redis infrastructure</p></details><p>- 网络延迟与本地存储</p><details class="mcp-en"><summary>英文对照</summary><p>- ❌ Network latency vs local storage</p></details><h3 id="其他后端来自-py-key-value-aio" tabindex="-1">其他后端来自 py-key-value-aio <a class="header-anchor" href="#其他后端来自-py-key-value-aio" aria-label="Permalink to &quot;其他后端来自 py-key-value-aio&quot;">​</a></h3><p>py-key-value-aio 库包括各种存储系统的额外执行：</p><details class="mcp-en"><summary>英文对照</summary><p>The py-key-value-aio library includes additional implementations for various storage systems:</p></details><p>- DynamomDB - AWS分布式数据库</p><details class="mcp-en"><summary>英文对照</summary><p>- DynamoDB - AWS distributed database</p></details><p>- MongoDB -无 SQL文件存储</p><details class="mcp-en"><summary>英文对照</summary><p>- MongoDB - NoSQL document store</p></details><p>弹性研究 - 分布式搜索和分析</p><details class="mcp-en"><summary>英文对照</summary><p>- Elasticsearch - Distributed search and analytics</p></details><p>分布式内存缓存</p><details class="mcp-en"><summary>英文对照</summary><p>- Memcached - Distributed memory caching</p></details><p>- RocksDB - 嵌入式高性能密钥价值商店</p><details class="mcp-en"><summary>英文对照</summary><p>- RocksDB - Embedded high-performance key-value store</p></details><p>- Valkey - Redis - 兼容服务器</p><details class="mcp-en"><summary>英文对照</summary><p>- Valkey - Redis-compatible server</p></details><p>如果使用 <code>KeyringStore</code> 来存储OS密钥环，则明确安装 <code>py-key-value-aio[keyring]</code> . FastMCP 默认情况下不安装密钥环依赖性或它的CLI.</p><details class="mcp-en"><summary>英文对照</summary><p>If you use <code>KeyringStore</code> for OS keyring storage, install <code>py-key-value-aio[keyring]</code> explicitly. FastMCP does not install the keyring dependency or its CLI by default.</p></details><p>有关这些后端的配置细节，请查阅py-key-value-aio文档。</p><details class="mcp-en"><summary>英文对照</summary><p>For configuration details on these backends, consult the py-key-value-aio documentation.</p></details><p><a href="https://github.com/strawgate/py-key-value" target="_blank" rel="noreferrer">py-key-value-aio documentation</a></p><p><strong>警告</strong></p><p>在生产中使用这些后端之前，请审查 py-key-value 文档，以了解您所选择的后端的成熟度和局限性。 一些后端可能处于预览阶段，或者有特定的制约，使其不适合生产使用。</p><details class="mcp-en"><summary>英文对照</summary><p>Before using these backends in production, review the py-key-value documentation to understand the maturity level and limitations of your chosen backend. Some backends may be in preview or have specific constraints that make them unsuitable for production use.</p></details><p><a href="https://github.com/strawgate/py-key-value" target="_blank" rel="noreferrer">py-key-value documentation</a></p><h2 id="使用案例-fastmcp" tabindex="-1">使用案例 FastMCP <a class="header-anchor" href="#使用案例-fastmcp" aria-label="Permalink to &quot;使用案例 FastMCP&quot;">​</a></h2><h3 id="服务器-side-oauth-token-存储" tabindex="-1">服务器-Side OAuth Token 存储 <a class="header-anchor" href="#服务器-side-oauth-token-存储" aria-label="Permalink to &quot;服务器-Side OAuth Token 存储&quot;">​</a></h3><p>OAuth 代理和 OAuth 认证提供者使用存储来持续 OAuth 客户端注册和上游代币。 默认情况下，存储会使用自动加密 <code>FernetEncryptionWrapper</code> . 在提供自定义存储时，将其包在 <code>FernetEncryptionWrapper</code> 中，以加密敏感 OAuth 符号在休息时。</p><details class="mcp-en"><summary>英文对照</summary><p>The OAuth Proxy and OAuth auth providers use storage for persisting OAuth client registrations and upstream tokens. By default, storage is automatically encrypted using <code>FernetEncryptionWrapper</code>. When providing custom storage, wrap it in <code>FernetEncryptionWrapper</code> to encrypt sensitive OAuth tokens at rest.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/auth/oauth-proxy.html">OAuth 代理</a></p><p>开发( 默认行为 ):</p><details class="mcp-en"><summary>英文对照</summary><p>Development (default behavior):</p></details><p>默认情况下， FastMCP 在每个平台上自动管理密钥并进行相同的存储：签名密钥是决定性的从客户端密钥衍生，存储默认为您平台数据目录中加密的磁盘存储(来源于 <code>platformdirs</code> ). 仅适合开发和当地测试。</p><details class="mcp-en"><summary>英文对照</summary><p>By default, FastMCP automatically manages keys and storage the same way on every platform: the signing key is deterministically derived from your client secret, and storage defaults to an encrypted disk store in your platform&#39;s data directory (derived from <code>platformdirs</code>). Suitable only for development and local testing.</p></details><p>不需要配置：</p><details class="mcp-en"><summary>英文对照</summary><p>No configuration needed:</p></details><p><code>python</code></p><pre><code>from fastmcp.server.auth.providers.github import GitHubProvider

auth = GitHubProvider(
    client_id=&quot;your-id&quot;,
    client_secret=&quot;your-secret&quot;,
    base_url=&quot;https://your-server.com&quot;
)</code></pre><p>生产：</p><details class="mcp-en"><summary>英文对照</summary><p>Production:</p></details><p>对于生产部署，配置明确密钥和持续可加密的网络存储：</p><details class="mcp-en"><summary>英文对照</summary><p>For production deployments, configure explicit keys and persistent network-accessible storage with encryption:</p></details><p><code>python</code></p><pre><code>import os
from fastmcp.server.auth.providers.github import GitHubProvider
from key_value.aio.stores.redis import RedisStore
from key_value.aio.wrappers.encryption import FernetEncryptionWrapper
from cryptography.fernet import Fernet

auth = GitHubProvider(
    client_id=os.environ[&quot;GITHUB_CLIENT_ID&quot;],
    client_secret=os.environ[&quot;GITHUB_CLIENT_SECRET&quot;],
    base_url=&quot;https://your-server.com&quot;,
    # Explicit JWT signing key (required for production)
    jwt_signing_key=os.environ[&quot;JWT_SIGNING_KEY&quot;],
    # Encrypted persistent storage (required for production)
    client_storage=FernetEncryptionWrapper(
        key_value=RedisStore(host=&quot;redis.example.com&quot;, port=6379),
        fernet=Fernet(os.environ[&quot;STORAGE_ENCRYPTION_KEY&quot;])
    )
)</code></pre><p>生产需要两种参数。 将您的存储器包装在 <code>FernetEncryptionWrapper</code> 以加密敏感 OAuth 符号在休息时 -没有它，符号就存储在简写中。 完整设置细节请参见 OAuth Token安全及密钥和存储管理。</p><details class="mcp-en"><summary>英文对照</summary><p>Both parameters are required for production. Wrap your storage in <code>FernetEncryptionWrapper</code> to encrypt sensitive OAuth tokens at rest - without it, tokens are stored in plaintext. See OAuth Token Security and Key and Storage Management for complete setup details.</p></details><p><a href="/LearnAgent/mcp/fastmcp/deployment/http.html">HTTP 部署</a> · <a href="/LearnAgent/mcp/fastmcp/servers/auth/oauth-proxy.html">OAuth 代理</a></p><h3 id="中件缓冲响应" tabindex="-1">中件缓冲响应 <a class="header-anchor" href="#中件缓冲响应" aria-label="Permalink to &quot;中件缓冲响应&quot;">​</a></h3><p>响应缓存中软件缓存工具调用，资源读取，并及时请求。 存储配置通过 <code>cache_storage</code> 参数传递：</p><details class="mcp-en"><summary>英文对照</summary><p>The Response Caching Middleware caches tool calls, resource reads, and prompt requests. Storage configuration is passed via the <code>cache_storage</code> parameter:</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/middleware.html">中间件</a></p><p><code>python</code></p><pre><code>from pathlib import Path
from fastmcp import FastMCP
from fastmcp.server.middleware.caching import ResponseCachingMiddleware
from key_value.aio.stores.filetree import (
    FileTreeStore,
    FileTreeV1KeySanitizationStrategy,
    FileTreeV1CollectionSanitizationStrategy,
)

mcp = FastMCP(&quot;My Server&quot;)

cache_dir = Path(&quot;cache&quot;)
cache_dir.mkdir(parents=True, exist_ok=True)
cache_store = FileTreeStore(
    data_directory=cache_dir,
    key_sanitization_strategy=FileTreeV1KeySanitizationStrategy(cache_dir),
    collection_sanitization_strategy=FileTreeV1CollectionSanitizationStrategy(cache_dir),
)

# Cache to disk instead of memory
mcp.add_middleware(ResponseCachingMiddleware(cache_storage=cache_store))</code></pre><p>对于共享一个 Redis 的多服务器部署：</p><details class="mcp-en"><summary>英文对照</summary><p>For multi-server deployments sharing a Redis instance:</p></details><p><code>python</code></p><pre><code>from fastmcp.server.middleware.caching import ResponseCachingMiddleware
from key_value.aio.stores.redis import RedisStore
from key_value.aio.wrappers.prefix_collections import PrefixCollectionsWrapper

base_store = RedisStore(host=&quot;redis.example.com&quot;)
namespaced_store = PrefixCollectionsWrapper(
    key_value=base_store,
    prefix=&quot;my-server&quot;
)

middleware = ResponseCachingMiddleware(cache_storage=namespaced_store)</code></pre><h3 id="开会状态" tabindex="-1">开会状态 <a class="header-anchor" href="#开会状态" aria-label="Permalink to &quot;开会状态&quot;">​</a></h3><p>语句状态和可序列值 <code>ctx.set_state()</code> 写在您通过的商店中作为 <code>session_state_store</code> 的活字。 它默认为内存存储，所以当多个服务器实例必须看到相同的会话时，使用共享后端：</p><details class="mcp-en"><summary>英文对照</summary><p>Session state and the serializable values that <code>ctx.set_state()</code> writes live in the store you pass as <code>session_state_store</code>. It defaults to an in-memory store, so use a shared backend when several server instances must see the same sessions:</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/sessions.html">会话状态</a></p><p><code>python</code></p><pre><code>from fastmcp import FastMCP
from key_value.aio.stores.redis import RedisStore

mcp = FastMCP(&quot;My Server&quot;, session_state_store=RedisStore(host=&quot;redis.example.com&quot;))</code></pre><p>FastMCP 写会话状态，没有自己的TTL，所以它的保留是商店所应用的; <code>ctx.set_state()</code> 值带有一天的TTL. 设定默认过期时，请参见存储和生命周期。</p><details class="mcp-en"><summary>英文对照</summary><p>FastMCP writes session state without a TTL of its own, so its retention is whatever the store applies; <code>ctx.set_state()</code> values carry a one-day TTL. See Storage and lifetime for setting a default expiry.</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/sessions.html">会话状态</a></p><h3 id="客户端-side-oauth-token-存储" tabindex="-1">客户端-Side OAuth Token 存储 <a class="header-anchor" href="#客户端-side-oauth-token-存储" aria-label="Permalink to &quot;客户端-Side OAuth Token 存储&quot;">​</a></h3><p>FastMCP 客户端使用存储来本地持续 OAuth 符号。 默认情况下，令牌会存储在内存中：</p><details class="mcp-en"><summary>英文对照</summary><p>The FastMCP Client uses storage for persisting OAuth tokens locally. By default, tokens are stored in memory:</p></details><p><a href="/LearnAgent/mcp/fastmcp/clients/client.html">FastMCP 客户端</a></p><p><code>python</code></p><pre><code>from pathlib import Path
from fastmcp.client.auth import OAuth
from key_value.aio.stores.filetree import (
    FileTreeStore,
    FileTreeV1KeySanitizationStrategy,
    FileTreeV1CollectionSanitizationStrategy,
)

# Store tokens on disk for persistence across restarts
token_dir = Path(&quot;~/.local/share/fastmcp/tokens&quot;).expanduser()
token_dir.mkdir(parents=True, exist_ok=True)
token_storage = FileTreeStore(
    data_directory=token_dir,
    key_sanitization_strategy=FileTreeV1KeySanitizationStrategy(token_dir),
    collection_sanitization_strategy=FileTreeV1CollectionSanitizationStrategy(token_dir),
)

oauth_provider = OAuth(
    mcp_url=&quot;https://your-mcp-server.com/mcp&quot;,
    token_storage=token_storage
)</code></pre><p>这使得客户端在重启后无需重新认证即可重新连接。</p><details class="mcp-en"><summary>英文对照</summary><p>This allows clients to reconnect without re-authenticating after restarts.</p></details><h2 id="选择后端" tabindex="-1">选择后端 <a class="header-anchor" href="#选择后端" aria-label="Permalink to &quot;选择后端&quot;">​</a></h2><table><tbody><tr><th>后端</th><th>发展</th><th>单服务器</th><th>多种服务</th><th>云原生( 云原生)</th></tr><tr><td>内存</td><td>最佳的最佳的最佳的最佳</td><td>有限责任</td><td>❌</td><td>❌</td></tr><tr><td>文件</td><td>不错</td><td>建议</td><td>❌</td><td>⚠️</td></tr><tr><td>Redis</td><td>过度杀戮</td><td>不错</td><td>最佳的最佳的最佳的最佳</td><td>最佳的最佳的最佳的最佳</td></tr><tr><td>DynamoDB</td><td>❌</td><td>⚠️</td><td>✅</td><td>最佳(AWS)</td></tr><tr><td>MongoDB</td><td>❌</td><td>⚠️</td><td>✅</td><td>不错</td></tr></tbody></table><p>决定树：</p><details class="mcp-en"><summary>英文对照</summary><p>Decision tree:</p></details><p>1. 刚刚开始? 使用内存( 默认) - 不需要配置</p><details class="mcp-en"><summary>英文对照</summary><p>1. Just starting? Use Memory (default) - no configuration needed</p></details><p>2. 单服务器，需要坚持吗? 使用文件</p><details class="mcp-en"><summary>英文对照</summary><p>2. Single server, needs persistence? Use File</p></details><p>3. 多个服务器还是云层部署? 使用 Redis 或 DynamOB</p><details class="mcp-en"><summary>英文对照</summary><p>3. Multiple servers or cloud deployment? Use Redis or DynamoDB</p></details><p>4. 现有基础设施? 寻找匹配的 py- key- value- aio 后端</p><details class="mcp-en"><summary>英文对照</summary><p>4. Existing infrastructure? Look for a matching py-key-value-aio backend</p></details><h2 id="更多资源" tabindex="-1">更多资源 <a class="header-anchor" href="#更多资源" aria-label="Permalink to &quot;更多资源&quot;">​</a></h2><p>- py-key-value-aio GitHub - 完整的库文档</p><details class="mcp-en"><summary>英文对照</summary><p>- py-key-value-aio GitHub - Full library documentation</p></details><p><a href="https://github.com/strawgate/py-key-value" target="_blank" rel="noreferrer">py-key-value-aio GitHub</a></p><p>- 中件缓冲器 - 使用存储缓冲器</p><details class="mcp-en"><summary>英文对照</summary><p>- Response Caching Middleware - Using storage for caching</p></details><p><a href="/LearnAgent/mcp/fastmcp/servers/middleware.html">中间件</a></p><p>- OAuth Token安全 - 生产 OAuth 配置</p><details class="mcp-en"><summary>英文对照</summary><p>- OAuth Token Security - Production OAuth configuration</p></details><p><a href="/LearnAgent/mcp/fastmcp/deployment/http.html">HTTP 部署</a></p><p>- 部署HTTP-完整的部署指南</p><details class="mcp-en"><summary>英文对照</summary><p>- HTTP Deployment - Complete deployment guide</p></details><p><a href="/LearnAgent/mcp/fastmcp/deployment/http.html">HTTP 部署</a></p><hr><p><a href="/LearnAgent/mcp/fastmcp.html">FastMCP 目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 手册</a></p>`,184)])])}const y=t(o,[["render",i]]);export{u as __pageData,y as default};
