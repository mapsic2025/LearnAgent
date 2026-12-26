"""Probe five protocol revisions via independent stdio processes, no AWS access."""
import asyncio
import json
import sys
from pathlib import Path

VERSIONS = ["2024-11-05", "2025-03-26", "2025-06-18", "2025-11-25", "2026-07-28"]
CLIENT = {"name": "learnagent-probe", "version": "1.0"}


async def probe(version):
    proc = await asyncio.create_subprocess_exec(
        sys.executable, str(Path(__file__).with_name("server.py")),
        stdin=asyncio.subprocess.PIPE, stdout=asyncio.subprocess.PIPE)
    modern = version == VERSIONS[-1]

    async def send(method, params, rid=None):
        if modern:
            params["_meta"] = {
                "io.modelcontextprotocol/protocolVersion": version,
                "io.modelcontextprotocol/clientCapabilities": {},
                "io.modelcontextprotocol/clientInfo": CLIENT,
            }
        msg = {"jsonrpc": "2.0", "method": method, "params": params}
        if rid is not None:
            msg["id"] = rid
        proc.stdin.write((json.dumps(msg) + "\n").encode())
        await proc.stdin.drain()
        if rid is None:
            return
        response = json.loads(await asyncio.wait_for(proc.stdout.readline(), 15))
        assert response["id"] == rid and "error" not in response, response
        result = response["result"]
        if modern:
            assert result["resultType"] == "complete"
        return result

    try:
        if modern:
            info = await send("server/discover", {}, 1)
            assert version in info["supportedVersions"]
        else:
            info = await send("initialize", {
                "protocolVersion": version, "capabilities": {}, "clientInfo": CLIENT}, 1)
            if info["protocolVersion"] != version:
                raise RuntimeError(f"{version} proposed, got {info['protocolVersion']}")
            await send("notifications/initialized", {})
        listing = await send("tools/list", {}, 2)
        assert "alarm_snapshot" in [t["name"] for t in listing["tools"]]
        if modern:
            assert listing["ttlMs"] >= 0 and listing["cacheScope"] in ("public", "private")
        result = await send("tools/call", {"name": "alarm_snapshot",
                                           "arguments": {"service": "checkout"}}, 3)
        assert not result.get("isError") and "ALARM" in result["content"][0]["text"]
        print(version, "OK", "resultType:", result.get("resultType", "-"),
              "structuredContent:", "structuredContent" in result)
    finally:
        proc.stdin.close()
        try:
            await asyncio.wait_for(proc.wait(), 5)
        except TimeoutError:
            proc.kill()
            await proc.wait()


async def main():
    for version in VERSIONS:
        await probe(version)


if __name__ == "__main__":
    asyncio.run(main())
