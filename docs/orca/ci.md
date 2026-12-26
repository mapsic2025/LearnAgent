# 从 Orca 自身的 CI 学发布

本页选译上游仓库的 [CI runners](https://github.com/stablyai/orca/blob/e0699172e45696b3c95866df3626f6f81a8c9310/docs/readme/ci-runners.md)，描述的是 Orca 项目当时的构建条件。LearnAgent 私有仓库的计费与并发额度应另行核对。

## 为什么构建要分架构

Orca 的公开仓库使用 GitHub 托管的标准运行器。在上游记录的 Enterprise 计划下，可并发 1,000 个作业，其中 macOS 50 个。PR 检查、临时包、按小时构建、正式包、模板验证、服务端测试和性能测试都在托管环境运行。

macOS 把 arm64 分配到 `macos-15`，x64 分配到 `macos-15-intel`。这样 afterPack 就能在对应架构启动打包后的终端宿主，两边公证也能同时进行。最后由 Ubuntu 作业合并两份更新元数据为 `latest-mac.yml`。

## 测试和缓存

PR 单元测试在 `ubuntu-24.04-arm` 上分片。常规数量由 `ORCA_UNIT_FULL_SHARD_COUNT` 控制。若完整测试同时跳过 Linux 与 Windows 打包，优先用 `ORCA_UNIT_NO_PACKAGE_SHARD_COUNT`。两者范围均为 2 至 40。均未设置时，跳过这两项打包用 40 片，否则用 32 片。整个矩阵共用一份转换产物。

原生模块的缓存键包含系统镜像，在 macOS 分架构打包时还包含架构。预热环境与消费环境要一致。上游记录的 Actions 缓存容量为每仓库 10 GB，先淘汰最久未使用的项。从 main 预热，PR 优先查询或恢复，避免反复存储大体积一次性产物。

预检查中的 lint 与类型检查在托管 ARM 上执行，与单元测试、打包和布局校验并行。布局校验和参考性端到端测试用 Ubuntu 24.04。Git 兼容性测试为每个版本单独分配一个作业，因为共享 4 核运行器曾导致真实 Git 测试超时。矩阵平台键决定原生构建槽位、架构、缓存和上传条件，应和运行器标签分开维护。

## 签名要求

SignPath 要求签名工作流中的所有作业都使用 GitHub 托管运行器，包括被调用的可复用工作流。发布入口先验证模板、依赖安全和共享 JavaScript 编译，再触发 macOS 发布，核对运行身份并执行发布检查。Windows 签名和演练同样留在托管环境。Linux libc 验证使用固定的 manylinux 和 Alpine 容器。

## DevOps 练习 · 给文档站裁剪流程

试着回答为什么本站只需一次 Linux 构建。浏览器消费的是静态 HTML、JS 与 CSS，构建工具的原生依赖只在构建机上使用。发布前仍要核对三个条件：

1. 依赖从锁文件安装，`npm ci` 成功。
2. `npm run build` 生成可访问的子路径，抽查中文搜索和深层链接。
3. 只发布构建目录，记录源提交和发布提交。要回退时从已验证的源提交重新构建并发布。
