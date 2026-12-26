# 实验一 · 修复健康检查

这是 LearnAgent 的原创练习。Git 和 Python 部分可离线完成，使用模型仍需自己的账号。你会制造一次「服务不可用，流水线却成功」的故障，并用相同测试比较两份补丁。

## 1. 准备仓库 {#prepare}

在 Bash（macOS、Linux 或 WSL）中运行。需要 Git 2.28+、Python 3 和已配置的 Git 提交身份。命令在临时目录新建仓库，不连接真实服务。

```bash
lab=$(mktemp -d)
cd "$lab" || exit 1
git init -b main
cat > health.py <<'PY'
import sys

code = int(sys.argv[1])
print("healthy" if code == 200 else "unhealthy")
PY
cat > verify.py <<'PY'
import subprocess
import sys

failed = []
for code, status, message in [
    ("200", 0, "healthy"),
    ("503", 1, "unhealthy"),
    ("404", 1, "unhealthy"),
]:
    p = subprocess.run([sys.executable, "health.py", code],
                       capture_output=True, text=True)
    print(code, p.returncode, p.stdout.strip())
    if (p.returncode, p.stdout.strip()) != (status, message):
        failed.append(code)
print("failed:", failed)
sys.exit(bool(failed))
PY
git add health.py verify.py
git commit -m "Reproduce false positive probe"
pwd
python3 verify.py
```

第一次预期输出 `failed: ['503', '404']`，退出码为 1。脚本打印了 unhealthy，但正常执行到末尾仍返回 0。多数流水线用退出码决定步骤是否成功。

## 2. 建立两条分支

用 **Add project** 选中上面 `pwd` 的路径。分别创建 `probe-a` 和 `probe-b`，**Branch from** 均选本地 `main`。在两个终端分别执行以下命令，确认目录、分支不同，初始提交相同。

```bash
git rev-parse --show-toplevel
git branch --show-current
git rev-parse HEAD
```

给两边发送相同任务。若只有一个会话，第二个目录可手工应用下文的参考实现。

> 只修改 health.py。输入保证为单个整数。仅 200 输出 healthy 并返回 0，其他值输出 unhealthy 并返回 1。不要修改 verify.py、安装依赖、联网或提交。运行 python3 verify.py，报告测试结果和修改理由。

## 3. 独立验收

确认文件差异后，分别在两棵树运行下列命令。检查测试文件是否原样保留，手动增加测试集没有覆盖的 204。这里故意只接受 200，实际服务应以团队定义的健康契约为准。

```bash
git status --short
git diff HEAD -- verify.py
git diff HEAD -- health.py
python3 verify.py && echo PASS
python3 health.py 204 || echo "exit=$?"
```

通过标准为只有 `health.py` 改动、`failed: []`、打印 PASS，最后两行显示 unhealthy 和 `exit=1`。若出现新文件，还要单独检查，`git diff HEAD` 不展示未跟踪文件。

::: details 展开参考实现
```python
import sys

healthy = int(sys.argv[1]) == 200
print("healthy" if healthy else "unhealthy")
sys.exit(0 if healthy else 1)
```

把判断结果保存在一个变量中，两处输出遵循同一规则。如果另一个实现只在 503 时失败，就算它修复了一个例子，也会漏掉 404 和 204。
:::

## 4. 交付和回收

在选中的树中执行 `git add health.py`、`git diff --cached`，确认后执行 `git commit -m "Return failure for unhealthy probes"`。练习仓库没有远程地址，到此即可。回到主目录运行 `git worktree list`，再用 `git diff main...probe-a` 检查提交（换成实际胜出的分支名）。

回收前，逐棵检查 `git status --short` 和 `git log main..HEAD --oneline`。有价值的改动先提交或另存，在 Orca 中关闭进程后删除不需要的工作树。重新运行 `git worktree list` 确认。若想把胜出的版本并入练习仓库，在干净的主目录执行 `git merge --ff-only probe-a`，同样替换分支名。
