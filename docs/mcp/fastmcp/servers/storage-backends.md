---
title: "存储后端"
editLink: false
prev: false
next: false
outline: 2
---

# 存储后端

[FastMCP 目录](/mcp/fastmcp) · [v4.2.11 英文源文件](https://github.com/PrefectHQ/fastmcp/blob/v4.2.11/docs/servers/storage-backends.mdx) · [中文站对照](https://fastmcp.cn/servers/storage-backends)

> PrefectHQ / FastMCP 贡献者原作 · LearnAgent 非官方机辅译文 · [版本与许可](/mcp/fastmcp#source)

<p v-pre>配置持续和分布式存储，用于缓存和 OAuth 州管理</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Configure persistent and distributed storage for caching and OAuth state management</p></details>

**引入版本**　2.13.0

<p v-pre>FastMCP 使用可插件存储后端进行缓存响应，会话状态，和 OAuth 状态。 默认情况下，所有的存储都是内存，这在开发上是完美的，但不会在重启中持续。 FastMCP 包括支持多个存储后端，您可以轻松地通过自定义执行来扩展。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP uses pluggable storage backends for caching responses, session state, and OAuth state. By default, all storage is in-memory, which is perfect for development but doesn't persist across restarts. FastMCP includes support for multiple storage backends, and you can easily extend it with custom implementations.</p></details>

**提示**

<p v-pre>存储层由py-key-value-aio供电，一个由核心维护的Aync键值库 FastMCP 维护者。 这个库为多个后端提供了统一的接口，使得根据您的部署需要可以轻松地互换执行。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The storage layer is powered by py-key-value-aio, an async key-value library maintained by a core FastMCP maintainer. This library provides a unified interface for multiple backends, making it easy to swap implementations based on your deployment needs.</p></details>

[py-key-value-aio](https://github.com/strawgate/py-key-value)

## 可用的后端

### 记忆存储

<p v-pre>最佳用途：开发、测试、单一进程部署</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Best for: Development, testing, single-process deployments</p></details>

<p v-pre>内存存储是所有 FastMCP 存储需要的默认值。 速度快，不需要设置，而且很适合开始。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>In-memory storage is the default for all FastMCP storage needs. It's fast, requires no setup, and is perfect for getting started.</p></details>

`python`

<pre v-pre><code>from key_value.aio.stores.memory import MemoryStore&#10;&#10;# Used by default - no configuration needed&#10;# But you can also be explicit:&#10;cache_store = MemoryStore()</code></pre>

<p v-pre>特征：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Characteristics:</p></details>

<p v-pre>- 不需要设置</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- ✅ No setup required</p></details>

<p v-pre>- 很快 - 很快 - \ N</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- ✅ Very fast</p></details>

<p v-pre>- 数据在重启时丢失</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- ❌ Data lost on restart</p></details>

<p v-pre>- 不适合多进程部署</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- ❌ Not suitable for multi-process deployments</p></details>

### 文件存储

<p v-pre>最佳用途：单服务器生产部署、持续缓存</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Best for: Single-server production deployments, persistent caching</p></details>

<p v-pre>文件存储持续数据到文件系统，作为每个密钥一个JSON文件，使其能在服务器重启后幸存。 OAuth 提供商使用加密文件存储器作为在每个平台的默认存储。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>File storage persists data to the filesystem as one JSON file per key, allowing it to survive server restarts. OAuth providers use an encrypted file store as their default storage on every platform.</p></details>

`python`

<pre v-pre><code>from pathlib import Path&#10;from key_value.aio.stores.filetree import (&#10;    FileTreeStore,&#10;    FileTreeV1KeySanitizationStrategy,&#10;    FileTreeV1CollectionSanitizationStrategy,&#10;)&#10;from fastmcp.server.middleware.caching import ResponseCachingMiddleware&#10;&#10;storage_dir = Path("/var/cache/fastmcp")&#10;storage_dir.mkdir(parents=True, exist_ok=True)&#10;store = FileTreeStore(&#10;    data_directory=storage_dir,&#10;    key_sanitization_strategy=FileTreeV1KeySanitizationStrategy(storage_dir),&#10;    collection_sanitization_strategy=FileTreeV1CollectionSanitizationStrategy(storage_dir),&#10;)&#10;&#10;# Persistent response cache&#10;middleware = ResponseCachingMiddleware(cache_storage=store)</code></pre>

**警告**

<p v-pre>使用时需要卫生策略 <code>FileTreeStore</code> . 没有它们，包含特殊字符的密钥(如基于URL的 OAuth 客户端ID如 <code>https://claude.ai/oauth/claude-code-client-metadata</code> )将会在文件系统路径中作为-is使用，导致 <code>FileNotFoundError</code> 崩溃。 上面显示的V1策略是安全的默认——字母数名通过作为-is进行可读性，而特殊字符被散列，以防止路径错误和转动攻击。 数据写入后改变消毒策略是一个突破性的变化，所以先选择策略。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Sanitization strategies are required when using <code>FileTreeStore</code>. Without them, keys containing special characters (such as URL-based OAuth client IDs like <code>https://claude.ai/oauth/claude-code-client-metadata</code>) will be used as-is in filesystem paths, causing <code>FileNotFoundError</code> crashes. The V1 strategies shown above are safe defaults — alphanumeric names pass through as-is for readability, while special characters are hashed to prevent path errors and traversal attacks. Changing sanitization strategies after data has been written is a breaking change, so choose your strategy upfront.</p></details>

<p v-pre>特征：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Characteristics:</p></details>

<p v-pre>- 数据在重启时持续</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- ✅ Data persists across restarts</p></details>

<p v-pre>- 不存在外部依赖关系</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- ✅ No external dependencies</p></details>

<p v-pre>- 磁盘上的人类可读文件</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- ✅ Human-readable files on disk</p></details>

<p v-pre>- 不适合分配部署</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- ❌ Not suitable for distributed deployments</p></details>

<p v-pre>- 需要文件系统访问</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- ❌ Filesystem access required</p></details>

### Redis

<p v-pre>最佳用途：分配生产部署，在多个服务器之间共享缓存</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Best for: Distributed production deployments, shared caching across multiple servers</p></details>

**说明**

<p v-pre>Redis 支持需要可选的依赖性： <code>pip install 'py-key-value-aio[redis]'</code></p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Redis support requires an optional dependency: <code>pip install 'py-key-value-aio[redis]'</code></p></details>

<p v-pre>Redis 提供分布式缓存和状态管理，理想的用于多服务器实例的生产部署。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Redis provides distributed caching and state management, ideal for production deployments with multiple server instances.</p></details>

`python`

<pre v-pre><code>from key_value.aio.stores.redis import RedisStore&#10;from fastmcp.server.middleware.caching import ResponseCachingMiddleware&#10;&#10;# Distributed response cache&#10;middleware = ResponseCachingMiddleware(&#10;    cache_storage=RedisStore(host="redis.example.com", port=6379)&#10;)</code></pre>

<p v-pre>认证：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>With authentication:</p></details>

`python`

<pre v-pre><code>from key_value.aio.stores.redis import RedisStore&#10;&#10;cache_store = RedisStore(&#10;    host="redis.example.com",&#10;    port=6379,&#10;    password="your-redis-password"&#10;)</code></pre>

<p v-pre>OAuth 令牌存储：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For OAuth token storage:</p></details>

`python`

<pre v-pre><code>import os&#10;from fastmcp.server.auth.providers.github import GitHubProvider&#10;from key_value.aio.stores.redis import RedisStore&#10;&#10;auth = GitHubProvider(&#10;    client_id=os.environ["GITHUB_CLIENT_ID"],&#10;    client_secret=os.environ["GITHUB_CLIENT_SECRET"],&#10;    base_url="https://your-server.com",&#10;    jwt_signing_key=os.environ["JWT_SIGNING_KEY"],&#10;    client_storage=RedisStore(host="redis.example.com", port=6379)&#10;)</code></pre>

<p v-pre>特征：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Characteristics:</p></details>

<p v-pre>- 分配和大量使用</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- ✅ Distributed and highly available</p></details>

<p v-pre>- 快速的记忆表演</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- ✅ Fast in-memory performance</p></details>

<p v-pre>- 跨越多个服务器实例的工作</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- ✅ Works across multiple server instances</p></details>

<p v-pre>- 内建 TTL 支持</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- ✅ Built-in TTL support</p></details>

<p v-pre>- 需要 Redis 基础设施</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- ❌ Requires Redis infrastructure</p></details>

<p v-pre>- 网络延迟与本地存储</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- ❌ Network latency vs local storage</p></details>

### 其他后端来自 py-key-value-aio

<p v-pre>py-key-value-aio 库包括各种存储系统的额外执行：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The py-key-value-aio library includes additional implementations for various storage systems:</p></details>

<p v-pre>- DynamomDB - AWS分布式数据库</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- DynamoDB - AWS distributed database</p></details>

<p v-pre>- MongoDB -无 SQL文件存储</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- MongoDB - NoSQL document store</p></details>

<p v-pre>弹性研究 - 分布式搜索和分析</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Elasticsearch - Distributed search and analytics</p></details>

<p v-pre>分布式内存缓存</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Memcached - Distributed memory caching</p></details>

<p v-pre>- RocksDB - 嵌入式高性能密钥价值商店</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- RocksDB - Embedded high-performance key-value store</p></details>

<p v-pre>- Valkey - Redis - 兼容服务器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Valkey - Redis-compatible server</p></details>

<p v-pre>如果使用 <code>KeyringStore</code> 来存储OS密钥环，则明确安装 <code>py-key-value-aio[keyring]</code> . FastMCP 默认情况下不安装密钥环依赖性或它的CLI.</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>If you use <code>KeyringStore</code> for OS keyring storage, install <code>py-key-value-aio[keyring]</code> explicitly. FastMCP does not install the keyring dependency or its CLI by default.</p></details>

<p v-pre>有关这些后端的配置细节，请查阅py-key-value-aio文档。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For configuration details on these backends, consult the py-key-value-aio documentation.</p></details>

[py-key-value-aio documentation](https://github.com/strawgate/py-key-value)

**警告**

<p v-pre>在生产中使用这些后端之前，请审查 py-key-value 文档，以了解您所选择的后端的成熟度和局限性。 一些后端可能处于预览阶段，或者有特定的制约，使其不适合生产使用。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Before using these backends in production, review the py-key-value documentation to understand the maturity level and limitations of your chosen backend. Some backends may be in preview or have specific constraints that make them unsuitable for production use.</p></details>

[py-key-value documentation](https://github.com/strawgate/py-key-value)

## 使用案例 FastMCP

### 服务器-Side OAuth Token 存储

<p v-pre>OAuth 代理和 OAuth 认证提供者使用存储来持续 OAuth 客户端注册和上游代币。 默认情况下，存储会使用自动加密 <code>FernetEncryptionWrapper</code> . 在提供自定义存储时，将其包在 <code>FernetEncryptionWrapper</code> 中，以加密敏感 OAuth 符号在休息时。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The OAuth Proxy and OAuth auth providers use storage for persisting OAuth client registrations and upstream tokens. By default, storage is automatically encrypted using <code>FernetEncryptionWrapper</code>. When providing custom storage, wrap it in <code>FernetEncryptionWrapper</code> to encrypt sensitive OAuth tokens at rest.</p></details>

[OAuth 代理](/mcp/fastmcp/servers/auth/oauth-proxy)

<p v-pre>开发( 默认行为 ):</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Development (default behavior):</p></details>

<p v-pre>默认情况下， FastMCP 在每个平台上自动管理密钥并进行相同的存储：签名密钥是决定性的从客户端密钥衍生，存储默认为您平台数据目录中加密的磁盘存储(来源于 <code>platformdirs</code> ). 仅适合开发和当地测试。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>By default, FastMCP automatically manages keys and storage the same way on every platform: the signing key is deterministically derived from your client secret, and storage defaults to an encrypted disk store in your platform's data directory (derived from <code>platformdirs</code>). Suitable only for development and local testing.</p></details>

<p v-pre>不需要配置：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>No configuration needed:</p></details>

`python`

<pre v-pre><code>from fastmcp.server.auth.providers.github import GitHubProvider&#10;&#10;auth = GitHubProvider(&#10;    client_id="your-id",&#10;    client_secret="your-secret",&#10;    base_url="https://your-server.com"&#10;)</code></pre>

<p v-pre>生产：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Production:</p></details>

<p v-pre>对于生产部署，配置明确密钥和持续可加密的网络存储：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For production deployments, configure explicit keys and persistent network-accessible storage with encryption:</p></details>

`python`

<pre v-pre><code>import os&#10;from fastmcp.server.auth.providers.github import GitHubProvider&#10;from key_value.aio.stores.redis import RedisStore&#10;from key_value.aio.wrappers.encryption import FernetEncryptionWrapper&#10;from cryptography.fernet import Fernet&#10;&#10;auth = GitHubProvider(&#10;    client_id=os.environ["GITHUB_CLIENT_ID"],&#10;    client_secret=os.environ["GITHUB_CLIENT_SECRET"],&#10;    base_url="https://your-server.com",&#10;    # Explicit JWT signing key (required for production)&#10;    jwt_signing_key=os.environ["JWT_SIGNING_KEY"],&#10;    # Encrypted persistent storage (required for production)&#10;    client_storage=FernetEncryptionWrapper(&#10;        key_value=RedisStore(host="redis.example.com", port=6379),&#10;        fernet=Fernet(os.environ["STORAGE_ENCRYPTION_KEY"])&#10;    )&#10;)</code></pre>

<p v-pre>生产需要两种参数。 将您的存储器包装在 <code>FernetEncryptionWrapper</code> 以加密敏感 OAuth 符号在休息时 -没有它，符号就存储在简写中。 完整设置细节请参见 OAuth Token安全及密钥和存储管理。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Both parameters are required for production. Wrap your storage in <code>FernetEncryptionWrapper</code> to encrypt sensitive OAuth tokens at rest - without it, tokens are stored in plaintext. See OAuth Token Security and Key and Storage Management for complete setup details.</p></details>

[HTTP 部署](/mcp/fastmcp/deployment/http) · [OAuth 代理](/mcp/fastmcp/servers/auth/oauth-proxy)

### 中件缓冲响应

<p v-pre>响应缓存中软件缓存工具调用，资源读取，并及时请求。 存储配置通过 <code>cache_storage</code> 参数传递：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The Response Caching Middleware caches tool calls, resource reads, and prompt requests. Storage configuration is passed via the <code>cache_storage</code> parameter:</p></details>

[中间件](/mcp/fastmcp/servers/middleware)

`python`

<pre v-pre><code>from pathlib import Path&#10;from fastmcp import FastMCP&#10;from fastmcp.server.middleware.caching import ResponseCachingMiddleware&#10;from key_value.aio.stores.filetree import (&#10;    FileTreeStore,&#10;    FileTreeV1KeySanitizationStrategy,&#10;    FileTreeV1CollectionSanitizationStrategy,&#10;)&#10;&#10;mcp = FastMCP("My Server")&#10;&#10;cache_dir = Path("cache")&#10;cache_dir.mkdir(parents=True, exist_ok=True)&#10;cache_store = FileTreeStore(&#10;    data_directory=cache_dir,&#10;    key_sanitization_strategy=FileTreeV1KeySanitizationStrategy(cache_dir),&#10;    collection_sanitization_strategy=FileTreeV1CollectionSanitizationStrategy(cache_dir),&#10;)&#10;&#10;# Cache to disk instead of memory&#10;mcp.add_middleware(ResponseCachingMiddleware(cache_storage=cache_store))</code></pre>

<p v-pre>对于共享一个 Redis 的多服务器部署：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>For multi-server deployments sharing a Redis instance:</p></details>

`python`

<pre v-pre><code>from fastmcp.server.middleware.caching import ResponseCachingMiddleware&#10;from key_value.aio.stores.redis import RedisStore&#10;from key_value.aio.wrappers.prefix_collections import PrefixCollectionsWrapper&#10;&#10;base_store = RedisStore(host="redis.example.com")&#10;namespaced_store = PrefixCollectionsWrapper(&#10;    key_value=base_store,&#10;    prefix="my-server"&#10;)&#10;&#10;middleware = ResponseCachingMiddleware(cache_storage=namespaced_store)</code></pre>

### 开会状态

<p v-pre>语句状态和可序列值 <code>ctx.set_state()</code> 写在您通过的商店中作为 <code>session_state_store</code> 的活字。 它默认为内存存储，所以当多个服务器实例必须看到相同的会话时，使用共享后端：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Session state and the serializable values that <code>ctx.set_state()</code> writes live in the store you pass as <code>session_state_store</code>. It defaults to an in-memory store, so use a shared backend when several server instances must see the same sessions:</p></details>

[会话状态](/mcp/fastmcp/servers/sessions)

`python`

<pre v-pre><code>from fastmcp import FastMCP&#10;from key_value.aio.stores.redis import RedisStore&#10;&#10;mcp = FastMCP("My Server", session_state_store=RedisStore(host="redis.example.com"))</code></pre>

<p v-pre>FastMCP 写会话状态，没有自己的TTL，所以它的保留是商店所应用的; <code>ctx.set_state()</code> 值带有一天的TTL. 设定默认过期时，请参见存储和生命周期。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>FastMCP writes session state without a TTL of its own, so its retention is whatever the store applies; <code>ctx.set_state()</code> values carry a one-day TTL. See Storage and lifetime for setting a default expiry.</p></details>

[会话状态](/mcp/fastmcp/servers/sessions)

### 客户端-Side OAuth Token 存储

<p v-pre>FastMCP 客户端使用存储来本地持续 OAuth 符号。 默认情况下，令牌会存储在内存中：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>The FastMCP Client uses storage for persisting OAuth tokens locally. By default, tokens are stored in memory:</p></details>

[FastMCP 客户端](/mcp/fastmcp/clients/client)

`python`

<pre v-pre><code>from pathlib import Path&#10;from fastmcp.client.auth import OAuth&#10;from key_value.aio.stores.filetree import (&#10;    FileTreeStore,&#10;    FileTreeV1KeySanitizationStrategy,&#10;    FileTreeV1CollectionSanitizationStrategy,&#10;)&#10;&#10;# Store tokens on disk for persistence across restarts&#10;token_dir = Path("~/.local/share/fastmcp/tokens").expanduser()&#10;token_dir.mkdir(parents=True, exist_ok=True)&#10;token_storage = FileTreeStore(&#10;    data_directory=token_dir,&#10;    key_sanitization_strategy=FileTreeV1KeySanitizationStrategy(token_dir),&#10;    collection_sanitization_strategy=FileTreeV1CollectionSanitizationStrategy(token_dir),&#10;)&#10;&#10;oauth_provider = OAuth(&#10;    mcp_url="https://your-mcp-server.com/mcp",&#10;    token_storage=token_storage&#10;)</code></pre>

<p v-pre>这使得客户端在重启后无需重新认证即可重新连接。</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>This allows clients to reconnect without re-authenticating after restarts.</p></details>

## 选择后端

<table v-pre><tbody><tr><th>后端</th><th>发展</th><th>单服务器</th><th>多种服务</th><th>云原生( 云原生)</th></tr><tr><td>内存</td><td>最佳的最佳的最佳的最佳</td><td>有限责任</td><td>❌</td><td>❌</td></tr><tr><td>文件</td><td>不错</td><td>建议</td><td>❌</td><td>⚠️</td></tr><tr><td>Redis</td><td>过度杀戮</td><td>不错</td><td>最佳的最佳的最佳的最佳</td><td>最佳的最佳的最佳的最佳</td></tr><tr><td>DynamoDB</td><td>❌</td><td>⚠️</td><td>✅</td><td>最佳(AWS)</td></tr><tr><td>MongoDB</td><td>❌</td><td>⚠️</td><td>✅</td><td>不错</td></tr></tbody></table>

<p v-pre>决定树：</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>Decision tree:</p></details>

<p v-pre>1. 刚刚开始? 使用内存( 默认) - 不需要配置</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>1. Just starting? Use Memory (default) - no configuration needed</p></details>

<p v-pre>2. 单服务器，需要坚持吗? 使用文件</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>2. Single server, needs persistence? Use File</p></details>

<p v-pre>3. 多个服务器还是云层部署? 使用 Redis 或 DynamOB</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>3. Multiple servers or cloud deployment? Use Redis or DynamoDB</p></details>

<p v-pre>4. 现有基础设施? 寻找匹配的 py- key- value- aio 后端</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>4. Existing infrastructure? Look for a matching py-key-value-aio backend</p></details>

## 更多资源

<p v-pre>- py-key-value-aio GitHub - 完整的库文档</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- py-key-value-aio GitHub - Full library documentation</p></details>

[py-key-value-aio GitHub](https://github.com/strawgate/py-key-value)

<p v-pre>- 中件缓冲器 - 使用存储缓冲器</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- Response Caching Middleware - Using storage for caching</p></details>

[中间件](/mcp/fastmcp/servers/middleware)

<p v-pre>- OAuth Token安全 - 生产 OAuth 配置</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- OAuth Token Security - Production OAuth configuration</p></details>

[HTTP 部署](/mcp/fastmcp/deployment/http)

<p v-pre>- 部署HTTP-完整的部署指南</p>

<details class="mcp-en" v-pre><summary>英文对照</summary><p>- HTTP Deployment - Complete deployment guide</p></details>

[HTTP 部署](/mcp/fastmcp/deployment/http)

---

[FastMCP 目录](/mcp/fastmcp) · [MCP 手册](/mcp/intro)
