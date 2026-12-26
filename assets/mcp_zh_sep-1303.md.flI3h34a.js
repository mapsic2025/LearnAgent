import{_ as t,o as a,c as r,a2 as s}from"./chunks/framework.B3-UceDD.js";const u=JSON.parse('{"title":"SEP-1303 · 将输入校验错误归为工具执行错误","description":"","frontmatter":{"title":"SEP-1303 · 将输入校验错误归为工具执行错误","outline":2,"prev":false,"next":false,"editLink":false,"search":false},"headers":[],"relativePath":"mcp/zh/sep-1303.md","filePath":"mcp/zh/sep-1303.md"}'),o={name:"mcp/zh/sep-1303.md"};function l(i,e,n,d,m,c){return a(),r("div",null,[...e[0]||(e[0]=[s(`<h1 id="sep-1303-·-将输入校验错误归为工具执行错误" tabindex="-1">SEP-1303 · 将输入校验错误归为工具执行错误 <a class="header-anchor" href="#sep-1303-·-将输入校验错误归为工具执行错误" aria-label="Permalink to &quot;SEP-1303 · 将输入校验错误归为工具执行错误&quot;">​</a></h1><p><a href="/LearnAgent/mcp/official.html">译文目录</a>　/　规范改进提案 · 历史记录　/　<a href="https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/seps/1303-input-validation-errors-as-tool-execution-errors.mdx" target="_blank" rel="noreferrer">英文源文件</a></p><blockquote><p>SEP-1303: Input Validation Errors as Tool Execution Errors</p><p>MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/official.html#license">许可与校订说明</a></p></blockquote><p>输入校验错误作为工具执行错误</p><details class="mcp-en"><summary>英文对照</summary><p>Input Validation Errors as Tool Execution Errors</p></details><p>定稿</p><details class="mcp-en"><summary>英文对照</summary><p>Final</p></details><p>标准类</p><details class="mcp-en"><summary>英文对照</summary><p>Standards Track</p></details><p><strong>说明</strong></p><p>SEP 已经达到最终地位，并被保留为被接受的设计的历史记录。 议定书定稿后所作的修改不反映于此处。 参考当前规范及其更改日志，以说明权威要求。</p><p><a href="https://modelcontextprotocol.io/specification/latest" target="_blank" rel="noreferrer">current specification</a></p><details class="mcp-en"><summary>英文对照</summary><p>This SEP has reached Final status and is preserved as a historical record of the design as accepted. Changes made to the protocol after finalization are not reflected here. Refer to the current specification and its changelog for authoritative requirements.</p></details><table tabindex="0"><thead><tr><th>字段<br><small>Field</small></th><th>值<br><small>Value</small></th></tr></thead><tbody><tr><td>SEP</td><td>1303</td></tr><tr><td>标题<br><small>Title</small></td><td>输入校验错误作为工具执行错误<br><small>Input Validation Errors as Tool Execution Errors</small></td></tr><tr><td>状态<br><small>Status</small></td><td>定稿<br><small>Final</small></td></tr><tr><td>类型<br><small>Type</small></td><td>标准类<br><small>Standards Track</small></td></tr><tr><td>创建日期<br><small>Created</small></td><td>2025-08-05</td></tr><tr><td>作者<br><small>Author(s)</small></td><td>@fredericbarthelet<br><a href="https://github.com/fredericbarthelet" target="_blank" rel="noreferrer">@fredericbarthelet</a></td></tr><tr><td>提案支持人<br><small>Sponsor</small></td><td>无<br><small>None</small></td></tr><tr><td>PR</td><td>#1303<br><a href="https://github.com/modelcontextprotocol/modelcontextprotocol/pull/1303" target="_blank" rel="noreferrer">#1303</a></td></tr></tbody></table><h2 id="摘要" tabindex="-1">摘要 <a class="header-anchor" href="#摘要" aria-label="Permalink to &quot;摘要&quot;">​</a></h2><p>SEP 提议将工具输入验证错误作为工具执行错误而不是协议错误处理。 这一改变将使语言模型能够在上下文窗口中接收验证错误反馈，使其能在没有人类干预的情况下自我校正并成功完成任务，大大提高任务完成率。</p><details class="mcp-en"><summary>英文对照</summary><p>This SEP proposes treating tools input validation errors as Tool Execution Errors rather than Protocol Errors. This change would enable language models to receive validation error feedback in their context window, allowing them to self-correct and successfully complete tasks without human intervention, significantly improving task completion rate.</p></details><h2 id="提案动机" tabindex="-1">提案动机 <a class="header-anchor" href="#提案动机" aria-label="Permalink to &quot;提案动机&quot;">​</a></h2><p>语言模型可以从工具输入验证错误消息中学习，并用相应的校正参数重试一个工具/调用，但只有在它们在其上下文窗口中接收错误反馈时才能使用。 协议错误是应用级别上被 MCP 客户端捕获的。 只有工具执行错误被转发回模型作为 JSON-RPC 响应。 以目前的规范，模型无法看到这些错误消息，因此无法自我纠正，导致重复的失败和用户体验不佳。</p><details class="mcp-en"><summary>英文对照</summary><p>Language models can learn from tool input validation error messages and retry a tools/call with corrected parameters accordingly, but only if they receive the error feedback in their context window. Protocol Errors are catch at the application level by the MCP Client. Only Tool Execution Errors are forwarded back to the model as JSON-RPC responses. With the current specifications, models cannot see these error messages and thus cannot self-correct, leading to repeated failures and poor user experiences.</p></details><h3 id="问题说明" tabindex="-1">问题说明 <a class="header-anchor" href="#问题说明" aria-label="Permalink to &quot;问题说明&quot;">​</a></h3><p>考虑一种飞行预订工具，使用下列 <code>zod</code> 验证计划验证起飞日期：</p><details class="mcp-en"><summary>英文对照</summary><p>Consider a flight booking tool that validates departure dates using the following \`zod\` validation schema:</p></details><p><em>typescript</em></p><pre><code>departureDate: z.string()
  .regex(/^\\d{2}\\/\\d{2}\\/\\d{4}$/, &quot;date must be in dd/mm/yyyy format&quot;)
  .superRefine((dateStr, ctx) =&gt; {
    const date = parseDateFr(dateStr);
    if (date.getTime() &lt; Date.now()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message:
          &quot;Dates must be in the future. Current date is &quot; +
          formatDateFr(new Date()),
      });
    }
    return true;
  })
  .describe(&quot;Departure date in dd/mm/yyyy format&quot;);</code></pre><p>工具预期输入 JSON schema 只能描述regex 语句。 此处不能用JSON schema表示关于日期过去的实际程序检查。 即使一个模型提供了经过JSON schema验证的战术上正确的日期，将来也不会有保证。 当一个验证错误被提出并作为协议返回时错误：</p><details class="mcp-en"><summary>英文对照</summary><p>Tool expected input JSON schema can only describe the regex statement. The actual programmatic check that the date is in the past cannot be expressed here as JSON schema. Even when a model provides a syntactically correct date that passes JSON schema validation, there is no guarantee it will be in the future. When a validation error is raised and returned as a Protocol Error:</p></details><ol><li>模型没有收到错误信息解释日期为何被否决</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. The model doesn&#39;t receive the error message explaining why the date was rejected</p></details><ol start="2"><li>模型多次重复同样的错误(例如，光标通常在2024年持续发送日期，用户只指定日月或相对日期，重复3次相同的工具/调用请求，而没有获得任何关于工具调用为何失败的信息)</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. The model repeats the same mistake multiple times (e.g., Cursor typically consistently sends dates in 2024 when the user only specify day and month or relative date and repeats the same tools/call request 3 times without getting any information as to why the tools call fails)</p></details><ol start="3"><li>尽管模型如果得到适当反馈，能够自我纠正，但任务却失败了</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. The task fails despite the model being capable of correcting itself if given proper feedback</p></details><ol start="4"><li>用户感到沮丧，必须手动干预</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. Users experience frustration and must manually intervene</p></details><h3 id="本提案的好处" tabindex="-1">本提案的好处 <a class="header-anchor" href="#本提案的好处" aria-label="Permalink to &quot;本提案的好处&quot;">​</a></h3><ol><li>更高的任务完成率：模型可以在没有人干预的情况下自行校正验证错误</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Higher Task Completion Rates: Models can self-correct validation errors without human intervention</p></details><ol start="2"><li>更好的用户经验：减少故障，更快完成任务</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Better User Experience: Reduced failures and faster task completion</p></details><ol start="3"><li>筛选模型能力：现代LLM在理解和响应错误信息方面表现卓越</li></ol><details class="mcp-en"><summary>英文对照</summary><p>3. Leverages Model Capabilities: Modern LLMs excel at understanding and responding to error messages</p></details><ol start="4"><li>API 调用：较少重试尝试，因为模型会更正第一个错误</li></ol><details class="mcp-en"><summary>英文对照</summary><p>4. Reduced API Calls: Fewer retry attempts as models correct themselves on the first error</p></details><h2 id="规范" tabindex="-1">规范 <a class="header-anchor" href="#规范" aria-label="Permalink to &quot;规范&quot;">​</a></h2><h3 id="当前行为" tabindex="-1">当前行为 <a class="header-anchor" href="#当前行为" aria-label="Permalink to &quot;当前行为&quot;">​</a></h3><p>工具错误规范目前提供模糊的指导：</p><p><a href="https://modelcontextprotocol.io/specification/2025-06-18/server/tools#error-handling" target="_blank" rel="noreferrer">tool errors specification</a></p><details class="mcp-en"><summary>英文对照</summary><p>The tool errors specification currently provides ambiguous guidance:</p></details><ul><li>“无效参数”应作为协议错误处理</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- &quot;Invalid arguments&quot; should be treated as Protocol Error</p></details><ul><li>“无效输入数据”应作为工具执行错误处理</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- &quot;Invalid input data&quot; should be treated as Tool Execution Error</p></details><p>这种模糊性导致执行不一致，而宝贵的错误反馈丢失。</p><details class="mcp-en"><summary>英文对照</summary><p>This ambiguity leads to inconsistent implementations where valuable error feedback is lost.</p></details><h3 id="拟议变动" tabindex="-1">拟议变动 <a class="header-anchor" href="#拟议变动" aria-label="Permalink to &quot;拟议变动&quot;">​</a></h3><p>以下列改动澄清规范：</p><details class="mcp-en"><summary>英文对照</summary><p>Clarify the specification with the following changes:</p></details><ol><li>从协议错误中删除“无效参数”类别。</li></ol><details class="mcp-en"><summary>英文对照</summary><p>1. Removes the &quot;invalid argument&quot; category from Protocol Errors.</p></details><ol start="2"><li>工具执行错误应用于所有工具参数验证失败( 合并 <code>invalid argument</code> 和 <code>invalid input data</code> ，属于新的 <code>input validation errors</code> 类别)</li></ol><details class="mcp-en"><summary>英文对照</summary><p>2. Tool Execution Errors should be used for all tool argument validation failures (merging \`invalid argument\` and \`invalid input data\` under a new \`input validation errors\` category)</p></details><h3 id="规范文本更改" tabindex="-1">规范文本更改 <a class="header-anchor" href="#规范文本更改" aria-label="Permalink to &quot;规范文本更改&quot;">​</a></h3><p>更新错误处理部分，以包括：</p><details class="mcp-en"><summary>英文对照</summary><p>Update the error handling section to include:</p></details><pre><code>## Error Handling

Tools use two error reporting mechanisms:

1. **Protocol Errors**: Standard JSON-RPC errors for issues like:

   - Unknown tools
   - Server errors

2. **Tool Execution Errors**: Reported in tool results with \`isError: true\`:
   - API failures
   - Input validation errors
   - Business logic errors</code></pre><h2 id="执行情况" tabindex="-1">执行情况 <a class="header-anchor" href="#执行情况" aria-label="Permalink to &quot;执行情况&quot;">​</a></h2><h3 id="之前-协议错误" tabindex="-1">之前( 协议错误) <a class="header-anchor" href="#之前-协议错误" aria-label="Permalink to &quot;之前( 协议错误)&quot;">​</a></h3><p><em>typescript</em></p><pre><code>// Model submits past date
request: {
  ...
  method: &quot;tools/call&quot;,
  params: {
    name: &quot;book_flight&quot;,
    arguments: {
      departureDate: &quot;12/12/2024&quot;  // Past date
    }
  }
}

// Server returns Protocol Error
response: {
  ...
  error: {
    code: -32602,
    message: &quot;Invalid params&quot;
  }
}

// Model retries blindly with another past date
// This cycle repeats until failure</code></pre><h3 id="之后-工具执行错误" tabindex="-1">之后( 工具执行错误) <a class="header-anchor" href="#之后-工具执行错误" aria-label="Permalink to &quot;之后( 工具执行错误)&quot;">​</a></h3><p><em>typescript</em></p><pre><code>// Model submits past date
request: {
  ...
  method: &quot;tools/call&quot;,
  params: {
    name: &quot;book_flight&quot;,
    arguments: {
      departureDate: &quot;12/12/2024&quot;  // Past date
    }
  }
}

// Server returns Tool Execution Error (visible to model)
response: {
  ...
  &quot;result&quot;: {
    &quot;content&quot;: [
      {
        &quot;type&quot;: &quot;text&quot;,
        &quot;text&quot;: &quot;Dates must be in the future. Current date is 08/08/2025&quot;
      }
    ],
    &quot;isError&quot;: true
  }
}

// Model understands the error and corrects itself
request: {
  method: &quot;tools/call&quot;,
  params: {
    name: &quot;book_flight&quot;,
    arguments: {
      departureDate: &quot;12/12/2025&quot;  // Future date
    }
  }
}</code></pre><h2 id="向后兼容性" tabindex="-1">向后兼容性 <a class="header-anchor" href="#向后兼容性" aria-label="Permalink to &quot;向后兼容性&quot;">​</a></h2><p>此更改可逆兼容：</p><details class="mcp-en"><summary>英文对照</summary><p>This change is backwards compatible as it:</p></details><p>-不改变协议结构</p><details class="mcp-en"><summary>英文对照</summary><p>- Does not alter the protocol structure</p></details><p>-只澄清现有的模糊行为</p><details class="mcp-en"><summary>英文对照</summary><p>- Only clarifies existing ambiguous behavior</p></details><ul><li>维持所有现有的错误类型和格式</li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Maintains all existing error types and formats</p></details><p>-在不破坏现有执行的情况下改进行为</p><details class="mcp-en"><summary>英文对照</summary><p>- Improves behavior without breaking existing implementations</p></details><p>实施澄清行为的服务器将提供更好的模式自我恢复，同时继续与所有现有客户合作。</p><details class="mcp-en"><summary>英文对照</summary><p>Servers implementing the clarified behavior will provide better model self-recovery while continuing to work with all existing clients.</p></details><h2 id="参考资料" tabindex="-1">参考资料 <a class="header-anchor" href="#参考资料" aria-label="Permalink to &quot;参考资料&quot;">​</a></h2><ul><li>MCP 工具处理错误规范</li></ul><p><a href="https://modelcontextprotocol.io/specification/2025-06-18/server/tools#error-handling" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>- MCP Tools Error Handling Specification</p></details><ul><li>更好的 MCP 工具/调用错误反应：帮助你的AI恢复</li></ul><p><a href="https://dev.to/alpic/better-mcp-toolscall-error-responses-help-your-ai-recover-gracefully-15c7" target="_blank" rel="noreferrer">参考链接</a></p><details class="mcp-en"><summary>英文对照</summary><p>- Better MCP tools/call Error Responses: Help Your AI Recover Gracefully</p></details><ul><li>相关问题： <a href="https://github.com/modelcontextprotocol/typescript-sdk/pull/824" target="_blank" rel="noreferrer">https://github.com/modelcontextprotocol/typescript-sdk/pull/824</a></li></ul><details class="mcp-en"><summary>英文对照</summary><p>- Related Issue: https://github.com/modelcontextprotocol/typescript-sdk/pull/824</p></details><hr><p><a href="/LearnAgent/mcp/official.html">返回官方文档中文译本目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 专题</a></p>`,97)])])}const h=t(o,[["render",l]]);export{u as __pageData,h as default};
