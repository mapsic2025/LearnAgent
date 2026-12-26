import unittest
from unittest.mock import patch

from mcp import Client

from server import build_server


class AlarmTests(unittest.IsolatedAsyncioTestCase):
    async def test_read_only(self):
        async with Client(build_server()) as client:
            self.assertEqual(client.protocol_version, "2026-07-28")
            catalog = await client.list_tools()
            self.assertEqual([tool.name for tool in catalog.tools], ["alarm_snapshot"])
            for name, state in (("checkout", "ALARM"), ("billing", "NOT_FOUND")):
                with self.subTest(name=name):
                    response = await client.call_tool("alarm_snapshot", {"service": name})
                    self.assertFalse(response.is_error)
                    self.assertEqual(response.structured_content, {
                        "service": name, "state": state, "source": "stub", "region": "us-east-1"})

    async def test_invalid_input_never_reaches_boto(self):
        async with Client(build_server()) as client:
            with patch("server.sample") as sample:
                response = await client.call_tool("alarm_snapshot", {"service": "unknown"})
                self.assertTrue(response.is_error)
                sample.assert_not_called()

    async def test_resources_and_prompts(self):
        async with Client(build_server()) as client:
            guide = await client.read_resource("runbook://checkout/5xx")
            self.assertIn("部署记录", guide.contents[0].text)
            prompt = await client.get_prompt("triage", {"service": "checkout"})
            self.assertIn("checkout", prompt.messages[0].content.text)


if __name__ == "__main__":
    unittest.main()
