"""LearnAgent MCP lab. All CloudWatch responses are stubbed unless --live is set."""
import argparse
from typing import Literal, TypedDict

import boto3
from botocore.config import Config
from botocore.exceptions import BotoCoreError, ClientError
from botocore.stub import Stubber
from mcp.server import MCPServer

REGION = "us-east-1"
ALARMS = {"checkout": "learnagent-checkout-5xx", "billing": "learnagent-billing-5xx"}


class Snapshot(TypedDict):
    service: str
    region: str
    state: str
    source: str


def lookup(cw, service: str) -> str:
    name = ALARMS[service]
    response = cw.describe_alarms(AlarmNames=[name], AlarmTypes=["MetricAlarm"])
    for alarm in response["MetricAlarms"]:
        if alarm["AlarmName"] == name:
            return alarm["StateValue"]
    return "NOT_FOUND"


def sample(service: str) -> str:
    # Explicit fake credentials prevent fallback to the AWS credential chain.
    cw = boto3.client("cloudwatch", region_name=REGION,
                      aws_access_key_id="testing", aws_secret_access_key="testing")
    name = ALARMS[service]
    rows = [{"AlarmName": name, "StateValue": "ALARM"}] if service == "checkout" else []
    with Stubber(cw) as stub:
        stub.add_response("describe_alarms", {"MetricAlarms": rows},
                          {"AlarmNames": [name], "AlarmTypes": ["MetricAlarm"]})
        state = lookup(cw, service)
        stub.assert_no_pending_responses()
    return state


def build_server(live=False):
    app = MCPServer("LearnAgent Alarms")

    @app.tool()
    def alarm_snapshot(service: Literal["checkout", "billing"]) -> Snapshot:
        """Read one metric alarm in us-east-1. NOT_FOUND does not mean OK."""
        if live:
            try:
                session = boto3.Session(profile_name="learnagent-readonly")
                cw = session.client("cloudwatch", region_name=REGION,
                                    config=Config(connect_timeout=3, read_timeout=5,
                                                  retries={"total_max_attempts": 2}))
                state = lookup(cw, service)
            except (ClientError, BotoCoreError) as exc:
                code = exc.response["Error"]["Code"] if isinstance(exc, ClientError) else type(exc).__name__
                raise ValueError(f"CloudWatch request failed ({code})") from None
        else:
            state = sample(service)
        return {"service": service, "region": REGION, "state": state,
                "source": "aws" if live else "stub"}

    @app.resource("runbook://checkout/5xx")
    def runbook() -> str:
        """Read-only checks for the checkout alarm."""
        return "核对区域与告警时间，比较请求量、5xx 比率及同一窗口的部署记录。"

    @app.prompt()
    def triage(service: str) -> str:
        """Generate a triage checklist, without taking action."""
        return f"只读检查 {service} 的告警。分列事实、假设和下一步，标明数据来源。"

    return app


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--live", action="store_true", help="Read real alarms via learnagent-readonly")
    parser.add_argument("--http", action="store_true", help="Serve on loopback for local testing")
    args = parser.parse_args()
    if args.live and args.http:
        parser.error("Live mode is only allowed on stdio")
    app = build_server(args.live)
    if args.http:
        app.run("streamable-http", host="127.0.0.1", port=8765)
    else:
        app.run("stdio")
