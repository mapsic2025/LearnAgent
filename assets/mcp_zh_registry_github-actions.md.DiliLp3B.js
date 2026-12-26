import{_ as t,o as n,c as o,a2 as r}from"./chunks/framework.B3-UceDD.js";const h=JSON.parse('{"title":"使用 GitHub Actions 自动发布","description":"","frontmatter":{"title":"使用 GitHub Actions 自动发布","outline":2,"prev":false,"next":false,"editLink":false,"search":false},"headers":[],"relativePath":"mcp/zh/registry/github-actions.md","filePath":"mcp/zh/registry/github-actions.md"}'),s={name:"mcp/zh/registry/github-actions.md"};function a(i,e,u,l,c,p){return n(),o("div",null,[...e[0]||(e[0]=[r(`<h1 id="使用-github-actions-自动发布" tabindex="-1">使用 GitHub Actions 自动发布 <a class="header-anchor" href="#使用-github-actions-自动发布" aria-label="Permalink to &quot;使用 GitHub Actions 自动发布&quot;">​</a></h1><p><a href="/LearnAgent/mcp/official.html">译文目录</a>　/　MCP 注册表　/　<a href="https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/registry/github-actions.mdx" target="_blank" rel="noreferrer">英文源文件</a></p><blockquote><p>How to Automate Publishing with GitHub Actions</p><p>MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/official.html#license">许可与校订说明</a></p></blockquote><p><strong>说明</strong></p><p>MCP 书记官处目前处于预览阶段。 在普遍提供之前，可能发生中断的改变或数据重排。 遇到任何问题请在 GitHub 上报。</p><p><a href="https://github.com/modelcontextprotocol/registry/issues" target="_blank" rel="noreferrer">GitHub</a></p><details class="mcp-en"><summary>英文对照</summary><p>The MCP Registry is currently in preview. Breaking changes or data resets may occur before general availability. If you encounter any issues, please report them on GitHub.</p></details><h2 id="步骤1-创建工作流程文件" tabindex="-1">步骤1: 创建工作流程文件 <a class="header-anchor" href="#步骤1-创建工作流程文件" aria-label="Permalink to &quot;步骤1: 创建工作流程文件&quot;">​</a></h2><p>在您的服务器项目目录中，创建一个 <code>.github/workflows/publish-mcp.yml</code> 文件。 以下是 npm 本地服务器的示例，但 MCP 注册发布步骤对所有软件包类型都是一样的：</p><details class="mcp-en"><summary>英文对照</summary><p>In your server project directory, create a \`.github/workflows/publish-mcp.yml\` file. Here is an example for npm-based local server, but the MCP Registry publishing steps are the same for all package types:</p></details><p>示例标注 <code>mcp-publisher</code> 到一个特定的发布，并验证其Sigstore捆绑后再提取出来。 升级时，将 <code>MCP_PUBLISHER_VERSION</code> 刻意更新到预定的释放标记;不要切换回可变 <code>releases/latest</code> URL.</p><details class="mcp-en"><summary>英文对照</summary><p>The examples pin \`mcp-publisher\` to a specific release and verify its Sigstore bundle before extracting it. When upgrading, update \`MCP_PUBLISHER_VERSION\` to the intended release tag deliberately; do not switch back to the mutable \`releases/latest\` URL.</p></details><p><em>yaml OIDC authentication recommended</em></p><pre><code>name: Publish to MCP Registry

on:
  push:
    tags: [&quot;v*&quot;] # Triggers on version tags like v1.0.0

jobs:
  publish:
    runs-on: ubuntu-latest
    permissions:
      id-token: write # Required for OIDC authentication
      contents: read
    env:
      MCP_PUBLISHER_VERSION: v1.8.1

    steps:
      - name: Checkout code
        uses: actions/checkout@v5

      ### Publish underlying npm package:

      - name: Set up Node.js
        uses: actions/setup-node@v5
        with:
          node-version: &quot;lts/*&quot;

      - name: Install dependencies
        run: npm ci

      - name: Run tests
        run: npm run test --if-present

      - name: Build package
        run: npm run build --if-present

      - name: Publish package to npm
        run: npm publish
        env:
          NODE_AUTH_TOKEN: \${{ secrets.NPM_TOKEN }}

      ### Publish MCP server:

      - name: Install cosign
        uses: sigstore/cosign-installer@6f9f17788090df1f26f669e9d70d6ae9567deba6 # v4.1.2

      - name: Download and verify mcp-publisher
        run: |
          set -euo pipefail
          os=&quot;$(uname -s | tr &#39;[:upper:]&#39; &#39;[:lower:]&#39;)&quot;
          arch=&quot;$(uname -m | sed &#39;s/x86_64/amd64/;s/aarch64/arm64/&#39;)&quot;
          archive=&quot;mcp-publisher_\${os}_\${arch}.tar.gz&quot;
          base_url=&quot;https://github.com/modelcontextprotocol/registry/releases/download/\${MCP_PUBLISHER_VERSION}&quot;

          curl --fail --location --silent --show-error --output &quot;$archive&quot; &quot;$base_url/$archive&quot;
          curl --fail --location --silent --show-error --output &quot;$archive.sigstore.json&quot; &quot;$base_url/$archive.sigstore.json&quot;
          cosign verify-blob \\
            --bundle &quot;$archive.sigstore.json&quot; \\
            --certificate-identity &quot;https://github.com/modelcontextprotocol/registry/.github/workflows/release.yml@refs/tags/\${MCP_PUBLISHER_VERSION}&quot; \\
            --certificate-oidc-issuer &quot;https://token.actions.githubusercontent.com&quot; \\
            &quot;$archive&quot;
          tar xzf &quot;$archive&quot; mcp-publisher
          rm -f &quot;$archive&quot; &quot;$archive.sigstore.json&quot;

      - name: Authenticate to MCP Registry
        run: ./mcp-publisher login github-oidc

      # Optional:
      # - name: Set version in server.json
      #   run: |
      #     VERSION=\${GITHUB_REF#refs/tags/v}
      #     jq --arg v &quot;$VERSION&quot; &#39;.version = $v&#39; server.json &gt; server.tmp &amp;&amp; mv server.tmp server.json

      - name: Publish server to MCP Registry
        run: ./mcp-publisher publish</code></pre><p><em>yaml PAT authentication</em></p><pre><code>name: Publish to MCP Registry

on:
  push:
    tags: [&quot;v*&quot;] # Triggers on version tags like v1.0.0

jobs:
  publish:
    runs-on: ubuntu-latest
    # Source MCP_GITHUB_TOKEN from a protected Environment, not a plain repo
    # secret, and restrict that environment to your default branch / release
    # tags. See &quot;Securing your registry token in CI&quot; below for why this matters.
    environment: mcp-registry-publish
    permissions:
      contents: read
    env:
      MCP_PUBLISHER_VERSION: v1.8.1

    steps:
      - name: Checkout code
        uses: actions/checkout@v5

      ### Publish underlying npm package:

      - name: Set up Node.js
        uses: actions/setup-node@v5
        with:
          node-version: &quot;lts/*&quot;

      - name: Install dependencies
        run: npm ci

      - name: Run tests
        run: npm run test --if-present

      - name: Build package
        run: npm run build --if-present

      - name: Publish package to npm
        run: npm publish
        env:
          NODE_AUTH_TOKEN: \${{ secrets.NPM_TOKEN }}

      ### Publish MCP server:

      - name: Install cosign
        uses: sigstore/cosign-installer@6f9f17788090df1f26f669e9d70d6ae9567deba6 # v4.1.2

      - name: Download and verify mcp-publisher
        run: |
          set -euo pipefail
          os=&quot;$(uname -s | tr &#39;[:upper:]&#39; &#39;[:lower:]&#39;)&quot;
          arch=&quot;$(uname -m | sed &#39;s/x86_64/amd64/;s/aarch64/arm64/&#39;)&quot;
          archive=&quot;mcp-publisher_\${os}_\${arch}.tar.gz&quot;
          base_url=&quot;https://github.com/modelcontextprotocol/registry/releases/download/\${MCP_PUBLISHER_VERSION}&quot;

          curl --fail --location --silent --show-error --output &quot;$archive&quot; &quot;$base_url/$archive&quot;
          curl --fail --location --silent --show-error --output &quot;$archive.sigstore.json&quot; &quot;$base_url/$archive.sigstore.json&quot;
          cosign verify-blob \\
            --bundle &quot;$archive.sigstore.json&quot; \\
            --certificate-identity &quot;https://github.com/modelcontextprotocol/registry/.github/workflows/release.yml@refs/tags/\${MCP_PUBLISHER_VERSION}&quot; \\
            --certificate-oidc-issuer &quot;https://token.actions.githubusercontent.com&quot; \\
            &quot;$archive&quot;
          tar xzf &quot;$archive&quot; mcp-publisher
          rm -f &quot;$archive&quot; &quot;$archive.sigstore.json&quot;

      - name: Authenticate to MCP Registry
        run: ./mcp-publisher login github --token \${{ secrets.MCP_GITHUB_TOKEN }}

      # Optional:
      # - name: Set version in server.json
      #   run: |
      #     VERSION=\${GITHUB_REF#refs/tags/v}
      #     jq --arg v &quot;$VERSION&quot; &#39;.version = $v&#39; server.json &gt; server.tmp &amp;&amp; mv server.tmp server.json

      - name: Publish server to MCP Registry
        run: ./mcp-publisher publish</code></pre><p><em>yaml DNS authentication</em></p><pre><code>name: Publish to MCP Registry

on:
  push:
    tags: [&quot;v*&quot;] # Triggers on version tags like v1.0.0

jobs:
  publish:
    runs-on: ubuntu-latest
    permissions:
      contents: read
    env:
      MCP_PUBLISHER_VERSION: v1.8.1

    steps:
      - name: Checkout code
        uses: actions/checkout@v5

      ### Publish underlying npm package:

      - name: Set up Node.js
        uses: actions/setup-node@v5
        with:
          node-version: &quot;lts/*&quot;

      - name: Install dependencies
        run: npm ci

      - name: Run tests
        run: npm run test --if-present

      - name: Build package
        run: npm run build --if-present

      - name: Publish package to npm
        run: npm publish
        env:
          NODE_AUTH_TOKEN: \${{ secrets.NPM_TOKEN }}

      ### Publish MCP server:

      - name: Install cosign
        uses: sigstore/cosign-installer@6f9f17788090df1f26f669e9d70d6ae9567deba6 # v4.1.2

      - name: Download and verify mcp-publisher
        run: |
          set -euo pipefail
          os=&quot;$(uname -s | tr &#39;[:upper:]&#39; &#39;[:lower:]&#39;)&quot;
          arch=&quot;$(uname -m | sed &#39;s/x86_64/amd64/;s/aarch64/arm64/&#39;)&quot;
          archive=&quot;mcp-publisher_\${os}_\${arch}.tar.gz&quot;
          base_url=&quot;https://github.com/modelcontextprotocol/registry/releases/download/\${MCP_PUBLISHER_VERSION}&quot;

          curl --fail --location --silent --show-error --output &quot;$archive&quot; &quot;$base_url/$archive&quot;
          curl --fail --location --silent --show-error --output &quot;$archive.sigstore.json&quot; &quot;$base_url/$archive.sigstore.json&quot;
          cosign verify-blob \\
            --bundle &quot;$archive.sigstore.json&quot; \\
            --certificate-identity &quot;https://github.com/modelcontextprotocol/registry/.github/workflows/release.yml@refs/tags/\${MCP_PUBLISHER_VERSION}&quot; \\
            --certificate-oidc-issuer &quot;https://token.actions.githubusercontent.com&quot; \\
            &quot;$archive&quot;
          tar xzf &quot;$archive&quot; mcp-publisher
          rm -f &quot;$archive&quot; &quot;$archive.sigstore.json&quot;

      # !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
      # TODO: Replace \`example.com\` with your domain name
      # !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
      - name: Authenticate to MCP Registry
        run: ./mcp-publisher login dns --domain example.com --private-key \${{ secrets.MCP_PRIVATE_KEY }}

      # Optional:
      # - name: Set version in server.json
      #   run: |
      #     VERSION=\${GITHUB_REF#refs/tags/v}
      #     jq --arg v &quot;$VERSION&quot; &#39;.version = $v&#39; server.json &gt; server.tmp &amp;&amp; mv server.tmp server.json

      - name: Publish server to MCP Registry
        run: ./mcp-publisher publish</code></pre><h2 id="步骤2-添加密件" tabindex="-1">步骤2:添加密件 <a class="header-anchor" href="#步骤2-添加密件" aria-label="Permalink to &quot;步骤2:添加密件&quot;">​</a></h2><p>您可能需要根据您选择的认证方法添加一个秘密：</p><details class="mcp-en"><summary>英文对照</summary><p>You may need to add a secret depending on which authentication method you choose:</p></details><ul><li>GitHub OIDC认证：不需要专门的秘密。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- GitHub OIDC Authentication: No dedicated secret necessary.</p></details><ul><li>GitHub PAT认证：添加一个 <code>MCP_GITHUB_TOKEN</code> 秘密，并配有 GitHub 个人访问托肯。 登记处只需读取您的组织角色，以确认您是所有人，然后才给予其命名空间，因此，允许最低的命名空间，并且没有存储范围(登记处从未读写您的代码):</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- GitHub PAT Authentication: Add a \`MCP_GITHUB_TOKEN\` secret with a GitHub Personal Access Token. The registry only needs to read your organization role to confirm you are an Owner before granting its namespace, so grant the minimum for that and no repository scopes (the registry never reads or writes your code):</p></details><ul><li>经典 PAT 需要 <code>read:org</code> 范围，无须 <code>read:user</code>。没有额外范围的令牌仍可验证身份并发布到个人命名空间。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Classic PAT: the \`read:org\` scope (\`read:user\` is *not* needed; a bare token still authenticates and publishes to your personal namespace).</p></details><ul><li>优雅的PAT:本组织允许成员仅读许可(相当于 <code>read:org</code> )。 没有它，你只能得到你的私人名片空间。 一个精细的PAT被设定为资源拥有者，所以为您所出版的组织创建。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Fine-grained PAT: the Organization permissions → Members → Read-only permission (the equivalent of \`read:org\`). Without it you&#39;ll get your personal namespace only. A fine-grained PAT is scoped to one resource owner, so create it for the organization you&#39;re publishing to.</p></details><p>对于一个组织标志，把它作为环境机密保存在 <code>mcp-registry-publish</code> 环境上，而不是一个简单的寄存器秘密——见下文&quot;在CI中保护你的注册标志&quot;，说明为什么这很重要，以及如何配置环境。</p><details class="mcp-en"><summary>英文对照</summary><p>For an organization token, store it as an Environment secret on the \`mcp-registry-publish\` environment rather than a plain repository secret — see &quot;Securing your registry token in CI&quot; below for why this matters and how to configure the environment.</p></details><ul><li>DNS认证：用你的Ed25519私人密钥添加一个 <code>MCP_PRIVATE_KEY</code> 秘密。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- DNS Authentication: Add a \`MCP_PRIVATE_KEY\` secret with your Ed25519 private key.</p></details><p>您可能需要为您的包注册添加秘密。 例如，上面的工作流程需要有一个 <code>NPM_TOKEN</code> 带有您 npm 令牌的秘密。</p><details class="mcp-en"><summary>英文对照</summary><p>You may also need to add secrets for your package registry. For example, the workflow above needs an \`NPM_TOKEN\` secret with your npm token.</p></details><p>关于如何向存储器添加秘密的信息，参见University secret in GitHub Actions .</p><p><a href="https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>For information about how to add secrets to a repository, see Using secrets in GitHub Actions.</p></details><h3 id="在-ci-中保存您的注册符" tabindex="-1">在 CI 中保存您的注册符 <a class="header-anchor" href="#在-ci-中保存您的注册符" aria-label="Permalink to &quot;在 CI 中保存您的注册符&quot;">​</a></h3><p>无论你用来认证的什么标志，都把它当作高价值的证书。 当您认证到一个组织命名空间时，生成的注册符可以发布——并覆盖——任何位于 <code>io.github.&lt;org&gt;/*</code> 之下的服务器，而不仅仅是这个寄存器中的服务器。 因此，你的威胁模型的相关问题是：*谁能让代码运行在被这个秘密暴露的工作里?*默认是每个寄存器的编剧(通过分支或标记推)，而不仅仅是Org所有者——所以一个简单的Repo秘密悄悄地将发布权限扩大给每个有写权限的人。</p><details class="mcp-en"><summary>英文对照</summary><p>Whichever token you use to authenticate, treat it as a high-value credential. When you authenticate to an organization namespace, the resulting registry token can publish — and overwrite — any server under \`io.github.&lt;org&gt;/*\`, not just the one in this repository. The relevant question for your threat model is therefore: *who can cause code to run in a job where this secret is exposed?* By default that is every repository writer (via branch or tag pushes), not only org Owners — so a plain repo secret quietly widens publish access to everyone with write access.</p></details><p>GitHub 让你拥有了弥补这一差距的工具。 我们建议，在不断增强的兵力顺序上：</p><details class="mcp-en"><summary>英文对照</summary><p>GitHub gives you the tools to close that gap. We recommend, in increasing order of strength:</p></details><ol><li>将信使作为环境秘密而不是存放库或组织秘密存储。 工作只有在宣布 <code>environment:</code> 时才能读取环境秘密(如上面的PAT例). 注意 <code>environment:</code> 键单保护无物：如果环境尚不存在， GitHub 自动创建它，而第一跑时没有保护规则，一份宣告 <code>environment:</code> 的工作仍然接收普通的寄存器和组织机密。 保护来自将象征物*作为这个环境的秘密* 以及配置环境(下面的步骤2-3)——而不是从 <code>environment:</code> 键本身。</li></ol><p><a href="https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments" target="_blank" rel="noreferrer">Environment secret</a></p><details class="mcp-en"><summary>英文对照</summary><p>1. Store the token as an Environment secret, not a repository or organization secret. A job can only read an environment secret when it declares \`environment:\` (as the PAT example above does). Note that the \`environment:\` key alone protects nothing: if the environment does not exist yet, GitHub auto-creates it with no protection rules on first run, and a job that declares \`environment:\` still also receives ordinary repository and organization secrets. The protection comes from storing the token *as a secret on that environment* and configuring the environment (steps 2–3 below) — not from the \`environment:\` key by itself.</p></details><ol start="2"><li>将环境限制在默认分支和/或发布标记上，并带有部署分支规则，同时保护该分支，并进行所需的拉动请求审查。 现在只有经过审查，维护者批准的代码才能到达符号。</li></ol><p><a href="https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments#deployment-branches-and-tags" target="_blank" rel="noreferrer">deployment branch rule</a> · <a href="https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches" target="_blank" rel="noreferrer">required pull request reviews</a></p><details class="mcp-en"><summary>英文对照</summary><p>2. Restrict that environment to your default branch and/or release tags with a deployment branch rule, and protect that branch with required pull request reviews. Now only reviewed, maintainer-approved code can ever reach the token.</p></details><ol start="3"><li>(Strongest)在环境中增加一个必要的审查员，这样，每个审查员都会公布暂停，以便得到人类的明确批准。</li></ol><p><a href="https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments#required-reviewers" target="_blank" rel="noreferrer">required reviewer</a></p><details class="mcp-en"><summary>英文对照</summary><p>3. (Strongest) Add a required reviewer to the environment so each publish pauses for an explicit human approval.</p></details><p>不论上述情况如何，要避免两个陷阱：</p><details class="mcp-en"><summary>英文对照</summary><p>Two pitfalls to avoid regardless of the above:</p></details><ul><li>永远不要从一个 <code>pull_request_target</code> 的工作流程中发布，检查PR头代码。 触发器会随你的秘密在基地里运行所以一个不信任的叉子公关可以过滤出这个符号 环境分支规则在这里并不保护你(参考者仍然是你的基部分支)——只有要求的审查者才有。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Never publish from a \`pull_request_target\` workflow that checks out PR-head code. That trigger runs with your secrets in the base-repo context, so an untrusted fork PR could exfiltrate the token. Environment branch rules do not protect you here (the ref is still your base branch) — only required reviewers do.</p></details><ul><li>避免自行担任公共存放库的出版工作，因为叉子PR可以安排工作。</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Avoid self-hosted runners for the publish job on public repositories, where fork PRs may be able to schedule jobs onto them.</p></details><p>默认情况下，从叉子拉请求不会收到任何秘密，也不能推动分支，所以外部贡献者无法在没有上面的错配置中达到令牌。</p><details class="mcp-en"><summary>英文对照</summary><p>By default, pull requests from forks receive no secrets and cannot push branches, so external contributors cannot reach the token without one of the misconfigurations above.</p></details><h2 id="步骤3-标记和释放" tabindex="-1">步骤3:标记和释放 <a class="header-anchor" href="#步骤3-标记和释放" aria-label="Permalink to &quot;步骤3:标记和释放&quot;">​</a></h2><p>创建和推动一个版本标签以触发工作流程：</p><details class="mcp-en"><summary>英文对照</summary><p>Create and push a version tag to trigger the workflow:</p></details><p><em>bash</em></p><pre><code>git tag v1.0.0
git push origin v1.0.0</code></pre><p>工作流程将运行测试，构建包，发布包到npm，并发布服务器到 MCP 注册处。</p><details class="mcp-en"><summary>英文对照</summary><p>The workflow will run tests, build the package, publish the package to npm, and publish the server to the MCP Registry.</p></details><h2 id="排查问题" tabindex="-1">排查问题 <a class="header-anchor" href="#排查问题" aria-label="Permalink to &quot;排查问题&quot;">​</a></h2><table tabindex="0"><thead><tr><th>错误消息<br><small>Error Message</small></th><th>行动<br><small>Action</small></th></tr></thead><tbody><tr><td>校正失败了<br><small>&quot;Authentication failed&quot;</small></td><td>确保 <code>id-token: write</code> 许可为OIDC设定，或检查机密。<br><small>Ensure id-token: write permission is set for OIDC, or check secrets.</small></td></tr><tr><td>&quot;无效观众&quot;<br><small>&quot;invalid audience&quot;</small></td><td><code>mcp-publisher</code> 用于此注册部署的二进制太老了。 更新 <code>MCP_PUBLISHER_VERSION</code> 到兼容的发布并重运行工作流程。<br><small>Your mcp-publisher binary is too old for this registry deployment. Update MCP_PUBLISHER_VERSION to a compatible release and rerun the workflow.</small></td></tr><tr><td>&quot;包件验证失败&quot;( Package exception).<br><small>&quot;Package validation failed&quot;</small></td><td>验证您的软件包已成功发布到软件包注册(例如npm,PyPI)，并且您的软件包拥有必要的验证信息。<br><small>Verify your package successfully published to the package registry (e.g., npm, PyPI), and that your package has the necessary verification information.</small></td></tr></tbody></table><hr><p><a href="/LearnAgent/mcp/official.html">返回官方文档中文译本目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 专题</a></p>`,71)])])}const d=t(s,[["render",a]]);export{h as __pageData,d as default};
