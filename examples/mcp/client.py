"""Run from the lab directory. No model or AWS login required."""
import asyncio
import sys
from pathlib import Path

from mcp import Client, StdioServerParameters


async def main():
    server = Path(__file__).with_name("server.py").resolve()
    target = StdioServerParameters(command=sys.executable, args=[str(server)])
    async with Client(target, read_timeout_seconds=20) as client:
        print("protocol", client.protocol_version)
        tools = await client.list_tools()
        print("tools", [t.name for t in tools.tools])
        print("resources", [str(r.uri) for r in (await client.list_resources()).resources])
        print("prompts", [p.name for p in (await client.list_prompts()).prompts])
        prompt = await client.get_prompt("triage", {"service": "checkout"})
        print(prompt.messages[0].content.text)
        resource = await client.read_resource("runbook://checkout/5xx")
        print(resource.contents[0].text)
        for name in ("checkout", "billing", "unknown"):
            reply = await client.call_tool("alarm_snapshot", {"service": name})
            if reply.is_error:
                print(name, "tool error")
            else:
                print(reply.structured_content)


if __name__ == "__main__":
    asyncio.run(main())
