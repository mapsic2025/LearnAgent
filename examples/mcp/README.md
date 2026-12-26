# LearnAgent · Python MCP 实验

[完整教程](https://mapsic2025.github.io/LearnAgent/mcp/python.html) · [五版对照](../../docs/mcp/versions.md)

Python 3.11+。在此目录中使用独立虚拟环境。以下步骤不调用模型，也不访问 AWS API。

```bash
uv venv --python 3.12
source .venv/bin/activate
uv pip install -r requirements.txt
python client.py
python -m unittest -v
python versions.py
```

本机 HTTP 实验用 `python server.py --http` 启动，在第二个终端从此目录执行 `bash request.sh` 和 `bash request.sh wrong`，期望分别为 200、400。完成后 Ctrl+C 停止服务。不要对外暴露测试端口。

`--live` 仅供单独启动 stdio 服务时显式选择真实 AWS 只读访问。先看 [IAM 与凭据](../../docs/mcp/iam.md)。不要将配置、令牌或 AWS 数据提交到仓库。
