---
title: "向官方注册表发布时的身份验证"
outline: 2
prev: false
next: false
editLink: false
search: false
---

# 向官方注册表发布时的身份验证

[译文目录](/mcp/official)　/　MCP 注册表　/　[英文源文件](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/registry/authentication.mdx)

> How to Authenticate When Publishing to the Official MCP Registry
>
> MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · [许可与校订说明](/mcp/official#license)

**说明**

MCP 书记官处目前处于预览阶段。 在普遍提供之前，可能发生中断的改变或数据重排。 遇到任何问题请在 GitHub 上报。

[GitHub](https://github.com/modelcontextprotocol/registry/issues)

<details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry is currently in preview. Breaking changes or data resets may occur before general availability. If you encounter any issues, please report them on GitHub.</p></details>

在向官方 MCP 登记机关发布前，必须进行认证。 MCP 注册机构支持不同的认证方法。 您选择的认证方法决定您服务器名称的命名空间。

<details class="mcp-en"><summary>英文对照</summary><p>You must authenticate before publishing to the official MCP Registry. The MCP Registry supports different authentication methods. Which authentication method you choose determines the namespace of your server's name.</p></details>

如果您选择 GitHub -基于认证，则您在 `server.json` 必须 中的服务器名称属于形式 `io.github.username/*` (或 `io.github.orgname/*` ). 举个例子， `io.github.alice/weather-server` .

<details class="mcp-en"><summary>英文对照</summary><p>If you choose GitHub-based authentication, your server's name in &#96;server.json&#96; MUST be of the form &#96;io.github.username/*&#96; (or &#96;io.github.orgname/*&#96;). For example, &#96;io.github.alice/weather-server&#96;.</p></details>

如果您选择基于域的认证，则您的服务器在 `server.json` 必须 中的名称属于形式 `com.example.*/*` ，其中 `com.example` 是您的域名的反向-DNS形式。 举个例子， `io.modelcontextprotocol/everything` .

<details class="mcp-en"><summary>英文对照</summary><p>If you choose domain-based authentication, your server's name in &#96;server.json&#96; MUST be of the form &#96;com.example.*/*&#96;, where &#96;com.example&#96; is the reverse-DNS form of your domain name. For example, &#96;io.modelcontextprotocol/everything&#96;.</p></details>

| 认证<br><small>Authentication</small> | 名称格式<br><small>Name Format</small> | 示例名称<br><small>Example Name</small> |
| --- | --- | --- |
| GitHub -基于<br><small>GitHub-based</small> | `io.github.username/*` 或 `io.github.orgname/*`<br><small>io.github.username/&#42; or io.github.orgname/&#42;</small> | `io.github.alice/weather-server` |
| 基于域<br><small>domain-based</small> | `com.example.*/*` | `io.modelcontextprotocol/everything` |

## GitHub 认证

GitHub 认证使用 `mcp-publisher` CLI工具启动的 OAuth 流。

<details class="mcp-en"><summary>英文对照</summary><p>GitHub authentication uses an OAuth flow initiated by the &#96;mcp-publisher&#96; CLI tool.</p></details>

要执行 GitHub 认证，导航到您的服务器项目目录并运行：

<details class="mcp-en"><summary>英文对照</summary><p>To perform GitHub authentication, navigate to your server project directory and run:</p></details>

*bash*

<pre v-pre><code>mcp-publisher login github</code></pre>

您应该看到输出像：

<details class="mcp-en"><summary>英文对照</summary><p>You should see output like:</p></details>

*text Output*

<pre v-pre><code>Logging in with github...&#10;&#10;To authenticate, please:&#10;1. Go to: https://github.com/login/device&#10;2. Enter code: ABCD-1234&#10;3. Authorize this application&#10;Waiting for authorization...</code></pre>

访问链接，遵循提示，并输入终端中打印的授权码(如以上输出的 `ABCD-1234` ). 完成后，回到终端，你应该看到输出像：

<details class="mcp-en"><summary>英文对照</summary><p>Visit the link, follow the prompts, and enter the authorization code that was printed in the terminal (e.g., &#96;ABCD-1234&#96; in the above output). Once complete, go back to the terminal, and you should see output like:</p></details>

*text Output*

<pre v-pre><code>Successfully authenticated!&#10;✓ Successfully logged in</code></pre>

### 个人对组织命名空间

GitHub 认证总是授予您个人的命名空间， `io.github.<your-username>/*` .

<details class="mcp-en"><summary>英文对照</summary><p>GitHub authentication always grants your personal namespace, &#96;io.github.&lt;your-username&gt;/*&#96;.</p></details>

以组织名称空间( `io.github.<orgname>/*` )发布，您必须是该组织的所有人。 普通的Org成员资格已经不够：登记处检查你的成员资格，只给Org名权给管理员。 这阻止了任何仅仅属于一个兽人的人以兽人的名义发布——或覆盖——服务器。

<details class="mcp-en"><summary>英文对照</summary><p>To publish under an organization namespace (&#96;io.github.&lt;orgname&gt;/*&#96;), you must be an Owner of that organization. Ordinary org membership is no longer sufficient: the registry checks your membership role and only grants the org namespace to admins. This prevents anyone who merely belongs to an org from publishing — or overwriting — servers under the org's name.</p></details>

**警告**

`mcp-publisher login github` 目前无法向一个组织发布命名空间。

<details class="mcp-en"><summary>英文对照</summary><p>&#96;mcp-publisher login github&#96; cannot currently publish to an organization namespace.</p></details>

交互设备流对一个 GitHub App，和 GitHub App用户符不能读取组织成员—— GitHub 返回一个空列表，所以注册处看不到你拥有的组织，只授予你个人的命名空间。 这影响到每个人，无论你在组织中的角色或你的成员资格是否公开。 追踪问题：\#1468.

[\#1468](https://github.com/modelcontextprotocol/registry/issues/1468)

<details class="mcp-en"><summary>英文对照</summary><p>The interactive device flow authenticates against a GitHub App, and GitHub App user tokens cannot read organization memberships — GitHub returns an empty list, so the registry sees no organizations you own and grants only your personal namespace. This affects everyone, regardless of your role in the organization or whether your membership is public. Tracking issue: #1468.</p></details>

今天要发布一个组织服务器，请使用可以证明你的组织角色的两种路径之一：

<details class="mcp-en"><summary>英文对照</summary><p>To publish an organization server today, use one of the two paths that can prove your organization role:</p></details>

- GitHub Actions –通过OIDC出版，该出版物未受影响。

<details class="mcp-en"><summary>英文对照</summary><p>- GitHub Actions — publishes via OIDC, which is unaffected.</p></details>

- 个人接入托肯—— `mcp-publisher login github --token <YOUR_TOKEN>` ，满足以下要求。

<details class="mcp-en"><summary>英文对照</summary><p>- A Personal Access Token — &#96;mcp-publisher login github --token &lt;YOUR_TOKEN&gt;&#96;, meeting the requirements below.</p></details>

如果您用个人访问托肯(在CI中，或围绕上述限制工作)认证，则该标志必须让登记处读取您的组织角色。 一个不能仍然发布到您个人名片空间的代号，但Org出版将默默无闻。 确切的要求取决于符号类型：

<details class="mcp-en"><summary>英文对照</summary><p>If you authenticate with a Personal Access Token (in CI, or to work around the limitation above), the token must let the registry read your organization role. A token that can't will still publish to your personal namespace, but org publishing will be silently unavailable. The exact requirement depends on the token type:</p></details>

- 经典PAT:授予 `read:org` 范围。

<details class="mcp-en"><summary>英文对照</summary><p>- Classic PAT: grant the &#96;read:org&#96; scope.</p></details>

- 精细奖赏PAT:授予本组织许可会员 – 仅读许可(精细奖赏相当于 `read:org` ). 没有它， GitHub 返回任何组织会员代号，你只得到你的私人名片空间。 注意，精细的PAT与单一资源拥有者有联系，因此只能看到它创建时的组织。

<details class="mcp-en"><summary>英文对照</summary><p>- Fine-grained PAT: grant the Organization permissions → Members → Read-only permission (the fine-grained equivalent of &#96;read:org&#96;). Without it, GitHub returns no organization membership for the token and you'll get your personal namespace only. Note that a fine-grained PAT is bound to a single resource owner, so it can only see the organization it was created for.</p></details>

无论是哪种方式，都不需要寄存器范围—— 注册人从来不读写您的代码。

<details class="mcp-en"><summary>英文对照</summary><p>Either way the token needs no repository scopes — the registry never reads or writes your code.</p></details>

## DNS 认证

DNS认证是一种基于域的认证方法，依赖于DNS TXT记录。

<details class="mcp-en"><summary>英文对照</summary><p>DNS authentication is a domain-based authentication method that relies on a DNS TXT record.</p></details>

**警告**

TXT记录必须放在您的域名的顶端(例如。 `example.com`），不能放在 `_mcp-auth.example.com` 或 `_mcp-registry.example.com` 这样的选择器下。 MCP DNS auth遵循SPF风格的放置(apex)，而不是DKIM风格(selector). 如果将记录置于选择器下，注册处将看不到，认证将因通用签名错误而失败。

<details class="mcp-en"><summary>英文对照</summary><p>The TXT record must be placed on the apex of your domain (e.g. &#96;example.com&#96;), not under a selector like &#96;_mcp-auth.example.com&#96; or &#96;_mcp-registry.example.com&#96;. MCP DNS auth follows SPF-style placement (apex), not DKIM-style (selector). If you put the record under a selector, the registry will not see it and authentication will fail with a generic signature error.</p></details>

如果旋转密钥，也记得从顶端删除之前的 TXT 记录—— 留下的陈旧记录将被先试，并导致校验失败。

<details class="mcp-en"><summary>英文对照</summary><p>If you rotate keys, also remember to remove the previous TXT record from the apex — a stale record left behind will be tried first and cause verification to fail.</p></details>

要使用 `mcp-publisher` CLI 工具进行 DNS 认证，请在您的服务器项目目录中运行以下命令，以生成基于公/私密密钥对的 TXT 记录：

<details class="mcp-en"><summary>英文对照</summary><p>To perform DNS authentication using the &#96;mcp-publisher&#96; CLI tool, run the following commands in your server project directory to generate a TXT record based on a public/private key pair:</p></details>

**说明**

Ed25519代码路径需要OpenSSL 3.0或以后。macOS船默认带有LibreSSL(系统 `openssl` 二进制)，在 `genpkey` 中不执行Ed25519，但以 `Algorithm Ed25519 not found` 失败。 在macOS上，安装OpenSSL 3( `brew install openssl@3` )并明确引用它——例如，在下面的命令中将 `openssl` 替换为 `/opt/homebrew/opt/openssl@3/bin/openssl` (Apple Silicon)或 `/usr/local/opt/openssl@3/bin/openssl` (Intel). ECDSA P-384的编码路由在LibreSSL上工作。

<details class="mcp-en"><summary>英文对照</summary><p>The Ed25519 codepath requires OpenSSL 3.0 or later. macOS ships with LibreSSL by default (the system &#96;openssl&#96; binary), which does not implement Ed25519 in &#96;genpkey&#96; and fails with &#96;Algorithm Ed25519 not found&#96;. On macOS, install OpenSSL 3 (&#96;brew install openssl@3&#96;) and invoke it explicitly — for example, replace &#96;openssl&#96; with &#96;/opt/homebrew/opt/openssl@3/bin/openssl&#96; (Apple Silicon) or &#96;/usr/local/opt/openssl@3/bin/openssl&#96; (Intel) in the commands below. The ECDSA P-384 codepath works on LibreSSL.</p></details>

*bash Ed25519*

<pre v-pre><code>MY_DOMAIN="example.com"&#10;&#10;# Generate public/private key pair using Ed25519&#10;openssl genpkey -algorithm Ed25519 -out key.pem&#10;&#10;# Generate TXT record&#10;PUBLIC_KEY="$(openssl pkey -in key.pem -pubout -outform DER | tail -c 32 | base64)"&#10;echo "${MY_DOMAIN}. IN TXT \"v=MCPv1; k=ed25519; p=${PUBLIC_KEY}\""</code></pre>

*bash ECDSA P-384*

<pre v-pre><code>MY_DOMAIN="example.com"&#10;&#10;# Generate public/private key pair using ECDSA P-384&#10;openssl genpkey -algorithm EC -pkeyopt ec_paramgen_curve:secp384r1 -out key.pem&#10;&#10;# Generate TXT record&#10;PUBLIC_KEY="$(openssl ec -in key.pem -text -noout -conv_form compressed | grep -A4 "pub:" | tail -n +2 | tr -d ' :\n' | xxd -r -p | base64)"&#10;echo "${MY_DOMAIN}. IN TXT \"v=MCPv1; k=ecdsap384; p=${PUBLIC_KEY}\""</code></pre>

*bash Google KMS*

<pre v-pre><code>MY_DOMAIN="example.com"&#10;MY_PROJECT="myproject"&#10;MY_KEYRING="mykeyring"&#10;MY_KEY_NAME="mykey"&#10;&#10;# Log in using gcloud CLI (https://cloud.google.com/sdk/docs/install)&#10;gcloud auth login&#10;&#10;# Set default project&#10;gcloud config set project "${MY_PROJECT}"&#10;&#10;# Create a keyring in your project&#10;gcloud kms keyrings create "${MY_KEYRING}" --location global&#10;&#10;# Create an Ed25519 signing key&#10;gcloud kms keys create "${MY_KEY_NAME}" --default-algorithm=ec-sign-ed25519 --purpose=asymmetric-signing --keyring="${MY_KEYRING}" --location=global&#10;&#10;# Enable Application Default Credentials (ADC) so the publisher tool can sign&#10;gcloud auth application-default login&#10;&#10;# Attempt login to show the public key&#10;mcp-publisher login dns google-kms --domain="${MY_DOMAIN}" --resource="projects/${MY_PROJECT}/locations/global/keyRings/${MY_KEYRING}/cryptoKeys/${MY_KEY_NAME}/cryptoKeyVersions/1"&#10;&#10;# Copy the "Expected proof record":&#10;# ${MY_DOMAIN}. IN TXT "v=MCPv1; k=ed25519; p=${PUBLIC_KEY}"</code></pre>

*bash Azure Key Vault*

<pre v-pre><code>MY_DOMAIN="example.com"&#10;MY_SUBSCRIPTION="subscription name or ID"&#10;MY_RESOURCE_GROUP="MyResourceGroup"&#10;MY_KEY_VAULT="MyKeyVault"&#10;MY_KEY_NAME="MyKey"&#10;&#10;# Log in using Azure CLI (https://learn.microsoft.com/en-us/cli/azure/install-azure-cli)&#10;az login&#10;&#10;# Set default subscription&#10;az account set --subscription "${MY_SUBSCRIPTION}"&#10;&#10;# Create a resource group&#10;az group create --location westus --resource-group "${MY_RESOURCE_GROUP}"&#10;&#10;# Create a key vault&#10;az keyvault create --name "${MY_KEY_VAULT}" --location westus --resource-group "${MY_RESOURCE_GROUP}"&#10;&#10;# Create an ECDSA P-384 signing key&#10;az keyvault key create --name "${MY_KEY_NAME}" --vault-name "${MY_KEY_VAULT}" --curve P-384&#10;&#10;# Attempt login to show the public key&#10;mcp-publisher login dns azure-key-vault --domain="${MY_DOMAIN}" --vault "${MY_KEY_VAULT}" --key "${MY_KEY_NAME}"&#10;&#10;# Copy the "Expected proof record":&#10;# ${MY_DOMAIN}. IN TXT "v=MCPv1; k=ecdsap384; p=${PUBLIC_KEY}"</code></pre>

然后使用您的 DNS 提供者的控制面板添加 TXT 记录。 TXT唱片的传播可能需要几分钟时间。 TXT 记录传播后，登录使用 `mcp-publisher login` 命令：

<details class="mcp-en"><summary>英文对照</summary><p>Then add the TXT record using your DNS provider's control panel. It may take several minutes for the TXT record to propagate. After the TXT record has propagated, log in using the &#96;mcp-publisher login&#96; command:</p></details>

*bash Ed25519*

<pre v-pre><code>MY_DOMAIN="example.com"&#10;&#10;PRIVATE_KEY="$(openssl pkey -in key.pem -noout -text | grep -A3 "priv:" | tail -n +2 | tr -d ' :\n')"&#10;mcp-publisher login dns --domain "${MY_DOMAIN}" --private-key "${PRIVATE_KEY}"</code></pre>

*bash ECDSA P-384*

<pre v-pre><code>MY_DOMAIN="example.com"&#10;&#10;PRIVATE_KEY="$(openssl ec -in key.pem -noout -text | grep -A4 "priv:" | tail -n +2 | tr -d ' :\n')"&#10;mcp-publisher login dns --algorithm ecdsap384 --domain "${MY_DOMAIN}" --private-key "${PRIVATE_KEY}"</code></pre>

*bash Google KMS*

<pre v-pre><code>MY_DOMAIN="example.com"&#10;MY_PROJECT="myproject"&#10;MY_KEYRING="mykeyring"&#10;MY_KEY_NAME="mykey"&#10;&#10;mcp-publisher login dns google-kms --domain="${MY_DOMAIN}" --resource="projects/${MY_PROJECT}/locations/global/keyRings/${MY_KEYRING}/cryptoKeys/${MY_KEY_NAME}/cryptoKeyVersions/1"</code></pre>

*bash Azure Key Vault*

<pre v-pre><code>MY_DOMAIN="example.com"&#10;MY_KEY_VAULT="MyKeyVault"&#10;MY_KEY_NAME="MyKey"&#10;&#10;mcp-publisher login dns azure-key-vault --domain="${MY_DOMAIN}" --vault "${MY_KEY_VAULT}" --key "${MY_KEY_NAME}"</code></pre>

## HTTP 认证

HTTP认证是一种基于域的认证方法，它依赖于一个 `/.well-known/mcp-registry-auth` 您域上托管的文件。 举个例子， `https://example.com/.well-known/mcp-registry-auth` .

<details class="mcp-en"><summary>英文对照</summary><p>HTTP authentication is a domain-based authentication method that relies on a &#96;/.well-known/mcp-registry-auth&#96; file hosted on your domain. For example, &#96;https://example.com/.well-known/mcp-registry-auth&#96;.</p></details>

使用 `mcp-publisher` 命令行工具进行 HTTP 身份验证时，在服务器项目目录中运行以下命令，根据公私钥对生成 `mcp-registry-auth` 文件。

<details class="mcp-en"><summary>英文对照</summary><p>To perform HTTP authentication using the &#96;mcp-publisher&#96; CLI tool, run the following commands in your server project directory to generate an &#96;mcp-registry-auth&#96; file based on a public/private key pair:</p></details>

**说明**

和DNS认证一样，Ed25519编码路径需要OpenSSL 3.0或以后。macOS的系统LibreSSL在 `genpkey` 中不支持Ed25519. 参见DNS认证部分macOS工作上的注释。

[DNS Authentication](https://modelcontextprotocol.io/registry/authentication#dns-authentication)

<details class="mcp-en"><summary>英文对照</summary><p>As with DNS authentication, the Ed25519 codepath requires OpenSSL 3.0 or later. macOS's system LibreSSL does not support Ed25519 in &#96;genpkey&#96;. See the note in the DNS Authentication section for the macOS workaround.</p></details>

*bash Ed25519*

<pre v-pre><code># Generate public/private key pair using Ed25519&#10;openssl genpkey -algorithm Ed25519 -out key.pem&#10;&#10;# Generate mcp-registry-auth file&#10;PUBLIC_KEY="$(openssl pkey -in key.pem -pubout -outform DER | tail -c 32 | base64)"&#10;echo "v=MCPv1; k=ed25519; p=${PUBLIC_KEY}" &gt; mcp-registry-auth</code></pre>

*bash ECDSA P-384*

<pre v-pre><code># Generate public/private key pair using ECDSA P-384&#10;openssl genpkey -algorithm EC -pkeyopt ec_paramgen_curve:secp384r1 -out key.pem&#10;&#10;# Generate mcp-registry-auth file&#10;PUBLIC_KEY="$(openssl ec -in key.pem -text -noout -conv_form compressed | grep -A4 "pub:" | tail -n +2 | tr -d ' :\n' | xxd -r -p | base64)"&#10;echo "v=MCPv1; k=ecdsap384; p=${PUBLIC_KEY}" &gt; mcp-registry-auth</code></pre>

*bash Google KMS*

<pre v-pre><code>MY_DOMAIN="example.com"&#10;MY_PROJECT="myproject"&#10;MY_KEYRING="mykeyring"&#10;MY_KEY_NAME="mykey"&#10;&#10;# Log in using gcloud CLI (https://cloud.google.com/sdk/docs/install)&#10;gcloud auth login&#10;&#10;# Set default project&#10;gcloud config set project "${MY_PROJECT}"&#10;&#10;# Create a keyring in your project&#10;gcloud kms keyrings create "${MY_KEYRING}" --location global&#10;&#10;# Create an Ed25519 signing key&#10;gcloud kms keys create "${MY_KEY_NAME}" --default-algorithm=ec-sign-ed25519 --purpose=asymmetric-signing --keyring="${MY_KEYRING}" --location=global&#10;&#10;# Enable Application Default Credentials (ADC) so the publisher tool can sign&#10;gcloud auth application-default login&#10;&#10;# Attempt login to show the public key&#10;mcp-publisher login http google-kms --domain="${MY_DOMAIN}" --resource="projects/${MY_PROJECT}/locations/global/keyRings/${MY_KEYRING}/cryptoKeys/${MY_KEY_NAME}/cryptoKeyVersions/1"&#10;&#10;# Copy the "Expected proof record" to `./mcp-registry-auth`:&#10;# v=MCPv1; k=ed25519; p=${PUBLIC_KEY}</code></pre>

*bash Azure Key Vault*

<pre v-pre><code>MY_DOMAIN="example.com"&#10;MY_SUBSCRIPTION="subscription name or ID"&#10;MY_RESOURCE_GROUP="MyResourceGroup"&#10;MY_KEY_VAULT="MyKeyVault"&#10;MY_KEY_NAME="MyKey"&#10;&#10;# Log in using Azure CLI (https://learn.microsoft.com/en-us/cli/azure/install-azure-cli)&#10;az login&#10;&#10;# Set default subscription&#10;az account set --subscription "${MY_SUBSCRIPTION}"&#10;&#10;# Create a resource group&#10;az group create --location westus --resource-group "${MY_RESOURCE_GROUP}"&#10;&#10;# Create a key vault&#10;az keyvault create --name "${MY_KEY_VAULT}" --location westus --resource-group "${MY_RESOURCE_GROUP}"&#10;&#10;# Create an ECDSA P-384 signing key&#10;az keyvault key create --name "${MY_KEY_NAME}" --vault-name "${MY_KEY_VAULT}" --curve P-384&#10;&#10;# Attempt login to show the public key&#10;mcp-publisher login http azure-key-vault --domain="${MY_DOMAIN}" --vault "${MY_KEY_VAULT}" --key "${MY_KEY_NAME}"&#10;&#10;# Copy the "Expected proof record" to `./mcp-registry-auth`:&#10;# v=MCPv1; k=ecdsap384; p=${PUBLIC_KEY}</code></pre>

然后在自己的域名下将 `mcp-registry-auth` 文件托管到 `/.well-known/mcp-registry-auth`。 文件主机后，请登录使用 `mcp-publisher login` 命令：

<details class="mcp-en"><summary>英文对照</summary><p>Then host the &#96;mcp-registry-auth&#96; file at &#96;/.well-known/mcp-registry-auth&#96; on your domain. After the file is hosted, log in using the &#96;mcp-publisher login&#96; command:</p></details>

*bash Ed25519*

<pre v-pre><code>MY_DOMAIN="example.com"&#10;PRIVATE_KEY="$(openssl pkey -in key.pem -noout -text | grep -A3 "priv:" | tail -n +2 | tr -d ' :\n')"&#10;mcp-publisher login http --domain "${MY_DOMAIN}" --private-key "${PRIVATE_KEY}"</code></pre>

*bash ECDSA P-384*

<pre v-pre><code>MY_DOMAIN="example.com"&#10;PRIVATE_KEY="$(openssl ec -in key.pem -noout -text | grep -A4 "priv:" | tail -n +2 | tr -d ' :\n')"&#10;mcp-publisher login http --algorithm ecdsap384 --domain "${MY_DOMAIN}" --private-key "${PRIVATE_KEY}"</code></pre>

*bash Google KMS*

<pre v-pre><code>MY_DOMAIN="example.com"&#10;MY_PROJECT="myproject"&#10;MY_KEYRING="mykeyring"&#10;MY_KEY_NAME="mykey"&#10;&#10;mcp-publisher login http google-kms --domain="${MY_DOMAIN}" --resource="projects/${MY_PROJECT}/locations/global/keyRings/${MY_KEYRING}/cryptoKeys/${MY_KEY_NAME}/cryptoKeyVersions/1"</code></pre>

*bash Azure Key Vault*

<pre v-pre><code>MY_DOMAIN="example.com"&#10;MY_KEY_VAULT="MyKeyVault"&#10;MY_KEY_NAME="MyKey"&#10;&#10;mcp-publisher login http azure-key-vault --domain="${MY_DOMAIN}" --vault "${MY_KEY_VAULT}" --key "${MY_KEY_NAME}"</code></pre>

### 排除问题失败 HTTP 校验

注册处从运行时的基础设施中获取您的核查文件 `mcp-publisher login http` ，因此在您的机器上成功的一个 `curl` 并不能证明登录会有效。 书记官处本身必须能够达到终点。

<details class="mcp-en"><summary>英文对照</summary><p>The Registry fetches your verification file from its own infrastructure when you run &#96;mcp-publisher login http&#96;, so a &#96;curl&#96; that succeeds on your machine does not prove that login will work. The Registry itself must be able to reach the endpoint.</p></details>

**警告**

如果书记官处不能使用终点，登录失败 `token exchange failed with status 401` ，即使文件被正确提供给其他客户端。

<details class="mcp-en"><summary>英文对照</summary><p>If the Registry cannot use the endpoint, login fails with &#96;token exchange failed with status 401&#96; even though the file is served correctly to every other client.</p></details>

获取是带有这些属性的普通 HTTPS 请求：

<details class="mcp-en"><summary>英文对照</summary><p>The fetch is a plain HTTPS request with these properties:</p></details>

| 财产<br><small>Property</small> | 要求<br><small>Requirement</small> |
| --- | --- |
| 请求<br><small>Request</small> | `GET https://<domain>/.well-known/mcp-registry-auth` ，随 `Accept: text/plain` 和 `User-Agent: mcp-registry/1.0` 发送。<br><small>GET https://&lt;domain&gt;/.well-known/mcp-registry-auth, sent with Accept: text/plain and User-Agent: mcp-registry/1.0</small> |
| 状态<br><small>Status</small> | `200 OK`. 重定向没有被遵循，所以一个 `3xx` 失败的验证<br><small>200 OK. Redirects are not followed, so a 3xx fails verification</small> |
| 体质<br><small>Body</small> | 最多4096字节的证明记录。 包围的空白被忽略<br><small>the proof record, at most 4096 bytes. Surrounding whitespace is ignored</small> |
| 超时<br><small>Timeout</small> | 整个请求的10秒<br><small>10 seconds for the whole request</small> |
| 来源<br><small>Origin</small> | 存储的注册在 Google Cloud 上，所以请求来自 Google Cloud 地址，而不是一个固定地址，您可以允许每个请求列表<br><small>the hosted Registry runs on Google Cloud, so the request arrives from Google Cloud addresses rather than a fixed address you can allowlist per request</small> |

由于请求来自云基础设施而不是住宅网络上的浏览器，通常失败的原因是边缘规则阻挡：

<details class="mcp-en"><summary>英文对照</summary><p>Because the request originates from cloud infrastructure rather than a browser on a residential network, the usual causes of failure are edge rules that block it:</p></details>

- 一种WAF、机器人管理或“受攻击”规则，即挑战或阻断非浏览客户

<details class="mcp-en"><summary>英文对照</summary><p>- a WAF, bot-management, or "under attack" rule that challenges or blocks non-browser clients</p></details>

- 地理块或IP许可列表，不包括Google Cloud地址范围

<details class="mcp-en"><summary>英文对照</summary><p>- a geo-block or IP allowlist that excludes Google Cloud address ranges</p></details>

- `AAAA` (IPv6) 记录指向无法到达的地址。 如果无法到达域名的公开地址，即便IPv4在浏览器中工作，验证也会失败

<details class="mcp-en"><summary>英文对照</summary><p>- an &#96;AAAA&#96; (IPv6) record pointing at an address that is not reachable. Verification fails if none of the domain's public addresses can be reached, even when IPv4 works in a browser</p></details>

- `301` / `302` 重新定向到另一个东道主或路径，书记官处没有遵循

<details class="mcp-en"><summary>英文对照</summary><p>- a &#96;301&#96;/&#96;302&#96; redirect to another host or path, which the Registry does not follow</p></details>

- `/.well-known/mcp-registry-auth` 回答 `200 OK` 用HTML错误页代替证明记录

<details class="mcp-en"><summary>英文对照</summary><p>- &#96;/.well-known/mcp-registry-auth&#96; answering &#96;200 OK&#96; with an HTML error page instead of the proof record</p></details>

欲了解书记官处所看到的，请按同样方式提供文件，最好从自己的网络之外获得：

<details class="mcp-en"><summary>英文对照</summary><p>To see what the Registry sees, request the file the same way it does, ideally from a network other than your own:</p></details>

*bash*

<pre v-pre><code>curl -sS -o - -w '\n%{http_code}\n' \&#10;  -H 'Accept: text/plain' \&#10;  -A 'mcp-registry/1.0' \&#10;  https://example.com/.well-known/mcp-registry-auth</code></pre>

响应体必须是登录命令打印的证明记录( `v=MCPv1; k=...; p=...` ). 当书记官处不能使用终点时，登录错误会伴随书记官处本身的取取失败，例如 `dial tcp <ip>:443: i/o timeout` 、 `HTTP 403: failed to fetch key from ...` 或 `HTTP 301: failed to fetch key from ...` 。 允许普通的HTTPS客户端通过 `/.well-known/mcp-registry-auth` ，不方向调整服务路径，然后重试。

<details class="mcp-en"><summary>英文对照</summary><p>The response body must be the proof record printed by the login command (&#96;v=MCPv1; k=...; p=...&#96;). When the Registry cannot use the endpoint, the login error carries the Registry's own fetch failure, such as &#96;dial tcp &lt;ip&gt;:443: i/o timeout&#96;, &#96;HTTP 403: failed to fetch key from ...&#96;, or &#96;HTTP 301: failed to fetch key from ...&#96;. Allow plain HTTPS clients through for &#96;/.well-known/mcp-registry-auth&#96;, serve the path without redirects, then retry.</p></details>

决心回回回，私密，链接本地，或载体级NAT范围的地址，通过设计被拒绝，所以端点必须在公共地址上可以到达。

<details class="mcp-en"><summary>英文对照</summary><p>Addresses that resolve to loopback, private, link-local, or carrier-grade NAT ranges are refused by design, so the endpoint must be reachable at a public address.</p></details>

## 正在排除 DNS 和 HTTP 认证的麻烦

如果 `mcp-publisher login dns` 或 `login http` 失败，在更改密钥或重试前检查已公布的证明记录。 获取失败和签名不匹配的原因不同;阅读书记官处退回的详细错误。

<details class="mcp-en"><summary>英文对照</summary><p>If &#96;mcp-publisher login dns&#96; or &#96;login http&#96; fails, check the published proof record before changing keys or retrying. A fetch failure and a signature mismatch have different causes; read the detailed error returned by the Registry.</p></details>

### 将“预期的证明记录”与实际公布的内容相比较

每个登录引用都会打印一个 `Expected proof record:` 行，例如：

<details class="mcp-en"><summary>英文对照</summary><p>Each login invocation prints an &#96;Expected proof record:&#96; line, for example:</p></details>

*text Output*

<pre v-pre><code>Expected proof record:&#10;v=MCPv1; k=ed25519; p=CmELkdW27Q+pySZRD1ezkXAG/SbeDhGWAjtuKKMKixg=</code></pre>

请检查access-date=中的日期值 (帮助) 已公布的MCPv1记录中的算法( `k=` )和公钥( `p=` )与当前登录命令的输出匹配。 旋转密钥后重运行登录命令，以便与新获得的公钥进行比较。 对于HTTP验证，周围的白空间和后方的换行符被剪切;它们单独存在不会造成签名不匹配。 避免编辑或包装公钥数据本身。

<details class="mcp-en"><summary>英文对照</summary><p>Check that the algorithm (&#96;k=&#96;) and public key (&#96;p=&#96;) in the published MCPv1 record match the current login command's output. Rerun the login command after rotating a key so you compare against the freshly derived public key. For HTTP verification, surrounding whitespace and trailing newlines are trimmed; their presence alone does not cause a signature mismatch. Avoid editing or wrapping the public-key data itself.</p></details>

如果签名不匹配，书记官处的错误包括它所尝试的已公布密钥的指纹。 将这些和您打算发布的密钥进行比较，以帮助识别一个陈旧的记录或者私钥和已公布的公钥之间的不匹配。

<details class="mcp-en"><summary>英文对照</summary><p>When a signature does not match, the Registry's error includes fingerprints of the published keys it tried. Compare these with the key you intended to publish to help identify a stale record or a mismatch between the private key and published public key.</p></details>

### DNS:在登录前验证 TXT 记录

确认一个MCPv1 TXT记录在传递给 `--domain` 的确切域上发布，而不是像 `_mcp-auth.<domain>` 这样的选择器上发布：

<details class="mcp-en"><summary>英文对照</summary><p>Confirm an MCPv1 TXT record is published at the exact domain passed to &#96;--domain&#96;, rather than at a selector such as &#96;_mcp-auth.&lt;domain&gt;&#96;:</p></details>

*bash*

<pre v-pre><code>dig TXT example.com +short&#10;# Expect a record like:&#10;# "v=MCPv1; k=ed25519; p=CmELkdW27Q+pySZRD1ezkXAG/SbeDhGWAjtuKKMKixg="</code></pre>

如果没有出现MCPv1记录，请检查DNS提供商的记录名称和值，然后允许在更正后进行DNS传播和缓存响应。 如果 `dig TXT _mcp-auth.example.com +short` 返回证明记录，但 `dig TXT example.com +short` 不，则以错误的名称发布(参见上面最高警告).

<details class="mcp-en"><summary>英文对照</summary><p>If no MCPv1 record appears, check the DNS provider's record name and value, then allow for DNS propagation and cached responses after correcting it. If &#96;dig TXT _mcp-auth.example.com +short&#96; returns the proof record but &#96;dig TXT example.com +short&#96; does not, it is published at the wrong name (see the apex warning above).</p></details>

当书记官处在一个已知错误的选择器( `_mcp-auth.<domain>` 或 `_mcp-registry.<domain>` )找到一个造型良好的MCPv1记录，但在请求域没有，则会返回一个识别错误记录的具体错误。

<details class="mcp-en"><summary>英文对照</summary><p>When the Registry finds a well-formed MCPv1 record at a known wrong selector (&#96;_mcp-auth.&lt;domain&gt;&#96; or &#96;_mcp-registry.&lt;domain&gt;&#96;) but none at the requested domain, it returns a specific error identifying the misplaced record.</p></details>

书记官处尝试所有已公布的有效键 MCP ;另一TXT记录中不同的键不优先于正确的键。 确保至少一个记录包含登录命令使用的私钥的公钥。 移除已退役的 MCP 认证记录，当不再需要时，同时保留仍在使用的密钥和TXT记录，用于其他服务。

<details class="mcp-en"><summary>英文对照</summary><p>The Registry tries all valid published MCP keys; a different key in another TXT record does not take precedence over the correct one. Ensure at least one record contains the public key for the private key used by the login command. Remove retired MCP authentication records when they are no longer needed, while preserving keys still in use and TXT records for other services.</p></details>

### HTTP:在登录前验证已知的终点

跟踪故障排除失败 HTTP 验证准确请求、 超时、 响应大小限制、 重定向政策和网络要求。 自动取款机的请求成功，不能确定书记官处能否达到终点。

[参考链接](https://modelcontextprotocol.io/registry/authentication#troubleshooting-failed-http-verification)

<details class="mcp-en"><summary>英文对照</summary><p>Follow Troubleshooting failed HTTP verification for the exact request, timeout, response-size limit, redirect policy, and network requirements. A successful request from your own machine does not establish that the Registry can reach the endpoint.</p></details>

### 确认算法与密钥匹配

`--algorithm` 参数(默认 `ed25519` )必须与公布的证明记录的 `k=` 字段中宣布的算法相匹配。 与 `ecdsap384` 证明记录(或反之)对照，签署Ed25519倍戳，无法验证。 如果重生成密钥页的算法与所发布的内容不同，在重试前更新TXT记录或 `mcp-registry-auth` 文件。

<details class="mcp-en"><summary>英文对照</summary><p>The &#96;--algorithm&#96; flag (default &#96;ed25519&#96;) must match the algorithm declared in the published proof record's &#96;k=&#96; field. Signing an Ed25519 timestamp against an &#96;ecdsap384&#96; proof record (or vice versa) fails verification. If you regenerated the keypair with a different algorithm than what is published, update the TXT record or the &#96;mcp-registry-auth&#96; file before retrying.</p></details>

---

[返回官方文档中文译本目录](/mcp/official) · [MCP 专题](/mcp/intro)
