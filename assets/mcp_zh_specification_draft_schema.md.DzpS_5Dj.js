import{_ as t,o,c as s,a2 as a}from"./chunks/framework.B3-UceDD.js";const d=JSON.parse('{"title":"数据结构参考（Schema）","description":"","frontmatter":{"title":"数据结构参考（Schema）","outline":2,"prev":false,"next":false,"editLink":false,"search":false},"headers":[],"relativePath":"mcp/zh/specification/draft/schema.md","filePath":"mcp/zh/specification/draft/schema.md"}'),r={name:"mcp/zh/specification/draft/schema.md"};function p(n,e,i,u,m,c){return o(),s("div",null,[...e[0]||(e[0]=[a(`<h1 id="数据结构参考-schema" tabindex="-1">数据结构参考（Schema） <a class="header-anchor" href="#数据结构参考-schema" aria-label="Permalink to &quot;数据结构参考（Schema）&quot;">​</a></h1><p><a href="/LearnAgent/mcp/official.html">译文目录</a>　/　Draft · 草案，内容可能变化　/　<a href="https://github.com/modelcontextprotocol/modelcontextprotocol/blob/aa5ff743903c20d5e6af50f16eeb0418705ea063/docs/specification/draft/schema.mdx" target="_blank" rel="noreferrer">英文源文件</a></p><blockquote><p>Schema Reference</p><p>MCP 项目贡献者原作 · LearnAgent 非官方机辅译文 · <a href="/LearnAgent/mcp/official.html#license">许可与校订说明</a></p></blockquote><h2 id="json-rpc" tabindex="-1">JSON-RPC <a class="header-anchor" href="#json-rpc" aria-label="Permalink to &quot;JSON-RPC&quot;">​</a></h2><h3 id="jsonrpcerrorresponse" tabindex="-1"><code>JSONRPCErrorResponse</code> <a class="header-anchor" href="#jsonrpcerrorresponse" aria-label="Permalink to &quot;\`JSONRPCErrorResponse\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface JSONRPCErrorResponse {
  jsonrpc: &quot;2.0&quot;;
  id?: RequestId;
  error: Error;
}</code></pre><p>对显示错误的请求作出了答复。</p><details class="mcp-en"><summary>英文对照</summary><p>A response to a request that indicates an error occurred.</p></details><p>jsonrpc:&quot;2.0&quot; (中文(简体) ).</p><details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: &quot;2.0&quot;</p></details><p>id?: RequestId</p><p>error: Error</p><h3 id="jsonrpcmessage" tabindex="-1"><code>JSONRPCMessage</code> <a class="header-anchor" href="#jsonrpcmessage" aria-label="Permalink to &quot;\`JSONRPCMessage\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>JSONRPCMessage: JSONRPCRequest | JSONRPCNotification | JSONRPCResponse</code></pre><p>指任何有效的 JSON-RPC 对象，可以解码出线，或者编码出线发送。</p><details class="mcp-en"><summary>英文对照</summary><p>Refers to any valid JSON-RPC object that can be decoded off the wire, or encoded to be sent.</p></details><h3 id="jsonrpcnotification" tabindex="-1"><code>JSONRPCNotification</code> <a class="header-anchor" href="#jsonrpcnotification" aria-label="Permalink to &quot;\`JSONRPCNotification\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface JSONRPCNotification {
  method: string;
  params?: { [key: string]: any };
  jsonrpc: &quot;2.0&quot;;
}</code></pre><p>一份不需要答复的通知。</p><details class="mcp-en"><summary>英文对照</summary><p>A notification which does not expect a response.</p></details><p>method: string</p><p>参数：{{{{}[键：字符串]:任何}</p><details class="mcp-en"><summary>英文对照</summary><p>params?: { [key: string]: any }</p></details><p>jsonrpc:&quot;2.0&quot; (中文(简体) ).</p><details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: &quot;2.0&quot;</p></details><h3 id="jsonrpcrequest" tabindex="-1"><code>JSONRPCRequest</code> <a class="header-anchor" href="#jsonrpcrequest" aria-label="Permalink to &quot;\`JSONRPCRequest\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface JSONRPCRequest {
  method: string;
  params?: { [key: string]: any };
  jsonrpc: &quot;2.0&quot;;
  id: RequestId;
}</code></pre><p>要求得到回应</p><details class="mcp-en"><summary>英文对照</summary><p>A request that expects a response.</p></details><p>method: string</p><p>参数：{{{{}[键：字符串]:任何}</p><details class="mcp-en"><summary>英文对照</summary><p>params?: { [key: string]: any }</p></details><p>jsonrpc:&quot;2.0&quot; (中文(简体) ).</p><details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: &quot;2.0&quot;</p></details><p>id: RequestId</p><h3 id="jsonrpcresponse" tabindex="-1"><code>JSONRPCResponse</code> <a class="header-anchor" href="#jsonrpcresponse" aria-label="Permalink to &quot;\`JSONRPCResponse\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>JSONRPCResponse: JSONRPCResultResponse | JSONRPCErrorResponse</code></pre><p>对请求的回应，包含结果或错误。</p><details class="mcp-en"><summary>英文对照</summary><p>A response to a request, containing either the result or error.</p></details><h3 id="jsonrpcresultresponse" tabindex="-1"><code>JSONRPCResultResponse</code> <a class="header-anchor" href="#jsonrpcresultresponse" aria-label="Permalink to &quot;\`JSONRPCResultResponse\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface JSONRPCResultResponse {
  jsonrpc: &quot;2.0&quot;;
  id: RequestId;
  result: Result;
}</code></pre><p>成功(非过错)响应请求。</p><details class="mcp-en"><summary>英文对照</summary><p>A successful (non-error) response to a request.</p></details><p>jsonrpc:&quot;2.0&quot; (中文(简体) ).</p><details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: &quot;2.0&quot;</p></details><p>id: RequestId</p><p>result: Result</p><h2 id="常见类型" tabindex="-1">常见类型 <a class="header-anchor" href="#常见类型" aria-label="Permalink to &quot;常见类型&quot;">​</a></h2><h3 id="annotations" tabindex="-1"><code>Annotations</code> <a class="header-anchor" href="#annotations" aria-label="Permalink to &quot;\`Annotations\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface Annotations {
  audience?: Role[];
  priority?: number;
  lastModified?: string;
}</code></pre><p>客户端的可选说明。 客户端可以使用注释来告知对象的使用或显示方式</p><details class="mcp-en"><summary>英文对照</summary><p>Optional annotations for the client. The client can use annotations to inform how objects are used or displayed</p></details><p>示例：用户受众说明</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Annotations for user audience</p></details><p><em>typescript</em></p><pre><code>{
  &quot;audience&quot;: [&quot;user&quot;],
  &quot;priority&quot;: 0.8,
  &quot;lastModified&quot;: &quot;2025-01-12T15:00:58Z&quot;
} </code></pre><p>audience?: Role[]</p><p>描述此对象或数据的目标对象是谁。</p><details class="mcp-en"><summary>英文对照</summary><p>Describes who the intended audience of this object or data is.</p></details><p>它可以包括多个条目，以表示对多个受众有用的内容(如 <code>[&quot;user&quot;, &quot;assistant&quot;]</code> ).</p><details class="mcp-en"><summary>英文对照</summary><p>It can include multiple entries to indicate content useful for multiple audiences (e.g., \`[&quot;user&quot;, &quot;assistant&quot;]\`).</p></details><p>priority?: number</p><p>描述此数据对服务器操作有多重要。</p><details class="mcp-en"><summary>英文对照</summary><p>Describes how important this data is for operating the server.</p></details><p>1值表示&quot;最重要的&quot;，表示数据是有效需要的，0表示&quot;最不重要的&quot;，表示数据是完全可选的。</p><details class="mcp-en"><summary>英文对照</summary><p>A value of 1 means &quot;most important,&quot; and indicates that the data is effectively required, while 0 means &quot;least important,&quot; and indicates that the data is entirely optional.</p></details><p>lastModified?: string</p><p>资源最后一次被修改的时刻，作为ISO 8601格式化的字符串。</p><details class="mcp-en"><summary>英文对照</summary><p>The moment the resource was last modified, as an ISO 8601 formatted string.</p></details><p>应该是ISO 8601格式化的字符串(例如&quot;2025-01-12T15:00:58Z&quot;).</p><details class="mcp-en"><summary>英文对照</summary><p>Should be an ISO 8601 formatted string (e.g., &quot;2025-01-12T15:00:58Z&quot;).</p></details><p>示例：打开文件中的最后一个活动时间戳，资源被附加时的时间戳等。</p><details class="mcp-en"><summary>英文对照</summary><p>Examples: last activity timestamp in an open file, timestamp when the resource was attached, etc.</p></details><h3 id="cursor" tabindex="-1"><code>Cursor</code> <a class="header-anchor" href="#cursor" aria-label="Permalink to &quot;\`Cursor\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>Cursor: string</code></pre><p>用于表示光标的不透明符号。</p><details class="mcp-en"><summary>英文对照</summary><p>An opaque token used to represent a cursor for pagination.</p></details><h3 id="emptyresult" tabindex="-1"><code>EmptyResult</code> <a class="header-anchor" href="#emptyresult" aria-label="Permalink to &quot;\`EmptyResult\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>EmptyResult: Result</code></pre><p>结果表明成功，但没有数据。</p><details class="mcp-en"><summary>英文对照</summary><p>A result that indicates success but carries no data.</p></details><h3 id="icon" tabindex="-1"><code>Icon</code> <a class="header-anchor" href="#icon" aria-label="Permalink to &quot;\`Icon\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface Icon {
  src: string;
  mimeType?: string;
  sizes?: string[];
  theme?: &quot;light&quot; | &quot;dark&quot;;
}</code></pre><p>可选大小的图标，可以在用户界面中显示。</p><details class="mcp-en"><summary>英文对照</summary><p>An optionally-sized icon that can be displayed in a user interface.</p></details><p>示例：已扩大的PNG 图标</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Sized PNG icon</p></details><p><em>typescript</em></p><pre><code>{
  &quot;src&quot;: &quot;https://example.com/weather-icon.png&quot;,
  &quot;mimeType&quot;: &quot;image/png&quot;,
  &quot;sizes&quot;: [&quot;48x48&quot;]
} </code></pre><p>示例：暗主题的可缩放 SVG 图标</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Scalable SVG icon for dark theme</p></details><p><em>typescript</em></p><pre><code>{
  &quot;src&quot;: &quot;https://example.com/weather-icon-dark.svg&quot;,
  &quot;mimeType&quot;: &quot;image/svg+xml&quot;,
  &quot;sizes&quot;: [&quot;any&quot;],
  &quot;theme&quot;: &quot;dark&quot;
} </code></pre><p>src: string</p><p>指向图标资源的标准 URI。 可能是HTTP/HTTPS URL或 <code>data:</code> 具有Base64编码图像数据的URI.</p><details class="mcp-en"><summary>英文对照</summary><p>A standard URI pointing to an icon resource. May be an HTTP/HTTPS URL or a \`data:\` URI with Base64-encoded image data.</p></details><p>应该 消费者采取步骤确保服务图标的URL与客户端/服务器或一个可信任域来自同一个域。</p><details class="mcp-en"><summary>英文对照</summary><p>Consumers SHOULD take steps to ensure URLs serving icons are from the same domain as the client/server or a trusted domain.</p></details><p>应该 消费者在消耗SVG时会采取适当的防范措施，因为它们可以包含可执行的JavaScript.</p><details class="mcp-en"><summary>英文对照</summary><p>Consumers SHOULD take appropriate precautions when consuming SVGs as they can contain executable JavaScript.</p></details><p>mimeType?: string</p><p>如果缺少源 MIME 类型或通用，可选择 MIME 类型覆盖。 例如： <code>&quot;image/png&quot;</code> , <code>&quot;image/jpeg&quot;</code> ，或 <code>&quot;image/svg+xml&quot;</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>Optional MIME type override if the source MIME type is missing or generic. For example: \`&quot;image/png&quot;\`, \`&quot;image/jpeg&quot;\`, or \`&quot;image/svg+xml&quot;\`.</p></details><p>大小吗 ?: 字符串 []</p><details class="mcp-en"><summary>英文对照</summary><p>sizes?: string[]</p></details><p>可选的字符串，指定图标可以使用的大小。 每个字符串都应该采用WxH格式(如 <code>&quot;48x48&quot;</code> , <code>&quot;96x96&quot;</code> )或 <code>&quot;any&quot;</code> ，用于SVG等可缩放格式。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional array of strings that specify sizes at which the icon can be used. Each string should be in WxH format (e.g., \`&quot;48x48&quot;\`, \`&quot;96x96&quot;\`) or \`&quot;any&quot;\` for scalable formats like SVG.</p></details><p>如果不提供，客户端应当假设图标可以任意大小使用。</p><details class="mcp-en"><summary>英文对照</summary><p>If not provided, the client should assume that the icon can be used at any size.</p></details><p>主题?:&quot;光&quot; \`黑暗&#39;</p><details class="mcp-en"><summary>英文对照</summary><p>theme?: &quot;light&quot; | &quot;dark&quot;</p></details><p>此图标设计的主题的可选指定词。 <code>&quot;light&quot;</code> 表示图标被设计为使用带有浅色背景， <code>&quot;dark&quot;</code> 表示图标被设计为使用带有暗色背景。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional specifier for the theme this icon is designed for. \`&quot;light&quot;\` indicates the icon is designed to be used with a light background, and \`&quot;dark&quot;\` indicates the icon is designed to be used with a dark background.</p></details><p>如果不提供，客户端应当假设图标可以与任何主题一起使用。</p><details class="mcp-en"><summary>英文对照</summary><p>If not provided, the client should assume the icon can be used with any theme.</p></details><h3 id="inputresponserequestparams" tabindex="-1"><code>InputResponseRequestParams</code> <a class="header-anchor" href="#inputresponserequestparams" aria-label="Permalink to &quot;\`InputResponseRequestParams\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface InputResponseRequestParams {
  _meta: RequestMetaObject;
  inputResponses?: InputResponses;
  requestState?: string;
}</code></pre><p>任何请求都使用普通的参数。</p><details class="mcp-en"><summary>英文对照</summary><p>Common params for any request.</p></details><p>_meta: RequestMetaObject</p><p>inputResponses?: InputResponses</p><p>requestState?: string</p><h3 id="jsonarray" tabindex="-1"><code>JSONArray</code> <a class="header-anchor" href="#jsonarray" aria-label="Permalink to &quot;\`JSONArray\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>JSONArray: JSONValue[]</code></pre><h3 id="jsonobject" tabindex="-1"><code>JSONObject</code> <a class="header-anchor" href="#jsonobject" aria-label="Permalink to &quot;\`JSONObject\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>JSONObject: { [key: string]: JSONValue }</code></pre><p>声明类型</p><details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details><h3 id="jsonvalue" tabindex="-1"><code>JSONValue</code> <a class="header-anchor" href="#jsonvalue" aria-label="Permalink to &quot;\`JSONValue\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>JSONValue: string | number | boolean | null | JSONObject | JSONArray</code></pre><h3 id="logginglevel" tabindex="-1"><code>LoggingLevel</code> <a class="header-anchor" href="#logginglevel" aria-label="Permalink to &quot;\`LoggingLevel\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>LoggingLevel:
  | &quot;debug&quot;
  | &quot;info&quot;
  | &quot;notice&quot;
  | &quot;warning&quot;
  | &quot;error&quot;
  | &quot;critical&quot;
  | &quot;alert&quot;
  | &quot;emergency&quot;</code></pre><p>日志信息的严重性。</p><details class="mcp-en"><summary>英文对照</summary><p>The severity of a log message.</p></details><p>这些 syslog 消息断裂图，如 RFC-5424 中指定的： <a href="https://datatracker.ietf.org/doc/html/rfc5424%5C#section-6.2.1" target="_blank" rel="noreferrer">https://datatracker.ietf.org/doc/html/rfc5424\\#section-6.2.1</a></p><details class="mcp-en"><summary>英文对照</summary><p>These map to syslog message severities, as specified in RFC-5424: https://datatracker.ietf.org/doc/html/rfc5424#section-6.2.1</p></details><p>已弃用</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details><p>已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details><h3 id="metaobject" tabindex="-1"><code>MetaObject</code> <a class="header-anchor" href="#metaobject" aria-label="Permalink to &quot;\`MetaObject\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>MetaObject: Record&lt;string, unknown&gt;</code></pre><p>代表一个 <code>_meta</code> 字段的内容，客户端和服务器使用这个字段在互动中附加额外的元数据。</p><details class="mcp-en"><summary>英文对照</summary><p>Represents the contents of a \`_meta\` field, which clients and servers use to attach additional metadata to their interactions.</p></details><p>某些关键名称由 MCP 保留给协议级元数据;执行 不得 在这些密钥上对值作出假设。 此外，具体计划定义可能保留特定目的元数据的具体名称，如这些定义所宣布的那样。</p><details class="mcp-en"><summary>英文对照</summary><p>Certain key names are reserved by MCP for protocol-level metadata; implementations MUST NOT make assumptions about values at these keys. Additionally, specific schema definitions may reserve particular names for purpose-specific metadata, as declared in those definitions.</p></details><p>有效密钥有两个部分：</p><details class="mcp-en"><summary>英文对照</summary><p>Valid keys have two segments:</p></details><p>前缀：</p><details class="mcp-en"><summary>英文对照</summary><p>Prefix:</p></details><p>可选性——如果指定， 必须 是一系列由点( <code>.</code> )分隔的标签，然后是斜线( <code>/</code> ).</p><details class="mcp-en"><summary>英文对照</summary><p>Optional — if specified, MUST be a series of labels separated by dots (\`.\`), followed by a slash (\`/\`).</p></details><p>标签 必须 从字母开始，最后以字母或数字结尾。 内字符可以是字母，数字，或连字符( <code>-</code> ).</p><details class="mcp-en"><summary>英文对照</summary><p>Labels MUST start with a letter and end with a letter or digit. Interior characters may be letters, digits, or hyphens (\`-\`).</p></details><p>执行 应该 使用反向DNS注解(如 <code>com.example/</code> 而非 <code>example.com/</code> ).</p><details class="mcp-en"><summary>英文对照</summary><p>Implementations SHOULD use reverse DNS notation (e.g., \`com.example/\` rather than \`example.com/\`).</p></details><p>任何第二标签为 <code>modelcontextprotocol</code> 或 <code>mcp</code> 的前缀都保留给 MCP 使用。 例如： <code>io.modelcontextprotocol/</code> , <code>dev.mcp/</code> , <code>org.modelcontextprotocol.api/</code> , <code>com.mcp.tools/</code> 都保留。 然而， <code>com.example.mcp/</code> 并不保留，因为第二个标签是 <code>example</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>Any prefix where the second label is \`modelcontextprotocol\` or \`mcp\` is reserved for MCP use. For example: \`io.modelcontextprotocol/\`, \`dev.mcp/\`, \`org.modelcontextprotocol.api/\`, and \`com.mcp.tools/\` are all reserved. However, \`com.example.mcp/\` is NOT reserved, as the second label is \`example\`.</p></details><p>名称：</p><details class="mcp-en"><summary>英文对照</summary><p>Name:</p></details><p>除非是空的， 必须 开头和结尾都有一个字母的字符( <code>[a-z0-9A-Z]</code> ).</p><details class="mcp-en"><summary>英文对照</summary><p>Unless empty, MUST start and end with an alphanumeric character (\`[a-z0-9A-Z]\`).</p></details><p>内置字符可以是字母，连字符( <code>-</code> )，下划线( <code>_</code> )，或点( <code>.</code> ).</p><details class="mcp-en"><summary>英文对照</summary><p>Interior characters may be alphanumeric, hyphens (\`-\`), underscores (\`_\`), or dots (\`.\`).</p></details><p>见</p><details class="mcp-en"><summary>英文对照</summary><p>See</p></details><p>一般田： <code>_meta</code> 详见。</p><details class="mcp-en"><summary>英文对照</summary><p>General fields: \`_meta\` for more details.</p></details><h3 id="notificationmetaobject" tabindex="-1"><code>NotificationMetaObject</code> <a class="header-anchor" href="#notificationmetaobject" aria-label="Permalink to &quot;\`NotificationMetaObject\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface NotificationMetaObject {
  &quot;io.modelcontextprotocol/subscriptionId&quot;?: RequestId;
  [key: string]: unknown;
}</code></pre><p>扩展 Meta Object 并添加特定通知字段。 <code>MetaObject</code> 所有关键命名规则适用。</p><details class="mcp-en"><summary>英文对照</summary><p>Extends MetaObject with additional notification-specific fields. All key naming rules from \`MetaObject\` apply.</p></details><p>见</p><details class="mcp-en"><summary>英文对照</summary><p>See</p></details><p>用于密钥命名规则和保留前缀的MetaObject。</p><details class="mcp-en"><summary>英文对照</summary><p>MetaObject for key naming rules and reserved prefixes.</p></details><p>一般田： <code>_meta</code> 详见。</p><details class="mcp-en"><summary>英文对照</summary><p>General fields: \`_meta\` for more details.</p></details><p>&quot;io.modelcontextprotocol/订阅Id&quot;?:请求Id 互联网档案馆的存檔，存档日期2013-12-21.</p><details class="mcp-en"><summary>英文对照</summary><p>&quot;io.modelcontextprotocol/subscriptionId&quot;?: RequestId</p></details><p>确定订阅流程中发送了通知。 服务器 必须 在通过订阅/ listen 流发送的每一份通知上都包含这个密钥，因此客户端可以将通知与原订阅联系起来。 关键在于未通过订阅程序发送的通知(例如飞行中请求的进度通知)，因此此处可选。</p><details class="mcp-en"><summary>英文对照</summary><p>Identifies the subscription stream a notification was delivered on. The server MUST include this key on every notification delivered via a subscriptions/listen stream, so the client can correlate the notification with the originating subscription. The key is absent on notifications not delivered via a subscription stream (e.g. progress notifications for an in-flight request), which is why it is optional here.</p></details><p>值是打开流的 <code>subscriptions/listen</code> 请求的 JSON-RPC ID.</p><details class="mcp-en"><summary>英文对照</summary><p>The value is the JSON-RPC ID of the \`subscriptions/listen\` request that opened the stream.</p></details><h3 id="notificationparams" tabindex="-1"><code>NotificationParams</code> <a class="header-anchor" href="#notificationparams" aria-label="Permalink to &quot;\`NotificationParams\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface NotificationParams {
  _meta?: NotificationMetaObject;
}</code></pre><p>任何通知的通用参数。</p><details class="mcp-en"><summary>英文对照</summary><p>Common params for any notification.</p></details><p>_meta?: NotificationMetaObject</p><h3 id="paginatedrequestparams" tabindex="-1"><code>PaginatedRequestParams</code> <a class="header-anchor" href="#paginatedrequestparams" aria-label="Permalink to &quot;\`PaginatedRequestParams\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface PaginatedRequestParams {
  _meta: RequestMetaObject;
  cursor?: string;
}</code></pre><p>常见的标注请求参数。</p><details class="mcp-en"><summary>英文对照</summary><p>Common params for paginated requests.</p></details><p>示例：带有光标的列表请求</p><details class="mcp-en"><summary>英文对照</summary><p>Example: List request with cursor</p></details><p><em>typescript</em></p><pre><code>{
  &quot;_meta&quot;: {
    &quot;io.modelcontextprotocol/protocolVersion&quot;: &quot;2026-07-28&quot;,
    &quot;io.modelcontextprotocol/clientInfo&quot;: {
      &quot;name&quot;: &quot;ExampleClient&quot;,
      &quot;version&quot;: &quot;1.0.0&quot;
    },
    &quot;io.modelcontextprotocol/clientCapabilities&quot;: {}
  },
  &quot;cursor&quot;: &quot;eyJwYWdlIjogMn0=&quot;
} </code></pre><p>_meta: RequestMetaObject</p><p>cursor?: string</p><p>代表当前 pagination 位置的不透明符号。 如果提供了，服务器应该返回从此光标后开始的结果。</p><details class="mcp-en"><summary>英文对照</summary><p>An opaque token representing the current pagination position. If provided, the server should return results starting after this cursor.</p></details><h3 id="progresstoken" tabindex="-1"><code>ProgressToken</code> <a class="header-anchor" href="#progresstoken" aria-label="Permalink to &quot;\`ProgressToken\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>ProgressToken: string | number</code></pre><p>进度符号，用于将进度通知与原始请求联系起来。</p><details class="mcp-en"><summary>英文对照</summary><p>A progress token, used to associate progress notifications with the original request.</p></details><h3 id="requestid" tabindex="-1"><code>RequestId</code> <a class="header-anchor" href="#requestid" aria-label="Permalink to &quot;\`RequestId\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>RequestId: string | number</code></pre><p>JSON-RPC 请求中唯一识别的ID.</p><details class="mcp-en"><summary>英文对照</summary><p>A uniquely identifying ID for a request in JSON-RPC.</p></details><h3 id="requestmetaobject" tabindex="-1"><code>RequestMetaObject</code> <a class="header-anchor" href="#requestmetaobject" aria-label="Permalink to &quot;\`RequestMetaObject\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface RequestMetaObject {
  progressToken?: ProgressToken;
  &quot;io.modelcontextprotocol/protocolVersion&quot;: string;
  &quot;io.modelcontextprotocol/clientInfo&quot;?: Implementation;
  &quot;io.modelcontextprotocol/clientCapabilities&quot;: ClientCapabilities;
  &quot;io.modelcontextprotocol/logLevel&quot;?: LoggingLevel;
  [key: string]: unknown;
}</code></pre><p>以额外的特定请求字段扩展 MetaObject。 <code>MetaObject</code> 所有关键命名规则适用。</p><details class="mcp-en"><summary>英文对照</summary><p>Extends MetaObject with additional request-specific fields. All key naming rules from \`MetaObject\` apply.</p></details><p>见</p><details class="mcp-en"><summary>英文对照</summary><p>See</p></details><p>用于密钥命名规则和保留前缀的MetaObject。</p><details class="mcp-en"><summary>英文对照</summary><p>MetaObject for key naming rules and reserved prefixes.</p></details><p>一般田： <code>_meta</code> 详见。</p><details class="mcp-en"><summary>英文对照</summary><p>General fields: \`_meta\` for more details.</p></details><p>progressToken?: ProgressToken</p><p>如果具体指明，调用者将要求就这一请求发出频段外进度通知(如通知/进展)。 此参数的值是一个不透明的符号，将附在任何后续通知上。 接收人没有义务提供这些通知。</p><details class="mcp-en"><summary>英文对照</summary><p>If specified, the caller is requesting out-of-band progress notifications for this request (as represented by notifications/progress). The value of this parameter is an opaque token that will be attached to any subsequent notifications. The receiver is not obligated to provide these notifications.</p></details><p>&quot;io.modelcontextprotocol/protocolVersion&quot;:字符串：</p><details class="mcp-en"><summary>英文对照</summary><p>&quot;io.modelcontextprotocol/protocolVersion&quot;: string</p></details><p>MCP 正在使用协议版本来进行此请求。 Required.</p><details class="mcp-en"><summary>英文对照</summary><p>The MCP Protocol Version being used for this request. Required.</p></details><p>对于HTTP传输，此值 必须 与 <code>MCP-Protocol-Version</code> 头匹配;否则服务器 必须 返回一个 <code>400 Bad Request</code> . 如果服务器不支持请求的版本，则它 必须 返回一个不支持的PreatyVersionError.</p><details class="mcp-en"><summary>英文对照</summary><p>For the HTTP transport, this value MUST match the \`MCP-Protocol-Version\` header; otherwise the server MUST return a \`400 Bad Request\`. If the server does not support the requested version, it MUST return an UnsupportedProtocolVersionError.</p></details><p>&quot;io.modelcontextprotocol/客户信息&quot;?:执行</p><details class="mcp-en"><summary>英文对照</summary><p>&quot;io.modelcontextprotocol/clientInfo&quot;?: Implementation</p></details><p>确定请求的客户端软件。 客户端 应该 在每次请求中都包含此字段，除非具体配置不这样做。</p><details class="mcp-en"><summary>英文对照</summary><p>Identifies the client software making the request. Clients SHOULD include this field on every request unless specifically configured not to do so.</p></details><p>执行计划要求 <code>name</code> 和 <code>version</code> ;其他字段是可选的。</p><details class="mcp-en"><summary>英文对照</summary><p>The Implementation schema requires \`name\` and \`version\`; other fields are optional.</p></details><p>值由客户端自行报告，不通过协议进行验证。 用于显示、记录和调试。 服务器 不应 用它来改变他们的行为， 不应 依靠它来做出安全决定。</p><details class="mcp-en"><summary>英文对照</summary><p>The value is self-reported by the client and is not verified by the protocol. It is intended for display, logging, and debugging. Servers SHOULD NOT use it to change their behavior, and SHOULD NOT rely on it for security decisions.</p></details><p>&quot;io.modelcontextprotocol/客户能力&quot;:客户能力</p><details class="mcp-en"><summary>英文对照</summary><p>&quot;io.modelcontextprotocol/clientCapabilities&quot;: ClientCapabilities</p></details><p>客户端的能力用于这个具体请求。 Required.</p><details class="mcp-en"><summary>英文对照</summary><p>The client&#39;s capabilities for this specific request. Required.</p></details><p>能力被宣布为每个请求而不是初始化时一次;空对象意味着客户端支持不选择能力。 服务器 不得 从先前的请求推断出能力。</p><details class="mcp-en"><summary>英文对照</summary><p>Capabilities are declared per-request rather than once at initialization; an empty object means the client supports no optional capabilities. Servers MUST NOT infer capabilities from prior requests.</p></details><p>&quot;io.modelcontextprotocol/log Level&quot;?:日志级别(英语：Logging Level) 互联网档案馆的存檔，存档日期2013-09-02.</p><details class="mcp-en"><summary>英文对照</summary><p>&quot;io.modelcontextprotocol/logLevel&quot;?: LoggingLevel</p></details><p>此请求的预期日志级别。 Optional.</p><details class="mcp-en"><summary>英文对照</summary><p>The desired log level for this request. Optional.</p></details><p>如果缺席，服务器 不得 会为此项请求发送任何通知/消息通知。 客户端选择通过明确设置关卡来登录消息。 替换前作 <code>logging/setLevel</code> RPC.</p><details class="mcp-en"><summary>英文对照</summary><p>If absent, the server MUST NOT send any notifications/message notifications for this request. The client opts in to log messages by explicitly setting a level. Replaces the former \`logging/setLevel\` RPC.</p></details><p>已弃用</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details><p>已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details><h3 id="requestparams" tabindex="-1"><code>RequestParams</code> <a class="header-anchor" href="#requestparams" aria-label="Permalink to &quot;\`RequestParams\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface RequestParams {
  _meta: RequestMetaObject;
}</code></pre><p>任何请求都使用普通的参数。</p><details class="mcp-en"><summary>英文对照</summary><p>Common params for any request.</p></details><p>_meta: RequestMetaObject</p><h3 id="result" tabindex="-1"><code>Result</code> <a class="header-anchor" href="#result" aria-label="Permalink to &quot;\`Result\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface Result {
  _meta?: ResultMetaObject;
  resultType: string;
  [key: string]: unknown;
}</code></pre><p>共同成果领域。</p><details class="mcp-en"><summary>英文对照</summary><p>Common result fields.</p></details><p>_meta?: ResultMetaObject</p><p>resultType: string</p><p>表示结果的类型，使客户端能够确定如何解析结果对象。</p><details class="mcp-en"><summary>英文对照</summary><p>Indicates the type of the result, which allows the client to determine how to parse the result object.</p></details><p>执行本协议版本的服务器 必须 包括此字段。 对于向后兼容，当客户端收到服务器执行更早协议版本的结果(不包括 <code>resultType</code> )时，客户端 必须 将缺字段作为 <code>&quot;complete&quot;</code> 处理。</p><details class="mcp-en"><summary>英文对照</summary><p>Servers implementing this protocol version MUST include this field. For backward compatibility, when a client receives a result from a server implementing an earlier protocol version (which does not include \`resultType\`), the client MUST treat the absent field as \`&quot;complete&quot;\`.</p></details><h3 id="resultmetaobject" tabindex="-1"><code>ResultMetaObject</code> <a class="header-anchor" href="#resultmetaobject" aria-label="Permalink to &quot;\`ResultMetaObject\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ResultMetaObject {
  &quot;io.modelcontextprotocol/serverInfo&quot;?: Implementation;
  [key: string]: unknown;
}</code></pre><p>扩展 Meta Object 并添加特定结果字段。 <code>MetaObject</code> 所有关键命名规则适用。</p><details class="mcp-en"><summary>英文对照</summary><p>Extends MetaObject with additional result-specific fields. All key naming rules from \`MetaObject\` apply.</p></details><p>见</p><details class="mcp-en"><summary>英文对照</summary><p>See</p></details><p>用于密钥命名规则和保留前缀的MetaObject。</p><details class="mcp-en"><summary>英文对照</summary><p>MetaObject for key naming rules and reserved prefixes.</p></details><p>一般田： <code>_meta</code> 详见。</p><details class="mcp-en"><summary>英文对照</summary><p>General fields: \`_meta\` for more details.</p></details><p>&quot;io.modelcontextprotocol/serverInfo&quot;?:执行</p><details class="mcp-en"><summary>英文对照</summary><p>&quot;io.modelcontextprotocol/serverInfo&quot;?: Implementation</p></details><p>识别生成响应的服务器软件。 服务器 应该 在每个响应上都包含此字段，除非具体配置不这样做。</p><details class="mcp-en"><summary>英文对照</summary><p>Identifies the server software producing the response. Servers SHOULD include this field on every response unless specifically configured not to do so.</p></details><p>执行计划要求 <code>name</code> 和 <code>version</code> ;其他字段是可选的。</p><details class="mcp-en"><summary>英文对照</summary><p>The Implementation schema requires \`name\` and \`version\`; other fields are optional.</p></details><p>该值由服务器自行报告，而协议未对此进行校验。 用于显示、记录和调试。 客户 不应 用它来改变他们的行为， 不应 依靠它来做出安全决定。</p><details class="mcp-en"><summary>英文对照</summary><p>The value is self-reported by the server and is not verified by the protocol. It is intended for display, logging, and debugging. Clients SHOULD NOT use it to change their behavior, and SHOULD NOT rely on it for security decisions.</p></details><h3 id="resulttype" tabindex="-1"><code>ResultType</code> <a class="header-anchor" href="#resulttype" aria-label="Permalink to &quot;\`ResultType\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>ResultType: &quot;complete&quot; | &quot;input_required&quot; | string</code></pre><p>指示结果对象的类型，允许客户端确定如何解析响应。</p><details class="mcp-en"><summary>英文对照</summary><p>Indicates the type of a Result object, allowing the client to determine how to parse the response.</p></details><p>完成 - 请求成功完成，结果包含最终内容。输入_需要 - 请求需要额外的输入，结果包含一个输入需要的Result对象，指令客户端在重新尝试原始请求之前提供额外输入。</p><details class="mcp-en"><summary>英文对照</summary><p>complete - the request completed successfully and the result contains the final content. input_required - the request requires additional input and the result contains an InputRequiredResult object with instructions for the client to provide additional input before retrying the original request.</p></details><h3 id="role" tabindex="-1"><code>Role</code> <a class="header-anchor" href="#role" aria-label="Permalink to &quot;\`Role\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>Role: &quot;user&quot; | &quot;assistant&quot;</code></pre><p>谈话中消息和数据的发送者或收件人。</p><details class="mcp-en"><summary>英文对照</summary><p>The sender or recipient of messages and data in a conversation.</p></details><h2 id="错误" tabindex="-1">错误 <a class="header-anchor" href="#错误" aria-label="Permalink to &quot;错误&quot;">​</a></h2><h3 id="error" tabindex="-1"><code>Error</code> <a class="header-anchor" href="#error" aria-label="Permalink to &quot;\`Error\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface Error {
  code: number;
  message: string;
  data?: unknown;
}</code></pre><p>code: number</p><p>发生错误类型。</p><details class="mcp-en"><summary>英文对照</summary><p>The error type that occurred.</p></details><p>message: string</p><p>错误的简短描述。 消息 应该 仅限简洁单句。</p><details class="mcp-en"><summary>英文对照</summary><p>A short description of the error. The message SHOULD be limited to a concise single sentence.</p></details><p>数据 ?: 未知</p><details class="mcp-en"><summary>英文对照</summary><p>data?: unknown</p></details><p>有关错误的更多信息。 此成员的值由发送者定义(如详细错误信息，巢错等).</p><details class="mcp-en"><summary>英文对照</summary><p>Additional information about the error. The value of this member is defined by the sender (e.g. detailed error information, nested errors etc.).</p></details><h3 id="header-mismatch" tabindex="-1"><code>HEADER_MISMATCH</code> <a class="header-anchor" href="#header-mismatch" aria-label="Permalink to &quot;\`HEADER_MISMATCH\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>HEADER_MISMATCH: -32020</code></pre><p>当请求中的HTTP头与请求中的相应值不符，或者需要的头缺失或形状不齐全时，错误代码返回。</p><details class="mcp-en"><summary>英文对照</summary><p>Error code returned when the HTTP headers of a request do not match the corresponding values in the request body, or required headers are missing or malformed.</p></details><h3 id="headermismatcherror" tabindex="-1"><code>HeaderMismatchError</code> <a class="header-anchor" href="#headermismatcherror" aria-label="Permalink to &quot;\`HeaderMismatchError\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface HeaderMismatchError {
  jsonrpc: &quot;2.0&quot;;
  id?: RequestId;
  error: Error &amp; { code: -32020 };
}</code></pre><p>当服务器拒绝请求时返回，因为HTTP头中的值与请求中的相应值不符，或者因为需要的头缺失或变形。 对于HTTP，响应状态代码 必须 为 <code>400 Bad Request</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>Returned when a server rejects a request because the values in the HTTP headers do not match the corresponding values in the request body, or because required headers are missing or malformed. For HTTP, the response status code MUST be \`400 Bad Request\`.</p></details><p>示例：标题不匹配</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Header mismatch</p></details><p><em>typescript</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;error&quot;: {
    &quot;code&quot;: -32020,
    &quot;message&quot;: &quot;Header mismatch: Mcp-Name header value &#39;foo&#39; does not match body value &#39;bar&#39;&quot;
  }
} </code></pre><p>jsonrpc:&quot;2.0&quot; (中文(简体) ).</p><details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: &quot;2.0&quot;</p></details><p>id?: RequestId</p><p>错误：错误&amp; {代码：-32020}</p><details class="mcp-en"><summary>英文对照</summary><p>error: Error &amp; { code: -32020 }</p></details><h3 id="internalerror" tabindex="-1"><code>InternalError</code> <a class="header-anchor" href="#internalerror" aria-label="Permalink to &quot;\`InternalError\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface InternalError {
  message: string;
  data?: unknown;
  code: -32603;
}</code></pre><p>A JSON-RPC 错误，表明接收器发生了内部错误。 当接收器遇到无法满足请求的意外条件时，此错误会被返回。</p><details class="mcp-en"><summary>英文对照</summary><p>A JSON-RPC error indicating that an internal error occurred on the receiver. This error is returned when the receiver encounters an unexpected condition that prevents it from fulfilling the request.</p></details><p>见</p><details class="mcp-en"><summary>英文对照</summary><p>See</p></details><p>JSON-RPC 2.0 错误对象</p><details class="mcp-en"><summary>英文对照</summary><p>JSON-RPC 2.0 Error Object</p></details><p>示例：意外错误</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Unexpected error</p></details><p><em>typescript</em></p><pre><code>{
  &quot;code&quot;: -32603,
  &quot;message&quot;: &quot;Internal error&quot;
} </code></pre><p>message: string</p><p>错误的简短描述。 消息 应该 仅限简洁单句。</p><details class="mcp-en"><summary>英文对照</summary><p>A short description of the error. The message SHOULD be limited to a concise single sentence.</p></details><p>数据 ?: 未知</p><details class="mcp-en"><summary>英文对照</summary><p>data?: unknown</p></details><p>有关错误的更多信息。 此成员的值由发送者定义(如详细错误信息，巢错等).</p><details class="mcp-en"><summary>英文对照</summary><p>Additional information about the error. The value of this member is defined by the sender (e.g. detailed error information, nested errors etc.).</p></details><p>代码：-32603</p><details class="mcp-en"><summary>英文对照</summary><p>code: -32603</p></details><p>发生错误类型。</p><details class="mcp-en"><summary>英文对照</summary><p>The error type that occurred.</p></details><h3 id="invalidparamserror" tabindex="-1"><code>InvalidParamsError</code> <a class="header-anchor" href="#invalidparamserror" aria-label="Permalink to &quot;\`InvalidParamsError\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface InvalidParamsError {
  message: string;
  data?: unknown;
  code: -32602;
}</code></pre><p>A JSON-RPC 错误，表示方法参数无效或结构不合理。</p><details class="mcp-en"><summary>英文对照</summary><p>A JSON-RPC error indicating that the method parameters are invalid or malformed.</p></details><p>MCP 中，当请求参数失败验证时，此错误会在各种上下文中返回：</p><details class="mcp-en"><summary>英文对照</summary><p>In MCP, this error is returned in various contexts when request parameters fail validation:</p></details><p>工具：未知的工具名称，或不能满足 <code>CallToolRequest</code> 计划的请求。 无效的工具参数被报告为工具执行错误， <code>isError</code> 设置为 true</p><details class="mcp-en"><summary>英文对照</summary><p>Tools: Unknown tool name, or a request that does not satisfy the \`CallToolRequest\` schema. Invalid tool arguments are instead reported as tool execution errors, with \`isError\` set to true</p></details><p>提示：未知的提示名称或缺少所需的参数</p><details class="mcp-en"><summary>英文对照</summary><p>Prompts: Unknown prompt name or missing required arguments</p></details><p>插座：无效或过期的光标值</p><details class="mcp-en"><summary>英文对照</summary><p>Pagination: Invalid or expired cursor values</p></details><p>日志( 已过期): 无效的日志级别</p><details class="mcp-en"><summary>英文对照</summary><p>Logging (deprecated): Invalid log level</p></details><p>抽样(已过期):缺少工具结果或工具结果与其他内容混合</p><details class="mcp-en"><summary>英文对照</summary><p>Sampling (deprecated): Missing tool result or tool results mixed with other content</p></details><p>见</p><details class="mcp-en"><summary>英文对照</summary><p>See</p></details><p>JSON-RPC 2.0 错误对象</p><details class="mcp-en"><summary>英文对照</summary><p>JSON-RPC 2.0 Error Object</p></details><p>示例：未知工具</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Unknown tool</p></details><p><em>typescript</em></p><pre><code>{
  &quot;code&quot;: -32602,
  &quot;message&quot;: &quot;Unknown tool: invalid_tool_name&quot;
} </code></pre><p>示例：工具调用不当</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Malformed tool call</p></details><p><em>typescript</em></p><pre><code>{
  &quot;code&quot;: -32602,
  &quot;message&quot;: &quot;Invalid params for tools/call: &#39;arguments&#39; must be an object&quot;
} </code></pre><p>示例：未知的提示</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Unknown prompt</p></details><p><em>typescript</em></p><pre><code>{
  &quot;code&quot;: -32602,
  &quot;message&quot;: &quot;Unknown prompt: invalid_prompt_name&quot;
} </code></pre><p>示例：无效的光标</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Invalid cursor</p></details><p><em>typescript</em></p><pre><code>{
  &quot;code&quot;: -32602,
  &quot;message&quot;: &quot;Invalid cursor&quot;
} </code></pre><p>message: string</p><p>错误的简短描述。 消息 应该 仅限简洁单句。</p><details class="mcp-en"><summary>英文对照</summary><p>A short description of the error. The message SHOULD be limited to a concise single sentence.</p></details><p>数据 ?: 未知</p><details class="mcp-en"><summary>英文对照</summary><p>data?: unknown</p></details><p>有关错误的更多信息。 此成员的值由发送者定义(如详细错误信息，巢错等).</p><details class="mcp-en"><summary>英文对照</summary><p>Additional information about the error. The value of this member is defined by the sender (e.g. detailed error information, nested errors etc.).</p></details><p>代码：-32602</p><details class="mcp-en"><summary>英文对照</summary><p>code: -32602</p></details><p>发生错误类型。</p><details class="mcp-en"><summary>英文对照</summary><p>The error type that occurred.</p></details><h3 id="invalidrequesterror" tabindex="-1"><code>InvalidRequestError</code> <a class="header-anchor" href="#invalidrequesterror" aria-label="Permalink to &quot;\`InvalidRequestError\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface InvalidRequestError {
  message: string;
  data?: unknown;
  code: -32600;
}</code></pre><p>A JSON-RPC 错误表示请求不是有效的请求对象。 当消息结构不符合 JSON-RPC 2.0 对请求的规范要求(例如，缺少像 <code>jsonrpc</code> 或 <code>method</code> 这样的所需字段，或者在这些字段使用无效类型)时，此错误会被返回。</p><details class="mcp-en"><summary>英文对照</summary><p>A JSON-RPC error indicating that the request is not a valid request object. This error is returned when the message structure does not conform to the JSON-RPC 2.0 specification requirements for a request (e.g., missing required fields like \`jsonrpc\` or \`method\`, or using invalid types for these fields).</p></details><p>见</p><details class="mcp-en"><summary>英文对照</summary><p>See</p></details><p>JSON-RPC 2.0 错误对象</p><details class="mcp-en"><summary>英文对照</summary><p>JSON-RPC 2.0 Error Object</p></details><p>示例：缺少方法</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Missing method</p></details><p><em>typescript</em></p><pre><code>{
  &quot;code&quot;: -32600,
  &quot;message&quot;: &quot;Invalid Request: missing required field: method&quot;
} </code></pre><p>message: string</p><p>错误的简短描述。 消息 应该 仅限简洁单句。</p><details class="mcp-en"><summary>英文对照</summary><p>A short description of the error. The message SHOULD be limited to a concise single sentence.</p></details><p>数据 ?: 未知</p><details class="mcp-en"><summary>英文对照</summary><p>data?: unknown</p></details><p>有关错误的更多信息。 此成员的值由发送者定义(如详细错误信息，巢错等).</p><details class="mcp-en"><summary>英文对照</summary><p>Additional information about the error. The value of this member is defined by the sender (e.g. detailed error information, nested errors etc.).</p></details><p>代码：-32600</p><details class="mcp-en"><summary>英文对照</summary><p>code: -32600</p></details><p>发生错误类型。</p><details class="mcp-en"><summary>英文对照</summary><p>The error type that occurred.</p></details><h3 id="methodnotfounderror" tabindex="-1"><code>MethodNotFoundError</code> <a class="header-anchor" href="#methodnotfounderror" aria-label="Permalink to &quot;\`MethodNotFoundError\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface MethodNotFoundError {
  message: string;
  data?: unknown;
  code: -32601;
}</code></pre><p>A JSON-RPC 错误，表示所请求的方法不存在或不存在。</p><details class="mcp-en"><summary>英文对照</summary><p>A JSON-RPC error indicating that the requested method does not exist or is not available.</p></details><p>在 MCP 中，当客户端引用服务器不执行的方法时，服务器返回这个错误——或者说是一种真正未知的方法，或者在服务器能力后面加一个门，服务器没有广告(例如，在 <code>prompts</code> 能力没有广告时，调用 <code>prompts/list</code> ).</p><details class="mcp-en"><summary>英文对照</summary><p>In MCP, a server returns this error when a client invokes a method the server does not implement — either a genuinely unknown method, or one gated behind a server capability the server did not advertise (e.g., calling \`prompts/list\` when the \`prompts\` capability was not advertised).</p></details><p>需要客户端能力的请求，客户端没有声明，而是由&quot;缺失必备 CapaliableError&quot;( <code>-32021</code> )表示。</p><details class="mcp-en"><summary>英文对照</summary><p>A request that requires a client capability the client did not declare is signalled instead by MissingRequiredClientCapabilityError (\`-32021\`).</p></details><p>见</p><details class="mcp-en"><summary>英文对照</summary><p>See</p></details><p>JSON-RPC 2.0 错误对象</p><details class="mcp-en"><summary>英文对照</summary><p>JSON-RPC 2.0 Error Object</p></details><p>示例：不支持提示</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Prompts not supported</p></details><p><em>typescript</em></p><pre><code>{
  &quot;code&quot;: -32601,
  &quot;message&quot;: &quot;Prompts not supported&quot;,
  &quot;data&quot;: {
    &quot;reason&quot;: &quot;Server does not support the prompts capability&quot;
  }
} </code></pre><p>message: string</p><p>错误的简短描述。 消息 应该 仅限简洁单句。</p><details class="mcp-en"><summary>英文对照</summary><p>A short description of the error. The message SHOULD be limited to a concise single sentence.</p></details><p>数据 ?: 未知</p><details class="mcp-en"><summary>英文对照</summary><p>data?: unknown</p></details><p>有关错误的更多信息。 此成员的值由发送者定义(如详细错误信息，巢错等).</p><details class="mcp-en"><summary>英文对照</summary><p>Additional information about the error. The value of this member is defined by the sender (e.g. detailed error information, nested errors etc.).</p></details><p>代码：-32601</p><details class="mcp-en"><summary>英文对照</summary><p>code: -32601</p></details><p>发生错误类型。</p><details class="mcp-en"><summary>英文对照</summary><p>The error type that occurred.</p></details><h3 id="missing-required-client-capability" tabindex="-1"><code>MISSING_REQUIRED_CLIENT_CAPABILITY</code> <a class="header-anchor" href="#missing-required-client-capability" aria-label="Permalink to &quot;\`MISSING_REQUIRED_CLIENT_CAPABILITY\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>MISSING_REQUIRED_CLIENT_CAPABILITY: -32021</code></pre><p>当服务器需要客户端能力而请求中未声明时，错误代码返回 <code>clientCapabilities</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>Error code returned when a server requires a client capability that was not declared in the request&#39;s \`clientCapabilities\`.</p></details><h3 id="missingrequiredclientcapabilityerror" tabindex="-1"><code>MissingRequiredClientCapabilityError</code> <a class="header-anchor" href="#missingrequiredclientcapabilityerror" aria-label="Permalink to &quot;\`MissingRequiredClientCapabilityError\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface MissingRequiredClientCapabilityError {
  jsonrpc: &quot;2.0&quot;;
  id?: RequestId;
  error: Error &amp; {
    code: -32021;
    data: { requiredCapabilities: ClientCapabilities };
  };
}</code></pre><p>当处理请求需要能力时返回，客户端没有在 <code>clientCapabilities</code> 中声明。 对于HTTP，响应状态代码 必须 为 <code>400 Bad Request</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>Returned when processing a request requires a capability the client did not declare in \`clientCapabilities\`. For HTTP, the response status code MUST be \`400 Bad Request\`.</p></details><p>实例：缺乏引领能力</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Missing elicitation capability</p></details><p><em>typescript</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;error&quot;: {
    &quot;code&quot;: -32021,
    &quot;message&quot;: &quot;Server requires the elicitation capability for this request&quot;,
    &quot;data&quot;: {
      &quot;requiredCapabilities&quot;: {
        &quot;elicitation&quot;: {}
      }
    }
  }
} </code></pre><p>jsonrpc:&quot;2.0&quot; (中文(简体) ).</p><details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: &quot;2.0&quot;</p></details><p>id?: RequestId</p><p>错误：错误&amp; {代码：-32021; 数据：{ 需要的能力：客户能力}};}</p><details class="mcp-en"><summary>英文对照</summary><p>error: Error &amp; { code: -32021; data: { requiredCapabilities: ClientCapabilities }; }</p></details><h3 id="parseerror" tabindex="-1"><code>ParseError</code> <a class="header-anchor" href="#parseerror" aria-label="Permalink to &quot;\`ParseError\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ParseError {
  message: string;
  data?: unknown;
  code: -32700;
}</code></pre><p>A JSON-RPC 错误，表示服务器收到了无效的JSON. 当服务器无法解析消息的 JSON 文本时，返回此错误。</p><details class="mcp-en"><summary>英文对照</summary><p>A JSON-RPC error indicating that invalid JSON was received by the server. This error is returned when the server cannot parse the JSON text of a message.</p></details><p>见</p><details class="mcp-en"><summary>英文对照</summary><p>See</p></details><p>JSON-RPC 2.0 错误对象</p><details class="mcp-en"><summary>英文对照</summary><p>JSON-RPC 2.0 Error Object</p></details><p>示例：无效的 JSON</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Invalid JSON</p></details><p><em>typescript</em></p><pre><code>{
  &quot;code&quot;: -32700,
  &quot;message&quot;: &quot;Parse error: Invalid JSON&quot;
} </code></pre><p>message: string</p><p>错误的简短描述。 消息 应该 仅限简洁单句。</p><details class="mcp-en"><summary>英文对照</summary><p>A short description of the error. The message SHOULD be limited to a concise single sentence.</p></details><p>数据 ?: 未知</p><details class="mcp-en"><summary>英文对照</summary><p>data?: unknown</p></details><p>有关错误的更多信息。 此成员的值由发送者定义(如详细错误信息，巢错等).</p><details class="mcp-en"><summary>英文对照</summary><p>Additional information about the error. The value of this member is defined by the sender (e.g. detailed error information, nested errors etc.).</p></details><p>代码：-32700</p><details class="mcp-en"><summary>英文对照</summary><p>code: -32700</p></details><p>发生错误类型。</p><details class="mcp-en"><summary>英文对照</summary><p>The error type that occurred.</p></details><h3 id="unsupported-protocol-version" tabindex="-1"><code>UNSUPPORTED_PROTOCOL_VERSION</code> <a class="header-anchor" href="#unsupported-protocol-version" aria-label="Permalink to &quot;\`UNSUPPORTED_PROTOCOL_VERSION\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>UNSUPPORTED_PROTOCOL_VERSION: -32022</code></pre><p>当请求的协议版本不被服务器支持时，错误代码返回。</p><details class="mcp-en"><summary>英文对照</summary><p>Error code returned when the request&#39;s protocol version is not supported by the server.</p></details><h3 id="unsupportedprotocolversionerror" tabindex="-1"><code>UnsupportedProtocolVersionError</code> <a class="header-anchor" href="#unsupportedprotocolversionerror" aria-label="Permalink to &quot;\`UnsupportedProtocolVersionError\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface UnsupportedProtocolVersionError {
  jsonrpc: &quot;2.0&quot;;
  id?: RequestId;
  error: Error &amp; {
    code: -32022;
    data: { supported: string[]; requested: string };
  };
}</code></pre><p>当请求的协议版本对服务器未知或不支持时返回(例如，服务器选择不执行的已知实验版本或草稿版本). 对于HTTP，响应状态代码 必须 为 <code>400 Bad Request</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>Returned when the request&#39;s protocol version is unknown to the server or unsupported (e.g., a known experimental or draft version the server has chosen not to implement). For HTTP, the response status code MUST be \`400 Bad Request\`.</p></details><p>示例：不支持的协议版本</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Unsupported protocol version</p></details><p><em>typescript</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;error&quot;: {
    &quot;code&quot;: -32022,
    &quot;message&quot;: &quot;Unsupported protocol version&quot;,
    &quot;data&quot;: {
      &quot;supported&quot;: [
        &quot;2026-07-28&quot;,
        &quot;2025-11-25&quot;
      ],
      &quot;requested&quot;: &quot;1900-01-01&quot;
    }
  }
} </code></pre><p>jsonrpc:&quot;2.0&quot; (中文(简体) ).</p><details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: &quot;2.0&quot;</p></details><p>id?: RequestId</p><p>错误：错误和{代码：-32022;数据：{支持：字符串[];请求：字符串};}</p><details class="mcp-en"><summary>英文对照</summary><p>error: Error &amp; { code: -32022; data: { supported: string[]; requested: string }; }</p></details><h2 id="内容" tabindex="-1">内容 <a class="header-anchor" href="#内容" aria-label="Permalink to &quot;内容&quot;">​</a></h2><h3 id="audiocontent" tabindex="-1"><code>AudioContent</code> <a class="header-anchor" href="#audiocontent" aria-label="Permalink to &quot;\`AudioContent\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface AudioContent {
  type: &quot;audio&quot;;
  data: string;
  mimeType: string;
  annotations?: Annotations;
  _meta?: MetaObject;
}</code></pre><p>音频提供或从LLM。</p><details class="mcp-en"><summary>英文对照</summary><p>Audio provided to or from an LLM.</p></details><p>示例： <code>audio/wav</code> 内容</p><details class="mcp-en"><summary>英文对照</summary><p>Example: \`audio/wav\` content</p></details><p><em>typescript</em></p><pre><code>{
  &quot;type&quot;: &quot;audio&quot;,
  &quot;data&quot;: &quot;UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=&quot;,
  &quot;mimeType&quot;: &quot;audio/wav&quot;
} </code></pre><p>类型：“ 音频 ”</p><details class="mcp-en"><summary>英文对照</summary><p>type: &quot;audio&quot;</p></details><p>data: string</p><p>基础64-编码音频数据。</p><details class="mcp-en"><summary>英文对照</summary><p>The base64-encoded audio data.</p></details><p>mimeType: string</p><p>音频的MIME类型。 不同的提供商可能支持不同的音频类型。</p><details class="mcp-en"><summary>英文对照</summary><p>The MIME type of the audio. Different providers may support different audio types.</p></details><p>annotations?: Annotations</p><p>客户端的可选说明。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional annotations for the client.</p></details><p>_meta?: MetaObject</p><h3 id="blobresourcecontents" tabindex="-1"><code>BlobResourceContents</code> <a class="header-anchor" href="#blobresourcecontents" aria-label="Permalink to &quot;\`BlobResourceContents\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface BlobResourceContents {
  uri: string;
  mimeType?: string;
  _meta?: MetaObject;
  blob: string;
}</code></pre><p>示例：图像文件内容</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Image file contents</p></details><p><em>typescript</em></p><pre><code>{
  &quot;uri&quot;: &quot;file:///example.png&quot;,
  &quot;mimeType&quot;: &quot;image/png&quot;,
  &quot;blob&quot;: &quot;iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==&quot;
} </code></pre><p>uri: string</p><p>此资源的URI.</p><details class="mcp-en"><summary>英文对照</summary><p>The URI of this resource.</p></details><p>mimeType?: string</p><p>如果知道，此资源的 MIME 类型。</p><details class="mcp-en"><summary>英文对照</summary><p>The MIME type of this resource, if known.</p></details><p>_meta?: MetaObject</p><p>blob: string</p><p>一个代表项目二进制数据的基数64-编码字符串。</p><details class="mcp-en"><summary>英文对照</summary><p>A base64-encoded string representing the binary data of the item.</p></details><h3 id="contentblock" tabindex="-1"><code>ContentBlock</code> <a class="header-anchor" href="#contentblock" aria-label="Permalink to &quot;\`ContentBlock\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>ContentBlock:
  | TextContent
  | ImageContent
  | AudioContent
  | ResourceLink
  | EmbeddedResource</code></pre><h3 id="embeddedresource" tabindex="-1"><code>EmbeddedResource</code> <a class="header-anchor" href="#embeddedresource" aria-label="Permalink to &quot;\`EmbeddedResource\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface EmbeddedResource {
  type: &quot;resource&quot;;
  resource: TextResourceContents | BlobResourceContents;
  annotations?: Annotations;
  _meta?: MetaObject;
}</code></pre><p>资源的内容，嵌入到一个即时或工具调用结果中。</p><details class="mcp-en"><summary>英文对照</summary><p>The contents of a resource, embedded into a prompt or tool call result.</p></details><p>如何最好地为LLM和/或用户提供嵌入式资源，这取决于客户端。</p><details class="mcp-en"><summary>英文对照</summary><p>It is up to the client how best to render embedded resources for the benefit of the LLM and/or the user.</p></details><p>示例：带有说明的文件资源</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Embedded file resource with annotations</p></details><p><em>typescript</em></p><pre><code>{
  &quot;type&quot;: &quot;resource&quot;,
  &quot;resource&quot;: {
    &quot;uri&quot;: &quot;file:///project/src/main.rs&quot;,
    &quot;mimeType&quot;: &quot;text/x-rust&quot;,
    &quot;text&quot;: &quot;fn main() {\\n    println!(\\&quot;Hello world!\\&quot;);\\n}&quot;
  },
  &quot;annotations&quot;: {
    &quot;audience&quot;: [&quot;user&quot;, &quot;assistant&quot;],
    &quot;priority&quot;: 0.7,
    &quot;lastModified&quot;: &quot;2025-05-03T14:30:00Z&quot;
  }
} </code></pre><p>类型：“ 资源”</p><details class="mcp-en"><summary>英文对照</summary><p>type: &quot;resource&quot;</p></details><p>资源：文本资源 QQ Blob资源资源</p><details class="mcp-en"><summary>英文对照</summary><p>resource: TextResourceContents | BlobResourceContents</p></details><p>annotations?: Annotations</p><p>客户端的可选说明。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional annotations for the client.</p></details><p>_meta?: MetaObject</p><h3 id="imagecontent" tabindex="-1"><code>ImageContent</code> <a class="header-anchor" href="#imagecontent" aria-label="Permalink to &quot;\`ImageContent\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ImageContent {
  type: &quot;image&quot;;
  data: string;
  mimeType: string;
  annotations?: Annotations;
  _meta?: MetaObject;
}</code></pre><p>向LLM提供图像或从中提供图像。</p><details class="mcp-en"><summary>英文对照</summary><p>An image provided to or from an LLM.</p></details><p>示例： <code>image/png</code> 内容，附有说明</p><details class="mcp-en"><summary>英文对照</summary><p>Example: \`image/png\` content with annotations</p></details><p><em>typescript</em></p><pre><code>{
  &quot;type&quot;: &quot;image&quot;,
  &quot;data&quot;: &quot;iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==&quot;,
  &quot;mimeType&quot;: &quot;image/png&quot;,
  &quot;annotations&quot;: {
    &quot;audience&quot;: [&quot;user&quot;],
    &quot;priority&quot;: 0.9
  }
} </code></pre><p>类型：“ 图像 ”</p><details class="mcp-en"><summary>英文对照</summary><p>type: &quot;image&quot;</p></details><p>data: string</p><p>基础64-编码图像数据。</p><details class="mcp-en"><summary>英文对照</summary><p>The base64-encoded image data.</p></details><p>mimeType: string</p><p>图像的MIME类型。 不同的提供者可能支持不同的图像类型。</p><details class="mcp-en"><summary>英文对照</summary><p>The MIME type of the image. Different providers may support different image types.</p></details><p>annotations?: Annotations</p><p>客户端的可选说明。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional annotations for the client.</p></details><p>_meta?: MetaObject</p><h3 id="resourcelink" tabindex="-1"><code>ResourceLink</code> <a class="header-anchor" href="#resourcelink" aria-label="Permalink to &quot;\`ResourceLink\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ResourceLink {
  icons?: Icon[];
  name: string;
  title?: string;
  uri: string;
  description?: string;
  mimeType?: string;
  annotations?: Annotations;
  size?: number;
  _meta?: MetaObject;
  type: &quot;resource_link&quot;;
}</code></pre><p>服务器能够读取的资源，包含在即时或工具调用结果中。</p><details class="mcp-en"><summary>英文对照</summary><p>A resource that the server is capable of reading, included in a prompt or tool call result.</p></details><p>说明：无法保证工具返回的资源链接在资源/清单请求的结果中出现。</p><details class="mcp-en"><summary>英文对照</summary><p>Note: resource links returned by tools are not guaranteed to appear in the results of resources/list requests.</p></details><p>示例：文件资源链接</p><details class="mcp-en"><summary>英文对照</summary><p>Example: File resource link</p></details><p><em>typescript</em></p><pre><code>{
  &quot;type&quot;: &quot;resource_link&quot;,
  &quot;uri&quot;: &quot;file:///project/src/main.rs&quot;,
  &quot;name&quot;: &quot;main.rs&quot;,
  &quot;description&quot;: &quot;Primary application entry point&quot;,
  &quot;mimeType&quot;: &quot;text/x-rust&quot;
} </code></pre><p>icons?: Icon[]</p><p>可选的一组大小图标，客户端可以在用户界面中显示。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional set of sized icons that the client can display in a user interface.</p></details><p>支持渲染图标的客户端 必须 至少支持以下的 MIME 类型：</p><details class="mcp-en"><summary>英文对照</summary><p>Clients that support rendering icons MUST support at least the following MIME types:</p></details><p><code>image/png</code> - PNG 图像(安全，普遍兼容)</p><details class="mcp-en"><summary>英文对照</summary><p>\`image/png\` - PNG images (safe, universal compatibility)</p></details><p><code>image/jpeg</code> (和 <code>image/jpg</code> ) - JPEG 图像(安全，通用兼容)</p><details class="mcp-en"><summary>英文对照</summary><p>\`image/jpeg\` (and \`image/jpg\`) - JPEG images (safe, universal compatibility)</p></details><p>支持渲染图标的客户端 应该 也支持：</p><details class="mcp-en"><summary>英文对照</summary><p>Clients that support rendering icons SHOULD also support:</p></details><p><code>image/svg+xml</code> - SVG图像(可缩放但需要安全防范)</p><details class="mcp-en"><summary>英文对照</summary><p>\`image/svg+xml\` - SVG images (scalable but requires security precautions)</p></details><p><code>image/webp</code> - WebP 图像(现代，高效格式)</p><details class="mcp-en"><summary>英文对照</summary><p>\`image/webp\` - WebP images (modern, efficient format)</p></details><p>name: string</p><p>用于程序或逻辑用途，但用作过去规范或倒置(如果标题不在场)中的显示名称。</p><details class="mcp-en"><summary>英文对照</summary><p>Intended for programmatic or logical use, but used as a display name in past specs or fallback (if title isn&#39;t present).</p></details><p>title?: string</p><p>用于UI和最终用户背景——优化后可以人读易懂，甚至不熟悉特定域名的用户也容易理解。</p><details class="mcp-en"><summary>英文对照</summary><p>Intended for UI and end-user contexts — optimized to be human-readable and easily understood, even by those unfamiliar with domain-specific terminology.</p></details><p>如果不提供，则应当使用名称来显示(工具除外，工具 <code>annotations.title</code> 应优先于使用 <code>name</code> ，如果存在的话).</p><details class="mcp-en"><summary>英文对照</summary><p>If not provided, the name should be used for display (except for Tool, where \`annotations.title\` should be given precedence over using \`name\`, if present).</p></details><p>uri: string</p><p>此资源的URI.</p><details class="mcp-en"><summary>英文对照</summary><p>The URI of this resource.</p></details><p>description?: string</p><p>描述此资源代表什么。</p><details class="mcp-en"><summary>英文对照</summary><p>A description of what this resource represents.</p></details><p>客户端可以利用这个方法来提高LLM对现有资源的理解。 可以认为是&quot;物&quot;对模型。</p><details class="mcp-en"><summary>英文对照</summary><p>This can be used by clients to improve the LLM&#39;s understanding of available resources. It can be thought of like a &quot;hint&quot; to the model.</p></details><p>mimeType?: string</p><p>如果知道，此资源的 MIME 类型。</p><details class="mcp-en"><summary>英文对照</summary><p>The MIME type of this resource, if known.</p></details><p>annotations?: Annotations</p><p>客户端的可选说明。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional annotations for the client.</p></details><p>size?: number</p><p>原始资源内容的大小，以字节(即基数64编码或任何符号化之前)表示，如果知道的话。</p><details class="mcp-en"><summary>英文对照</summary><p>The size of the raw resource content, in bytes (i.e., before base64 encoding or any tokenization), if known.</p></details><p>这可以被Hosts用来显示文件大小和估计上下文窗口的使用。</p><details class="mcp-en"><summary>英文对照</summary><p>This can be used by Hosts to display file sizes and estimate context window usage.</p></details><p>_meta?: MetaObject</p><p>类型：“ 资源_ 链接 ”</p><details class="mcp-en"><summary>英文对照</summary><p>type: &quot;resource_link&quot;</p></details><h3 id="textcontent" tabindex="-1"><code>TextContent</code> <a class="header-anchor" href="#textcontent" aria-label="Permalink to &quot;\`TextContent\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface TextContent {
  type: &quot;text&quot;;
  text: string;
  annotations?: Annotations;
  _meta?: MetaObject;
}</code></pre><p>文本提供给或来自LLM。</p><details class="mcp-en"><summary>英文对照</summary><p>Text provided to or from an LLM.</p></details><p>示例：文本内容</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Text content</p></details><p><em>typescript</em></p><pre><code>{
  &quot;type&quot;: &quot;text&quot;,
  &quot;text&quot;: &quot;Tool result text&quot;
} </code></pre><p>类型：“text”</p><details class="mcp-en"><summary>英文对照</summary><p>type: &quot;text&quot;</p></details><p>text: string</p><p>腾讯的文本内容。</p><details class="mcp-en"><summary>英文对照</summary><p>The text content of the message.</p></details><p>annotations?: Annotations</p><p>客户端的可选说明。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional annotations for the client.</p></details><p>_meta?: MetaObject</p><h3 id="textresourcecontents" tabindex="-1"><code>TextResourceContents</code> <a class="header-anchor" href="#textresourcecontents" aria-label="Permalink to &quot;\`TextResourceContents\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface TextResourceContents {
  uri: string;
  mimeType?: string;
  _meta?: MetaObject;
  text: string;
}</code></pre><p>示例：文本文件内容</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Text file contents</p></details><p><em>typescript</em></p><pre><code>{
  &quot;uri&quot;: &quot;file:///example.txt&quot;,
  &quot;mimeType&quot;: &quot;text/plain&quot;,
  &quot;text&quot;: &quot;Resource content&quot;
} </code></pre><p>uri: string</p><p>此资源的URI.</p><details class="mcp-en"><summary>英文对照</summary><p>The URI of this resource.</p></details><p>mimeType?: string</p><p>如果知道，此资源的 MIME 类型。</p><details class="mcp-en"><summary>英文对照</summary><p>The MIME type of this resource, if known.</p></details><p>_meta?: MetaObject</p><p>text: string</p><p>标本之文。 只有当项目实际上能够作为文本(不是二进制数据)来表示时，才能设置此功能。</p><details class="mcp-en"><summary>英文对照</summary><p>The text of the item. This must only be set if the item can actually be represented as text (not binary data).</p></details><h2 id="completion-complete" tabindex="-1"><code>completion/complete</code> <a class="header-anchor" href="#completion-complete" aria-label="Permalink to &quot;\`completion/complete\`&quot;">​</a></h2><h3 id="completerequest" tabindex="-1"><code>CompleteRequest</code> <a class="header-anchor" href="#completerequest" aria-label="Permalink to &quot;\`CompleteRequest\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface CompleteRequest {
  jsonrpc: &quot;2.0&quot;;
  id: RequestId;
  method: &quot;completion/complete&quot;;
  params: CompleteRequestParams;
}</code></pre><p>客户端向服务器请求，请求完成选项。</p><details class="mcp-en"><summary>英文对照</summary><p>A request from the client to the server, to ask for completion options.</p></details><p>示例：完成请求</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Completion request</p></details><p><em>typescript</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: &quot;completion-example&quot;,
  &quot;method&quot;: &quot;completion/complete&quot;,
  &quot;params&quot;: {
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/protocolVersion&quot;: &quot;2026-07-28&quot;,
      &quot;io.modelcontextprotocol/clientInfo&quot;: {
        &quot;name&quot;: &quot;ExampleClient&quot;,
        &quot;version&quot;: &quot;1.0.0&quot;
      },
      &quot;io.modelcontextprotocol/clientCapabilities&quot;: {}
    },
    &quot;ref&quot;: {
      &quot;type&quot;: &quot;ref/prompt&quot;,
      &quot;name&quot;: &quot;code_review&quot;
    },
    &quot;argument&quot;: {
      &quot;name&quot;: &quot;language&quot;,
      &quot;value&quot;: &quot;py&quot;
    }
  }
} </code></pre><p>jsonrpc:&quot;2.0&quot; (中文(简体) ).</p><details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: &quot;2.0&quot;</p></details><p>id: RequestId</p><p>方法：“ 完成/完成”</p><details class="mcp-en"><summary>英文对照</summary><p>method: &quot;completion/complete&quot;</p></details><p>params: CompleteRequestParams</p><h3 id="completerequestparams" tabindex="-1"><code>CompleteRequestParams</code> <a class="header-anchor" href="#completerequestparams" aria-label="Permalink to &quot;\`CompleteRequestParams\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface CompleteRequestParams {
  _meta: RequestMetaObject;
  ref: PromptReference | ResourceTemplateReference;
  argument: { name: string; value: string };
  context?: { arguments?: { [key: string]: string } };
}</code></pre><p>a <code>completion/complete</code> 请求的参数。</p><details class="mcp-en"><summary>英文对照</summary><p>Parameters for a \`completion/complete\` request.</p></details><p>示例：快速参数补全</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Prompt argument completion</p></details><p><em>typescript</em></p><pre><code>{
  &quot;_meta&quot;: {
    &quot;io.modelcontextprotocol/protocolVersion&quot;: &quot;2026-07-28&quot;,
    &quot;io.modelcontextprotocol/clientInfo&quot;: {
      &quot;name&quot;: &quot;ExampleClient&quot;,
      &quot;version&quot;: &quot;1.0.0&quot;
    },
    &quot;io.modelcontextprotocol/clientCapabilities&quot;: {}
  },
  &quot;ref&quot;: {
    &quot;type&quot;: &quot;ref/prompt&quot;,
    &quot;name&quot;: &quot;code_review&quot;
  },
  &quot;argument&quot;: {
    &quot;name&quot;: &quot;language&quot;,
    &quot;value&quot;: &quot;py&quot;
  }
} </code></pre><p>示例：快速完成上下文的参数</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Prompt argument completion with context</p></details><p><em>typescript</em></p><pre><code>{
  &quot;_meta&quot;: {
    &quot;io.modelcontextprotocol/protocolVersion&quot;: &quot;2026-07-28&quot;,
    &quot;io.modelcontextprotocol/clientInfo&quot;: {
      &quot;name&quot;: &quot;ExampleClient&quot;,
      &quot;version&quot;: &quot;1.0.0&quot;
    },
    &quot;io.modelcontextprotocol/clientCapabilities&quot;: {}
  },
  &quot;ref&quot;: {
    &quot;type&quot;: &quot;ref/prompt&quot;,
    &quot;name&quot;: &quot;code_review&quot;
  },
  &quot;argument&quot;: {
    &quot;name&quot;: &quot;framework&quot;,
    &quot;value&quot;: &quot;fla&quot;
  },
  &quot;context&quot;: {
    &quot;arguments&quot;: {
      &quot;language&quot;: &quot;python&quot;
    }
  }
} </code></pre><p>_meta: RequestMetaObject</p><p>参考：快速参考 QQ 资源调试参考</p><details class="mcp-en"><summary>英文对照</summary><p>ref: PromptReference | ResourceTemplateReference</p></details><p>参数：{名称：字符串; 值：字符串}</p><details class="mcp-en"><summary>英文对照</summary><p>argument: { name: string; value: string }</p></details><p>论点的资料</p><details class="mcp-en"><summary>英文对照</summary><p>The argument&#39;s information</p></details><p>声明类型</p><details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details><p>name: string</p><p>参数的名称</p><details class="mcp-en"><summary>英文对照</summary><p>The name of the argument</p></details><p>value: string</p><p>用于补全匹配的参数值。</p><details class="mcp-en"><summary>英文对照</summary><p>The value of the argument to use for completion matching.</p></details><p>上下文 ?: {参数：{ [关键：字符串]: 字符串}}</p><details class="mcp-en"><summary>英文对照</summary><p>context?: { arguments?: { [key: string]: string } }</p></details><p>完成工作的额外、可选背景</p><details class="mcp-en"><summary>英文对照</summary><p>Additional, optional context for completions</p></details><p>声明类型</p><details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details><p><code>Optional</code> 参数?: { [键：字符串]:字符串}</p><details class="mcp-en"><summary>英文对照</summary><p>\`Optional\`arguments?: { [key: string]: string }</p></details><p>先前在URI模板或即时中解析的变量。</p><details class="mcp-en"><summary>英文对照</summary><p>Previously-resolved variables in a URI template or prompt.</p></details><h3 id="completeresultresponse" tabindex="-1"><code>CompleteResultResponse</code> <a class="header-anchor" href="#completeresultresponse" aria-label="Permalink to &quot;\`CompleteResultResponse\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface CompleteResultResponse {
  jsonrpc: &quot;2.0&quot;;
  id: RequestId;
  result: CompleteResult;
}</code></pre><p>服务器成功响应完成/ 完成请求。</p><details class="mcp-en"><summary>英文对照</summary><p>A successful response from the server for a completion/complete request.</p></details><p>示例：完成结果反应</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Completion result response</p></details><p><em>typescript</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: &quot;completion-example&quot;,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;complete&quot;,
    &quot;completion&quot;: {
      &quot;values&quot;: [&quot;flask&quot;],
      &quot;total&quot;: 1,
      &quot;hasMore&quot;: false
    }
  }
} </code></pre><p>jsonrpc:&quot;2.0&quot; (中文(简体) ).</p><details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: &quot;2.0&quot;</p></details><p>id: RequestId</p><p>result: CompleteResult</p><h3 id="completeresult" tabindex="-1"><code>CompleteResult</code> <a class="header-anchor" href="#completeresult" aria-label="Permalink to &quot;\`CompleteResult\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface CompleteResult {
  _meta?: ResultMetaObject;
  resultType: string;
  completion: { values: string[]; total?: number; hasMore?: boolean };
  [key: string]: unknown;
}</code></pre><p>服务器返回的结果以完成/ 完成请求。</p><details class="mcp-en"><summary>英文对照</summary><p>The result returned by the server for a completion/complete request.</p></details><p>示例：单项完成值</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Single completion value</p></details><p><em>typescript</em></p><pre><code>{
  &quot;resultType&quot;: &quot;complete&quot;,
  &quot;completion&quot;: {
    &quot;values&quot;: [&quot;flask&quot;],
    &quot;total&quot;: 1,
    &quot;hasMore&quot;: false
  }
} </code></pre><p>示例：多个可获取的完成值</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Multiple completion values with more available</p></details><p><em>typescript</em></p><pre><code>{
  &quot;resultType&quot;: &quot;complete&quot;,
  &quot;completion&quot;: {
    &quot;values&quot;: [&quot;python&quot;, &quot;pytorch&quot;, &quot;pyside&quot;],
    &quot;total&quot;: 10,
    &quot;hasMore&quot;: true
  }
} </code></pre><p>_meta?: ResultMetaObject</p><p>resultType: string</p><p>表示结果的类型，使客户端能够确定如何解析结果对象。</p><details class="mcp-en"><summary>英文对照</summary><p>Indicates the type of the result, which allows the client to determine how to parse the result object.</p></details><p>执行本协议版本的服务器 必须 包括此字段。 对于向后兼容，当客户端收到服务器执行更早协议版本的结果(不包括 <code>resultType</code> )时，客户端 必须 将缺字段作为 <code>&quot;complete&quot;</code> 处理。</p><details class="mcp-en"><summary>英文对照</summary><p>Servers implementing this protocol version MUST include this field. For backward compatibility, when a client receives a result from a server implementing an earlier protocol version (which does not include \`resultType\`), the client MUST treat the absent field as \`&quot;complete&quot;\`.</p></details><p>补全：{ 值：字符串[ ]; 总计?: 数; 是否更多?: 布尔 }</p><details class="mcp-en"><summary>英文对照</summary><p>completion: { values: string[]; total?: number; hasMore?: boolean }</p></details><p>声明类型</p><details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details><p>值：字符串[]</p><details class="mcp-en"><summary>英文对照</summary><p>values: string[]</p></details><p>一系列的完成值。 不得超过100件</p><details class="mcp-en"><summary>英文对照</summary><p>An array of completion values. Must not exceed 100 items.</p></details><p><code>Optional</code> 总计?: 数目</p><details class="mcp-en"><summary>英文对照</summary><p>\`Optional\`total?: number</p></details><p>现有完成选项总数。 这可以超过响应中实际发送的数值数。</p><details class="mcp-en"><summary>英文对照</summary><p>The total number of completion options available. This can exceed the number of values actually sent in the response.</p></details><p><code>Optional</code> 更多吗：布尔</p><details class="mcp-en"><summary>英文对照</summary><p>\`Optional\`hasMore?: boolean</p></details><p>说明除当前答复中提供的选项外，是否还有其他的完成选项，即使确切的总数不详。</p><details class="mcp-en"><summary>英文对照</summary><p>Indicates whether there are additional completion options beyond those provided in the current response, even if the exact total is unknown.</p></details><h3 id="promptreference" tabindex="-1"><code>PromptReference</code> <a class="header-anchor" href="#promptreference" aria-label="Permalink to &quot;\`PromptReference\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface PromptReference {
  name: string;
  title?: string;
  type: &quot;ref/prompt&quot;;
}</code></pre><p>确定一个提示。</p><details class="mcp-en"><summary>英文对照</summary><p>Identifies a prompt.</p></details><p>name: string</p><p>用于程序或逻辑用途，但用作过去规范或倒置(如果标题不在场)中的显示名称。</p><details class="mcp-en"><summary>英文对照</summary><p>Intended for programmatic or logical use, but used as a display name in past specs or fallback (if title isn&#39;t present).</p></details><p>title?: string</p><p>用于UI和最终用户背景——优化后可以人读易懂，甚至不熟悉特定域名的用户也容易理解。</p><details class="mcp-en"><summary>英文对照</summary><p>Intended for UI and end-user contexts — optimized to be human-readable and easily understood, even by those unfamiliar with domain-specific terminology.</p></details><p>如果不提供，则应当使用名称来显示(工具除外，工具 <code>annotations.title</code> 应优先于使用 <code>name</code> ，如果存在的话).</p><details class="mcp-en"><summary>英文对照</summary><p>If not provided, the name should be used for display (except for Tool, where \`annotations.title\` should be given precedence over using \`name\`, if present).</p></details><p>类型：“ ref/ 立即”</p><details class="mcp-en"><summary>英文对照</summary><p>type: &quot;ref/prompt&quot;</p></details><h3 id="resourcetemplatereference" tabindex="-1"><code>ResourceTemplateReference</code> <a class="header-anchor" href="#resourcetemplatereference" aria-label="Permalink to &quot;\`ResourceTemplateReference\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ResourceTemplateReference {
  type: &quot;ref/resource&quot;;
  uri: string;
}</code></pre><p>引用资源或资源模板定义。</p><details class="mcp-en"><summary>英文对照</summary><p>A reference to a resource or resource template definition.</p></details><p>类型：“ ref/资源”</p><details class="mcp-en"><summary>英文对照</summary><p>type: &quot;ref/resource&quot;</p></details><p>uri: string</p><p>资源中的 URI 或 URI 模板。</p><details class="mcp-en"><summary>英文对照</summary><p>The URI or URI template of the resource.</p></details><h2 id="elicitation-create" tabindex="-1"><code>elicitation/create</code> <a class="header-anchor" href="#elicitation-create" aria-label="Permalink to &quot;\`elicitation/create\`&quot;">​</a></h2><h3 id="elicitrequest" tabindex="-1"><code>ElicitRequest</code> <a class="header-anchor" href="#elicitrequest" aria-label="Permalink to &quot;\`ElicitRequest\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ElicitRequest {
  method: &quot;elicitation/create&quot;;
  params: ElicitRequestParams;
}</code></pre><p>服务器请求通过客户端向用户获取更多信息。</p><details class="mcp-en"><summary>英文对照</summary><p>A request from the server to elicit additional information from the user via the client.</p></details><p>示例：以词请求</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Elicitation request</p></details><p><em>typescript</em></p><pre><code>{
  &quot;method&quot;: &quot;elicitation/create&quot;,
  &quot;params&quot;: {
    &quot;mode&quot;: &quot;form&quot;,
    &quot;message&quot;: &quot;Please provide your GitHub username&quot;,
    &quot;requestedSchema&quot;: {
      &quot;type&quot;: &quot;object&quot;,
      &quot;properties&quot;: {
        &quot;name&quot;: {
          &quot;type&quot;: &quot;string&quot;,
          &quot;title&quot;: &quot;GitHub Username&quot;,
          &quot;description&quot;: &quot;Your GitHub username&quot;
        }
      },
      &quot;required&quot;: [&quot;name&quot;]
    }
  }
} </code></pre><p>方法：“ 引用/ 创建 ”</p><details class="mcp-en"><summary>英文对照</summary><p>method: &quot;elicitation/create&quot;</p></details><p>params: ElicitRequestParams</p><h3 id="elicitrequestparams" tabindex="-1"><code>ElicitRequestParams</code> <a class="header-anchor" href="#elicitrequestparams" aria-label="Permalink to &quot;\`ElicitRequestParams\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>ElicitRequestParams: ElicitRequestFormParams | ElicitRequestURLParams</code></pre><p>请求通过客户端获取用户补充资料的参数。</p><details class="mcp-en"><summary>英文对照</summary><p>The parameters for a request to elicit additional information from the user via the client.</p></details><h3 id="elicitresult" tabindex="-1"><code>ElicitResult</code> <a class="header-anchor" href="#elicitresult" aria-label="Permalink to &quot;\`ElicitResult\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ElicitResult {
  action: &quot;accept&quot; | &quot;decline&quot; | &quot;cancel&quot;;
  content?: { [key: string]: string | number | boolean | string[] };
  _meta?: MetaObject;
}</code></pre><p>客户端返回的求出/ 创建请求结果。</p><details class="mcp-en"><summary>英文对照</summary><p>The result returned by the client for an elicitation/create request.</p></details><p>示例：输入单字段</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Input single field</p></details><p><em>typescript</em></p><pre><code>{
  &quot;action&quot;: &quot;accept&quot;,
  &quot;content&quot;: {
    &quot;name&quot;: &quot;octocat&quot;
  }
} </code></pre><p>示例：输入多个字段</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Input multiple fields</p></details><p><em>typescript</em></p><pre><code>{
  &quot;action&quot;: &quot;accept&quot;,
  &quot;content&quot;: {
    &quot;name&quot;: &quot;Monalisa Octocat&quot;,
    &quot;email&quot;: &quot;octocat@github.com&quot;,
    &quot;age&quot;: 30
  }
} </code></pre><p>示例：输入分数</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Input a fractional number</p></details><p><em>typescript</em></p><pre><code>{
  &quot;action&quot;: &quot;accept&quot;,
  &quot;content&quot;: {
    &quot;temperature&quot;: 21.5
  }
} </code></pre><p>示例：接受 URL 模式(无内容)</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Accept URL mode (no content)</p></details><p><em>typescript</em></p><pre><code>{
  &quot;action&quot;: &quot;accept&quot;
} </code></pre><p>动作：&quot;接受&quot; QQ&quot;decline&quot; QQ&quot;取消&quot;</p><details class="mcp-en"><summary>英文对照</summary><p>action: &quot;accept&quot; | &quot;decline&quot; | &quot;cancel&quot;</p></details><p>用户对诱导的反应行动。</p><details class="mcp-en"><summary>英文对照</summary><p>The user action in response to the elicitation.</p></details><p><code>&quot;accept&quot;</code> :用户提交表格/确认动作</p><details class="mcp-en"><summary>英文对照</summary><p>\`&quot;accept&quot;\`: User submitted the form/confirmed the action</p></details><p><code>&quot;decline&quot;</code> :用户明确拒绝动作</p><details class="mcp-en"><summary>英文对照</summary><p>\`&quot;decline&quot;\`: User explicitly declined the action</p></details><p><code>&quot;cancel&quot;</code> :用户在没有明确选择的情况下被解职。</p><details class="mcp-en"><summary>英文对照</summary><p>\`&quot;cancel&quot;\`: User dismissed without making an explicit choice</p></details><p>内容：{ [键：字符串]: 字符串编号 {} 布尔 {} 字符串 {}</p><details class="mcp-en"><summary>英文对照</summary><p>content?: { [key: string]: string | number | boolean | string[] }</p></details><p>提交的形式数据，仅在动作为 <code>&quot;accept&quot;</code> 时存在，模式为 <code>&quot;form&quot;</code> . 包含符合要求的图案的值。 被接收到的带外模式响应。</p><details class="mcp-en"><summary>英文对照</summary><p>The submitted form data, only present when action is \`&quot;accept&quot;\` and mode was \`&quot;form&quot;\`. Contains values matching the requested schema. Omitted for out-of-band mode responses.</p></details><p>_meta?: MetaObject</p><h3 id="booleanschema" tabindex="-1"><code>BooleanSchema</code> <a class="header-anchor" href="#booleanschema" aria-label="Permalink to &quot;\`BooleanSchema\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface BooleanSchema {
  type: &quot;boolean&quot;;
  title?: string;
  description?: string;
  default?: boolean;
}</code></pre><p>示例：布尔输入方案</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Boolean input schema</p></details><p><em>typescript</em></p><pre><code>{
  &quot;type&quot;: &quot;boolean&quot;,
  &quot;title&quot;: &quot;Display Name&quot;,
  &quot;description&quot;: &quot;Description text&quot;,
  &quot;default&quot;: false
} </code></pre><p>类型：“ 布尔 ”</p><details class="mcp-en"><summary>英文对照</summary><p>type: &quot;boolean&quot;</p></details><p>title?: string</p><p>description?: string</p><p>default?: boolean</p><h3 id="elicitrequestformparams" tabindex="-1"><code>ElicitRequestFormParams</code> <a class="header-anchor" href="#elicitrequestformparams" aria-label="Permalink to &quot;\`ElicitRequestFormParams\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ElicitRequestFormParams {
  mode?: &quot;form&quot;;
  message: string;
  requestedSchema: {
    $schema?: string;
    type: &quot;object&quot;;
    properties: { [key: string]: PrimitiveSchemaDefinition };
    required?: string[];
  };
  _meta?: MetaObject;
}</code></pre><p>请求通过客户端的表格从用户获取非敏感信息的参数。</p><details class="mcp-en"><summary>英文对照</summary><p>The parameters for a request to elicit non-sensitive information from the user via a form in the client.</p></details><p>示例：合法单字段</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Elicit single field</p></details><p><em>typescript</em></p><pre><code>{
  &quot;mode&quot;: &quot;form&quot;,
  &quot;message&quot;: &quot;Please provide your GitHub username&quot;,
  &quot;requestedSchema&quot;: {
    &quot;type&quot;: &quot;object&quot;,
    &quot;properties&quot;: {
      &quot;name&quot;: {
        &quot;type&quot;: &quot;string&quot;
      }
    },
    &quot;required&quot;: [&quot;name&quot;]
  }
} </code></pre><p>示例：合法多个字段</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Elicit multiple fields</p></details><p><em>typescript</em></p><pre><code>{
  &quot;mode&quot;: &quot;form&quot;,
  &quot;message&quot;: &quot;Please provide your contact information&quot;,
  &quot;requestedSchema&quot;: {
    &quot;type&quot;: &quot;object&quot;,
    &quot;properties&quot;: {
      &quot;name&quot;: {
        &quot;type&quot;: &quot;string&quot;,
        &quot;description&quot;: &quot;Your full name&quot;
      },
      &quot;email&quot;: {
        &quot;type&quot;: &quot;string&quot;,
        &quot;format&quot;: &quot;email&quot;,
        &quot;description&quot;: &quot;Your email address&quot;
      },
      &quot;age&quot;: {
        &quot;type&quot;: &quot;number&quot;,
        &quot;minimum&quot;: 18,
        &quot;description&quot;: &quot;Your age&quot;
      }
    },
    &quot;required&quot;: [&quot;name&quot;, &quot;email&quot;]
  }
} </code></pre><p>模式 ?: “ 形式”</p><details class="mcp-en"><summary>英文对照</summary><p>mode?: &quot;form&quot;</p></details><p>诱导模式。</p><details class="mcp-en"><summary>英文对照</summary><p>The elicitation mode.</p></details><p>message: string</p><p>向用户介绍所请求的信息的信息。</p><details class="mcp-en"><summary>英文对照</summary><p>The message to present to the user describing what information is being requested.</p></details><p>请求的Schema: { $schema?: 字符串; 类型：“对象”; 属性：{ [关键：字符串]: 原始的Schema定义}; 需要吗：字符串[;] ?</p><details class="mcp-en"><summary>英文对照</summary><p>requestedSchema: { $schema?: string; type: &quot;object&quot;; properties: { [key: string]: PrimitiveSchemaDefinition }; required?: string[]; }</p></details><p>限制子集 JSON Schema . 只有顶级属性是允许的，不筑巢。</p><details class="mcp-en"><summary>英文对照</summary><p>A restricted subset of JSON Schema. Only top-level properties are allowed, without nesting.</p></details><p>_meta?: MetaObject</p><h3 id="elicitrequesturlparams" tabindex="-1"><code>ElicitRequestURLParams</code> <a class="header-anchor" href="#elicitrequesturlparams" aria-label="Permalink to &quot;\`ElicitRequestURLParams\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ElicitRequestURLParams {
  mode: &quot;url&quot;;
  message: string;
  url: string;
  _meta?: MetaObject;
}</code></pre><p>通过客户端的URL向用户获取信息的请求的参数。</p><details class="mcp-en"><summary>英文对照</summary><p>The parameters for a request to elicit information from the user via a URL in the client.</p></details><p>示例：合法敏感数据</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Elicit sensitive data</p></details><p><em>typescript</em></p><pre><code>{
  &quot;mode&quot;: &quot;url&quot;,
  &quot;url&quot;: &quot;https://mcp.example.com/ui/set_api_key&quot;,
  &quot;message&quot;: &quot;Please provide your API key to continue.&quot;
} </code></pre><p>模式：“ url ”</p><details class="mcp-en"><summary>英文对照</summary><p>mode: &quot;url&quot;</p></details><p>诱导模式。</p><details class="mcp-en"><summary>英文对照</summary><p>The elicitation mode.</p></details><p>message: string</p><p>向用户提供说明为何需要互动的信息。</p><details class="mcp-en"><summary>英文对照</summary><p>The message to present to the user explaining why the interaction is needed.</p></details><p>url: string</p><p>用户应该导航的 URL。</p><details class="mcp-en"><summary>英文对照</summary><p>The URL that the user should navigate to.</p></details><p>_meta?: MetaObject</p><h3 id="enumschema" tabindex="-1"><code>EnumSchema</code> <a class="header-anchor" href="#enumschema" aria-label="Permalink to &quot;\`EnumSchema\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>EnumSchema:
  | SingleSelectEnumSchema
  | MultiSelectEnumSchema
  | LegacyTitledEnumSchema</code></pre><h3 id="legacytitledenumschema" tabindex="-1"><code>LegacyTitledEnumSchema</code> <a class="header-anchor" href="#legacytitledenumschema" aria-label="Permalink to &quot;\`LegacyTitledEnumSchema\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface LegacyTitledEnumSchema {
  type: &quot;string&quot;;
  title?: string;
  description?: string;
  enum: string[];
  enumNames?: string[];
  default?: string;
}</code></pre><p>使用标题SingleSele ElectEnumSchema 代替。 未来版本中将删除此界面。</p><details class="mcp-en"><summary>英文对照</summary><p>Use TitledSingleSelectEnumSchema instead. This interface will be removed in a future version.</p></details><p>类型：“ 字符串 ”</p><details class="mcp-en"><summary>英文对照</summary><p>type: &quot;string&quot;</p></details><p>title?: string</p><p>description?: string</p><p>enum: 字符串 []</p><details class="mcp-en"><summary>英文对照</summary><p>enum: string[]</p></details><p>语句名称?: 字符串 []</p><details class="mcp-en"><summary>英文对照</summary><p>enumNames?: string[]</p></details><p>(Legacy) 显示 enum 值的名称。 根据JSON schema 2020-12. 标本不标准。</p><details class="mcp-en"><summary>英文对照</summary><p>(Legacy) Display names for enum values. Non-standard according to JSON schema 2020-12.</p></details><p>default?: string</p><h3 id="multiselectenumschema" tabindex="-1"><code>MultiSelectEnumSchema</code> <a class="header-anchor" href="#multiselectenumschema" aria-label="Permalink to &quot;\`MultiSelectEnumSchema\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>MultiSelectEnumSchema:
  | UntitledMultiSelectEnumSchema
  | TitledMultiSelectEnumSchema</code></pre><h3 id="numberschema" tabindex="-1"><code>NumberSchema</code> <a class="header-anchor" href="#numberschema" aria-label="Permalink to &quot;\`NumberSchema\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface NumberSchema {
  type: &quot;number&quot; | &quot;integer&quot;;
  title?: string;
  description?: string;
  minimum?: number;
  maximum?: number;
  default?: number;
}</code></pre><p>示例：数字输入方案</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Number input schema</p></details><p><em>typescript</em></p><pre><code>{
  &quot;type&quot;: &quot;number&quot;,
  &quot;title&quot;: &quot;Display Name&quot;,
  &quot;description&quot;: &quot;Description text&quot;,
  &quot;minimum&quot;: 0,
  &quot;maximum&quot;: 100,
  &quot;default&quot;: 50
} </code></pre><p>类型：“ 数” +“ 整数”</p><details class="mcp-en"><summary>英文对照</summary><p>type: &quot;number&quot; | &quot;integer&quot;</p></details><p>title?: string</p><p>description?: string</p><p>minimum?: number</p><p>maximum?: number</p><p>default?: number</p><h3 id="primitiveschemadefinition" tabindex="-1"><code>PrimitiveSchemaDefinition</code> <a class="header-anchor" href="#primitiveschemadefinition" aria-label="Permalink to &quot;\`PrimitiveSchemaDefinition\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>PrimitiveSchemaDefinition:
  | StringSchema
  | NumberSchema
  | BooleanSchema
  | EnumSchema</code></pre><p>限制对弦，数字，布尔斯，和enums的图案定义，没有巢中的对象。 唯一允许的阵列是多选义。</p><details class="mcp-en"><summary>英文对照</summary><p>Restricted schema definitions for strings, numbers, booleans, and enums, without nested objects. The only arrays allowed are multi-select enums.</p></details><h3 id="singleselectenumschema" tabindex="-1"><code>SingleSelectEnumSchema</code> <a class="header-anchor" href="#singleselectenumschema" aria-label="Permalink to &quot;\`SingleSelectEnumSchema\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>SingleSelectEnumSchema:
  | UntitledSingleSelectEnumSchema
  | TitledSingleSelectEnumSchema</code></pre><h3 id="stringschema" tabindex="-1"><code>StringSchema</code> <a class="header-anchor" href="#stringschema" aria-label="Permalink to &quot;\`StringSchema\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface StringSchema {
  type: &quot;string&quot;;
  title?: string;
  description?: string;
  minLength?: number;
  maxLength?: number;
  format?: &quot;uri&quot; | &quot;email&quot; | &quot;date&quot; | &quot;date-time&quot;;
  default?: string;
}</code></pre><p>示例：电子邮件输入方案</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Email input schema</p></details><p><em>typescript</em></p><pre><code>{
  &quot;type&quot;: &quot;string&quot;,
  &quot;title&quot;: &quot;Display Name&quot;,
  &quot;description&quot;: &quot;Description text&quot;,
  &quot;minLength&quot;: 3,
  &quot;maxLength&quot;: 50,
  &quot;format&quot;: &quot;email&quot;,
  &quot;default&quot;: &quot;user@example.com&quot;
} </code></pre><p>类型：“ 字符串 ”</p><details class="mcp-en"><summary>英文对照</summary><p>type: &quot;string&quot;</p></details><p>title?: string</p><p>description?: string</p><p>minLength?: number</p><p>maxLength?: number</p><p>格式?:&quot;uri&quot; QQ &quot;电子邮件&quot; QQ &quot;日期&quot; QQ &quot;日期-时间&quot;</p><details class="mcp-en"><summary>英文对照</summary><p>format?: &quot;uri&quot; | &quot;email&quot; | &quot;date&quot; | &quot;date-time&quot;</p></details><p>default?: string</p><h3 id="titledmultiselectenumschema" tabindex="-1"><code>TitledMultiSelectEnumSchema</code> <a class="header-anchor" href="#titledmultiselectenumschema" aria-label="Permalink to &quot;\`TitledMultiSelectEnumSchema\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface TitledMultiSelectEnumSchema {
  type: &quot;array&quot;;
  title?: string;
  description?: string;
  minItems?: number;
  maxItems?: number;
  items: { anyOf: { const: string; title: string }[] };
  default?: string[];
}</code></pre><p>用于多选题的 Schema 计数，每个选项都显示标题。</p><details class="mcp-en"><summary>英文对照</summary><p>Schema for multiple-selection enumeration with display titles for each option.</p></details><p>示例：标题颜色多选择方案</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Titled color multi-select schema</p></details><p><em>typescript</em></p><pre><code>{
  &quot;type&quot;: &quot;array&quot;,
  &quot;title&quot;: &quot;Color Selection&quot;,
  &quot;description&quot;: &quot;Choose your favorite colors&quot;,
  &quot;minItems&quot;: 1,
  &quot;maxItems&quot;: 2,
  &quot;items&quot;: {
    &quot;anyOf&quot;: [
      { &quot;const&quot;: &quot;#FF0000&quot;, &quot;title&quot;: &quot;Red&quot; },
      { &quot;const&quot;: &quot;#00FF00&quot;, &quot;title&quot;: &quot;Green&quot; },
      { &quot;const&quot;: &quot;#0000FF&quot;, &quot;title&quot;: &quot;Blue&quot; }
    ]
  },
  &quot;default&quot;: [&quot;#FF0000&quot;, &quot;#00FF00&quot;]
} </code></pre><p>类型：“ 阵列 ”</p><details class="mcp-en"><summary>英文对照</summary><p>type: &quot;array&quot;</p></details><p>title?: string</p><p>enum 字段的可选标题。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional title for the enum field.</p></details><p>description?: string</p><p>enum 字段的可选描述。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional description for the enum field.</p></details><p>minItems?: number</p><p>要选择的项目最少数。</p><details class="mcp-en"><summary>英文对照</summary><p>Minimum number of items to select.</p></details><p>maxItems?: number</p><p>要选择的最大项目数。</p><details class="mcp-en"><summary>英文对照</summary><p>Maximum number of items to select.</p></details><p>项：{ const:string; 标题：tyring}}} []}</p><details class="mcp-en"><summary>英文对照</summary><p>items: { anyOf: { const: string; title: string }[] }</p></details><p>带有 enum 选项和显示标签的阵列项的图示。</p><details class="mcp-en"><summary>英文对照</summary><p>Schema for array items with enum options and display labels.</p></details><p>声明类型</p><details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details><p>任何 { const:string; 标题：string} []</p><details class="mcp-en"><summary>英文对照</summary><p>anyOf: { const: string; title: string }[]</p></details><p>带有数值和显示标签的 enum 选项组。</p><details class="mcp-en"><summary>英文对照</summary><p>Array of enum options with values and display labels.</p></details><p>默认 ?: 字符串 []</p><details class="mcp-en"><summary>英文对照</summary><p>default?: string[]</p></details><p>可选的默认值。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional default value.</p></details><h3 id="titledsingleselectenumschema" tabindex="-1"><code>TitledSingleSelectEnumSchema</code> <a class="header-anchor" href="#titledsingleselectenumschema" aria-label="Permalink to &quot;\`TitledSingleSelectEnumSchema\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface TitledSingleSelectEnumSchema {
  type: &quot;string&quot;;
  title?: string;
  description?: string;
  oneOf: { const: string; title: string }[];
  default?: string;
}</code></pre><p>用于单选的列表的 Schema，并附有每个选项的显示标题。</p><details class="mcp-en"><summary>英文对照</summary><p>Schema for single-selection enumeration with display titles for each option.</p></details><p>示例：标题颜色选择方案</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Titled color select schema</p></details><p><em>typescript</em></p><pre><code>{
  &quot;type&quot;: &quot;string&quot;,
  &quot;title&quot;: &quot;Color Selection&quot;,
  &quot;description&quot;: &quot;Choose your favorite color&quot;,
  &quot;oneOf&quot;: [
    { &quot;const&quot;: &quot;#FF0000&quot;, &quot;title&quot;: &quot;Red&quot; },
    { &quot;const&quot;: &quot;#00FF00&quot;, &quot;title&quot;: &quot;Green&quot; },
    { &quot;const&quot;: &quot;#0000FF&quot;, &quot;title&quot;: &quot;Blue&quot; }
  ],
  &quot;default&quot;: &quot;#FF0000&quot;
} </code></pre><p>类型：“ 字符串 ”</p><details class="mcp-en"><summary>英文对照</summary><p>type: &quot;string&quot;</p></details><p>title?: string</p><p>enum 字段的可选标题。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional title for the enum field.</p></details><p>description?: string</p><p>enum 字段的可选描述。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional description for the enum field.</p></details><p>{ const:string; 标题：string} []</p><details class="mcp-en"><summary>英文对照</summary><p>oneOf: { const: string; title: string }[]</p></details><p>带有数值和显示标签的 enum 选项组。</p><details class="mcp-en"><summary>英文对照</summary><p>Array of enum options with values and display labels.</p></details><p>声明类型</p><details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details><p>const: string</p><p>电荷值。</p><details class="mcp-en"><summary>英文对照</summary><p>The enum value.</p></details><p>title: string</p><p>显示此选项的标签。</p><details class="mcp-en"><summary>英文对照</summary><p>Display label for this option.</p></details><p>default?: string</p><p>可选的默认值。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional default value.</p></details><h3 id="untitledmultiselectenumschema" tabindex="-1"><code>UntitledMultiSelectEnumSchema</code> <a class="header-anchor" href="#untitledmultiselectenumschema" aria-label="Permalink to &quot;\`UntitledMultiSelectEnumSchema\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface UntitledMultiSelectEnumSchema {
  type: &quot;array&quot;;
  title?: string;
  description?: string;
  minItems?: number;
  maxItems?: number;
  items: { type: &quot;string&quot;; enum: string[] };
  default?: string[];
}</code></pre><p>用于多选的列表的 Schema，不显示选项的标题。</p><details class="mcp-en"><summary>英文对照</summary><p>Schema for multiple-selection enumeration without display titles for options.</p></details><p>示例：颜色多选择方案</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Color multi-select schema</p></details><p><em>typescript</em></p><pre><code>{
  &quot;type&quot;: &quot;array&quot;,
  &quot;title&quot;: &quot;Color Selection&quot;,
  &quot;description&quot;: &quot;Choose your favorite colors&quot;,
  &quot;minItems&quot;: 1,
  &quot;maxItems&quot;: 2,
  &quot;items&quot;: {
    &quot;type&quot;: &quot;string&quot;,
    &quot;enum&quot;: [&quot;Red&quot;, &quot;Green&quot;, &quot;Blue&quot;]
  },
  &quot;default&quot;: [&quot;Red&quot;, &quot;Green&quot;]
} </code></pre><p>类型：“ 阵列 ”</p><details class="mcp-en"><summary>英文对照</summary><p>type: &quot;array&quot;</p></details><p>title?: string</p><p>enum 字段的可选标题。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional title for the enum field.</p></details><p>description?: string</p><p>enum 字段的可选描述。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional description for the enum field.</p></details><p>minItems?: number</p><p>要选择的项目最少数。</p><details class="mcp-en"><summary>英文对照</summary><p>Minimum number of items to select.</p></details><p>maxItems?: number</p><p>要选择的最大项目数。</p><details class="mcp-en"><summary>英文对照</summary><p>Maximum number of items to select.</p></details><p>项：{类型：&quot;字符串&quot;; enum:string[]}</p><details class="mcp-en"><summary>英文对照</summary><p>items: { type: &quot;string&quot;; enum: string[] }</p></details><p>阵列项的图示。</p><details class="mcp-en"><summary>英文对照</summary><p>Schema for the array items.</p></details><p>声明类型</p><details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details><p>类型：“ 字符串 ”</p><details class="mcp-en"><summary>英文对照</summary><p>type: &quot;string&quot;</p></details><p>enum: 字符串 []</p><details class="mcp-en"><summary>英文对照</summary><p>enum: string[]</p></details><p>要选择的 enum 值的矩阵。</p><details class="mcp-en"><summary>英文对照</summary><p>Array of enum values to choose from.</p></details><p>默认 ?: 字符串 []</p><details class="mcp-en"><summary>英文对照</summary><p>default?: string[]</p></details><p>可选的默认值。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional default value.</p></details><h3 id="untitledsingleselectenumschema" tabindex="-1"><code>UntitledSingleSelectEnumSchema</code> <a class="header-anchor" href="#untitledsingleselectenumschema" aria-label="Permalink to &quot;\`UntitledSingleSelectEnumSchema\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface UntitledSingleSelectEnumSchema {
  type: &quot;string&quot;;
  title?: string;
  description?: string;
  enum: string[];
  default?: string;
}</code></pre><p>用于单选的列表的 Schema，但不显示选项的标题。</p><details class="mcp-en"><summary>英文对照</summary><p>Schema for single-selection enumeration without display titles for options.</p></details><p>示例：颜色选择方案</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Color select schema</p></details><p><em>typescript</em></p><pre><code>{
  &quot;type&quot;: &quot;string&quot;,
  &quot;title&quot;: &quot;Color Selection&quot;,
  &quot;description&quot;: &quot;Choose your favorite color&quot;,
  &quot;enum&quot;: [&quot;Red&quot;, &quot;Green&quot;, &quot;Blue&quot;],
  &quot;default&quot;: &quot;Red&quot;
} </code></pre><p>类型：“ 字符串 ”</p><details class="mcp-en"><summary>英文对照</summary><p>type: &quot;string&quot;</p></details><p>title?: string</p><p>enum 字段的可选标题。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional title for the enum field.</p></details><p>description?: string</p><p>enum 字段的可选描述。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional description for the enum field.</p></details><p>enum: 字符串 []</p><details class="mcp-en"><summary>英文对照</summary><p>enum: string[]</p></details><p>要选择的 enum 值的矩阵。</p><details class="mcp-en"><summary>英文对照</summary><p>Array of enum values to choose from.</p></details><p>default?: string</p><p>可选的默认值。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional default value.</p></details><h2 id="notifications-cancelled" tabindex="-1"><code>notifications/cancelled</code> <a class="header-anchor" href="#notifications-cancelled" aria-label="Permalink to &quot;\`notifications/cancelled\`&quot;">​</a></h2><h3 id="cancellednotification" tabindex="-1"><code>CancelledNotification</code> <a class="header-anchor" href="#cancellednotification" aria-label="Permalink to &quot;\`CancelledNotification\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface CancelledNotification {
  jsonrpc: &quot;2.0&quot;;
  method: &quot;notifications/cancelled&quot;;
  params: CancelledNotificationParams;
}</code></pre><p>客户发出这一通知是为了表明，它正在取消它以前发出的一项请求。</p><details class="mcp-en"><summary>英文对照</summary><p>This notification is sent by the client to indicate that it is cancelling a request it previously issued.</p></details><p>在 stdio 上，服务器也发送此通知，仅用于终止订阅/ listenstream:它引用了打开该流的 <code>subscriptions/listen</code> 请求的ID. 服务器 不得 使用此通知取消任何其他请求。</p><details class="mcp-en"><summary>英文对照</summary><p>On stdio, the server also sends this notification, solely to terminate a subscriptions/listen stream: it references the ID of the \`subscriptions/listen\` request that opened the stream. Servers MUST NOT use this notification to cancel any other request.</p></details><p>请求此时应该仍在处理中，但由于通信延迟，这条通知也可能在请求已经结束后才到达。</p><details class="mcp-en"><summary>英文对照</summary><p>The request SHOULD still be in-flight, but due to communication latency, it is always possible that this notification MAY arrive after the request has already finished.</p></details><p>这份通知表明结果将被使用，因此任何相关处理 应该 都会停止。</p><details class="mcp-en"><summary>英文对照</summary><p>This notification indicates that the result will be unused, so any associated processing SHOULD cease.</p></details><p>示例：用户请求的取消</p><details class="mcp-en"><summary>英文对照</summary><p>Example: User-requested cancellation</p></details><p><em>typescript</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;method&quot;: &quot;notifications/cancelled&quot;,
  &quot;params&quot;: {
    &quot;requestId&quot;: &quot;123&quot;,
    &quot;reason&quot;: &quot;User requested cancellation&quot;
  }
} </code></pre><p>jsonrpc:&quot;2.0&quot; (中文(简体) ).</p><details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: &quot;2.0&quot;</p></details><p>方法：“通知/注销”</p><details class="mcp-en"><summary>英文对照</summary><p>method: &quot;notifications/cancelled&quot;</p></details><p>params: CancelledNotificationParams</p><h3 id="cancellednotificationparams" tabindex="-1"><code>CancelledNotificationParams</code> <a class="header-anchor" href="#cancellednotificationparams" aria-label="Permalink to &quot;\`CancelledNotificationParams\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface CancelledNotificationParams {
  _meta?: NotificationMetaObject;
  requestId: RequestId;
  reason?: string;
}</code></pre><p>a <code>notifications/cancelled</code> 通知的参数。</p><details class="mcp-en"><summary>英文对照</summary><p>Parameters for a \`notifications/cancelled\` notification.</p></details><p>示例：用户请求的取消</p><details class="mcp-en"><summary>英文对照</summary><p>Example: User-requested cancellation</p></details><p><em>typescript</em></p><pre><code>{
  &quot;requestId&quot;: &quot;123&quot;,
  &quot;reason&quot;: &quot;User requested cancellation&quot;
} </code></pre><p>_meta?: NotificationMetaObject</p><p>requestId: RequestId</p><p>取消请求的ID。</p><details class="mcp-en"><summary>英文对照</summary><p>The ID of the request to cancel.</p></details><p>这 必须 对应的是客户端之前发布的请求的ID.</p><details class="mcp-en"><summary>英文对照</summary><p>This MUST correspond to the ID of a request the client previously issued.</p></details><p>reason?: string</p><p>描述取消原因的可选字符串。 可以 记录或提交用户。</p><details class="mcp-en"><summary>英文对照</summary><p>An optional string describing the reason for the cancellation. This MAY be logged or presented to the user.</p></details><h2 id="notifications-message" tabindex="-1"><code>notifications/message</code> <a class="header-anchor" href="#notifications-message" aria-label="Permalink to &quot;\`notifications/message\`&quot;">​</a></h2><h3 id="loggingmessagenotification" tabindex="-1"><code>LoggingMessageNotification</code> <a class="header-anchor" href="#loggingmessagenotification" aria-label="Permalink to &quot;\`LoggingMessageNotification\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface LoggingMessageNotification {
  jsonrpc: &quot;2.0&quot;;
  method: &quot;notifications/message&quot;;
  params: LoggingMessageNotificationParams;
}</code></pre><p>JSONRPCNotization 日志消息从服务器传递给客户端。 客户端选择通过设置 <code>&quot;io.modelcontextprotocol/logLevel&quot;</code> 在请求的 <code>_meta</code> 中进行。</p><details class="mcp-en"><summary>英文对照</summary><p>JSONRPCNotification of a log message passed from server to client. The client opts in by setting \`&quot;io.modelcontextprotocol/logLevel&quot;\` in a request&#39;s \`_meta\`.</p></details><p>已弃用</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details><p>已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details><p>示例：日志数据库连接失败</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Log database connection failed</p></details><p><em>typescript</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;method&quot;: &quot;notifications/message&quot;,
  &quot;params&quot;: {
    &quot;level&quot;: &quot;error&quot;,
    &quot;logger&quot;: &quot;database&quot;,
    &quot;data&quot;: {
      &quot;error&quot;: &quot;Connection failed&quot;,
      &quot;details&quot;: {
        &quot;host&quot;: &quot;localhost&quot;,
        &quot;port&quot;: 5432
      }
    }
  }
} </code></pre><p>jsonrpc:&quot;2.0&quot; (中文(简体) ).</p><details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: &quot;2.0&quot;</p></details><p>方法：“通知/信息”</p><details class="mcp-en"><summary>英文对照</summary><p>method: &quot;notifications/message&quot;</p></details><p>params: LoggingMessageNotificationParams</p><h3 id="loggingmessagenotificationparams" tabindex="-1"><code>LoggingMessageNotificationParams</code> <a class="header-anchor" href="#loggingmessagenotificationparams" aria-label="Permalink to &quot;\`LoggingMessageNotificationParams\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface LoggingMessageNotificationParams {
  _meta?: NotificationMetaObject;
  level: LoggingLevel;
  logger?: string;
  data: unknown;
}</code></pre><p>a <code>notifications/message</code> 通知的参数。</p><details class="mcp-en"><summary>英文对照</summary><p>Parameters for a \`notifications/message\` notification.</p></details><p>已弃用</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details><p>已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details><p>示例：日志数据库连接失败</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Log database connection failed</p></details><p><em>typescript</em></p><pre><code>{
  &quot;level&quot;: &quot;error&quot;,
  &quot;logger&quot;: &quot;database&quot;,
  &quot;data&quot;: {
    &quot;error&quot;: &quot;Connection failed&quot;,
    &quot;details&quot;: {
      &quot;host&quot;: &quot;localhost&quot;,
      &quot;port&quot;: 5432
    }
  }
} </code></pre><p>_meta?: NotificationMetaObject</p><p>level: LoggingLevel</p><p>日志信息的严重性。</p><details class="mcp-en"><summary>英文对照</summary><p>The severity of this log message.</p></details><p>logger?: string</p><p>发布此消息的日志的可选名称。</p><details class="mcp-en"><summary>英文对照</summary><p>An optional name of the logger issuing this message.</p></details><p>数据：未知</p><details class="mcp-en"><summary>英文对照</summary><p>data: unknown</p></details><p>要记录的数据，如字符串消息或对象。 任何JSON序列类型在此允许。</p><details class="mcp-en"><summary>英文对照</summary><p>The data to be logged, such as a string message or an object. Any JSON serializable type is allowed here.</p></details><h2 id="notifications-progress" tabindex="-1"><code>notifications/progress</code> <a class="header-anchor" href="#notifications-progress" aria-label="Permalink to &quot;\`notifications/progress\`&quot;">​</a></h2><h3 id="progressnotification" tabindex="-1"><code>ProgressNotification</code> <a class="header-anchor" href="#progressnotification" aria-label="Permalink to &quot;\`ProgressNotification\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ProgressNotification {
  jsonrpc: &quot;2.0&quot;;
  method: &quot;notifications/progress&quot;;
  params: ProgressNotificationParams;
}</code></pre><p>用于向接收者通报长期请求的最新进展情况的带外通知。</p><details class="mcp-en"><summary>英文对照</summary><p>An out-of-band notification used to inform the receiver of a progress update for a long-running request.</p></details><p>示例：进度信息</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Progress message</p></details><p><em>typescript</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;method&quot;: &quot;notifications/progress&quot;,
  &quot;params&quot;: {
    &quot;progressToken&quot;: &quot;oivaizmir&quot;,
    &quot;progress&quot;: 50,
    &quot;total&quot;: 100,
    &quot;message&quot;: &quot;Reticulating splines...&quot;
  }
} </code></pre><p>jsonrpc:&quot;2.0&quot; (中文(简体) ).</p><details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: &quot;2.0&quot;</p></details><p>方法：“通知/进展”</p><details class="mcp-en"><summary>英文对照</summary><p>method: &quot;notifications/progress&quot;</p></details><p>params: ProgressNotificationParams</p><h3 id="progressnotificationparams" tabindex="-1"><code>ProgressNotificationParams</code> <a class="header-anchor" href="#progressnotificationparams" aria-label="Permalink to &quot;\`ProgressNotificationParams\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ProgressNotificationParams {
  _meta?: NotificationMetaObject;
  progressToken: ProgressToken;
  progress: number;
  total?: number;
  message?: string;
}</code></pre><p>通知/进展通知的参数。</p><details class="mcp-en"><summary>英文对照</summary><p>Parameters for a notifications/progress notification.</p></details><p>示例：进度信息</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Progress message</p></details><p><em>typescript</em></p><pre><code>{
  &quot;progressToken&quot;: &quot;oivaizmir&quot;,
  &quot;progress&quot;: 50,
  &quot;total&quot;: 100,
  &quot;message&quot;: &quot;Reticulating splines...&quot;
} </code></pre><p>_meta?: NotificationMetaObject</p><p>progressToken: ProgressToken</p><p>最初请求中给出的进展标志，用于将本通知与正在处理的请求联系起来。</p><details class="mcp-en"><summary>英文对照</summary><p>The progress token which was given in the initial request, used to associate this notification with the request that is proceeding.</p></details><p>progress: number</p><p>迄今取得的进展。 每当取得进展时，即使总数不明，也应增加。</p><details class="mcp-en"><summary>英文对照</summary><p>The progress thus far. This should increase every time progress is made, even if the total is unknown.</p></details><p>total?: number</p><p>处理项目总数(或需要的全部进展)，如果知道的话。</p><details class="mcp-en"><summary>英文对照</summary><p>Total number of items to process (or total progress required), if known.</p></details><p>message?: string</p><p>描述当前进展的可选消息。</p><details class="mcp-en"><summary>英文对照</summary><p>An optional message describing the current progress.</p></details><h2 id="notifications-prompts-list-changed" tabindex="-1"><code>notifications/prompts/list_changed</code> <a class="header-anchor" href="#notifications-prompts-list-changed" aria-label="Permalink to &quot;\`notifications/prompts/list_changed\`&quot;">​</a></h2><h3 id="promptlistchangednotification" tabindex="-1"><code>PromptListChangedNotification</code> <a class="header-anchor" href="#promptlistchangednotification" aria-label="Permalink to &quot;\`PromptListChangedNotification\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface PromptListChangedNotification {
  jsonrpc: &quot;2.0&quot;;
  method: &quot;notifications/prompts/list_changed&quot;;
  params?: NotificationParams;
}</code></pre><p>服务器向客户端发送的可选通知，告知其提供的提示列表已经更改。 只有在客户端通过 <code>promptsListChanged</code> 过滤字段请求时，此选项才会在订阅/收听流中交付。</p><details class="mcp-en"><summary>英文对照</summary><p>An optional notification from the server to the client, informing it that the list of prompts it offers has changed. This is only delivered on a subscriptions/listen stream when the client requested it via the \`promptsListChanged\` filter field.</p></details><p>示例：提示列表已更改</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Prompts list changed</p></details><p><em>typescript</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;method&quot;: &quot;notifications/prompts/list_changed&quot;,
  &quot;params&quot;: {
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/subscriptionId&quot;: &quot;listen-1&quot;
    }
  }
} </code></pre><p>jsonrpc:&quot;2.0&quot; (中文(简体) ).</p><details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: &quot;2.0&quot;</p></details><p>方法：“通知/即时/列表_已更改”</p><details class="mcp-en"><summary>英文对照</summary><p>method: &quot;notifications/prompts/list_changed&quot;</p></details><p>params?: NotificationParams</p><h2 id="notifications-resources-list-changed" tabindex="-1"><code>notifications/resources/list_changed</code> <a class="header-anchor" href="#notifications-resources-list-changed" aria-label="Permalink to &quot;\`notifications/resources/list_changed\`&quot;">​</a></h2><h3 id="resourcelistchangednotification" tabindex="-1"><code>ResourceListChangedNotification</code> <a class="header-anchor" href="#resourcelistchangednotification" aria-label="Permalink to &quot;\`ResourceListChangedNotification\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ResourceListChangedNotification {
  jsonrpc: &quot;2.0&quot;;
  method: &quot;notifications/resources/list_changed&quot;;
  params?: NotificationParams;
}</code></pre><p>服务器向客户端发送的可选通知，告知其可以从中读取的资源或资源模板列表已经更改。 只有在客户端通过 <code>resourcesListChanged</code> 过滤字段请求时，此选项才会在订阅/收听流中交付。</p><details class="mcp-en"><summary>英文对照</summary><p>An optional notification from the server to the client, informing it that the list of resources or resource templates it can read from has changed. This is only delivered on a subscriptions/listen stream when the client requested it via the \`resourcesListChanged\` filter field.</p></details><p>示例：资源列表已更改</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Resources list changed</p></details><p><em>typescript</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;method&quot;: &quot;notifications/resources/list_changed&quot;,
  &quot;params&quot;: {
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/subscriptionId&quot;: &quot;listen-1&quot;
    }
  }
} </code></pre><p>jsonrpc:&quot;2.0&quot; (中文(简体) ).</p><details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: &quot;2.0&quot;</p></details><p>方法：“通知/资源/列表_已更改”</p><details class="mcp-en"><summary>英文对照</summary><p>method: &quot;notifications/resources/list_changed&quot;</p></details><p>params?: NotificationParams</p><h2 id="notifications-resources-updated" tabindex="-1"><code>notifications/resources/updated</code> <a class="header-anchor" href="#notifications-resources-updated" aria-label="Permalink to &quot;\`notifications/resources/updated\`&quot;">​</a></h2><h3 id="resourceupdatednotification" tabindex="-1"><code>ResourceUpdatedNotification</code> <a class="header-anchor" href="#resourceupdatednotification" aria-label="Permalink to &quot;\`ResourceUpdatedNotification\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ResourceUpdatedNotification {
  jsonrpc: &quot;2.0&quot;;
  method: &quot;notifications/resources/updated&quot;;
  params: ResourceUpdatedNotificationParams;
}</code></pre><p>服务器向客户端发送通知，告知某资源已经改变，可能需要再次阅读。 仅通过用户选择通过 <code>resourceSubscriptions</code> 域订阅/收听请求发送资源。</p><details class="mcp-en"><summary>英文对照</summary><p>A notification from the server to the client, informing it that a resource has changed and may need to be read again. This is only sent for resources the client opted in to via the \`resourceSubscriptions\` field of a subscriptions/listen request.</p></details><p>示例：文件资源更新通知</p><details class="mcp-en"><summary>英文对照</summary><p>Example: File resource updated notification</p></details><p><em>typescript</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;method&quot;: &quot;notifications/resources/updated&quot;,
  &quot;params&quot;: {
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/subscriptionId&quot;: &quot;listen-1&quot;
    },
    &quot;uri&quot;: &quot;file:///project/src/main.rs&quot;
  }
} </code></pre><p>jsonrpc:&quot;2.0&quot; (中文(简体) ).</p><details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: &quot;2.0&quot;</p></details><p>方法：“通知/资源/更新”</p><details class="mcp-en"><summary>英文对照</summary><p>method: &quot;notifications/resources/updated&quot;</p></details><p>params: ResourceUpdatedNotificationParams</p><h3 id="resourceupdatednotificationparams" tabindex="-1"><code>ResourceUpdatedNotificationParams</code> <a class="header-anchor" href="#resourceupdatednotificationparams" aria-label="Permalink to &quot;\`ResourceUpdatedNotificationParams\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ResourceUpdatedNotificationParams {
  _meta?: NotificationMetaObject;
  uri: string;
}</code></pre><p>a <code>notifications/resources/updated</code> 通知的参数。</p><details class="mcp-en"><summary>英文对照</summary><p>Parameters for a \`notifications/resources/updated\` notification.</p></details><p>示例：文件资源更新</p><details class="mcp-en"><summary>英文对照</summary><p>Example: File resource updated</p></details><p><em>typescript</em></p><pre><code>{
  &quot;uri&quot;: &quot;file:///project/src/main.rs&quot;
} </code></pre><p>_meta?: NotificationMetaObject</p><p>uri: string</p><p>更新的资源的 URI。 这也许是客户实际订阅的次资源。</p><details class="mcp-en"><summary>英文对照</summary><p>The URI of the resource that has been updated. This might be a sub-resource of the one that the client actually subscribed to.</p></details><h2 id="notifications-subscriptions-acknowledged" tabindex="-1"><code>notifications/subscriptions/acknowledged</code> <a class="header-anchor" href="#notifications-subscriptions-acknowledged" aria-label="Permalink to &quot;\`notifications/subscriptions/acknowledged\`&quot;">​</a></h2><h3 id="subscriptionsacknowledgednotification" tabindex="-1"><code>SubscriptionsAcknowledgedNotification</code> <a class="header-anchor" href="#subscriptionsacknowledgednotification" aria-label="Permalink to &quot;\`SubscriptionsAcknowledgedNotification\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface SubscriptionsAcknowledgedNotification {
  jsonrpc: &quot;2.0&quot;;
  method: &quot;notifications/subscriptions/acknowledged&quot;;
  params: SubscriptionsAcknowledgedNotificationParams;
}</code></pre><p>由服务器发送，以确认已建立订阅/收听订阅，并报告它同意遵守哪些通知类型。</p><details class="mcp-en"><summary>英文对照</summary><p>Sent by the server to acknowledge that a subscriptions/listen subscription has been established and to report which notification types it agreed to honor.</p></details><p>此通知 必须 是服务器在 <code>io.modelcontextprotocol/subscriptionId</code> 中发送的首个带有订阅ID的信息。 服务器 不得 在确认之前会发出任何关于订阅的通知。 stdio ，每订阅一个频道，此订单由每个订阅ID定义，而不是每个频道：属于其他订阅的信息 可以 在它之前被互换。</p><details class="mcp-en"><summary>英文对照</summary><p>This notification MUST be the first message the server sends carrying the subscription&#39;s ID in \`io.modelcontextprotocol/subscriptionId\`. The server MUST NOT send any notification on the subscription before acknowledging it. On stdio, where every subscription shares one channel, this ordering is defined per subscription ID and not per channel: messages belonging to other subscriptions MAY be interleaved before it.</p></details><p>示例：已确认聆听</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Listen acknowledged</p></details><p><em>typescript</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;method&quot;: &quot;notifications/subscriptions/acknowledged&quot;,
  &quot;params&quot;: {
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/subscriptionId&quot;: &quot;listen-1&quot;
    },
    &quot;notifications&quot;: {
      &quot;toolsListChanged&quot;: true,
      &quot;resourceSubscriptions&quot;: [&quot;file:///project/config.json&quot;]
    }
  }
} </code></pre><p>jsonrpc:&quot;2.0&quot; (中文(简体) ).</p><details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: &quot;2.0&quot;</p></details><p>方法：“通知/订阅/承认”</p><details class="mcp-en"><summary>英文对照</summary><p>method: &quot;notifications/subscriptions/acknowledged&quot;</p></details><p>params: SubscriptionsAcknowledgedNotificationParams</p><h3 id="subscriptionsacknowledgednotificationparams" tabindex="-1"><code>SubscriptionsAcknowledgedNotificationParams</code> <a class="header-anchor" href="#subscriptionsacknowledgednotificationparams" aria-label="Permalink to &quot;\`SubscriptionsAcknowledgedNotificationParams\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface SubscriptionsAcknowledgedNotificationParams {
  _meta?: NotificationMetaObject;
  notifications: SubscriptionFilter;
}</code></pre><p>通知/签署/承认的通知的参数。</p><details class="mcp-en"><summary>英文对照</summary><p>Parameters for a notifications/subscriptions/acknowledged notification.</p></details><p>_meta?: NotificationMetaObject</p><p>notifications: SubscriptionFilter</p><p>服务器同意遵守的要求通知类型子集。 只包括服务器实际支持的通知类型;如果客户端请求一个不支持的类型(例如当服务器没有提示时 <code>promptsListChanged</code> )，则从此集中省略。</p><details class="mcp-en"><summary>英文对照</summary><p>The subset of requested notification types the server agreed to honor. Only includes notification types the server actually supports; if the client requested an unsupported type (e.g., \`promptsListChanged\` when the server has no prompts), it is omitted from this set.</p></details><h2 id="notifications-tools-list-changed" tabindex="-1"><code>notifications/tools/list_changed</code> <a class="header-anchor" href="#notifications-tools-list-changed" aria-label="Permalink to &quot;\`notifications/tools/list_changed\`&quot;">​</a></h2><h3 id="toollistchangednotification" tabindex="-1"><code>ToolListChangedNotification</code> <a class="header-anchor" href="#toollistchangednotification" aria-label="Permalink to &quot;\`ToolListChangedNotification\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ToolListChangedNotification {
  jsonrpc: &quot;2.0&quot;;
  method: &quot;notifications/tools/list_changed&quot;;
  params?: NotificationParams;
}</code></pre><p>服务器向客户端发送可选通知，告知其提供的工具清单已经改变。 只有在客户端通过 <code>toolsListChanged</code> 过滤字段请求时，此选项才会在订阅/收听流中交付。</p><details class="mcp-en"><summary>英文对照</summary><p>An optional notification from the server to the client, informing it that the list of tools it offers has changed. This is only delivered on a subscriptions/listen stream when the client requested it via the \`toolsListChanged\` filter field.</p></details><p>示例：工具列表已更改</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Tools list changed</p></details><p><em>typescript</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;method&quot;: &quot;notifications/tools/list_changed&quot;,
  &quot;params&quot;: {
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/subscriptionId&quot;: &quot;listen-1&quot;
    }
  }
} </code></pre><p>jsonrpc:&quot;2.0&quot; (中文(简体) ).</p><details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: &quot;2.0&quot;</p></details><p>方法：“通知/工具/列表_更改”</p><details class="mcp-en"><summary>英文对照</summary><p>method: &quot;notifications/tools/list_changed&quot;</p></details><p>params?: NotificationParams</p><h2 id="多回合曲线" tabindex="-1">多回合曲线 <a class="header-anchor" href="#多回合曲线" aria-label="Permalink to &quot;多回合曲线&quot;">​</a></h2><h3 id="inputrequests" tabindex="-1"><code>InputRequests</code> <a class="header-anchor" href="#inputrequests" aria-label="Permalink to &quot;\`InputRequests\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>InputRequests: any</code></pre><p>服务器启动的请求地图，客户端必须完成。 密钥是服务器指定的标识符;值是请求对象。</p><details class="mcp-en"><summary>英文对照</summary><p>A map of server-initiated requests that the client must fulfill. Keys are server-assigned identifiers; values are the request objects.</p></details><p>示例：说明和抽样输入请求</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Elicitation and sampling input requests</p></details><p><em>typescript</em></p><pre><code>{
  &quot;github_login&quot;: {
    &quot;method&quot;: &quot;elicitation/create&quot;,
    &quot;params&quot;: {
      &quot;mode&quot;: &quot;form&quot;,
      &quot;message&quot;: &quot;Please provide your GitHub username&quot;,
      &quot;requestedSchema&quot;: {
        &quot;type&quot;: &quot;object&quot;,
        &quot;properties&quot;: {
          &quot;name&quot;: {
            &quot;type&quot;: &quot;string&quot;
          }
        },
        &quot;required&quot;: [&quot;name&quot;]
      }
    }
  },
  &quot;capital_of_france&quot;: {
    &quot;method&quot;: &quot;sampling/createMessage&quot;,
    &quot;params&quot;: {
      &quot;messages&quot;: [
        {
          &quot;role&quot;: &quot;user&quot;,
          &quot;content&quot;: {
            &quot;type&quot;: &quot;text&quot;,
            &quot;text&quot;: &quot;What is the capital of France?&quot;
          }
        }
      ],
      &quot;maxTokens&quot;: 100
    }
  }
} </code></pre><h3 id="inputrequiredresult" tabindex="-1"><code>InputRequiredResult</code> <a class="header-anchor" href="#inputrequiredresult" aria-label="Permalink to &quot;\`InputRequiredResult\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface InputRequiredResult {
  _meta?: ResultMetaObject;
  resultType: string;
  inputRequests?: InputRequests;
  requestState?: string;
  [key: string]: unknown;
}</code></pre><p>服务器发送的输入请求(Involution RequiredResult)，以表示在完成请求前需要额外的输入。</p><details class="mcp-en"><summary>英文对照</summary><p>An InputRequiredResult sent by the server to indicate that additional input is needed before the request can be completed.</p></details><p><code>inputRequests</code> 或 <code>requestState</code> 必须 中至少有一个在场。</p><details class="mcp-en"><summary>英文对照</summary><p>At least one of \`inputRequests\` or \`requestState\` MUST be present.</p></details><p>示例：输入要求附有引引和抽样输入请求和请求状态</p><details class="mcp-en"><summary>英文对照</summary><p>Example: InputRequiredResult with elicitation and sampling input requests and request state</p></details><p><em>typescript</em></p><pre><code>{
  &quot;resultType&quot;: &quot;input_required&quot;,
  &quot;inputRequests&quot;: {
    &quot;github_login&quot;: {
      &quot;method&quot;: &quot;elicitation/create&quot;,
      &quot;params&quot;: {
        &quot;message&quot;: &quot;Please provide your GitHub username&quot;,
        &quot;requestedSchema&quot;: {
          &quot;type&quot;: &quot;object&quot;,
          &quot;properties&quot;: {
            &quot;name&quot;: {
              &quot;type&quot;: &quot;string&quot;
            }
          },
          &quot;required&quot;: [&quot;name&quot;]
        }
      }
    },
    &quot;capital_of_france&quot;: {
      &quot;method&quot;: &quot;sampling/createMessage&quot;,
      &quot;params&quot;: {
        &quot;messages&quot;: [
          {
            &quot;role&quot;: &quot;user&quot;,
            &quot;content&quot;: {
              &quot;type&quot;: &quot;text&quot;,
              &quot;text&quot;: &quot;What is the capital of France?&quot;
            }
          }
        ],
        &quot;maxTokens&quot;: 100
      }
    }
  },
  &quot;requestState&quot;: &quot;eyJsb2NhdGlvbiI6Ik5ldyBZb3JrIn0&quot;
} </code></pre><p>示例：仅请求状态的输入要求保留(装入预留)</p><details class="mcp-en"><summary>英文对照</summary><p>Example: InputRequiredResult with request state only (load shedding)</p></details><p><em>typescript</em></p><pre><code>{
  &quot;resultType&quot;: &quot;input_required&quot;,
  &quot;requestState&quot;: &quot;eyJwcm9ncmVzcyI6IjUwJSIsInN0YXRlIjoicHJvY2Vzc2luZyJ9&quot;
} </code></pre><p>_meta?: ResultMetaObject</p><p>resultType: string</p><p>表示结果的类型，使客户端能够确定如何解析结果对象。</p><details class="mcp-en"><summary>英文对照</summary><p>Indicates the type of the result, which allows the client to determine how to parse the result object.</p></details><p>执行本协议版本的服务器 必须 包括此字段。 对于向后兼容，当客户端收到服务器执行更早协议版本的结果(不包括 <code>resultType</code> )时，客户端 必须 将缺字段作为 <code>&quot;complete&quot;</code> 处理。</p><details class="mcp-en"><summary>英文对照</summary><p>Servers implementing this protocol version MUST include this field. For backward compatibility, when a client receives a result from a server implementing an earlier protocol version (which does not include \`resultType\`), the client MUST treat the absent field as \`&quot;complete&quot;\`.</p></details><p>inputRequests?: InputRequests</p><p>requestState?: string</p><h3 id="inputresponses" tabindex="-1"><code>InputResponses</code> <a class="header-anchor" href="#inputresponses" aria-label="Permalink to &quot;\`InputResponses\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>InputResponses: any</code></pre><p>客户端对服务器启动的请求的响应地图。 密钥对应输入请求图中的密钥;值是每个请求的客户端结果。</p><details class="mcp-en"><summary>英文对照</summary><p>A map of client responses to server-initiated requests. Keys correspond to the keys in the InputRequests map; values are the client&#39;s result for each request.</p></details><p>实例：以词和抽样输入答复</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Elicitation and sampling input responses</p></details><p><em>typescript</em></p><pre><code>{
  &quot;github_login&quot;: {
    &quot;action&quot;: &quot;accept&quot;,
    &quot;content&quot;: {
      &quot;name&quot;: &quot;octocat&quot;
    }
  },
  &quot;capital_of_france&quot;: {
    &quot;role&quot;: &quot;assistant&quot;,
    &quot;content&quot;: {
      &quot;type&quot;: &quot;text&quot;,
      &quot;text&quot;: &quot;The capital of France is Paris.&quot;
    },
    &quot;model&quot;: &quot;claude-3-sonnet-20240307&quot;,
    &quot;stopReason&quot;: &quot;endTurn&quot;
  }
} </code></pre><h2 id="prompts-get" tabindex="-1"><code>prompts/get</code> <a class="header-anchor" href="#prompts-get" aria-label="Permalink to &quot;\`prompts/get\`&quot;">​</a></h2><h3 id="getpromptrequest" tabindex="-1"><code>GetPromptRequest</code> <a class="header-anchor" href="#getpromptrequest" aria-label="Permalink to &quot;\`GetPromptRequest\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface GetPromptRequest {
  jsonrpc: &quot;2.0&quot;;
  id: RequestId;
  method: &quot;prompts/get&quot;;
  params: GetPromptRequestParams;
}</code></pre><p>客户端用来获取服务器提供的提示。</p><details class="mcp-en"><summary>英文对照</summary><p>Used by the client to get a prompt provided by the server.</p></details><p>示例：获取快速请求</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Get prompt request</p></details><p><em>typescript</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: &quot;get-prompt-example&quot;,
  &quot;method&quot;: &quot;prompts/get&quot;,
  &quot;params&quot;: {
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/protocolVersion&quot;: &quot;2026-07-28&quot;,
      &quot;io.modelcontextprotocol/clientInfo&quot;: {
        &quot;name&quot;: &quot;ExampleClient&quot;,
        &quot;version&quot;: &quot;1.0.0&quot;
      },
      &quot;io.modelcontextprotocol/clientCapabilities&quot;: {}
    },
    &quot;name&quot;: &quot;code_review&quot;,
    &quot;arguments&quot;: {
      &quot;code&quot;: &quot;def hello():\\n    print(&#39;world&#39;)&quot;
    }
  }
} </code></pre><p>jsonrpc:&quot;2.0&quot; (中文(简体) ).</p><details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: &quot;2.0&quot;</p></details><p>id: RequestId</p><p>方法：“ 瞬间/ 秒”</p><details class="mcp-en"><summary>英文对照</summary><p>method: &quot;prompts/get&quot;</p></details><p>params: GetPromptRequestParams</p><h3 id="getpromptrequestparams" tabindex="-1"><code>GetPromptRequestParams</code> <a class="header-anchor" href="#getpromptrequestparams" aria-label="Permalink to &quot;\`GetPromptRequestParams\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface GetPromptRequestParams {
  _meta: RequestMetaObject;
  inputResponses?: InputResponses;
  requestState?: string;
  name: string;
  arguments?: { [key: string]: string };
}</code></pre><p>a <code>prompts/get</code> 请求的参数。</p><details class="mcp-en"><summary>英文对照</summary><p>Parameters for a \`prompts/get\` request.</p></details><p>示例：获取代码审查提示</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Get code review prompt</p></details><p><em>typescript</em></p><pre><code>{
  &quot;_meta&quot;: {
    &quot;io.modelcontextprotocol/protocolVersion&quot;: &quot;2026-07-28&quot;,
    &quot;io.modelcontextprotocol/clientInfo&quot;: {
      &quot;name&quot;: &quot;ExampleClient&quot;,
      &quot;version&quot;: &quot;1.0.0&quot;
    },
    &quot;io.modelcontextprotocol/clientCapabilities&quot;: {}
  },
  &quot;name&quot;: &quot;code_review&quot;,
  &quot;arguments&quot;: {
    &quot;code&quot;: &quot;def hello():\\n    print(&#39;world&#39;)&quot;
  }
} </code></pre><p>_meta: RequestMetaObject</p><p>inputResponses?: InputResponses</p><p>requestState?: string</p><p>name: string</p><p>即时或即时模板的名称。</p><details class="mcp-en"><summary>英文对照</summary><p>The name of the prompt or prompt template.</p></details><p>参数 ?: { [关键词：字符串]:string }</p><details class="mcp-en"><summary>英文对照</summary><p>arguments?: { [key: string]: string }</p></details><p>用来诱导催眠的争论。</p><details class="mcp-en"><summary>英文对照</summary><p>Arguments to use for templating the prompt.</p></details><h3 id="getpromptresultresponse" tabindex="-1"><code>GetPromptResultResponse</code> <a class="header-anchor" href="#getpromptresultresponse" aria-label="Permalink to &quot;\`GetPromptResultResponse\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface GetPromptResultResponse {
  jsonrpc: &quot;2.0&quot;;
  id: RequestId;
  result: InputRequiredResult | GetPromptResult;
}</code></pre><p>服务器对一个提示/ 获取请求的成功响应。</p><details class="mcp-en"><summary>英文对照</summary><p>A successful response from the server for a prompts/get request.</p></details><p>示例：获得及时的结果反应</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Get prompt result response</p></details><p><em>typescript</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: &quot;get-prompt-example&quot;,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;complete&quot;,
    &quot;description&quot;: &quot;Code review prompt&quot;,
    &quot;messages&quot;: [
      {
        &quot;role&quot;: &quot;user&quot;,
        &quot;content&quot;: {
          &quot;type&quot;: &quot;text&quot;,
          &quot;text&quot;: &quot;Please review this Python code:\\ndef hello():\\n    print(&#39;world&#39;)&quot;
        }
      }
    ]
  }
} </code></pre><p>jsonrpc:&quot;2.0&quot; (中文(简体) ).</p><details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: &quot;2.0&quot;</p></details><p>id: RequestId</p><p>结果：输入需要的“ 获得”。</p><details class="mcp-en"><summary>英文对照</summary><p>result: InputRequiredResult | GetPromptResult</p></details><h3 id="getpromptresult" tabindex="-1"><code>GetPromptResult</code> <a class="header-anchor" href="#getpromptresult" aria-label="Permalink to &quot;\`GetPromptResult\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface GetPromptResult {
  _meta?: ResultMetaObject;
  resultType: string;
  description?: string;
  messages: PromptMessage[];
  [key: string]: unknown;
}</code></pre><p>服务器返回的 protes/ get 请求结果。</p><details class="mcp-en"><summary>英文对照</summary><p>The result returned by the server for a prompts/get request.</p></details><p>示例：代码审查即时</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Code review prompt</p></details><p><em>typescript</em></p><pre><code>{
  &quot;resultType&quot;: &quot;complete&quot;,
  &quot;description&quot;: &quot;Code review prompt&quot;,
  &quot;messages&quot;: [
    {
      &quot;role&quot;: &quot;user&quot;,
      &quot;content&quot;: {
        &quot;type&quot;: &quot;text&quot;,
        &quot;text&quot;: &quot;Please review this Python code:\\ndef hello():\\n    print(&#39;world&#39;)&quot;
      }
    }
  ]
} </code></pre><p>_meta?: ResultMetaObject</p><p>resultType: string</p><p>表示结果的类型，使客户端能够确定如何解析结果对象。</p><details class="mcp-en"><summary>英文对照</summary><p>Indicates the type of the result, which allows the client to determine how to parse the result object.</p></details><p>执行本协议版本的服务器 必须 包括此字段。 对于向后兼容，当客户端收到服务器执行更早协议版本的结果(不包括 <code>resultType</code> )时，客户端 必须 将缺字段作为 <code>&quot;complete&quot;</code> 处理。</p><details class="mcp-en"><summary>英文对照</summary><p>Servers implementing this protocol version MUST include this field. For backward compatibility, when a client receives a result from a server implementing an earlier protocol version (which does not include \`resultType\`), the client MUST treat the absent field as \`&quot;complete&quot;\`.</p></details><p>description?: string</p><p>提示的可选描述。</p><details class="mcp-en"><summary>英文对照</summary><p>An optional description for the prompt.</p></details><p>messages: PromptMessage[]</p><h3 id="promptmessage" tabindex="-1"><code>PromptMessage</code> <a class="header-anchor" href="#promptmessage" aria-label="Permalink to &quot;\`PromptMessage\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface PromptMessage {
  role: Role;
  content: ContentBlock;
}</code></pre><p>描述作为提示的一部分返回的消息。</p><details class="mcp-en"><summary>英文对照</summary><p>Describes a message returned as part of a prompt.</p></details><p>这与抽样Message类似，但也支持嵌入来自 MCP 服务器的资源。</p><details class="mcp-en"><summary>英文对照</summary><p>This is similar to SamplingMessage, but also supports the embedding of resources from the MCP server.</p></details><p>示例：带有文本内容的用户信息</p><details class="mcp-en"><summary>英文对照</summary><p>Example: User message with text content</p></details><p><em>typescript</em></p><pre><code>{
  &quot;role&quot;: &quot;user&quot;,
  &quot;content&quot;: {
    &quot;type&quot;: &quot;text&quot;,
    &quot;text&quot;: &quot;Please review this Python code:\\ndef hello():\\n    print(&#39;world&#39;)&quot;
  }
} </code></pre><p>role: Role</p><p>content: ContentBlock</p><h2 id="prompts-list" tabindex="-1"><code>prompts/list</code> <a class="header-anchor" href="#prompts-list" aria-label="Permalink to &quot;\`prompts/list\`&quot;">​</a></h2><h3 id="listpromptsrequest" tabindex="-1"><code>ListPromptsRequest</code> <a class="header-anchor" href="#listpromptsrequest" aria-label="Permalink to &quot;\`ListPromptsRequest\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ListPromptsRequest {
  jsonrpc: &quot;2.0&quot;;
  id: RequestId;
  params: PaginatedRequestParams;
  method: &quot;prompts/list&quot;;
}</code></pre><p>客户端发送请求服务器拥有的提示和提示模板列表。</p><details class="mcp-en"><summary>英文对照</summary><p>Sent from the client to request a list of prompts and prompt templates the server has.</p></details><p>示例：列表提示请求</p><details class="mcp-en"><summary>英文对照</summary><p>Example: List prompts request</p></details><p><em>typescript</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: &quot;list-prompts-example&quot;,
  &quot;method&quot;: &quot;prompts/list&quot;,
  &quot;params&quot;: {
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/protocolVersion&quot;: &quot;2026-07-28&quot;,
      &quot;io.modelcontextprotocol/clientInfo&quot;: {
        &quot;name&quot;: &quot;ExampleClient&quot;,
        &quot;version&quot;: &quot;1.0.0&quot;
      },
      &quot;io.modelcontextprotocol/clientCapabilities&quot;: {}
    }
  }
} </code></pre><p>jsonrpc:&quot;2.0&quot; (中文(简体) ).</p><details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: &quot;2.0&quot;</p></details><p>id: RequestId</p><p>params: PaginatedRequestParams</p><p>方法：“ 瞬间/ 列表 ”</p><details class="mcp-en"><summary>英文对照</summary><p>method: &quot;prompts/list&quot;</p></details><h3 id="listpromptsresultresponse" tabindex="-1"><code>ListPromptsResultResponse</code> <a class="header-anchor" href="#listpromptsresultresponse" aria-label="Permalink to &quot;\`ListPromptsResultResponse\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ListPromptsResultResponse {
  jsonrpc: &quot;2.0&quot;;
  id: RequestId;
  result: ListPromptsResult;
}</code></pre><p>服务器对 points/ list 请求的成功响应。</p><details class="mcp-en"><summary>英文对照</summary><p>A successful response from the server for a prompts/list request.</p></details><p>示例：列表提示结果响应</p><details class="mcp-en"><summary>英文对照</summary><p>Example: List prompts result response</p></details><p><em>typescript</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: &quot;list-prompts-example&quot;,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;complete&quot;,
    &quot;prompts&quot;: [
      {
        &quot;name&quot;: &quot;code_review&quot;,
        &quot;title&quot;: &quot;Request Code Review&quot;,
        &quot;description&quot;: &quot;Asks the LLM to analyze code quality and suggest improvements&quot;,
        &quot;arguments&quot;: [
          {
            &quot;name&quot;: &quot;code&quot;,
            &quot;description&quot;: &quot;The code to review&quot;,
            &quot;required&quot;: true
          }
        ],
        &quot;icons&quot;: [
          {
            &quot;src&quot;: &quot;https://example.com/review-icon.svg&quot;,
            &quot;mimeType&quot;: &quot;image/svg+xml&quot;,
            &quot;sizes&quot;: [&quot;any&quot;]
          }
        ]
      }
    ],
    &quot;nextCursor&quot;: &quot;next-page-cursor&quot;,
    &quot;ttlMs&quot;: 600000,
    &quot;cacheScope&quot;: &quot;public&quot;
  }
} </code></pre><p>jsonrpc:&quot;2.0&quot; (中文(简体) ).</p><details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: &quot;2.0&quot;</p></details><p>id: RequestId</p><p>result: ListPromptsResult</p><h3 id="listpromptsresult" tabindex="-1"><code>ListPromptsResult</code> <a class="header-anchor" href="#listpromptsresult" aria-label="Permalink to &quot;\`ListPromptsResult\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ListPromptsResult {
  _meta?: ResultMetaObject;
  resultType: string;
  nextCursor?: string;
  ttlMs: number;
  cacheScope: &quot;public&quot; | &quot;private&quot;;
  prompts: Prompt[];
  [key: string]: unknown;
}</code></pre><p>服务器返回的 express/ list 请求结果。</p><details class="mcp-en"><summary>英文对照</summary><p>The result returned by the server for a prompts/list request.</p></details><p>示例：带有光标和 TTL 的提示列表</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Prompts list with cursor and TTL</p></details><p><em>typescript</em></p><pre><code>{
  &quot;resultType&quot;: &quot;complete&quot;,
  &quot;prompts&quot;: [
    {
      &quot;name&quot;: &quot;code_review&quot;,
      &quot;title&quot;: &quot;Request Code Review&quot;,
      &quot;description&quot;: &quot;Asks the LLM to analyze code quality and suggest improvements&quot;,
      &quot;arguments&quot;: [
        {
          &quot;name&quot;: &quot;code&quot;,
          &quot;description&quot;: &quot;The code to review&quot;,
          &quot;required&quot;: true
        }
      ],
      &quot;icons&quot;: [
        {
          &quot;src&quot;: &quot;https://example.com/review-icon.svg&quot;,
          &quot;mimeType&quot;: &quot;image/svg+xml&quot;,
          &quot;sizes&quot;: [&quot;any&quot;]
        }
      ]
    }
  ],
  &quot;nextCursor&quot;: &quot;next-page-cursor&quot;,
  &quot;ttlMs&quot;: 600000,
  &quot;cacheScope&quot;: &quot;public&quot;
} </code></pre><p>_meta?: ResultMetaObject</p><p>resultType: string</p><p>表示结果的类型，使客户端能够确定如何解析结果对象。</p><details class="mcp-en"><summary>英文对照</summary><p>Indicates the type of the result, which allows the client to determine how to parse the result object.</p></details><p>执行本协议版本的服务器 必须 包括此字段。 对于向后兼容，当客户端收到服务器执行更早协议版本的结果(不包括 <code>resultType</code> )时，客户端 必须 将缺字段作为 <code>&quot;complete&quot;</code> 处理。</p><details class="mcp-en"><summary>英文对照</summary><p>Servers implementing this protocol version MUST include this field. For backward compatibility, when a client receives a result from a server implementing an earlier protocol version (which does not include \`resultType\`), the client MUST treat the absent field as \`&quot;complete&quot;\`.</p></details><p>nextCursor?: string</p><p>代表上次返回结果后 pagination 位置的不透明符号。 如果存在，可能有更多的成果。</p><details class="mcp-en"><summary>英文对照</summary><p>An opaque token representing the pagination position after the last returned result. If present, there may be more results available.</p></details><p>ttlMs: number</p><p>服务器给出的提示，表示客户端可缓存响应多久（毫秒）再重新获取。 语义学类似于HTTP缓存控制最大年龄。</p><details class="mcp-en"><summary>英文对照</summary><p>A hint from the server indicating how long (in milliseconds) the client MAY cache this response before re-fetching. Semantics are analogous to HTTP Cache-Control max-age.</p></details><p>0，反应 应该 被视为立即stale，客户端 可以 每次需要结果时都会重新拉近。</p><details class="mcp-en"><summary>英文对照</summary><p>If 0, The response SHOULD be considered immediately stale, The client MAY re-fetch every time the result is needed.</p></details><p>如果肯定，客户 应该 在收到回复后，认为这些数毫秒的结果是新鲜的。</p><details class="mcp-en"><summary>英文对照</summary><p>If positive, the client SHOULD consider the result fresh for this many milliseconds after receiving the response.</p></details><p>缓存范围：&quot;公&quot; QQ&quot;私&quot;</p><details class="mcp-en"><summary>英文对照</summary><p>cacheScope: &quot;public&quot; | &quot;private&quot;</p></details><p>表示缓存响应的预期范围，类似于HTTP <code>Cache-Control: public</code> vs <code>Cache-Control: private</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>Indicates the intended scope of the cached response, analogous to HTTP \`Cache-Control: public\` vs \`Cache-Control: private\`.</p></details><p><code>&quot;public&quot;</code> :该回复不包含用户特定数据。 任何客户端或中介(如共享网关，缓存代理) 可以 缓存响应，并跨授权背景服务。</p><details class="mcp-en"><summary>英文对照</summary><p>\`&quot;public&quot;\`: The response does not contain user-specific data. Any client or intermediary (e.g., shared gateway, caching proxy) MAY cache the response and serve it across authorization contexts.</p></details><p><code>&quot;private&quot;</code> :反应 可以 仅在同一授权范围内缓存和再利用。 Caches 不得 跨授权背景共享(例如，不同的访问符需要不同的缓存).</p><details class="mcp-en"><summary>英文对照</summary><p>\`&quot;private&quot;\`: The response MAY be cached and reused only within the same authorization context. Caches MUST NOT be shared across authorization contexts (e.g., a different access token requires a different cache).</p></details><p>prompts: Prompt[]</p><h3 id="prompt" tabindex="-1"><code>Prompt</code> <a class="header-anchor" href="#prompt" aria-label="Permalink to &quot;\`Prompt\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface Prompt {
  icons?: Icon[];
  name: string;
  title?: string;
  description?: string;
  arguments?: PromptArgument[];
  _meta?: MetaObject;
}</code></pre><p>服务器提供的即时或即时模板。</p><details class="mcp-en"><summary>英文对照</summary><p>A prompt or prompt template that the server offers.</p></details><p>示例：带参数的代码审查提示</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Code review prompt with arguments</p></details><p><em>typescript</em></p><pre><code>{
  &quot;name&quot;: &quot;code_review&quot;,
  &quot;title&quot;: &quot;Request Code Review&quot;,
  &quot;description&quot;: &quot;Asks the LLM to analyze code quality and suggest improvements&quot;,
  &quot;arguments&quot;: [
    {
      &quot;name&quot;: &quot;code&quot;,
      &quot;description&quot;: &quot;The code to review&quot;,
      &quot;required&quot;: true
    },
    {
      &quot;name&quot;: &quot;focus&quot;,
      &quot;description&quot;: &quot;Aspect of the code to focus on, such as security or performance&quot;,
      &quot;required&quot;: false
    }
  ]
} </code></pre><p>icons?: Icon[]</p><p>可选的一组大小图标，客户端可以在用户界面中显示。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional set of sized icons that the client can display in a user interface.</p></details><p>支持渲染图标的客户端 必须 至少支持以下的 MIME 类型：</p><details class="mcp-en"><summary>英文对照</summary><p>Clients that support rendering icons MUST support at least the following MIME types:</p></details><p><code>image/png</code> - PNG 图像(安全，普遍兼容)</p><details class="mcp-en"><summary>英文对照</summary><p>\`image/png\` - PNG images (safe, universal compatibility)</p></details><p><code>image/jpeg</code> (和 <code>image/jpg</code> ) - JPEG 图像(安全，通用兼容)</p><details class="mcp-en"><summary>英文对照</summary><p>\`image/jpeg\` (and \`image/jpg\`) - JPEG images (safe, universal compatibility)</p></details><p>支持渲染图标的客户端 应该 也支持：</p><details class="mcp-en"><summary>英文对照</summary><p>Clients that support rendering icons SHOULD also support:</p></details><p><code>image/svg+xml</code> - SVG图像(可缩放但需要安全防范)</p><details class="mcp-en"><summary>英文对照</summary><p>\`image/svg+xml\` - SVG images (scalable but requires security precautions)</p></details><p><code>image/webp</code> - WebP 图像(现代，高效格式)</p><details class="mcp-en"><summary>英文对照</summary><p>\`image/webp\` - WebP images (modern, efficient format)</p></details><p>name: string</p><p>用于程序或逻辑用途，但用作过去规范或倒置(如果标题不在场)中的显示名称。</p><details class="mcp-en"><summary>英文对照</summary><p>Intended for programmatic or logical use, but used as a display name in past specs or fallback (if title isn&#39;t present).</p></details><p>title?: string</p><p>用于UI和最终用户背景——优化后可以人读易懂，甚至不熟悉特定域名的用户也容易理解。</p><details class="mcp-en"><summary>英文对照</summary><p>Intended for UI and end-user contexts — optimized to be human-readable and easily understood, even by those unfamiliar with domain-specific terminology.</p></details><p>如果不提供，则应当使用名称来显示(工具除外，工具 <code>annotations.title</code> 应优先于使用 <code>name</code> ，如果存在的话).</p><details class="mcp-en"><summary>英文对照</summary><p>If not provided, the name should be used for display (except for Tool, where \`annotations.title\` should be given precedence over using \`name\`, if present).</p></details><p>description?: string</p><p>此提示提供的可选描述</p><details class="mcp-en"><summary>英文对照</summary><p>An optional description of what this prompt provides</p></details><p>arguments?: PromptArgument[]</p><p>用于诱导提示的参数列表。</p><details class="mcp-en"><summary>英文对照</summary><p>A list of arguments to use for templating the prompt.</p></details><p>_meta?: MetaObject</p><h3 id="promptargument" tabindex="-1"><code>PromptArgument</code> <a class="header-anchor" href="#promptargument" aria-label="Permalink to &quot;\`PromptArgument\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface PromptArgument {
  name: string;
  title?: string;
  description?: string;
  required?: boolean;
}</code></pre><p>描述一个可以被一个提示接受的论据。</p><details class="mcp-en"><summary>英文对照</summary><p>Describes an argument that a prompt can accept.</p></details><p>示例：标题下的必要参数</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Required argument with title</p></details><p><em>typescript</em></p><pre><code>{
  &quot;name&quot;: &quot;code&quot;,
  &quot;title&quot;: &quot;Code&quot;,
  &quot;description&quot;: &quot;The code to review&quot;,
  &quot;required&quot;: true
} </code></pre><p>name: string</p><p>用于程序或逻辑用途，但用作过去规范或倒置(如果标题不在场)中的显示名称。</p><details class="mcp-en"><summary>英文对照</summary><p>Intended for programmatic or logical use, but used as a display name in past specs or fallback (if title isn&#39;t present).</p></details><p>title?: string</p><p>用于UI和最终用户背景——优化后可以人读易懂，甚至不熟悉特定域名的用户也容易理解。</p><details class="mcp-en"><summary>英文对照</summary><p>Intended for UI and end-user contexts — optimized to be human-readable and easily understood, even by those unfamiliar with domain-specific terminology.</p></details><p>如果不提供，则应当使用名称来显示(工具除外，工具 <code>annotations.title</code> 应优先于使用 <code>name</code> ，如果存在的话).</p><details class="mcp-en"><summary>英文对照</summary><p>If not provided, the name should be used for display (except for Tool, where \`annotations.title\` should be given precedence over using \`name\`, if present).</p></details><p>description?: string</p><p>人可读论论之描述。</p><details class="mcp-en"><summary>英文对照</summary><p>A human-readable description of the argument.</p></details><p>required?: boolean</p><p>是否必须提供这一论点。</p><details class="mcp-en"><summary>英文对照</summary><p>Whether this argument must be provided.</p></details><h2 id="resources-list" tabindex="-1"><code>resources/list</code> <a class="header-anchor" href="#resources-list" aria-label="Permalink to &quot;\`resources/list\`&quot;">​</a></h2><h3 id="listresourcesrequest" tabindex="-1"><code>ListResourcesRequest</code> <a class="header-anchor" href="#listresourcesrequest" aria-label="Permalink to &quot;\`ListResourcesRequest\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ListResourcesRequest {
  jsonrpc: &quot;2.0&quot;;
  id: RequestId;
  params: PaginatedRequestParams;
  method: &quot;resources/list&quot;;
}</code></pre><p>客户端发送请求服务器拥有的资源列表。</p><details class="mcp-en"><summary>英文对照</summary><p>Sent from the client to request a list of resources the server has.</p></details><p>示例：列表资源请求</p><details class="mcp-en"><summary>英文对照</summary><p>Example: List resources request</p></details><p><em>typescript</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: &quot;list-resources-example&quot;,
  &quot;method&quot;: &quot;resources/list&quot;,
  &quot;params&quot;: {
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/protocolVersion&quot;: &quot;2026-07-28&quot;,
      &quot;io.modelcontextprotocol/clientInfo&quot;: {
        &quot;name&quot;: &quot;ExampleClient&quot;,
        &quot;version&quot;: &quot;1.0.0&quot;
      },
      &quot;io.modelcontextprotocol/clientCapabilities&quot;: {}
    }
  }
} </code></pre><p>jsonrpc:&quot;2.0&quot; (中文(简体) ).</p><details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: &quot;2.0&quot;</p></details><p>id: RequestId</p><p>params: PaginatedRequestParams</p><p>方法：“资源/清单”</p><details class="mcp-en"><summary>英文对照</summary><p>method: &quot;resources/list&quot;</p></details><h3 id="listresourcesresultresponse" tabindex="-1"><code>ListResourcesResultResponse</code> <a class="header-anchor" href="#listresourcesresultresponse" aria-label="Permalink to &quot;\`ListResourcesResultResponse\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ListResourcesResultResponse {
  jsonrpc: &quot;2.0&quot;;
  id: RequestId;
  result: ListResourcesResult;
}</code></pre><p>服务器对资源/列表请求的成功响应。</p><details class="mcp-en"><summary>英文对照</summary><p>A successful response from the server for a resources/list request.</p></details><p>示例：列出资源结果响应</p><details class="mcp-en"><summary>英文对照</summary><p>Example: List resources result response</p></details><p><em>typescript</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: &quot;list-resources-example&quot;,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;complete&quot;,
    &quot;resources&quot;: [
      {
        &quot;uri&quot;: &quot;file:///project/src/main.rs&quot;,
        &quot;name&quot;: &quot;main.rs&quot;,
        &quot;title&quot;: &quot;Rust Software Application Main File&quot;,
        &quot;description&quot;: &quot;Primary application entry point&quot;,
        &quot;mimeType&quot;: &quot;text/x-rust&quot;,
        &quot;icons&quot;: [
          {
            &quot;src&quot;: &quot;https://example.com/rust-file-icon.png&quot;,
            &quot;mimeType&quot;: &quot;image/png&quot;,
            &quot;sizes&quot;: [&quot;48x48&quot;]
          }
        ]
      }
    ],
    &quot;nextCursor&quot;: &quot;eyJwYWdlIjogM30=&quot;,
    &quot;ttlMs&quot;: 600000,
    &quot;cacheScope&quot;: &quot;private&quot;
  }
} </code></pre><p>jsonrpc:&quot;2.0&quot; (中文(简体) ).</p><details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: &quot;2.0&quot;</p></details><p>id: RequestId</p><p>result: ListResourcesResult</p><h3 id="listresourcesresult" tabindex="-1"><code>ListResourcesResult</code> <a class="header-anchor" href="#listresourcesresult" aria-label="Permalink to &quot;\`ListResourcesResult\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ListResourcesResult {
  _meta?: ResultMetaObject;
  resultType: string;
  nextCursor?: string;
  ttlMs: number;
  cacheScope: &quot;public&quot; | &quot;private&quot;;
  resources: Resource[];
  [key: string]: unknown;
}</code></pre><p>服务器返回的用于资源/列表请求的结果。</p><details class="mcp-en"><summary>英文对照</summary><p>The result returned by the server for a resources/list request.</p></details><p>示例：带有光标和 TTL 的资源列表</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Resources list with cursor and TTL</p></details><p><em>typescript</em></p><pre><code>{
  &quot;resultType&quot;: &quot;complete&quot;,
  &quot;resources&quot;: [
    {
      &quot;uri&quot;: &quot;file:///project/src/main.rs&quot;,
      &quot;name&quot;: &quot;main.rs&quot;,
      &quot;title&quot;: &quot;Rust Software Application Main File&quot;,
      &quot;description&quot;: &quot;Primary application entry point&quot;,
      &quot;mimeType&quot;: &quot;text/x-rust&quot;,
      &quot;icons&quot;: [
        {
          &quot;src&quot;: &quot;https://example.com/rust-file-icon.png&quot;,
          &quot;mimeType&quot;: &quot;image/png&quot;,
          &quot;sizes&quot;: [&quot;48x48&quot;]
        }
      ]
    }
  ],
  &quot;nextCursor&quot;: &quot;eyJwYWdlIjogM30=&quot;,
  &quot;ttlMs&quot;: 600000,
  &quot;cacheScope&quot;: &quot;private&quot;
} </code></pre><p>_meta?: ResultMetaObject</p><p>resultType: string</p><p>表示结果的类型，使客户端能够确定如何解析结果对象。</p><details class="mcp-en"><summary>英文对照</summary><p>Indicates the type of the result, which allows the client to determine how to parse the result object.</p></details><p>执行本协议版本的服务器 必须 包括此字段。 对于向后兼容，当客户端收到服务器执行更早协议版本的结果(不包括 <code>resultType</code> )时，客户端 必须 将缺字段作为 <code>&quot;complete&quot;</code> 处理。</p><details class="mcp-en"><summary>英文对照</summary><p>Servers implementing this protocol version MUST include this field. For backward compatibility, when a client receives a result from a server implementing an earlier protocol version (which does not include \`resultType\`), the client MUST treat the absent field as \`&quot;complete&quot;\`.</p></details><p>nextCursor?: string</p><p>代表上次返回结果后 pagination 位置的不透明符号。 如果存在，可能有更多的成果。</p><details class="mcp-en"><summary>英文对照</summary><p>An opaque token representing the pagination position after the last returned result. If present, there may be more results available.</p></details><p>ttlMs: number</p><p>服务器给出的提示，表示客户端可缓存响应多久（毫秒）再重新获取。 语义学类似于HTTP缓存控制最大年龄。</p><details class="mcp-en"><summary>英文对照</summary><p>A hint from the server indicating how long (in milliseconds) the client MAY cache this response before re-fetching. Semantics are analogous to HTTP Cache-Control max-age.</p></details><p>0，反应 应该 被视为立即stale，客户端 可以 每次需要结果时都会重新拉近。</p><details class="mcp-en"><summary>英文对照</summary><p>If 0, The response SHOULD be considered immediately stale, The client MAY re-fetch every time the result is needed.</p></details><p>如果肯定，客户 应该 在收到回复后，认为这些数毫秒的结果是新鲜的。</p><details class="mcp-en"><summary>英文对照</summary><p>If positive, the client SHOULD consider the result fresh for this many milliseconds after receiving the response.</p></details><p>缓存范围：&quot;公&quot; QQ&quot;私&quot;</p><details class="mcp-en"><summary>英文对照</summary><p>cacheScope: &quot;public&quot; | &quot;private&quot;</p></details><p>表示缓存响应的预期范围，类似于HTTP <code>Cache-Control: public</code> vs <code>Cache-Control: private</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>Indicates the intended scope of the cached response, analogous to HTTP \`Cache-Control: public\` vs \`Cache-Control: private\`.</p></details><p><code>&quot;public&quot;</code> :该回复不包含用户特定数据。 任何客户端或中介(如共享网关，缓存代理) 可以 缓存响应，并跨授权背景服务。</p><details class="mcp-en"><summary>英文对照</summary><p>\`&quot;public&quot;\`: The response does not contain user-specific data. Any client or intermediary (e.g., shared gateway, caching proxy) MAY cache the response and serve it across authorization contexts.</p></details><p><code>&quot;private&quot;</code> :反应 可以 仅在同一授权范围内缓存和再利用。 Caches 不得 跨授权背景共享(例如，不同的访问符需要不同的缓存).</p><details class="mcp-en"><summary>英文对照</summary><p>\`&quot;private&quot;\`: The response MAY be cached and reused only within the same authorization context. Caches MUST NOT be shared across authorization contexts (e.g., a different access token requires a different cache).</p></details><p>resources: Resource[]</p><h3 id="resource" tabindex="-1"><code>Resource</code> <a class="header-anchor" href="#resource" aria-label="Permalink to &quot;\`Resource\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface Resource {
  icons?: Icon[];
  name: string;
  title?: string;
  uri: string;
  description?: string;
  mimeType?: string;
  annotations?: Annotations;
  size?: number;
  _meta?: MetaObject;
}</code></pre><p>服务器能够读取的已知资源。</p><details class="mcp-en"><summary>英文对照</summary><p>A known resource that the server is capable of reading.</p></details><p>示例：带有说明的文件资源</p><details class="mcp-en"><summary>英文对照</summary><p>Example: File resource with annotations</p></details><p><em>typescript</em></p><pre><code>{
  &quot;uri&quot;: &quot;file:///project/README.md&quot;,
  &quot;name&quot;: &quot;README.md&quot;,
  &quot;title&quot;: &quot;Project Documentation&quot;,
  &quot;mimeType&quot;: &quot;text/markdown&quot;,
  &quot;annotations&quot;: {
    &quot;audience&quot;: [&quot;user&quot;],
    &quot;priority&quot;: 0.8,
    &quot;lastModified&quot;: &quot;2025-01-12T15:00:58Z&quot;
  }
} </code></pre><p>icons?: Icon[]</p><p>可选的一组大小图标，客户端可以在用户界面中显示。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional set of sized icons that the client can display in a user interface.</p></details><p>支持渲染图标的客户端 必须 至少支持以下的 MIME 类型：</p><details class="mcp-en"><summary>英文对照</summary><p>Clients that support rendering icons MUST support at least the following MIME types:</p></details><p><code>image/png</code> - PNG 图像(安全，普遍兼容)</p><details class="mcp-en"><summary>英文对照</summary><p>\`image/png\` - PNG images (safe, universal compatibility)</p></details><p><code>image/jpeg</code> (和 <code>image/jpg</code> ) - JPEG 图像(安全，通用兼容)</p><details class="mcp-en"><summary>英文对照</summary><p>\`image/jpeg\` (and \`image/jpg\`) - JPEG images (safe, universal compatibility)</p></details><p>支持渲染图标的客户端 应该 也支持：</p><details class="mcp-en"><summary>英文对照</summary><p>Clients that support rendering icons SHOULD also support:</p></details><p><code>image/svg+xml</code> - SVG图像(可缩放但需要安全防范)</p><details class="mcp-en"><summary>英文对照</summary><p>\`image/svg+xml\` - SVG images (scalable but requires security precautions)</p></details><p><code>image/webp</code> - WebP 图像(现代，高效格式)</p><details class="mcp-en"><summary>英文对照</summary><p>\`image/webp\` - WebP images (modern, efficient format)</p></details><p>name: string</p><p>用于程序或逻辑用途，但用作过去规范或倒置(如果标题不在场)中的显示名称。</p><details class="mcp-en"><summary>英文对照</summary><p>Intended for programmatic or logical use, but used as a display name in past specs or fallback (if title isn&#39;t present).</p></details><p>title?: string</p><p>用于UI和最终用户背景——优化后可以人读易懂，甚至不熟悉特定域名的用户也容易理解。</p><details class="mcp-en"><summary>英文对照</summary><p>Intended for UI and end-user contexts — optimized to be human-readable and easily understood, even by those unfamiliar with domain-specific terminology.</p></details><p>如果不提供，则应当使用名称来显示(工具除外，工具 <code>annotations.title</code> 应优先于使用 <code>name</code> ，如果存在的话).</p><details class="mcp-en"><summary>英文对照</summary><p>If not provided, the name should be used for display (except for Tool, where \`annotations.title\` should be given precedence over using \`name\`, if present).</p></details><p>uri: string</p><p>此资源的URI.</p><details class="mcp-en"><summary>英文对照</summary><p>The URI of this resource.</p></details><p>description?: string</p><p>描述此资源代表什么。</p><details class="mcp-en"><summary>英文对照</summary><p>A description of what this resource represents.</p></details><p>客户端可以利用这个方法来提高LLM对现有资源的理解。 可以认为是&quot;物&quot;对模型。</p><details class="mcp-en"><summary>英文对照</summary><p>This can be used by clients to improve the LLM&#39;s understanding of available resources. It can be thought of like a &quot;hint&quot; to the model.</p></details><p>mimeType?: string</p><p>如果知道，此资源的 MIME 类型。</p><details class="mcp-en"><summary>英文对照</summary><p>The MIME type of this resource, if known.</p></details><p>annotations?: Annotations</p><p>客户端的可选说明。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional annotations for the client.</p></details><p>size?: number</p><p>原始资源内容的大小，以字节(即基数64编码或任何符号化之前)表示，如果知道的话。</p><details class="mcp-en"><summary>英文对照</summary><p>The size of the raw resource content, in bytes (i.e., before base64 encoding or any tokenization), if known.</p></details><p>这可以被Hosts用来显示文件大小和估计上下文窗口的使用。</p><details class="mcp-en"><summary>英文对照</summary><p>This can be used by Hosts to display file sizes and estimate context window usage.</p></details><p>_meta?: MetaObject</p><h2 id="resources-read" tabindex="-1"><code>resources/read</code> <a class="header-anchor" href="#resources-read" aria-label="Permalink to &quot;\`resources/read\`&quot;">​</a></h2><h3 id="readresourcerequest" tabindex="-1"><code>ReadResourceRequest</code> <a class="header-anchor" href="#readresourcerequest" aria-label="Permalink to &quot;\`ReadResourceRequest\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ReadResourceRequest {
  jsonrpc: &quot;2.0&quot;;
  id: RequestId;
  method: &quot;resources/read&quot;;
  params: ReadResourceRequestParams;
}</code></pre><p>从客户端发送到服务器，读取特定资源URI.</p><details class="mcp-en"><summary>英文对照</summary><p>Sent from the client to the server, to read a specific resource URI.</p></details><p>示例：读取资源请求</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Read resource request</p></details><p><em>typescript</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: &quot;read-resource-example&quot;,
  &quot;method&quot;: &quot;resources/read&quot;,
  &quot;params&quot;: {
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/protocolVersion&quot;: &quot;2026-07-28&quot;,
      &quot;io.modelcontextprotocol/clientInfo&quot;: {
        &quot;name&quot;: &quot;ExampleClient&quot;,
        &quot;version&quot;: &quot;1.0.0&quot;
      },
      &quot;io.modelcontextprotocol/clientCapabilities&quot;: {}
    },
    &quot;uri&quot;: &quot;file:///project/src/main.rs&quot;
  }
} </code></pre><p>jsonrpc:&quot;2.0&quot; (中文(简体) ).</p><details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: &quot;2.0&quot;</p></details><p>id: RequestId</p><p>方法：“ 资源/ 读取 ”</p><details class="mcp-en"><summary>英文对照</summary><p>method: &quot;resources/read&quot;</p></details><p>params: ReadResourceRequestParams</p><h3 id="readresourcerequestparams" tabindex="-1"><code>ReadResourceRequestParams</code> <a class="header-anchor" href="#readresourcerequestparams" aria-label="Permalink to &quot;\`ReadResourceRequestParams\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ReadResourceRequestParams {
  _meta: RequestMetaObject;
  inputResponses?: InputResponses;
  requestState?: string;
  uri: string;
}</code></pre><p>a <code>resources/read</code> 请求的参数。</p><details class="mcp-en"><summary>英文对照</summary><p>Parameters for a \`resources/read\` request.</p></details><p>_meta: RequestMetaObject</p><p>inputResponses?: InputResponses</p><p>requestState?: string</p><p>uri: string</p><p>资源URI. URI可以使用任何协议;它取决于服务器如何解释。</p><details class="mcp-en"><summary>英文对照</summary><p>The URI of the resource. The URI can use any protocol; it is up to the server how to interpret it.</p></details><h3 id="readresourceresultresponse" tabindex="-1"><code>ReadResourceResultResponse</code> <a class="header-anchor" href="#readresourceresultresponse" aria-label="Permalink to &quot;\`ReadResourceResultResponse\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ReadResourceResultResponse {
  jsonrpc: &quot;2.0&quot;;
  id: RequestId;
  result: InputRequiredResult | ReadResourceResult;
}</code></pre><p>服务器对资源/阅读请求的成功响应。</p><details class="mcp-en"><summary>英文对照</summary><p>A successful response from the server for a resources/read request.</p></details><p>示例：读取资源结果响应</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Read resource result response</p></details><p><em>typescript</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: &quot;read-resource-example&quot;,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;complete&quot;,
    &quot;contents&quot;: [
      {
        &quot;uri&quot;: &quot;file:///project/src/main.rs&quot;,
        &quot;mimeType&quot;: &quot;text/x-rust&quot;,
        &quot;text&quot;: &quot;fn main() {\\n    println!(\\&quot;Hello world!\\&quot;);\\n}&quot;
      }
    ]
  }
} </code></pre><p>示例：用 TTL 读取资源结果响应</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Read resource result response with TTL</p></details><p><em>typescript</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: &quot;read-resource-with-ttl-example&quot;,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;complete&quot;,
    &quot;contents&quot;: [
      {
        &quot;uri&quot;: &quot;file:///project/src/main.rs&quot;,
        &quot;mimeType&quot;: &quot;text/x-rust&quot;,
        &quot;text&quot;: &quot;fn main() {\\n    println!(\\&quot;Hello world!\\&quot;);\\n}&quot;
      }
    ],
    &quot;ttlMs&quot;: 60000,
    &quot;cacheScope&quot;: &quot;private&quot;
  }
} </code></pre><p>jsonrpc:&quot;2.0&quot; (中文(简体) ).</p><details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: &quot;2.0&quot;</p></details><p>id: RequestId</p><p>结果：输入需要 QQ 读取资源 Result</p><details class="mcp-en"><summary>英文对照</summary><p>result: InputRequiredResult | ReadResourceResult</p></details><h3 id="readresourceresult" tabindex="-1"><code>ReadResourceResult</code> <a class="header-anchor" href="#readresourceresult" aria-label="Permalink to &quot;\`ReadResourceResult\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ReadResourceResult {
  _meta?: ResultMetaObject;
  resultType: string;
  ttlMs: number;
  cacheScope: &quot;public&quot; | &quot;private&quot;;
  contents: (TextResourceContents | BlobResourceContents)[];
  [key: string]: unknown;
}</code></pre><p>服务器返回的结果为资源/ 读取请求。</p><details class="mcp-en"><summary>英文对照</summary><p>The result returned by the server for a resources/read request.</p></details><p>示例：文件资源内容</p><details class="mcp-en"><summary>英文对照</summary><p>Example: File resource contents</p></details><p><em>typescript</em></p><pre><code>{
  &quot;resultType&quot;: &quot;complete&quot;,
  &quot;contents&quot;: [
    {
      &quot;uri&quot;: &quot;file:///project/src/main.rs&quot;,
      &quot;mimeType&quot;: &quot;text/x-rust&quot;,
      &quot;text&quot;: &quot;fn main() {\\n    println!(\\&quot;Hello world!\\&quot;);\\n}&quot;
    }
  ],
  &quot;ttlMs&quot;: 60000,
  &quot;cacheScope&quot;: &quot;private&quot;
} </code></pre><p>_meta?: ResultMetaObject</p><p>resultType: string</p><p>表示结果的类型，使客户端能够确定如何解析结果对象。</p><details class="mcp-en"><summary>英文对照</summary><p>Indicates the type of the result, which allows the client to determine how to parse the result object.</p></details><p>执行本协议版本的服务器 必须 包括此字段。 对于向后兼容，当客户端收到服务器执行更早协议版本的结果(不包括 <code>resultType</code> )时，客户端 必须 将缺字段作为 <code>&quot;complete&quot;</code> 处理。</p><details class="mcp-en"><summary>英文对照</summary><p>Servers implementing this protocol version MUST include this field. For backward compatibility, when a client receives a result from a server implementing an earlier protocol version (which does not include \`resultType\`), the client MUST treat the absent field as \`&quot;complete&quot;\`.</p></details><p>ttlMs: number</p><p>服务器给出的提示，表示客户端可缓存响应多久（毫秒）再重新获取。 语义学类似于HTTP缓存控制最大年龄。</p><details class="mcp-en"><summary>英文对照</summary><p>A hint from the server indicating how long (in milliseconds) the client MAY cache this response before re-fetching. Semantics are analogous to HTTP Cache-Control max-age.</p></details><p>0，反应 应该 被视为立即stale，客户端 可以 每次需要结果时都会重新拉近。</p><details class="mcp-en"><summary>英文对照</summary><p>If 0, The response SHOULD be considered immediately stale, The client MAY re-fetch every time the result is needed.</p></details><p>如果肯定，客户 应该 在收到回复后，认为这些数毫秒的结果是新鲜的。</p><details class="mcp-en"><summary>英文对照</summary><p>If positive, the client SHOULD consider the result fresh for this many milliseconds after receiving the response.</p></details><p>缓存范围：&quot;公&quot; QQ&quot;私&quot;</p><details class="mcp-en"><summary>英文对照</summary><p>cacheScope: &quot;public&quot; | &quot;private&quot;</p></details><p>表示缓存响应的预期范围，类似于HTTP <code>Cache-Control: public</code> vs <code>Cache-Control: private</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>Indicates the intended scope of the cached response, analogous to HTTP \`Cache-Control: public\` vs \`Cache-Control: private\`.</p></details><p><code>&quot;public&quot;</code> :该回复不包含用户特定数据。 任何客户端或中介(如共享网关，缓存代理) 可以 缓存响应，并跨授权背景服务。</p><details class="mcp-en"><summary>英文对照</summary><p>\`&quot;public&quot;\`: The response does not contain user-specific data. Any client or intermediary (e.g., shared gateway, caching proxy) MAY cache the response and serve it across authorization contexts.</p></details><p><code>&quot;private&quot;</code> :反应 可以 仅在同一授权范围内缓存和再利用。 Caches 不得 跨授权背景共享(例如，不同的访问符需要不同的缓存).</p><details class="mcp-en"><summary>英文对照</summary><p>\`&quot;private&quot;\`: The response MAY be cached and reused only within the same authorization context. Caches MUST NOT be shared across authorization contexts (e.g., a different access token requires a different cache).</p></details><p>内容：(电文资源 QQ BlobResourcents) []</p><details class="mcp-en"><summary>英文对照</summary><p>contents: (TextResourceContents | BlobResourceContents)[]</p></details><h2 id="resources-templates-list" tabindex="-1"><code>resources/templates/list</code> <a class="header-anchor" href="#resources-templates-list" aria-label="Permalink to &quot;\`resources/templates/list\`&quot;">​</a></h2><h3 id="listresourcetemplatesrequest" tabindex="-1"><code>ListResourceTemplatesRequest</code> <a class="header-anchor" href="#listresourcetemplatesrequest" aria-label="Permalink to &quot;\`ListResourceTemplatesRequest\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ListResourceTemplatesRequest {
  jsonrpc: &quot;2.0&quot;;
  id: RequestId;
  params: PaginatedRequestParams;
  method: &quot;resources/templates/list&quot;;
}</code></pre><p>客户端发送请求服务器拥有的资源模板列表。</p><details class="mcp-en"><summary>英文对照</summary><p>Sent from the client to request a list of resource templates the server has.</p></details><p>示例：列出资源模板请求</p><details class="mcp-en"><summary>英文对照</summary><p>Example: List resource templates request</p></details><p><em>typescript</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: &quot;list-resource-templates-example&quot;,
  &quot;method&quot;: &quot;resources/templates/list&quot;,
  &quot;params&quot;: {
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/protocolVersion&quot;: &quot;2026-07-28&quot;,
      &quot;io.modelcontextprotocol/clientInfo&quot;: {
        &quot;name&quot;: &quot;ExampleClient&quot;,
        &quot;version&quot;: &quot;1.0.0&quot;
      },
      &quot;io.modelcontextprotocol/clientCapabilities&quot;: {}
    }
  }
} </code></pre><p>jsonrpc:&quot;2.0&quot; (中文(简体) ).</p><details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: &quot;2.0&quot;</p></details><p>id: RequestId</p><p>params: PaginatedRequestParams</p><p>方法：“资源/电价/列表”</p><details class="mcp-en"><summary>英文对照</summary><p>method: &quot;resources/templates/list&quot;</p></details><h3 id="listresourcetemplatesresultresponse" tabindex="-1"><code>ListResourceTemplatesResultResponse</code> <a class="header-anchor" href="#listresourcetemplatesresultresponse" aria-label="Permalink to &quot;\`ListResourceTemplatesResultResponse\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ListResourceTemplatesResultResponse {
  jsonrpc: &quot;2.0&quot;;
  id: RequestId;
  result: ListResourceTemplatesResult;
}</code></pre><p>服务器对资源/ 模板/ 列表请求的成功响应。</p><details class="mcp-en"><summary>英文对照</summary><p>A successful response from the server for a resources/templates/list request.</p></details><p>示例：列出资源模板结果响应</p><details class="mcp-en"><summary>英文对照</summary><p>Example: List resource templates result response</p></details><p><em>typescript</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: &quot;list-resource-templates-example&quot;,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;complete&quot;,
    &quot;resourceTemplates&quot;: [
      {
        &quot;uriTemplate&quot;: &quot;file:///{path}&quot;,
        &quot;name&quot;: &quot;Project Files&quot;,
        &quot;title&quot;: &quot;Project Files&quot;,
        &quot;description&quot;: &quot;Access files in the project directory&quot;,
        &quot;mimeType&quot;: &quot;application/octet-stream&quot;,
        &quot;icons&quot;: [
          {
            &quot;src&quot;: &quot;https://example.com/folder-icon.png&quot;,
            &quot;mimeType&quot;: &quot;image/png&quot;,
            &quot;sizes&quot;: [&quot;48x48&quot;]
          }
        ]
      }
    ],
    &quot;ttlMs&quot;: 3600000,
    &quot;cacheScope&quot;: &quot;public&quot;
  }
} </code></pre><p>jsonrpc:&quot;2.0&quot; (中文(简体) ).</p><details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: &quot;2.0&quot;</p></details><p>id: RequestId</p><p>result: ListResourceTemplatesResult</p><h3 id="listresourcetemplatesresult" tabindex="-1"><code>ListResourceTemplatesResult</code> <a class="header-anchor" href="#listresourcetemplatesresult" aria-label="Permalink to &quot;\`ListResourceTemplatesResult\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ListResourceTemplatesResult {
  _meta?: ResultMetaObject;
  resultType: string;
  nextCursor?: string;
  ttlMs: number;
  cacheScope: &quot;public&quot; | &quot;private&quot;;
  resourceTemplates: ResourceTemplate[];
  [key: string]: unknown;
}</code></pre><p>服务器返回的结果用于资源/ 模板/ 列表请求。</p><details class="mcp-en"><summary>英文对照</summary><p>The result returned by the server for a resources/templates/list request.</p></details><p>示例：带有光标和 TTL 的资源模板列表</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Resource templates list with cursor and TTL</p></details><p><em>typescript</em></p><pre><code>{
  &quot;resultType&quot;: &quot;complete&quot;,
  &quot;resourceTemplates&quot;: [
    {
      &quot;uriTemplate&quot;: &quot;file:///{path}&quot;,
      &quot;name&quot;: &quot;Project Files&quot;,
      &quot;title&quot;: &quot;📁 Project Files&quot;,
      &quot;description&quot;: &quot;Access files in the project directory&quot;,
      &quot;mimeType&quot;: &quot;application/octet-stream&quot;,
      &quot;icons&quot;: [
        {
          &quot;src&quot;: &quot;https://example.com/folder-icon.png&quot;,
          &quot;mimeType&quot;: &quot;image/png&quot;,
          &quot;sizes&quot;: [&quot;48x48&quot;]
        }
      ]
    }
  ],
  &quot;nextCursor&quot;: &quot;next-page-cursor&quot;,
  &quot;ttlMs&quot;: 3600000,
  &quot;cacheScope&quot;: &quot;public&quot;
} </code></pre><p>_meta?: ResultMetaObject</p><p>resultType: string</p><p>表示结果的类型，使客户端能够确定如何解析结果对象。</p><details class="mcp-en"><summary>英文对照</summary><p>Indicates the type of the result, which allows the client to determine how to parse the result object.</p></details><p>执行本协议版本的服务器 必须 包括此字段。 对于向后兼容，当客户端收到服务器执行更早协议版本的结果(不包括 <code>resultType</code> )时，客户端 必须 将缺字段作为 <code>&quot;complete&quot;</code> 处理。</p><details class="mcp-en"><summary>英文对照</summary><p>Servers implementing this protocol version MUST include this field. For backward compatibility, when a client receives a result from a server implementing an earlier protocol version (which does not include \`resultType\`), the client MUST treat the absent field as \`&quot;complete&quot;\`.</p></details><p>nextCursor?: string</p><p>代表上次返回结果后 pagination 位置的不透明符号。 如果存在，可能有更多的成果。</p><details class="mcp-en"><summary>英文对照</summary><p>An opaque token representing the pagination position after the last returned result. If present, there may be more results available.</p></details><p>ttlMs: number</p><p>服务器给出的提示，表示客户端可缓存响应多久（毫秒）再重新获取。 语义学类似于HTTP缓存控制最大年龄。</p><details class="mcp-en"><summary>英文对照</summary><p>A hint from the server indicating how long (in milliseconds) the client MAY cache this response before re-fetching. Semantics are analogous to HTTP Cache-Control max-age.</p></details><p>0，反应 应该 被视为立即stale，客户端 可以 每次需要结果时都会重新拉近。</p><details class="mcp-en"><summary>英文对照</summary><p>If 0, The response SHOULD be considered immediately stale, The client MAY re-fetch every time the result is needed.</p></details><p>如果肯定，客户 应该 在收到回复后，认为这些数毫秒的结果是新鲜的。</p><details class="mcp-en"><summary>英文对照</summary><p>If positive, the client SHOULD consider the result fresh for this many milliseconds after receiving the response.</p></details><p>缓存范围：&quot;公&quot; QQ&quot;私&quot;</p><details class="mcp-en"><summary>英文对照</summary><p>cacheScope: &quot;public&quot; | &quot;private&quot;</p></details><p>表示缓存响应的预期范围，类似于HTTP <code>Cache-Control: public</code> vs <code>Cache-Control: private</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>Indicates the intended scope of the cached response, analogous to HTTP \`Cache-Control: public\` vs \`Cache-Control: private\`.</p></details><p><code>&quot;public&quot;</code> :该回复不包含用户特定数据。 任何客户端或中介(如共享网关，缓存代理) 可以 缓存响应，并跨授权背景服务。</p><details class="mcp-en"><summary>英文对照</summary><p>\`&quot;public&quot;\`: The response does not contain user-specific data. Any client or intermediary (e.g., shared gateway, caching proxy) MAY cache the response and serve it across authorization contexts.</p></details><p><code>&quot;private&quot;</code> :反应 可以 仅在同一授权范围内缓存和再利用。 Caches 不得 跨授权背景共享(例如，不同的访问符需要不同的缓存).</p><details class="mcp-en"><summary>英文对照</summary><p>\`&quot;private&quot;\`: The response MAY be cached and reused only within the same authorization context. Caches MUST NOT be shared across authorization contexts (e.g., a different access token requires a different cache).</p></details><p>resourceTemplates: ResourceTemplate[]</p><h3 id="resourcetemplate" tabindex="-1"><code>ResourceTemplate</code> <a class="header-anchor" href="#resourcetemplate" aria-label="Permalink to &quot;\`ResourceTemplate\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ResourceTemplate {
  icons?: Icon[];
  name: string;
  title?: string;
  uriTemplate: string;
  description?: string;
  mimeType?: string;
  annotations?: Annotations;
  _meta?: MetaObject;
}</code></pre><p>服务器上可用的资源模板描述。</p><details class="mcp-en"><summary>英文对照</summary><p>A template description for resources available on the server.</p></details><p>示例：带有说明的文件资源模板</p><details class="mcp-en"><summary>英文对照</summary><p>Example: File resource template with annotations</p></details><p><em>typescript</em></p><pre><code>{
  &quot;uriTemplate&quot;: &quot;file:///project/docs/{name}.md&quot;,
  &quot;name&quot;: &quot;project_docs&quot;,
  &quot;title&quot;: &quot;Project Documentation&quot;,
  &quot;description&quot;: &quot;Markdown documentation pages in the project directory&quot;,
  &quot;mimeType&quot;: &quot;text/markdown&quot;,
  &quot;annotations&quot;: {
    &quot;audience&quot;: [&quot;user&quot;, &quot;assistant&quot;],
    &quot;priority&quot;: 0.8
  }
} </code></pre><p>icons?: Icon[]</p><p>可选的一组大小图标，客户端可以在用户界面中显示。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional set of sized icons that the client can display in a user interface.</p></details><p>支持渲染图标的客户端 必须 至少支持以下的 MIME 类型：</p><details class="mcp-en"><summary>英文对照</summary><p>Clients that support rendering icons MUST support at least the following MIME types:</p></details><p><code>image/png</code> - PNG 图像(安全，普遍兼容)</p><details class="mcp-en"><summary>英文对照</summary><p>\`image/png\` - PNG images (safe, universal compatibility)</p></details><p><code>image/jpeg</code> (和 <code>image/jpg</code> ) - JPEG 图像(安全，通用兼容)</p><details class="mcp-en"><summary>英文对照</summary><p>\`image/jpeg\` (and \`image/jpg\`) - JPEG images (safe, universal compatibility)</p></details><p>支持渲染图标的客户端 应该 也支持：</p><details class="mcp-en"><summary>英文对照</summary><p>Clients that support rendering icons SHOULD also support:</p></details><p><code>image/svg+xml</code> - SVG图像(可缩放但需要安全防范)</p><details class="mcp-en"><summary>英文对照</summary><p>\`image/svg+xml\` - SVG images (scalable but requires security precautions)</p></details><p><code>image/webp</code> - WebP 图像(现代，高效格式)</p><details class="mcp-en"><summary>英文对照</summary><p>\`image/webp\` - WebP images (modern, efficient format)</p></details><p>name: string</p><p>用于程序或逻辑用途，但用作过去规范或倒置(如果标题不在场)中的显示名称。</p><details class="mcp-en"><summary>英文对照</summary><p>Intended for programmatic or logical use, but used as a display name in past specs or fallback (if title isn&#39;t present).</p></details><p>title?: string</p><p>用于UI和最终用户背景——优化后可以人读易懂，甚至不熟悉特定域名的用户也容易理解。</p><details class="mcp-en"><summary>英文对照</summary><p>Intended for UI and end-user contexts — optimized to be human-readable and easily understood, even by those unfamiliar with domain-specific terminology.</p></details><p>如果不提供，则应当使用名称来显示(工具除外，工具 <code>annotations.title</code> 应优先于使用 <code>name</code> ，如果存在的话).</p><details class="mcp-en"><summary>英文对照</summary><p>If not provided, the name should be used for display (except for Tool, where \`annotations.title\` should be given precedence over using \`name\`, if present).</p></details><p>uriTemplate: string</p><p>一个URI模板(根据 RFC 6570 )，可用于构建资源URI.</p><details class="mcp-en"><summary>英文对照</summary><p>A URI template (according to RFC 6570) that can be used to construct resource URIs.</p></details><p>description?: string</p><p>描述此模板的用途。</p><details class="mcp-en"><summary>英文对照</summary><p>A description of what this template is for.</p></details><p>客户端可以利用这个方法来提高LLM对现有资源的理解。 可以认为是&quot;物&quot;对模型。</p><details class="mcp-en"><summary>英文对照</summary><p>This can be used by clients to improve the LLM&#39;s understanding of available resources. It can be thought of like a &quot;hint&quot; to the model.</p></details><p>mimeType?: string</p><p>匹配此模板的所有资源的 MIME 类型。 只有在匹配此模板的所有资源都具有相同类型时，才应当包含此内容。</p><details class="mcp-en"><summary>英文对照</summary><p>The MIME type for all resources that match this template. This should only be included if all resources matching this template have the same type.</p></details><p>annotations?: Annotations</p><p>客户端的可选说明。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional annotations for the client.</p></details><p>_meta?: MetaObject</p><h2 id="roots-list" tabindex="-1"><code>roots/list</code> <a class="header-anchor" href="#roots-list" aria-label="Permalink to &quot;\`roots/list\`&quot;">​</a></h2><h3 id="listrootsrequest" tabindex="-1"><code>ListRootsRequest</code> <a class="header-anchor" href="#listrootsrequest" aria-label="Permalink to &quot;\`ListRootsRequest\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ListRootsRequest {
  method: &quot;roots/list&quot;;
  params?: { _meta?: MetaObject };
}</code></pre><p>从服务器发送请求客户端提供根 URI 列表。 根允许服务器请求特定的目录或文件操作。 根的一个常见例子是提供一套服务器应运行的寄存器或目录。</p><details class="mcp-en"><summary>英文对照</summary><p>Sent from the server to request a list of root URIs from the client. Roots allow servers to ask for specific directories or files to operate on. A common example for roots is providing a set of repositories or directories a server should operate on.</p></details><p>通常当服务器需要了解文件系统结构或访问客户端有权限读取的特定位置时，会使用这个请求。</p><details class="mcp-en"><summary>英文对照</summary><p>This request is typically used when the server needs to understand the file system structure or access specific locations that the client has permission to read from.</p></details><p>示例：列出根请求</p><details class="mcp-en"><summary>英文对照</summary><p>Example: List roots request</p></details><p><em>typescript</em></p><pre><code>{
  &quot;id&quot;: &quot;list-roots-example&quot;,
  &quot;method&quot;: &quot;roots/list&quot;
} </code></pre><p>已弃用</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details><p>已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details><p>方法：“ 根/ 列表 ”</p><details class="mcp-en"><summary>英文对照</summary><p>method: &quot;roots/list&quot;</p></details><p>参数：{ μta ?: Meta Object}</p><details class="mcp-en"><summary>英文对照</summary><p>params?: { _meta?: MetaObject }</p></details><h3 id="listrootsresult" tabindex="-1"><code>ListRootsResult</code> <a class="header-anchor" href="#listrootsresult" aria-label="Permalink to &quot;\`ListRootsResult\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ListRootsResult {
  roots: Root[];
  _meta?: MetaObject;
}</code></pre><p>客户端返回的结果用于请求根/ 列表。 这个结果包含一个Root对象的数组，每个代表一个根目录或服务器可以操作的文件。</p><details class="mcp-en"><summary>英文对照</summary><p>The result returned by the client for a roots/list request. This result contains an array of Root objects, each representing a root directory or file that the server can operate on.</p></details><p>示例：单一根目录</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Single root directory</p></details><p><em>typescript</em></p><pre><code>{
  &quot;roots&quot;: [
    {
      &quot;uri&quot;: &quot;file:///home/user/projects/myproject&quot;,
      &quot;name&quot;: &quot;My Project&quot;
    }
  ]
} </code></pre><p>示例：多个根目录</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Multiple root directories</p></details><p><em>typescript</em></p><pre><code>{
  &quot;roots&quot;: [
    {
      &quot;uri&quot;: &quot;file:///home/user/repos/frontend&quot;,
      &quot;name&quot;: &quot;Frontend Repository&quot;
    },
    {
      &quot;uri&quot;: &quot;file:///home/user/repos/backend&quot;,
      &quot;name&quot;: &quot;Backend Repository&quot;
    }
  ]
} </code></pre><p>已弃用</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details><p>已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details><p>roots: Root[]</p><p>_meta?: MetaObject</p><h3 id="root" tabindex="-1"><code>Root</code> <a class="header-anchor" href="#root" aria-label="Permalink to &quot;\`Root\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface Root {
  uri: string;
  name?: string;
  _meta?: MetaObject;
}</code></pre><p>代表服务器可以操作的根目录或文件。</p><details class="mcp-en"><summary>英文对照</summary><p>Represents a root directory or file that the server can operate on.</p></details><p>示例：项目目录根</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Project directory root</p></details><p><em>typescript</em></p><pre><code>{
  &quot;uri&quot;: &quot;file:///home/user/projects/myproject&quot;,
  &quot;name&quot;: &quot;My Project&quot;
} </code></pre><p>已弃用</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details><p>已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details><p>uri: string</p><p>URI识别根。 这必须从 <code>file://</code> 开始，暂时。 在未来版本的协议中，这种限制可能会放宽，以允许其他URI计划。</p><details class="mcp-en"><summary>英文对照</summary><p>The URI identifying the root. This must start with \`file://\` for now. This restriction may be relaxed in future versions of the protocol to allow other URI schemes.</p></details><p>name?: string</p><p>根的可选名称。 这可用于为根提供人可读的标识符，这可能有助于显示目的或用于在应用程序其他部分引用根。</p><details class="mcp-en"><summary>英文对照</summary><p>An optional name for the root. This can be used to provide a human-readable identifier for the root, which may be useful for display purposes or for referencing the root in other parts of the application.</p></details><p>_meta?: MetaObject</p><h2 id="sampling-createmessage" tabindex="-1"><code>sampling/createMessage</code> <a class="header-anchor" href="#sampling-createmessage" aria-label="Permalink to &quot;\`sampling/createMessage\`&quot;">​</a></h2><h3 id="createmessagerequest" tabindex="-1"><code>CreateMessageRequest</code> <a class="header-anchor" href="#createmessagerequest" aria-label="Permalink to &quot;\`CreateMessageRequest\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface CreateMessageRequest {
  method: &quot;sampling/createMessage&quot;;
  params: CreateMessageRequestParams;
}</code></pre><p>服务器请求通过客户端对 LLM 进行样本。 客户对选择哪种模式有充分的酌处权。 客户在开始采样前还应当告知用户，以便他们检查请求(人环)，并决定是否批准请求。</p><details class="mcp-en"><summary>英文对照</summary><p>A request from the server to sample an LLM via the client. The client has full discretion over which model to select. The client should also inform the user before beginning sampling, to allow them to inspect the request (human in the loop) and decide whether to approve it.</p></details><p>示例：抽样请求</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Sampling request</p></details><p><em>typescript</em></p><pre><code>{
  &quot;method&quot;: &quot;sampling/createMessage&quot;,
  &quot;params&quot;: {
    &quot;messages&quot;: [
      {
        &quot;role&quot;: &quot;user&quot;,
        &quot;content&quot;: {
          &quot;type&quot;: &quot;text&quot;,
          &quot;text&quot;: &quot;What is the capital of France?&quot;
        }
      }
    ],
    &quot;modelPreferences&quot;: {
      &quot;hints&quot;: [
        {
          &quot;name&quot;: &quot;claude-3-sonnet&quot;
        }
      ],
      &quot;intelligencePriority&quot;: 0.8,
      &quot;speedPriority&quot;: 0.5
    },
    &quot;systemPrompt&quot;: &quot;You are a helpful assistant.&quot;,
    &quot;maxTokens&quot;: 100
  }
} </code></pre><p>已弃用</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details><p>已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details><p>方法：“ 采样/ 创建Message ”</p><details class="mcp-en"><summary>英文对照</summary><p>method: &quot;sampling/createMessage&quot;</p></details><p>params: CreateMessageRequestParams</p><h3 id="createmessagerequestparams" tabindex="-1"><code>CreateMessageRequestParams</code> <a class="header-anchor" href="#createmessagerequestparams" aria-label="Permalink to &quot;\`CreateMessageRequestParams\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface CreateMessageRequestParams {
  messages: SamplingMessage[];
  modelPreferences?: ModelPreferences;
  systemPrompt?: string;
  includeContext?: &quot;none&quot; | &quot;thisServer&quot; | &quot;allServers&quot;;
  temperature?: number;
  maxTokens: number;
  stopSequences?: string[];
  metadata?: JSONObject;
  tools?: Tool[];
  toolChoice?: ToolChoice;
  _meta?: MetaObject;
}</code></pre><p>a <code>sampling/createMessage</code> 请求的参数。</p><details class="mcp-en"><summary>英文对照</summary><p>Parameters for a \`sampling/createMessage\` request.</p></details><p>示例：基本请求</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Basic request</p></details><p><em>typescript</em></p><pre><code>{
  &quot;messages&quot;: [
    {
      &quot;role&quot;: &quot;user&quot;,
      &quot;content&quot;: {
        &quot;type&quot;: &quot;text&quot;,
        &quot;text&quot;: &quot;What is the capital of France?&quot;
      }
    }
  ],
  &quot;modelPreferences&quot;: {
    &quot;hints&quot;: [
      {
        &quot;name&quot;: &quot;claude-3-sonnet&quot;
      }
    ],
    &quot;intelligencePriority&quot;: 0.8,
    &quot;speedPriority&quot;: 0.5
  },
  &quot;systemPrompt&quot;: &quot;You are a helpful assistant.&quot;,
  &quot;maxTokens&quot;: 100
} </code></pre><p>示例：与工具一起请求</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Request with tools</p></details><p><em>typescript</em></p><pre><code>{
  &quot;messages&quot;: [
    {
      &quot;role&quot;: &quot;user&quot;,
      &quot;content&quot;: {
        &quot;type&quot;: &quot;text&quot;,
        &quot;text&quot;: &quot;What&#39;s the weather like in Paris and London?&quot;
      }
    }
  ],
  &quot;tools&quot;: [
    {
      &quot;name&quot;: &quot;get_weather&quot;,
      &quot;description&quot;: &quot;Get current weather for a city&quot;,
      &quot;inputSchema&quot;: {
        &quot;type&quot;: &quot;object&quot;,
        &quot;properties&quot;: {
          &quot;city&quot;: {
            &quot;type&quot;: &quot;string&quot;,
            &quot;description&quot;: &quot;City name&quot;
          }
        },
        &quot;required&quot;: [&quot;city&quot;]
      }
    }
  ],
  &quot;toolChoice&quot;: {
    &quot;mode&quot;: &quot;auto&quot;
  },
  &quot;maxTokens&quot;: 1000
} </code></pre><p>实例：有工具成果的后续请求</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Follow-up request with tool results</p></details><p><em>typescript</em></p><pre><code>{
  &quot;messages&quot;: [
    {
      &quot;role&quot;: &quot;user&quot;,
      &quot;content&quot;: {
        &quot;type&quot;: &quot;text&quot;,
        &quot;text&quot;: &quot;What&#39;s the weather like in Paris and London?&quot;
      }
    },
    {
      &quot;role&quot;: &quot;assistant&quot;,
      &quot;content&quot;: [
        {
          &quot;type&quot;: &quot;tool_use&quot;,
          &quot;id&quot;: &quot;call_abc123&quot;,
          &quot;name&quot;: &quot;get_weather&quot;,
          &quot;input&quot;: { &quot;city&quot;: &quot;Paris&quot; }
        },
        {
          &quot;type&quot;: &quot;tool_use&quot;,
          &quot;id&quot;: &quot;call_def456&quot;,
          &quot;name&quot;: &quot;get_weather&quot;,
          &quot;input&quot;: { &quot;city&quot;: &quot;London&quot; }
        }
      ]
    },
    {
      &quot;role&quot;: &quot;user&quot;,
      &quot;content&quot;: [
        {
          &quot;type&quot;: &quot;tool_result&quot;,
          &quot;toolUseId&quot;: &quot;call_abc123&quot;,
          &quot;content&quot;: [
            {
              &quot;type&quot;: &quot;text&quot;,
              &quot;text&quot;: &quot;Weather in Paris: 18°C, partly cloudy&quot;
            }
          ]
        },
        {
          &quot;type&quot;: &quot;tool_result&quot;,
          &quot;toolUseId&quot;: &quot;call_def456&quot;,
          &quot;content&quot;: [
            {
              &quot;type&quot;: &quot;text&quot;,
              &quot;text&quot;: &quot;Weather in London: 15°C, rainy&quot;
            }
          ]
        }
      ]
    }
  ],
  &quot;tools&quot;: [
    {
      &quot;name&quot;: &quot;get_weather&quot;,
      &quot;description&quot;: &quot;Get current weather for a city&quot;,
      &quot;inputSchema&quot;: {
        &quot;type&quot;: &quot;object&quot;,
        &quot;properties&quot;: {
          &quot;city&quot;: { &quot;type&quot;: &quot;string&quot; }
        },
        &quot;required&quot;: [&quot;city&quot;]
      }
    }
  ],
  &quot;maxTokens&quot;: 1000
} </code></pre><p>已弃用</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details><p>已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details><p>messages: SamplingMessage[]</p><p>modelPreferences?: ModelPreferences</p><p>服务器的首选选择模式。 客户端 可以 忽略了这些偏好。</p><details class="mcp-en"><summary>英文对照</summary><p>The server&#39;s preferences for which model to select. The client MAY ignore these preferences.</p></details><p>systemPrompt?: string</p><p>一种可选系统会提示服务器想要用于采样。 客户端 可以 修改或省略此提示。</p><details class="mcp-en"><summary>英文对照</summary><p>An optional system prompt the server wants to use for sampling. The client MAY modify or omit this prompt.</p></details><p>包括康特文?:&quot;无&quot; &quot;这个服务员&quot; &quot;所有服务员&quot;</p><details class="mcp-en"><summary>英文对照</summary><p>includeContext?: &quot;none&quot; | &quot;thisServer&quot; | &quot;allServers&quot;</p></details><p>请求包含一个或多个 MCP 服务器(包括调用器)的上下文，该上下文将附在提示上。 客户 可以 忽略了这一请求。</p><details class="mcp-en"><summary>英文对照</summary><p>A request to include context from one or more MCP servers (including the caller), to be attached to the prompt. The client MAY ignore this request.</p></details><p>默认是 <code>&quot;none&quot;</code> . 值 <code>&quot;thisServer&quot;</code> 和 <code>&quot;allServers&quot;</code> 被弃用 ( SEP - 2596):服务器 应该 省略此字段或使用 <code>&quot;none&quot;</code> , 应该 只有在客户端宣布客户端Capabilitys.sampling.context时才使用已弃用的值。</p><details class="mcp-en"><summary>英文对照</summary><p>Default is \`&quot;none&quot;\`. The values \`&quot;thisServer&quot;\` and \`&quot;allServers&quot;\` are deprecated (SEP-2596): servers SHOULD omit this field or use \`&quot;none&quot;\`, and SHOULD only use the deprecated values if the client declares ClientCapabilities.sampling.context.</p></details><p>已弃用</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details><p><code>&quot;thisServer&quot;</code> 和 <code>&quot;allServers&quot;</code> 自 2025-11-25 起已不建议使用（SEP-2596），最迟会随采样功能一同移除（SEP-2577）。 关闭此字段或使用 <code>&quot;none&quot;</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>The \`&quot;thisServer&quot;\` and \`&quot;allServers&quot;\` values are deprecated as of protocol version 2025-11-25 (SEP-2596) and will be removed no later than the Sampling feature itself (SEP-2577). Omit this field or use \`&quot;none&quot;\`.</p></details><p>temperature?: number</p><p>maxTokens: number</p><p>请求的样本代号最大数量(以防止离家完成).</p><details class="mcp-en"><summary>英文对照</summary><p>The requested maximum number of tokens to sample (to prevent runaway completions).</p></details><p>客户 可以 选择比要求的最高点少抽一些的符号。</p><details class="mcp-en"><summary>英文对照</summary><p>The client MAY choose to sample fewer tokens than the requested maximum.</p></details><p>停止顺序 ?: 字符串 []</p><details class="mcp-en"><summary>英文对照</summary><p>stopSequences?: string[]</p></details><p>metadata?: JSONObject</p><p>可选元数据通过LLM提供者。 此元数据的格式是针对提供者的。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional metadata to pass through to the LLM provider. The format of this metadata is provider-specific.</p></details><p>tools?: Tool[]</p><p>模型在生成时可能使用的工具。 服务器 不得 提供此字段，除非客户端声明客户端Capabilitys.sampling.tools.</p><details class="mcp-en"><summary>英文对照</summary><p>Tools that the model may use during generation. Servers MUST NOT provide this field unless the client declares ClientCapabilities.sampling.tools.</p></details><p>toolChoice?: ToolChoice</p><p>控制模型如何使用工具。 服务器 不得 提供此字段，除非客户端声明客户端Capabilitys.sampling.tools. 默认是 <code>{ mode: &quot;auto&quot; }</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>Controls how the model uses tools. Servers MUST NOT provide this field unless the client declares ClientCapabilities.sampling.tools. Default is \`{ mode: &quot;auto&quot; }\`.</p></details><p>_meta?: MetaObject</p><h3 id="createmessageresult" tabindex="-1"><code>CreateMessageResult</code> <a class="header-anchor" href="#createmessageresult" aria-label="Permalink to &quot;\`CreateMessageResult\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface CreateMessageResult {
  model: string;
  stopReason?: string;
  role: Role;
  content: SamplingMessageContentBlock | SamplingMessageContentBlock[];
  _meta?: MetaObject;
}</code></pre><p>客户端返回的样本/创建Message请求结果。 客户端在返回被抽查的信息之前应当告知用户，让他们检查响应(在循环中的人)，并决定是否允许服务器看到。</p><details class="mcp-en"><summary>英文对照</summary><p>The result returned by the client for a sampling/createMessage request. The client should inform the user before returning the sampled message, to allow them to inspect the response (human in the loop) and decide whether to allow the server to see it.</p></details><p>示例：文本响应</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Text response</p></details><p><em>typescript</em></p><pre><code>{
  &quot;role&quot;: &quot;assistant&quot;,
  &quot;content&quot;: {
    &quot;type&quot;: &quot;text&quot;,
    &quot;text&quot;: &quot;The capital of France is Paris.&quot;
  },
  &quot;model&quot;: &quot;claude-3-sonnet-20240307&quot;,
  &quot;stopReason&quot;: &quot;endTurn&quot;
} </code></pre><p>示例：工具使用响应</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Tool use response</p></details><p><em>typescript</em></p><pre><code>{
  &quot;role&quot;: &quot;assistant&quot;,
  &quot;content&quot;: [
    {
      &quot;type&quot;: &quot;tool_use&quot;,
      &quot;id&quot;: &quot;call_abc123&quot;,
      &quot;name&quot;: &quot;get_weather&quot;,
      &quot;input&quot;: {
        &quot;city&quot;: &quot;Paris&quot;
      }
    },
    {
      &quot;type&quot;: &quot;tool_use&quot;,
      &quot;id&quot;: &quot;call_def456&quot;,
      &quot;name&quot;: &quot;get_weather&quot;,
      &quot;input&quot;: {
        &quot;city&quot;: &quot;London&quot;
      }
    }
  ],
  &quot;model&quot;: &quot;claude-3-sonnet-20240307&quot;,
  &quot;stopReason&quot;: &quot;toolUse&quot;
} </code></pre><p>示例：工具使用后的最后答复</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Final response after tool use</p></details><p><em>typescript</em></p><pre><code>{
  &quot;role&quot;: &quot;assistant&quot;,
  &quot;content&quot;: {
    &quot;type&quot;: &quot;text&quot;,
    &quot;text&quot;: &quot;Based on the current weather data:\\n\\n- **Paris**: 18°C and partly cloudy - quite pleasant!\\n- **London**: 15°C and rainy - you&#39;ll want an umbrella.\\n\\nParis has slightly warmer and drier conditions today.&quot;
  },
  &quot;model&quot;: &quot;claude-3-sonnet-20240307&quot;,
  &quot;stopReason&quot;: &quot;endTurn&quot;
} </code></pre><p>已弃用</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details><p>已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details><p>model: string</p><p>生成消息的模型名称。</p><details class="mcp-en"><summary>英文对照</summary><p>The name of the model that generated the message.</p></details><p>stopReason?: string</p><p>采样停止的原因，如果知道的话。</p><details class="mcp-en"><summary>英文对照</summary><p>The reason why sampling stopped, if known.</p></details><p>标准值：</p><details class="mcp-en"><summary>英文对照</summary><p>Standard values:</p></details><p><code>&quot;endTurn&quot;</code> :助手轮到的自然结束。</p><details class="mcp-en"><summary>英文对照</summary><p>\`&quot;endTurn&quot;\`: Natural end of the assistant&#39;s turn</p></details><p><code>&quot;stopSequence&quot;</code> :遇到停序</p><details class="mcp-en"><summary>英文对照</summary><p>\`&quot;stopSequence&quot;\`: A stop sequence was encountered</p></details><p><code>&quot;maxTokens&quot;</code> : 达到了最大符号限制</p><details class="mcp-en"><summary>英文对照</summary><p>\`&quot;maxTokens&quot;\`: Maximum token limit was reached</p></details><p><code>&quot;toolUse&quot;</code> :模型想要使用一个或多个工具</p><details class="mcp-en"><summary>英文对照</summary><p>\`&quot;toolUse&quot;\`: The model wants to use one or more tools</p></details><p>此字段是一个开放字符串，允许有特定提供者的停止原因。</p><details class="mcp-en"><summary>英文对照</summary><p>This field is an open string to allow for provider-specific stop reasons.</p></details><p>role: Role</p><p>内容：抽样Message ContentBlock 抽样Message ContentBlock[]</p><details class="mcp-en"><summary>英文对照</summary><p>content: SamplingMessageContentBlock | SamplingMessageContentBlock[]</p></details><p>_meta?: MetaObject</p><h3 id="modelhint" tabindex="-1"><code>ModelHint</code> <a class="header-anchor" href="#modelhint" aria-label="Permalink to &quot;\`ModelHint\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ModelHint {
  name?: string;
}</code></pre><p>用于模型选择的提示。</p><details class="mcp-en"><summary>英文对照</summary><p>Hints to use for model selection.</p></details><p>这里未声明的密钥目前被 spec 忽略，由客户端解释。</p><details class="mcp-en"><summary>英文对照</summary><p>Keys not declared here are currently left unspecified by the spec and are up to the client to interpret.</p></details><p>已弃用</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details><p>已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details><p>name?: string</p><p>模型名称的提示。</p><details class="mcp-en"><summary>英文对照</summary><p>A hint for a model name.</p></details><p>客户 应该 将此作为模型名称的子串;例如：</p><details class="mcp-en"><summary>英文对照</summary><p>The client SHOULD treat this as a substring of a model name; for example:</p></details><p><code>claude-3-5-sonnet</code> 应匹配 <code>claude-3-5-sonnet-20241022</code></p><details class="mcp-en"><summary>英文对照</summary><p>\`claude-3-5-sonnet\` should match \`claude-3-5-sonnet-20241022\`</p></details><p><code>sonnet</code> 应匹配 <code>claude-3-5-sonnet-20241022</code> , <code>claude-3-sonnet-20240229</code> 等。</p><details class="mcp-en"><summary>英文对照</summary><p>\`sonnet\` should match \`claude-3-5-sonnet-20241022\`, \`claude-3-sonnet-20240229\`, etc.</p></details><p><code>claude</code> 应该与任何Claude模型相匹配</p><details class="mcp-en"><summary>英文对照</summary><p>\`claude\` should match any Claude model</p></details><p>客户端 可以 还将字符串映射到不同的提供者的模型名称或不同的模型家族，只要它填补了类似的优势;例如：</p><details class="mcp-en"><summary>英文对照</summary><p>The client MAY also map the string to a different provider&#39;s model name or a different model family, as long as it fills a similar niche; for example:</p></details><p><code>gemini-1.5-flash</code> 可以匹配 <code>claude-3-haiku-20240307</code></p><details class="mcp-en"><summary>英文对照</summary><p>\`gemini-1.5-flash\` could match \`claude-3-haiku-20240307\`</p></details><h3 id="modelpreferences" tabindex="-1"><code>ModelPreferences</code> <a class="header-anchor" href="#modelpreferences" aria-label="Permalink to &quot;\`ModelPreferences\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ModelPreferences {
  hints?: ModelHint[];
  costPriority?: number;
  speedPriority?: number;
  intelligencePriority?: number;
}</code></pre><p>服务器对模型选择的偏好，在采样时向客户端请求。</p><details class="mcp-en"><summary>英文对照</summary><p>The server&#39;s preferences for model selection, requested of the client during sampling.</p></details><p>因为LLM可以沿着多个维度来变化，所以选择&quot;最佳&quot;模式很少是直截了当的。 不同模式在不同领域表现突出，有些模式速度快，但能力差，另一些模式能力强，但费用高，等等。 这个接口使服务器能够表达其在多个维度上的轻重缓急，帮助客户端为它们的使用量做出适当的选择。</p><details class="mcp-en"><summary>英文对照</summary><p>Because LLMs can vary along multiple dimensions, choosing the &quot;best&quot; model is rarely straightforward. Different models excel in different areas—some are faster but less capable, others are more capable but more expensive, and so on. This interface allows servers to express their priorities across multiple dimensions to help clients make an appropriate selection for their use case.</p></details><p>这些偏好总是建议性的。 客户 可以 忽略了他们。 客户还须决定如何解释这些优惠，以及如何在优惠与其他考虑之间取得平衡。</p><details class="mcp-en"><summary>英文对照</summary><p>These preferences are always advisory. The client MAY ignore them. It is also up to the client to decide how to interpret these preferences and how to balance them against other considerations.</p></details><p>示例：带有提示和优先级</p><details class="mcp-en"><summary>英文对照</summary><p>Example: With hints and priorities</p></details><p><em>typescript</em></p><pre><code>{
  &quot;hints&quot;: [
    { &quot;name&quot;: &quot;claude-3-sonnet&quot; },
    { &quot;name&quot;: &quot;claude&quot; }
  ],
  &quot;costPriority&quot;: 0.3,
  &quot;speedPriority&quot;: 0.8,
  &quot;intelligencePriority&quot;: 0.5
} </code></pre><p>已弃用</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details><p>已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details><p>hints?: ModelHint[]</p><p>用于模型选择的可选提示。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional hints to use for model selection.</p></details><p>如果指定了多个提示，客户端 必须 会按顺序评价(如第一次匹配被取).</p><details class="mcp-en"><summary>英文对照</summary><p>If multiple hints are specified, the client MUST evaluate them in order (such that the first match is taken).</p></details><p>客户端 应该 将这些提示放在数字优先级之上，但 可以 仍然使用优先级从模棱两可的匹配中选择。</p><details class="mcp-en"><summary>英文对照</summary><p>The client SHOULD prioritize these hints over the numeric priorities, but MAY still use the priorities to select from ambiguous matches.</p></details><p>costPriority?: number</p><p>选择模型时要花多少钱优先排序。 0的值表示成本并不重要，而1的值表示成本是最重要的因素。</p><details class="mcp-en"><summary>英文对照</summary><p>How much to prioritize cost when selecting a model. A value of 0 means cost is not important, while a value of 1 means cost is the most important factor.</p></details><p>speedPriority?: number</p><p>在选择模型时，需要优先多少采样速度(纬度). 0的值表示速度并不重要，而1的值表示速度则是最重要的因素。</p><details class="mcp-en"><summary>英文对照</summary><p>How much to prioritize sampling speed (latency) when selecting a model. A value of 0 means speed is not important, while a value of 1 means speed is the most important factor.</p></details><p>intelligencePriority?: number</p><p>在选择模型时，需要多少优先情报和能力。 0值意味着智能不重要，而1值意味着智能是最重要的因素。</p><details class="mcp-en"><summary>英文对照</summary><p>How much to prioritize intelligence and capabilities when selecting a model. A value of 0 means intelligence is not important, while a value of 1 means intelligence is the most important factor.</p></details><h3 id="samplingmessage" tabindex="-1"><code>SamplingMessage</code> <a class="header-anchor" href="#samplingmessage" aria-label="Permalink to &quot;\`SamplingMessage\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface SamplingMessage {
  role: Role;
  content: SamplingMessageContentBlock | SamplingMessageContentBlock[];
  _meta?: MetaObject;
}</code></pre><p>描述向液态气压推进器发送或从该设备收到的电文。</p><details class="mcp-en"><summary>英文对照</summary><p>Describes a message issued to or received from an LLM API.</p></details><p>示例：单一内容块</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Single content block</p></details><p><em>typescript</em></p><pre><code>{
  &quot;role&quot;: &quot;user&quot;,
  &quot;content&quot;: {
    &quot;type&quot;: &quot;text&quot;,
    &quot;text&quot;: &quot;What is the capital of France?&quot;
  }
} </code></pre><p>示例：多个内容块</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Multiple content blocks</p></details><p><em>typescript</em></p><pre><code>{
  &quot;role&quot;: &quot;user&quot;,
  &quot;content&quot;: [
    {
      &quot;type&quot;: &quot;tool_result&quot;,
      &quot;toolUseId&quot;: &quot;call_123&quot;,
      &quot;content&quot;: [{ &quot;type&quot;: &quot;text&quot;, &quot;text&quot;: &quot;Result 1&quot; }]
    },
    {
      &quot;type&quot;: &quot;tool_result&quot;,
      &quot;toolUseId&quot;: &quot;call_456&quot;,
      &quot;content&quot;: [{ &quot;type&quot;: &quot;text&quot;, &quot;text&quot;: &quot;Result 2&quot; }]
    }
  ]
} </code></pre><p>已弃用</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details><p>已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details><p>role: Role</p><p>内容：抽样Message ContentBlock 抽样Message ContentBlock[]</p><details class="mcp-en"><summary>英文对照</summary><p>content: SamplingMessageContentBlock | SamplingMessageContentBlock[]</p></details><p>_meta?: MetaObject</p><h3 id="samplingmessagecontentblock" tabindex="-1"><code>SamplingMessageContentBlock</code> <a class="header-anchor" href="#samplingmessagecontentblock" aria-label="Permalink to &quot;\`SamplingMessageContentBlock\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>SamplingMessageContentBlock:
  | TextContent
  | ImageContent
  | AudioContent
  | ToolUseContent
  | ToolResultContent</code></pre><p>已弃用</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details><p>已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details><h3 id="toolchoice" tabindex="-1"><code>ToolChoice</code> <a class="header-anchor" href="#toolchoice" aria-label="Permalink to &quot;\`ToolChoice\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ToolChoice {
  mode?: &quot;none&quot; | &quot;required&quot; | &quot;auto&quot;;
}</code></pre><p>用于采样请求的控制工具选择行为。</p><details class="mcp-en"><summary>英文对照</summary><p>Controls tool selection behavior for sampling requests.</p></details><p>已弃用</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details><p>已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details><p>模式?:“无” +“需要” +“自动”</p><details class="mcp-en"><summary>英文对照</summary><p>mode?: &quot;none&quot; | &quot;required&quot; | &quot;auto&quot;</p></details><p>控制工具使用模型的能力：</p><details class="mcp-en"><summary>英文对照</summary><p>Controls the tool use ability of the model:</p></details><p><code>&quot;auto&quot;</code> :模型决定是否使用工具(默认)</p><details class="mcp-en"><summary>英文对照</summary><p>\`&quot;auto&quot;\`: Model decides whether to use tools (default)</p></details><p><code>&quot;required&quot;</code> :模型 必须 在完成前至少使用一个工具</p><details class="mcp-en"><summary>英文对照</summary><p>\`&quot;required&quot;\`: Model MUST use at least one tool before completing</p></details><p><code>&quot;none&quot;</code> :型号 不得 使用任何工具</p><details class="mcp-en"><summary>英文对照</summary><p>\`&quot;none&quot;\`: Model MUST NOT use any tools</p></details><h3 id="toolresultcontent" tabindex="-1"><code>ToolResultContent</code> <a class="header-anchor" href="#toolresultcontent" aria-label="Permalink to &quot;\`ToolResultContent\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ToolResultContent {
  type: &quot;tool_result&quot;;
  toolUseId: string;
  content: ContentBlock[];
  structuredContent?: unknown;
  isError?: boolean;
  _meta?: MetaObject;
}</code></pre><p>工具使用的结果，由用户提供回助手。</p><details class="mcp-en"><summary>英文对照</summary><p>The result of a tool use, provided by the user back to the assistant.</p></details><p>示例： <code>get_weather</code> 工具结果</p><details class="mcp-en"><summary>英文对照</summary><p>Example: \`get_weather\` tool result</p></details><p><em>typescript</em></p><pre><code>{
  &quot;type&quot;: &quot;tool_result&quot;,
  &quot;toolUseId&quot;: &quot;call_abc123&quot;,
  &quot;content&quot;: [
    {
      &quot;type&quot;: &quot;text&quot;,
      &quot;text&quot;: &quot;Weather in Paris: 18°C, partly cloudy&quot;
    }
  ]
} </code></pre><p>已弃用</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details><p>已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details><p>类型：“ 工具_结果 ”</p><details class="mcp-en"><summary>英文对照</summary><p>type: &quot;tool_result&quot;</p></details><p>toolUseId: string</p><p>工具的ID使用此结果对应。</p><details class="mcp-en"><summary>英文对照</summary><p>The ID of the tool use this result corresponds to.</p></details><p>这 必须 匹配了之前工具使用关联的ID.</p><details class="mcp-en"><summary>英文对照</summary><p>This MUST match the ID from a previous ToolUseContent.</p></details><p>content: ContentBlock[]</p><p>工具使用的无结构结果内容。</p><details class="mcp-en"><summary>英文对照</summary><p>The unstructured result content of the tool use.</p></details><p>这与CallToolResult.content格式相同，可以包括文本，图像，音频，资源链接，以及嵌入式资源。</p><details class="mcp-en"><summary>英文对照</summary><p>This has the same format as CallToolResult.content and can include text, images, audio, resource links, and embedded resources.</p></details><p>结构</p><details class="mcp-en"><summary>英文对照</summary><p>structuredContent?: unknown</p></details><p>结构化结果可选值。</p><details class="mcp-en"><summary>英文对照</summary><p>An optional structured result value.</p></details><p>这可以是任意的JSON值(对象，阵列，字符串，数字，布尔值，或无效). 如果工具定义了一个工具。outputSchema，则此 应该 符合该计划。</p><details class="mcp-en"><summary>英文对照</summary><p>This can be any JSON value (object, array, string, number, boolean, or null). If the tool defined an Tool.outputSchema, this SHOULD conform to that schema.</p></details><p>isError?: boolean</p><p>工具使用是否导致错误。</p><details class="mcp-en"><summary>英文对照</summary><p>Whether the tool use resulted in an error.</p></details><p>如果为真，则内容通常会描述所发生的错误。 默认：假</p><details class="mcp-en"><summary>英文对照</summary><p>If true, the content typically describes the error that occurred. Default: false</p></details><p>_meta?: MetaObject</p><p>关于工具结果的可选元数据。 客户端 应该 在将工具结果写入后续的采样请求时保留此字段，以允许缓存优化。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional metadata about the tool result. Clients SHOULD preserve this field when including tool results in subsequent sampling requests to enable caching optimizations.</p></details><h3 id="toolusecontent" tabindex="-1"><code>ToolUseContent</code> <a class="header-anchor" href="#toolusecontent" aria-label="Permalink to &quot;\`ToolUseContent\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ToolUseContent {
  type: &quot;tool_use&quot;;
  id: string;
  name: string;
  input: { [key: string]: unknown };
  _meta?: MetaObject;
}</code></pre><p>助理请求调用工具。</p><details class="mcp-en"><summary>英文对照</summary><p>A request from the assistant to call a tool.</p></details><p>示例： <code>get_weather</code> 工具使用</p><details class="mcp-en"><summary>英文对照</summary><p>Example: \`get_weather\` tool use</p></details><p><em>typescript</em></p><pre><code>{
  &quot;type&quot;: &quot;tool_use&quot;,
  &quot;id&quot;: &quot;call_abc123&quot;,
  &quot;name&quot;: &quot;get_weather&quot;,
  &quot;input&quot;: {
    &quot;city&quot;: &quot;Paris&quot;
  }
} </code></pre><p>已弃用</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details><p>已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details><p>类型：“ 工具_ 使用”</p><details class="mcp-en"><summary>英文对照</summary><p>type: &quot;tool_use&quot;</p></details><p>id: string</p><p>此工具使用的唯一标识符。</p><details class="mcp-en"><summary>英文对照</summary><p>A unique identifier for this tool use.</p></details><p>这个ID用来匹配工具结果和它们相应的工具用途。</p><details class="mcp-en"><summary>英文对照</summary><p>This ID is used to match tool results to their corresponding tool uses.</p></details><p>name: string</p><p>调用工具的名称。</p><details class="mcp-en"><summary>英文对照</summary><p>The name of the tool to call.</p></details><p>输入：{[关键：字符串]: 未知 }</p><details class="mcp-en"><summary>英文对照</summary><p>input: { [key: string]: unknown }</p></details><p>传递到工具的参数，符合工具的输入方案。</p><details class="mcp-en"><summary>英文对照</summary><p>The arguments to pass to the tool, conforming to the tool&#39;s input schema.</p></details><p>_meta?: MetaObject</p><p>关于工具使用的可选元数据。 客户端 应该 在后续的采样请求中包含工具使用以允许缓存优化时，保留此字段。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional metadata about the tool use. Clients SHOULD preserve this field when including tool uses in subsequent sampling requests to enable caching optimizations.</p></details><h2 id="server-discover" tabindex="-1"><code>server/discover</code> <a class="header-anchor" href="#server-discover" aria-label="Permalink to &quot;\`server/discover\`&quot;">​</a></h2><h3 id="discoverrequest" tabindex="-1"><code>DiscoverRequest</code> <a class="header-anchor" href="#discoverrequest" aria-label="Permalink to &quot;\`DiscoverRequest\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface DiscoverRequest {
  jsonrpc: &quot;2.0&quot;;
  id: RequestId;
  method: &quot;server/discover&quot;;
  params: RequestParams;
}</code></pre><p>客户端请求服务器为其支持的协议版本，能力，以及其他元数据做广告。 服务器 必须 执行 <code>server/discover</code> . 可以 客户端称它，但不要求它——版本谈判也可以通过每请求进行内在化 <code>_meta</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>A request from the client asking the server to advertise its supported protocol versions, capabilities, and other metadata. Servers MUST implement \`server/discover\`. Clients MAY call it but are not required to — version negotiation can also happen inline via per-request \`_meta\`.</p></details><p>示例：发现请求</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Discover request</p></details><p><em>typescript</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: &quot;discover-1&quot;,
  &quot;method&quot;: &quot;server/discover&quot;,
  &quot;params&quot;: {
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/protocolVersion&quot;: &quot;2026-07-28&quot;,
      &quot;io.modelcontextprotocol/clientInfo&quot;: {
        &quot;name&quot;: &quot;ExampleClient&quot;,
        &quot;version&quot;: &quot;1.0.0&quot;
      },
      &quot;io.modelcontextprotocol/clientCapabilities&quot;: {}
    }
  }
} </code></pre><p>jsonrpc:&quot;2.0&quot; (中文(简体) ).</p><details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: &quot;2.0&quot;</p></details><p>id: RequestId</p><p>方法：“服务器/发现”</p><details class="mcp-en"><summary>英文对照</summary><p>method: &quot;server/discover&quot;</p></details><p>params: RequestParams</p><h3 id="discoverresultresponse" tabindex="-1"><code>DiscoverResultResponse</code> <a class="header-anchor" href="#discoverresultresponse" aria-label="Permalink to &quot;\`DiscoverResultResponse\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface DiscoverResultResponse {
  jsonrpc: &quot;2.0&quot;;
  id: RequestId;
  result: DiscoverResult;
}</code></pre><p>服务器对服务器/发现请求的成功响应。</p><details class="mcp-en"><summary>英文对照</summary><p>A successful response from the server for a server/discover request.</p></details><p>示例：发现结果响应</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Discover result response</p></details><p><em>typescript</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: &quot;discover-1&quot;,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;complete&quot;,
    &quot;supportedVersions&quot;: [&quot;2026-07-28&quot;],
    &quot;capabilities&quot;: {
      &quot;tools&quot;: {},
      &quot;resources&quot;: {}
    },
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/serverInfo&quot;: {
        &quot;name&quot;: &quot;ExampleServer&quot;,
        &quot;version&quot;: &quot;1.0.0&quot;
      }
    },
    &quot;ttlMs&quot;: 3600000,
    &quot;cacheScope&quot;: &quot;public&quot;
  }
} </code></pre><p>jsonrpc:&quot;2.0&quot; (中文(简体) ).</p><details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: &quot;2.0&quot;</p></details><p>id: RequestId</p><p>result: DiscoverResult</p><h3 id="discoverresult" tabindex="-1"><code>DiscoverResult</code> <a class="header-anchor" href="#discoverresult" aria-label="Permalink to &quot;\`DiscoverResult\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface DiscoverResult {
  _meta?: ResultMetaObject;
  resultType: string;
  supportedVersions: string[];
  capabilities: ServerCapabilities;
  instructions?: string;
  ttlMs: number;
  cacheScope: &quot;public&quot; | &quot;private&quot;;
  [key: string]: unknown;
}</code></pre><p>服务器返回的结果用于服务器/发现请求。</p><details class="mcp-en"><summary>英文对照</summary><p>The result returned by the server for a server/discover request.</p></details><p>示例：服务器能力发现</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Server capabilities discovery</p></details><p><em>typescript</em></p><pre><code>{
  &quot;resultType&quot;: &quot;complete&quot;,
  &quot;supportedVersions&quot;: [&quot;2026-07-28&quot;],
  &quot;capabilities&quot;: {
    &quot;tools&quot;: {},
    &quot;resources&quot;: {}
  },
  &quot;_meta&quot;: {
    &quot;io.modelcontextprotocol/serverInfo&quot;: {
      &quot;name&quot;: &quot;ExampleServer&quot;,
      &quot;version&quot;: &quot;1.0.0&quot;
    }
  },
  &quot;instructions&quot;: &quot;This server provides weather and resource utilities. Prefer \`get_weather\` for forecast lookups.&quot;,
  &quot;ttlMs&quot;: 3600000,
  &quot;cacheScope&quot;: &quot;public&quot;
} </code></pre><p>_meta?: ResultMetaObject</p><p>resultType: string</p><p>表示结果的类型，使客户端能够确定如何解析结果对象。</p><details class="mcp-en"><summary>英文对照</summary><p>Indicates the type of the result, which allows the client to determine how to parse the result object.</p></details><p>执行本协议版本的服务器 必须 包括此字段。 对于向后兼容，当客户端收到服务器执行更早协议版本的结果(不包括 <code>resultType</code> )时，客户端 必须 将缺字段作为 <code>&quot;complete&quot;</code> 处理。</p><details class="mcp-en"><summary>英文对照</summary><p>Servers implementing this protocol version MUST include this field. For backward compatibility, when a client receives a result from a server implementing an earlier protocol version (which does not include \`resultType\`), the client MUST treat the absent field as \`&quot;complete&quot;\`.</p></details><p>支持的版本：字符串 []</p><details class="mcp-en"><summary>英文对照</summary><p>supportedVersions: string[]</p></details><p>MCP 协议版本此服务器支持。 客户端应当从此列表中选择一个版本，用于后续请求。</p><details class="mcp-en"><summary>英文对照</summary><p>MCP Protocol Versions this server supports. The client should choose a version from this list for use in subsequent requests.</p></details><p>capabilities: ServerCapabilities</p><p>服务器的能力。</p><details class="mcp-en"><summary>英文对照</summary><p>The capabilities of the server.</p></details><p>instructions?: string</p><p>自然语言指南描述服务器及其特征。</p><details class="mcp-en"><summary>英文对照</summary><p>Natural-language guidance describing the server and its features.</p></details><p>客户端可以利用这个方法来提高LLM对可用工具的理解(例如，通过将其纳入一个系统即时). 它应侧重于有助于模型有效利用服务器的信息，不应重复工具描述中已经提供的信息。</p><details class="mcp-en"><summary>英文对照</summary><p>This can be used by clients to improve an LLM&#39;s understanding of available tools (e.g., by including it in a system prompt). It should focus on information that helps the model use the server effectively and should not duplicate information already in tool descriptions.</p></details><p>ttlMs: number</p><p>服务器给出的提示，表示客户端可缓存响应多久（毫秒）再重新获取。 语义学类似于HTTP缓存控制最大年龄。</p><details class="mcp-en"><summary>英文对照</summary><p>A hint from the server indicating how long (in milliseconds) the client MAY cache this response before re-fetching. Semantics are analogous to HTTP Cache-Control max-age.</p></details><p>0，反应 应该 被视为立即stale，客户端 可以 每次需要结果时都会重新拉近。</p><details class="mcp-en"><summary>英文对照</summary><p>If 0, The response SHOULD be considered immediately stale, The client MAY re-fetch every time the result is needed.</p></details><p>如果肯定，客户 应该 在收到回复后，认为这些数毫秒的结果是新鲜的。</p><details class="mcp-en"><summary>英文对照</summary><p>If positive, the client SHOULD consider the result fresh for this many milliseconds after receiving the response.</p></details><p>缓存范围：&quot;公&quot; QQ&quot;私&quot;</p><details class="mcp-en"><summary>英文对照</summary><p>cacheScope: &quot;public&quot; | &quot;private&quot;</p></details><p>表示缓存响应的预期范围，类似于HTTP <code>Cache-Control: public</code> vs <code>Cache-Control: private</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>Indicates the intended scope of the cached response, analogous to HTTP \`Cache-Control: public\` vs \`Cache-Control: private\`.</p></details><p><code>&quot;public&quot;</code> :该回复不包含用户特定数据。 任何客户端或中介(如共享网关，缓存代理) 可以 缓存响应，并跨授权背景服务。</p><details class="mcp-en"><summary>英文对照</summary><p>\`&quot;public&quot;\`: The response does not contain user-specific data. Any client or intermediary (e.g., shared gateway, caching proxy) MAY cache the response and serve it across authorization contexts.</p></details><p><code>&quot;private&quot;</code> :反应 可以 仅在同一授权范围内缓存和再利用。 Caches 不得 跨授权背景共享(例如，不同的访问符需要不同的缓存).</p><details class="mcp-en"><summary>英文对照</summary><p>\`&quot;private&quot;\`: The response MAY be cached and reused only within the same authorization context. Caches MUST NOT be shared across authorization contexts (e.g., a different access token requires a different cache).</p></details><h3 id="clientcapabilities" tabindex="-1"><code>ClientCapabilities</code> <a class="header-anchor" href="#clientcapabilities" aria-label="Permalink to &quot;\`ClientCapabilities\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ClientCapabilities {
  experimental?: { [key: string]: JSONObject };
  roots?: {};
  sampling?: { context?: JSONObject; tools?: JSONObject };
  elicitation?: { form?: JSONObject; url?: JSONObject };
  extensions?: { [key: string]: JSONObject };
}</code></pre><p>客户端可能支持的能力。 已知的能力在此定义，在此计划中，但这不是一个封闭的集：任何客户端都可以定义自己的，额外的能力。</p><details class="mcp-en"><summary>英文对照</summary><p>Capabilities a client may support. Known capabilities are defined here, in this schema, but this is not a closed set: any client can define its own, additional capabilities.</p></details><p>实验性?</p><details class="mcp-en"><summary>英文对照</summary><p>experimental?: { [key: string]: JSONObject }</p></details><p>客户端支持的实验性，非标准能力。</p><details class="mcp-en"><summary>英文对照</summary><p>Experimental, non-standard capabilities that the client supports.</p></details><p>根 ? ( )</p><details class="mcp-en"><summary>英文对照</summary><p>roots?: {}</p></details><p>如果客户端支持列出根，请到场。</p><details class="mcp-en"><summary>英文对照</summary><p>Present if the client supports listing roots.</p></details><p>已弃用</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details><p>已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details><p>示例：根-最低限度基线支持</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Roots — minimum baseline support</p></details><p><em>typescript</em></p><pre><code>{
  &quot;roots&quot;: {}
} </code></pre><p>样本：{上下文 ?: JSON 对象 ; 工具 ?: JSON 对象 }</p><details class="mcp-en"><summary>英文对照</summary><p>sampling?: { context?: JSONObject; tools?: JSONObject }</p></details><p>如果客户端支持从 LLM 中采样，请到场。</p><details class="mcp-en"><summary>英文对照</summary><p>Present if the client supports sampling from an LLM.</p></details><p>声明类型</p><details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details><p><code>Optional</code> 上下文?: JSON Object</p><details class="mcp-en"><summary>英文对照</summary><p>\`Optional\`context?: JSONObject</p></details><p>客户端是否通过 <code>includeContext</code> 参数支持上下文包含。 如果没有声明，服务器 应该 只使用 <code>includeContext: &quot;none&quot;</code> (或省略).</p><details class="mcp-en"><summary>英文对照</summary><p>Whether the client supports context inclusion via \`includeContext\` parameter. If not declared, servers SHOULD only use \`includeContext: &quot;none&quot;\` (or omit it).</p></details><p><code>Optional</code> 工具?: JSON Object</p><details class="mcp-en"><summary>英文对照</summary><p>\`Optional\`tools?: JSONObject</p></details><p>客户端是否通过 <code>tools</code> 和 <code>toolChoice</code> 参数支持工具使用。</p><details class="mcp-en"><summary>英文对照</summary><p>Whether the client supports tool use via \`tools\` and \`toolChoice\` parameters.</p></details><p>已弃用</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details><p>已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details><p>实例：抽样——最低限度基准支持</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Sampling — minimum baseline support</p></details><p><em>typescript</em></p><pre><code>{
  &quot;sampling&quot;: {}
} </code></pre><p>示例：抽样——工具使用支持</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Sampling — tool use support</p></details><p><em>typescript</em></p><pre><code>{
  &quot;sampling&quot;: {
    &quot;tools&quot;: {}
  }
} </code></pre><p>实例：抽样——上下文包容支持(已作贬损)</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Sampling — context inclusion support (deprecated)</p></details><p><em>typescript</em></p><pre><code>{
  &quot;sampling&quot;: {
    &quot;context&quot;: {}
  }
} </code></pre><p>诱导? {形式?: JSON对象;url?: JSON对象?</p><details class="mcp-en"><summary>英文对照</summary><p>elicitation?: { form?: JSONObject; url?: JSONObject }</p></details><p>如果客户端支持从服务器中引出，请到场。</p><details class="mcp-en"><summary>英文对照</summary><p>Present if the client supports elicitation from the server.</p></details><p>示例：Eligaration— 窗体和 URL 模式支持</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Elicitation — form and URL mode support</p></details><p><em>typescript</em></p><pre><code>{
  &quot;elicitation&quot;: {
    &quot;form&quot;: {},
    &quot;url&quot;: {}
  }
} </code></pre><p>示例：以词——仅形式模式(含)</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Elicitation — form mode only (implicit)</p></details><p><em>typescript</em></p><pre><code>{
  &quot;elicitation&quot;: {}
} </code></pre><p>扩展名：{{{{{} [关键：字符串]: JSON Object}</p><details class="mcp-en"><summary>英文对照</summary><p>extensions?: { [key: string]: JSONObject }</p></details><p>可选 MCP 客户端支持的扩展。 键是扩展标识符(例如&quot;io.modelcontextprotocol/oauth-client-credititis&quot;)，值是每扩展设置对象。 空对象表示没有设置的支持。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional MCP extensions that the client supports. Keys are extension identifiers (e.g., &quot;io.modelcontextprotocol/oauth-client-credentials&quot;), and values are per-extension settings objects. An empty object indicates support with no settings.</p></details><p>键 必须 遵循 <code>_meta</code> 键命名规则，并带有强制前缀。</p><details class="mcp-en"><summary>英文对照</summary><p>Keys MUST follow the \`_meta\` key naming rules, with a mandatory prefix.</p></details><p>示例：扩展—— MCP Apps (UI)扩展，并有MIME类型支持</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Extensions — MCP Apps (UI) extension with MIME type support</p></details><p><em>typescript</em></p><pre><code>{
  &quot;extensions&quot;: {
    &quot;io.modelcontextprotocol/ui&quot;: {
      &quot;mimeTypes&quot;: [&quot;text/html;profile=mcp-app&quot;]
    }
  }
} </code></pre><h3 id="implementation" tabindex="-1"><code>Implementation</code> <a class="header-anchor" href="#implementation" aria-label="Permalink to &quot;\`Implementation\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface Implementation {
  icons?: Icon[];
  name: string;
  title?: string;
  version: string;
  description?: string;
  websiteUrl?: string;
}</code></pre><p>描述 MCP 的执行情况。</p><details class="mcp-en"><summary>英文对照</summary><p>Describes the MCP implementation.</p></details><p>示例：带有图标的服务器执行</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Server implementation with icon</p></details><p><em>typescript</em></p><pre><code>{
  &quot;name&quot;: &quot;weather-server&quot;,
  &quot;title&quot;: &quot;Weather Server&quot;,
  &quot;version&quot;: &quot;1.0.0&quot;,
  &quot;description&quot;: &quot;Provides weather forecasts and alerts&quot;,
  &quot;websiteUrl&quot;: &quot;https://example.com/weather&quot;,
  &quot;icons&quot;: [
    {
      &quot;src&quot;: &quot;https://example.com/weather-icon.png&quot;,
      &quot;mimeType&quot;: &quot;image/png&quot;,
      &quot;sizes&quot;: [&quot;48x48&quot;]
    }
  ]
} </code></pre><p>icons?: Icon[]</p><p>可选的一组大小图标，客户端可以在用户界面中显示。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional set of sized icons that the client can display in a user interface.</p></details><p>支持渲染图标的客户端 必须 至少支持以下的 MIME 类型：</p><details class="mcp-en"><summary>英文对照</summary><p>Clients that support rendering icons MUST support at least the following MIME types:</p></details><p><code>image/png</code> - PNG 图像(安全，普遍兼容)</p><details class="mcp-en"><summary>英文对照</summary><p>\`image/png\` - PNG images (safe, universal compatibility)</p></details><p><code>image/jpeg</code> (和 <code>image/jpg</code> ) - JPEG 图像(安全，通用兼容)</p><details class="mcp-en"><summary>英文对照</summary><p>\`image/jpeg\` (and \`image/jpg\`) - JPEG images (safe, universal compatibility)</p></details><p>支持渲染图标的客户端 应该 也支持：</p><details class="mcp-en"><summary>英文对照</summary><p>Clients that support rendering icons SHOULD also support:</p></details><p><code>image/svg+xml</code> - SVG图像(可缩放但需要安全防范)</p><details class="mcp-en"><summary>英文对照</summary><p>\`image/svg+xml\` - SVG images (scalable but requires security precautions)</p></details><p><code>image/webp</code> - WebP 图像(现代，高效格式)</p><details class="mcp-en"><summary>英文对照</summary><p>\`image/webp\` - WebP images (modern, efficient format)</p></details><p>name: string</p><p>用于程序或逻辑用途，但用作过去规范或倒置(如果标题不在场)中的显示名称。</p><details class="mcp-en"><summary>英文对照</summary><p>Intended for programmatic or logical use, but used as a display name in past specs or fallback (if title isn&#39;t present).</p></details><p>title?: string</p><p>用于UI和最终用户背景——优化后可以人读易懂，甚至不熟悉特定域名的用户也容易理解。</p><details class="mcp-en"><summary>英文对照</summary><p>Intended for UI and end-user contexts — optimized to be human-readable and easily understood, even by those unfamiliar with domain-specific terminology.</p></details><p>如果不提供，则应当使用名称来显示(工具除外，工具 <code>annotations.title</code> 应优先于使用 <code>name</code> ，如果存在的话).</p><details class="mcp-en"><summary>英文对照</summary><p>If not provided, the name should be used for display (except for Tool, where \`annotations.title\` should be given precedence over using \`name\`, if present).</p></details><p>version: string</p><p>执行的版本。</p><details class="mcp-en"><summary>英文对照</summary><p>The version of this implementation.</p></details><p>description?: string</p><p>对这一实施的作用的可选的可人读描述。</p><details class="mcp-en"><summary>英文对照</summary><p>An optional human-readable description of what this implementation does.</p></details><p>这可以被客户端或服务器用来提供其目的和能力的背景。 例如，服务器可以描述其所提供的资源或工具的种类，而客户端可以描述其预期用途的大小写。</p><details class="mcp-en"><summary>英文对照</summary><p>This can be used by clients or servers to provide context about their purpose and capabilities. For example, a server might describe the types of resources or tools it provides, while a client might describe its intended use case.</p></details><p>websiteUrl?: string</p><p>执行此程序的可选网站URL.</p><details class="mcp-en"><summary>英文对照</summary><p>An optional URL of the website for this implementation.</p></details><h3 id="servercapabilities" tabindex="-1"><code>ServerCapabilities</code> <a class="header-anchor" href="#servercapabilities" aria-label="Permalink to &quot;\`ServerCapabilities\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ServerCapabilities {
  experimental?: { [key: string]: JSONObject };
  logging?: JSONObject;
  completions?: JSONObject;
  prompts?: { listChanged?: boolean };
  resources?: { subscribe?: boolean; listChanged?: boolean };
  tools?: { listChanged?: boolean };
  extensions?: { [key: string]: JSONObject };
}</code></pre><p>服务器可能支持的能力。 已知的能力在此定义，在此计划中，但这不是一个封闭的集合：任何服务器都可以定义自己的，额外的能力。</p><details class="mcp-en"><summary>英文对照</summary><p>Capabilities that a server may support. Known capabilities are defined here, in this schema, but this is not a closed set: any server can define its own, additional capabilities.</p></details><p>实验性?</p><details class="mcp-en"><summary>英文对照</summary><p>experimental?: { [key: string]: JSONObject }</p></details><p>服务器支持的实验性，非标准能力。</p><details class="mcp-en"><summary>英文对照</summary><p>Experimental, non-standard capabilities that the server supports.</p></details><p>logging?: JSONObject</p><p>如果服务器支持向客户端发送日志消息，请显示。</p><details class="mcp-en"><summary>英文对照</summary><p>Present if the server supports sending log messages to the client.</p></details><p>已弃用</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated</p></details><p>已按协议版本 2026-07-28 ( SEP -2577)弃用。 规范中至少保留12个月;见已弃用的特征登记册。</p><details class="mcp-en"><summary>英文对照</summary><p>Deprecated as of protocol version 2026-07-28 (SEP-2577). Remains in the specification for at least twelve months; see the deprecated features registry.</p></details><p>示例：记录——最低限度基准支持</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Logging — minimum baseline support</p></details><p><em>typescript</em></p><pre><code>{
  &quot;logging&quot;: {}
} </code></pre><p>completions?: JSONObject</p><p>如果服务器支持参数自动补全建议，则显示。</p><details class="mcp-en"><summary>英文对照</summary><p>Present if the server supports argument autocompletion suggestions.</p></details><p>示例：完成情况——最低限度基线支助</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Completions — minimum baseline support</p></details><p><em>typescript</em></p><pre><code>{
  &quot;completions&quot;: {}
} </code></pre><p>提示：{ 列表已更改 ?: boolean}</p><details class="mcp-en"><summary>英文对照</summary><p>prompts?: { listChanged?: boolean }</p></details><p>如果服务器提供了任何快速模板，请到。</p><details class="mcp-en"><summary>英文对照</summary><p>Present if the server offers any prompt templates.</p></details><p>声明类型</p><details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details><p><code>Optional</code> 列表更改?:布尔</p><details class="mcp-en"><summary>英文对照</summary><p>\`Optional\`listChanged?: boolean</p></details><p>此服务器是否支持对快速列表的更改通知。</p><details class="mcp-en"><summary>英文对照</summary><p>Whether this server supports notifications for changes to the prompt list.</p></details><p>示例：提示——最低限度基准支持</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Prompts — minimum baseline support</p></details><p><em>typescript</em></p><pre><code>{
  &quot;prompts&quot;: {}
} </code></pre><p>示例：提示——列表更改通知</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Prompts — list changed notifications</p></details><p><em>typescript</em></p><pre><code>{
  &quot;prompts&quot;: {
    &quot;listChanged&quot;: true
  }
} </code></pre><p>资源：{订阅?: 布尔; 列表已更改：布尔}</p><details class="mcp-en"><summary>英文对照</summary><p>resources?: { subscribe?: boolean; listChanged?: boolean }</p></details><p>如果服务器提供读取资源，请到。</p><details class="mcp-en"><summary>英文对照</summary><p>Present if the server offers any resources to read.</p></details><p>声明类型</p><details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details><p><code>Optional</code> 订阅 ?: 布尔</p><details class="mcp-en"><summary>英文对照</summary><p>\`Optional\`subscribe?: boolean</p></details><p>此服务器是否支持订阅资源更新。</p><details class="mcp-en"><summary>英文对照</summary><p>Whether this server supports subscribing to resource updates.</p></details><p><code>Optional</code> 列表更改?:布尔</p><details class="mcp-en"><summary>英文对照</summary><p>\`Optional\`listChanged?: boolean</p></details><p>服务器是否支持更改资源列表或资源模板列表的通知。</p><details class="mcp-en"><summary>英文对照</summary><p>Whether this server supports notifications for changes to the resource list or the resource template list.</p></details><p>实例：资源-最低限度基线支助</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Resources — minimum baseline support</p></details><p><em>typescript</em></p><pre><code>{
  &quot;resources&quot;: {}
} </code></pre><p>示例：资源——订阅个人资源更新(仅)</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Resources — subscription to individual resource updates (only)</p></details><p><em>typescript</em></p><pre><code>{
  &quot;resources&quot;: {
    &quot;subscribe&quot;: true
  }
} </code></pre><p>示例：资源——列表更改通知(仅)</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Resources — list changed notifications (only)</p></details><p><em>typescript</em></p><pre><code>{
  &quot;resources&quot;: {
    &quot;listChanged&quot;: true
  }
} </code></pre><p>示例：资源——所有通知</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Resources — all notifications</p></details><p><em>typescript</em></p><pre><code>{
  &quot;resources&quot;: {
    &quot;subscribe&quot;: true,
    &quot;listChanged&quot;: true
  }
} </code></pre><p>工具 ?: { 列表已更改 ?: boolean}</p><details class="mcp-en"><summary>英文对照</summary><p>tools?: { listChanged?: boolean }</p></details><p>如果服务器提供了任何可调用的工具，请到。</p><details class="mcp-en"><summary>英文对照</summary><p>Present if the server offers any tools to call.</p></details><p>声明类型</p><details class="mcp-en"><summary>英文对照</summary><p>Type Declaration</p></details><p><code>Optional</code> 列表更改?:布尔</p><details class="mcp-en"><summary>英文对照</summary><p>\`Optional\`listChanged?: boolean</p></details><p>此服务器是否支持更改工具列表的通知。</p><details class="mcp-en"><summary>英文对照</summary><p>Whether this server supports notifications for changes to the tool list.</p></details><p>示例：工具——最低限度基准支持</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Tools — minimum baseline support</p></details><p><em>typescript</em></p><pre><code>{
  &quot;tools&quot;: {}
} </code></pre><p>示例：工具——列表更改的通知</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Tools — list changed notifications</p></details><p><em>typescript</em></p><pre><code>{
  &quot;tools&quot;: {
    &quot;listChanged&quot;: true
  }
} </code></pre><p>扩展名：{{{{{} [关键：字符串]: JSON Object}</p><details class="mcp-en"><summary>英文对照</summary><p>extensions?: { [key: string]: JSONObject }</p></details><p>可选 MCP 服务器支持的扩展。 键是扩展标识符(例如&quot;io.modelcontextprotocol/ tasks&quot;)，值是每个扩展设置对象。 空对象表示没有设置的支持。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional MCP extensions that the server supports. Keys are extension identifiers (e.g., &quot;io.modelcontextprotocol/tasks&quot;), and values are per-extension settings objects. An empty object indicates support with no settings.</p></details><p>键 必须 遵循 <code>_meta</code> 键命名规则，并带有强制前缀。</p><details class="mcp-en"><summary>英文对照</summary><p>Keys MUST follow the \`_meta\` key naming rules, with a mandatory prefix.</p></details><p>示例：扩展名— 任务扩展支持</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Extensions — Tasks extension support</p></details><p><em>typescript</em></p><pre><code>{
  &quot;extensions&quot;: {
    &quot;io.modelcontextprotocol/tasks&quot;: {}
  }
} </code></pre><h2 id="subscriptions-listen" tabindex="-1"><code>subscriptions/listen</code> <a class="header-anchor" href="#subscriptions-listen" aria-label="Permalink to &quot;\`subscriptions/listen\`&quot;">​</a></h2><h3 id="subscriptionslistenrequest" tabindex="-1"><code>SubscriptionsListenRequest</code> <a class="header-anchor" href="#subscriptionslistenrequest" aria-label="Permalink to &quot;\`SubscriptionsListenRequest\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface SubscriptionsListenRequest {
  jsonrpc: &quot;2.0&quot;;
  id: RequestId;
  method: &quot;subscriptions/listen&quot;;
  params: SubscriptionsListenRequestParams;
}</code></pre><p>客户端发送到一个长寿的频道，用于接收特定请求上下文以外的通知。 替换之前的 HTTP 获取端点，并确保 HTTP 和 STIO 之间的行为一致。</p><details class="mcp-en"><summary>英文对照</summary><p>Sent from the client to open a long-lived channel for receiving notifications outside the context of a specific request. Replaces the previous HTTP GET endpoint and ensures consistent behavior between HTTP and STDIO.</p></details><p>示例：工具和资源列表更改的监听</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Listen for tools and resource list changes</p></details><p><em>typescript</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: &quot;listen-1&quot;,
  &quot;method&quot;: &quot;subscriptions/listen&quot;,
  &quot;params&quot;: {
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/protocolVersion&quot;: &quot;2026-07-28&quot;,
      &quot;io.modelcontextprotocol/clientInfo&quot;: {
        &quot;name&quot;: &quot;ExampleClient&quot;,
        &quot;version&quot;: &quot;1.0.0&quot;
      },
      &quot;io.modelcontextprotocol/clientCapabilities&quot;: {}
    },
    &quot;notifications&quot;: {
      &quot;toolsListChanged&quot;: true,
      &quot;resourceSubscriptions&quot;: [&quot;file:///project/config.json&quot;]
    }
  }
} </code></pre><p>jsonrpc:&quot;2.0&quot; (中文(简体) ).</p><details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: &quot;2.0&quot;</p></details><p>id: RequestId</p><p>方法：“订阅/收听”</p><details class="mcp-en"><summary>英文对照</summary><p>method: &quot;subscriptions/listen&quot;</p></details><p>params: SubscriptionsListenRequestParams</p><h3 id="subscriptionslistenrequestparams" tabindex="-1"><code>SubscriptionsListenRequestParams</code> <a class="header-anchor" href="#subscriptionslistenrequestparams" aria-label="Permalink to &quot;\`SubscriptionsListenRequestParams\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface SubscriptionsListenRequestParams {
  _meta: RequestMetaObject;
  notifications: SubscriptionFilter;
}</code></pre><p>订阅/收听请求的参数。</p><details class="mcp-en"><summary>英文对照</summary><p>Parameters for a subscriptions/listen request.</p></details><p>_meta: RequestMetaObject</p><p>notifications: SubscriptionFilter</p><p>客户端选择在此流中选择的通知。 服务器 不得 发送客户端未明确要求的通知类型。</p><details class="mcp-en"><summary>英文对照</summary><p>The notifications the client opts in to on this stream. The server MUST NOT send notification types the client has not explicitly requested.</p></details><h3 id="subscriptionslistenresultresponse" tabindex="-1"><code>SubscriptionsListenResultResponse</code> <a class="header-anchor" href="#subscriptionslistenresultresponse" aria-label="Permalink to &quot;\`SubscriptionsListenResultResponse\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface SubscriptionsListenResultResponse {
  jsonrpc: &quot;2.0&quot;;
  id: RequestId;
  result: SubscriptionsListenResult;
}</code></pre><p>服务器对订阅/收听请求的成功响应，当服务器将订阅慷慨地撕裂时发送。</p><details class="mcp-en"><summary>英文对照</summary><p>A successful response from the server for a subscriptions/listen request, sent when the server tears the subscription down gracefully.</p></details><p>示例：订阅关闭优雅的回应</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Subscription closed gracefully response</p></details><p><em>typescript</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: &quot;listen-1&quot;,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;complete&quot;,
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/subscriptionId&quot;: &quot;listen-1&quot;
    }
  }
} </code></pre><p>jsonrpc:&quot;2.0&quot; (中文(简体) ).</p><details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: &quot;2.0&quot;</p></details><p>id: RequestId</p><p>result: SubscriptionsListenResult</p><h3 id="subscriptionslistenresult" tabindex="-1"><code>SubscriptionsListenResult</code> <a class="header-anchor" href="#subscriptionslistenresult" aria-label="Permalink to &quot;\`SubscriptionsListenResult\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface SubscriptionsListenResult {
  resultType: string;
  _meta: SubscriptionsListenResultMetaObject;
  [key: string]: unknown;
}</code></pre><p>响应订阅/收听请求，表示订阅已经优雅结束(例如服务器关闭期间). 由于听流是长寿命的，这个结果只有在服务器撕裂订阅时才会发出;突然的传送关闭没有带任何响应。 果体本无空。</p><details class="mcp-en"><summary>英文对照</summary><p>The response to a subscriptions/listen request, signalling that the subscription has ended gracefully (for example, during server shutdown). Because the listen stream is long-lived, this result is sent only when the server tears the subscription down; an abrupt transport close carries no response. The result body is otherwise empty.</p></details><p>示例：优雅地关闭订阅</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Subscription closed gracefully</p></details><p><em>typescript</em></p><pre><code>{
  &quot;resultType&quot;: &quot;complete&quot;,
  &quot;_meta&quot;: {
    &quot;io.modelcontextprotocol/subscriptionId&quot;: &quot;listen-1&quot;
  }
} </code></pre><p>resultType: string</p><p>表示结果的类型，使客户端能够确定如何解析结果对象。</p><details class="mcp-en"><summary>英文对照</summary><p>Indicates the type of the result, which allows the client to determine how to parse the result object.</p></details><p>执行本协议版本的服务器 必须 包括此字段。 对于向后兼容，当客户端收到服务器执行更早协议版本的结果(不包括 <code>resultType</code> )时，客户端 必须 将缺字段作为 <code>&quot;complete&quot;</code> 处理。</p><details class="mcp-en"><summary>英文对照</summary><p>Servers implementing this protocol version MUST include this field. For backward compatibility, when a client receives a result from a server implementing an earlier protocol version (which does not include \`resultType\`), the client MUST treat the absent field as \`&quot;complete&quot;\`.</p></details><p>_meta: SubscriptionsListenResultMetaObject</p><h3 id="subscriptionfilter" tabindex="-1"><code>SubscriptionFilter</code> <a class="header-anchor" href="#subscriptionfilter" aria-label="Permalink to &quot;\`SubscriptionFilter\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface SubscriptionFilter {
  toolsListChanged?: boolean;
  promptsListChanged?: boolean;
  resourcesListChanged?: boolean;
  resourceSubscriptions?: string[];
}</code></pre><p>一套通知类型是客户根据订阅/收听请求选择使用的。</p><details class="mcp-en"><summary>英文对照</summary><p>The set of notification types a client may opt in to on a subscriptions/listen request.</p></details><p>每个通知类型都是选择进入;服务器 不得 发送通知类型，客户端在此没有明确要求。</p><details class="mcp-en"><summary>英文对照</summary><p>Each notification type is opt-in; the server MUST NOT send notification types the client has not explicitly requested here.</p></details><p>toolsListChanged?: boolean</p><p>如果选中此项，请接受通知/ 工具/ 列表更改。</p><details class="mcp-en"><summary>英文对照</summary><p>If true, receive notifications/tools/list_changed.</p></details><p>promptsListChanged?: boolean</p><p>如果为真，请收到通知/即时通知/列表_更改。</p><details class="mcp-en"><summary>英文对照</summary><p>If true, receive notifications/prompts/list_changed.</p></details><p>resourcesListChanged?: boolean</p><p>如果为真，请收到通知/资源/列表_更改。</p><details class="mcp-en"><summary>英文对照</summary><p>If true, receive notifications/resources/list_changed.</p></details><p>资源订阅吗 ?: 字符串 []</p><details class="mcp-en"><summary>英文对照</summary><p>resourceSubscriptions?: string[]</p></details><p>订阅这些资源的URI的通知/资源/更新。 替换前作 <code>resources/subscribe</code> RPC.</p><details class="mcp-en"><summary>英文对照</summary><p>Subscribe to notifications/resources/updated for these resource URIs. Replaces the former \`resources/subscribe\` RPC.</p></details><h3 id="subscriptionslistenresultmetaobject" tabindex="-1"><code>SubscriptionsListenResultMetaObject</code> <a class="header-anchor" href="#subscriptionslistenresultmetaobject" aria-label="Permalink to &quot;\`SubscriptionsListenResultMetaObject\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface SubscriptionsListenResultMetaObject {
  &quot;io.modelcontextprotocol/serverInfo&quot;?: Implementation;
  &quot;io.modelcontextprotocol/subscriptionId&quot;: RequestId;
  [key: string]: unknown;
}</code></pre><p>以订阅器所携带的订阅流标识符扩展“结果Meta对象”。 <code>MetaObject</code> 所有关键命名规则适用。</p><details class="mcp-en"><summary>英文对照</summary><p>Extends ResultMetaObject with the subscription-stream identifier carried by a SubscriptionsListenResult. All key naming rules from \`MetaObject\` apply.</p></details><p>见</p><details class="mcp-en"><summary>英文对照</summary><p>See</p></details><p>用于密钥命名规则和保留前缀的MetaObject。</p><details class="mcp-en"><summary>英文对照</summary><p>MetaObject for key naming rules and reserved prefixes.</p></details><p>&quot;io.modelcontextprotocol/serverInfo&quot;?:执行</p><details class="mcp-en"><summary>英文对照</summary><p>&quot;io.modelcontextprotocol/serverInfo&quot;?: Implementation</p></details><p>识别生成响应的服务器软件。 服务器 应该 在每个响应上都包含此字段，除非具体配置不这样做。</p><details class="mcp-en"><summary>英文对照</summary><p>Identifies the server software producing the response. Servers SHOULD include this field on every response unless specifically configured not to do so.</p></details><p>执行计划要求 <code>name</code> 和 <code>version</code> ;其他字段是可选的。</p><details class="mcp-en"><summary>英文对照</summary><p>The Implementation schema requires \`name\` and \`version\`; other fields are optional.</p></details><p>该值由服务器自行报告，而协议未对此进行校验。 用于显示、记录和调试。 客户 不应 用它来改变他们的行为， 不应 依靠它来做出安全决定。</p><details class="mcp-en"><summary>英文对照</summary><p>The value is self-reported by the server and is not verified by the protocol. It is intended for display, logging, and debugging. Clients SHOULD NOT use it to change their behavior, and SHOULD NOT rely on it for security decisions.</p></details><p>&quot;io.modelcontextprotocol/订阅Id&quot;:请求Id 互联网档案馆的存檔，存档日期2013-03-02.</p><details class="mcp-en"><summary>英文对照</summary><p>&quot;io.modelcontextprotocol/subscriptionId&quot;: RequestId</p></details><p>确定此响应的订阅流，这样客户端就可以将其与源订阅连接到一起—— 反映流通知中的相同密钥。 值是打开流(并等于此响应的 <code>id</code> )的 <code>subscriptions/listen</code> 请求的 JSON-RPC ID.</p><details class="mcp-en"><summary>英文对照</summary><p>Identifies the subscription stream this response closes, so the client can correlate it with the originating subscription — mirroring the same key on the stream&#39;s notifications. The value is the JSON-RPC ID of the \`subscriptions/listen\` request that opened the stream (and equals this response&#39;s \`id\`).</p></details><h2 id="tools-call" tabindex="-1"><code>tools/call</code> <a class="header-anchor" href="#tools-call" aria-label="Permalink to &quot;\`tools/call\`&quot;">​</a></h2><h3 id="calltoolrequest" tabindex="-1"><code>CallToolRequest</code> <a class="header-anchor" href="#calltoolrequest" aria-label="Permalink to &quot;\`CallToolRequest\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface CallToolRequest {
  jsonrpc: &quot;2.0&quot;;
  id: RequestId;
  method: &quot;tools/call&quot;;
  params: CallToolRequestParams;
}</code></pre><p>客户端用来引用服务器提供的工具。</p><details class="mcp-en"><summary>英文对照</summary><p>Used by the client to invoke a tool provided by the server.</p></details><p>示例：调用工具请求</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Call tool request</p></details><p><em>typescript</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: &quot;call-tool-example&quot;,
  &quot;method&quot;: &quot;tools/call&quot;,
  &quot;params&quot;: {
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/protocolVersion&quot;: &quot;2026-07-28&quot;,
      &quot;io.modelcontextprotocol/clientInfo&quot;: {
        &quot;name&quot;: &quot;ExampleClient&quot;,
        &quot;version&quot;: &quot;1.0.0&quot;
      },
      &quot;io.modelcontextprotocol/clientCapabilities&quot;: {}
    },
    &quot;name&quot;: &quot;get_weather&quot;,
    &quot;arguments&quot;: {
      &quot;location&quot;: &quot;New York&quot;
    }
  }
} </code></pre><p>jsonrpc:&quot;2.0&quot; (中文(简体) ).</p><details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: &quot;2.0&quot;</p></details><p>id: RequestId</p><p>方法：&quot;工具/调用&quot;</p><details class="mcp-en"><summary>英文对照</summary><p>method: &quot;tools/call&quot;</p></details><p>params: CallToolRequestParams</p><h3 id="calltoolrequestparams" tabindex="-1"><code>CallToolRequestParams</code> <a class="header-anchor" href="#calltoolrequestparams" aria-label="Permalink to &quot;\`CallToolRequestParams\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface CallToolRequestParams {
  _meta: RequestMetaObject;
  inputResponses?: InputResponses;
  requestState?: string;
  name: string;
  arguments?: { [key: string]: unknown };
}</code></pre><p>a <code>tools/call</code> 请求的参数。</p><details class="mcp-en"><summary>英文对照</summary><p>Parameters for a \`tools/call\` request.</p></details><p>示例： <code>get_weather</code> 工具调用参数</p><details class="mcp-en"><summary>英文对照</summary><p>Example: \`get_weather\` tool call params</p></details><p><em>typescript</em></p><pre><code>{
  &quot;_meta&quot;: {
    &quot;io.modelcontextprotocol/protocolVersion&quot;: &quot;2026-07-28&quot;,
    &quot;io.modelcontextprotocol/clientInfo&quot;: {
      &quot;name&quot;: &quot;ExampleClient&quot;,
      &quot;version&quot;: &quot;1.0.0&quot;
    },
    &quot;io.modelcontextprotocol/clientCapabilities&quot;: {}
  },
  &quot;name&quot;: &quot;get_weather&quot;,
  &quot;arguments&quot;: {
    &quot;location&quot;: &quot;New York&quot;
  }
} </code></pre><p>示例：工具调用带有进度符的参数</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Tool call params with progress token</p></details><p><em>typescript</em></p><pre><code>{
  &quot;_meta&quot;: {
    &quot;io.modelcontextprotocol/protocolVersion&quot;: &quot;2026-07-28&quot;,
    &quot;io.modelcontextprotocol/clientInfo&quot;: {
      &quot;name&quot;: &quot;ExampleClient&quot;,
      &quot;version&quot;: &quot;1.0.0&quot;
    },
    &quot;io.modelcontextprotocol/clientCapabilities&quot;: {},
    &quot;progressToken&quot;: &quot;oivaizmir&quot;
  },
  &quot;name&quot;: &quot;build_simulation&quot;,
  &quot;arguments&quot;: {
    &quot;city&quot;: &quot;Micropolis&quot;
  }
} </code></pre><p>_meta: RequestMetaObject</p><p>inputResponses?: InputResponses</p><p>requestState?: string</p><p>name: string</p><p>工具的名称。</p><details class="mcp-en"><summary>英文对照</summary><p>The name of the tool.</p></details><p>参数 ?: { [关键词：字符串]: 未知。</p><details class="mcp-en"><summary>英文对照</summary><p>arguments?: { [key: string]: unknown }</p></details><p>用于工具调用的辩论。</p><details class="mcp-en"><summary>英文对照</summary><p>Arguments to use for the tool call.</p></details><h3 id="calltoolresultresponse" tabindex="-1"><code>CallToolResultResponse</code> <a class="header-anchor" href="#calltoolresultresponse" aria-label="Permalink to &quot;\`CallToolResultResponse\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface CallToolResultResponse {
  jsonrpc: &quot;2.0&quot;;
  id: RequestId;
  result: InputRequiredResult | CallToolResult;
}</code></pre><p>服务器对工具/调用请求的成功响应。</p><details class="mcp-en"><summary>英文对照</summary><p>A successful response from the server for a tools/call request.</p></details><p>示例：调用工具结果响应</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Call tool result response</p></details><p><em>typescript</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: &quot;call-tool-example&quot;,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;complete&quot;,
    &quot;content&quot;: [
      {
        &quot;type&quot;: &quot;text&quot;,
        &quot;text&quot;: &quot;Current weather in New York:\\nTemperature: 72°F\\nConditions: Partly cloudy&quot;
      }
    ],
    &quot;isError&quot;: false
  }
} </code></pre><p>jsonrpc:&quot;2.0&quot; (中文(简体) ).</p><details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: &quot;2.0&quot;</p></details><p>id: RequestId</p><p>结果：输入需要的“ 调用工具”。</p><details class="mcp-en"><summary>英文对照</summary><p>result: InputRequiredResult | CallToolResult</p></details><h3 id="calltoolresult" tabindex="-1"><code>CallToolResult</code> <a class="header-anchor" href="#calltoolresult" aria-label="Permalink to &quot;\`CallToolResult\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface CallToolResult {
  _meta?: ResultMetaObject;
  resultType: string;
  content: ContentBlock[];
  structuredContent?: unknown;
  isError?: boolean;
  [key: string]: unknown;
}</code></pre><p>服务器返回的用于工具/调用请求的结果。</p><details class="mcp-en"><summary>英文对照</summary><p>The result returned by the server for a tools/call request.</p></details><p>示例：文本结构不齐全的结果</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Result with unstructured text</p></details><p><em>typescript</em></p><pre><code>{
  &quot;resultType&quot;: &quot;complete&quot;,
  &quot;content&quot;: [
    {
      &quot;type&quot;: &quot;text&quot;,
      &quot;text&quot;: &quot;Current weather in New York:\\nTemperature: 72°F\\nConditions: Partly cloudy&quot;
    }
  ],
  &quot;isError&quot;: false
} </code></pre><p>示例：结构化内容的结果</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Result with structured content</p></details><p><em>typescript</em></p><pre><code>{
  &quot;resultType&quot;: &quot;complete&quot;,
  &quot;content&quot;: [
    {
      &quot;type&quot;: &quot;text&quot;,
      &quot;text&quot;: &quot;{\\&quot;temperature\\&quot;: 22.5, \\&quot;conditions\\&quot;: \\&quot;Partly cloudy\\&quot;, \\&quot;humidity\\&quot;: 65}&quot;
    }
  ],
  &quot;structuredContent&quot;: {
    &quot;temperature&quot;: 22.5,
    &quot;conditions&quot;: &quot;Partly cloudy&quot;,
    &quot;humidity&quot;: 65
  }
} </code></pre><p>示例：无效的工具输入错误</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Invalid tool input error</p></details><p><em>typescript</em></p><pre><code>{
  &quot;resultType&quot;: &quot;complete&quot;,
  &quot;content&quot;: [
    {
      &quot;type&quot;: &quot;text&quot;,
      &quot;text&quot;: &quot;Invalid departure date: must be in the future. Current date is 08/08/2025.&quot;
    }
  ],
  &quot;isError&quot;: true
} </code></pre><p>示例：缺少所需的工具参数</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Missing required tool argument</p></details><p><em>typescript</em></p><pre><code>{
  &quot;resultType&quot;: &quot;complete&quot;,
  &quot;content&quot;: [
    {
      &quot;type&quot;: &quot;text&quot;,
      &quot;text&quot;: &quot;Invalid arguments for tool calculate: Missing required property &#39;expression&#39;&quot;
    }
  ],
  &quot;isError&quot;: true
} </code></pre><p>_meta?: ResultMetaObject</p><p>resultType: string</p><p>表示结果的类型，使客户端能够确定如何解析结果对象。</p><details class="mcp-en"><summary>英文对照</summary><p>Indicates the type of the result, which allows the client to determine how to parse the result object.</p></details><p>执行本协议版本的服务器 必须 包括此字段。 对于向后兼容，当客户端收到服务器执行更早协议版本的结果(不包括 <code>resultType</code> )时，客户端 必须 将缺字段作为 <code>&quot;complete&quot;</code> 处理。</p><details class="mcp-en"><summary>英文对照</summary><p>Servers implementing this protocol version MUST include this field. For backward compatibility, when a client receives a result from a server implementing an earlier protocol version (which does not include \`resultType\`), the client MUST treat the absent field as \`&quot;complete&quot;\`.</p></details><p>content: ContentBlock[]</p><p>代表工具调用无结构结果的内容对象列表。</p><details class="mcp-en"><summary>英文对照</summary><p>A list of content objects that represent the unstructured result of the tool call.</p></details><p>结构</p><details class="mcp-en"><summary>英文对照</summary><p>structuredContent?: unknown</p></details><p>一个可选的JSON值，代表工具调用的结构化结果。</p><details class="mcp-en"><summary>英文对照</summary><p>An optional JSON value that represents the structured result of the tool call.</p></details><p>这可以是任意的JSON值(对象，阵列，字符串，数字，布尔值，或无效). 如果工具定义了输出Schema，则该值符合它，除非 <code>isError</code> 是 <code>true</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>This can be any JSON value (object, array, string, number, boolean, or null). If the tool defines an outputSchema, the value conforms to it unless \`isError\` is \`true\`.</p></details><p>isError?: boolean</p><p>工具调用是否以错误结束。</p><details class="mcp-en"><summary>英文对照</summary><p>Whether the tool call ended in an error.</p></details><p>如果设置不到位，则假定这是虚假的(调用成功)。</p><details class="mcp-en"><summary>英文对照</summary><p>If not set, this is assumed to be false (the call was successful).</p></details><p>任何源自工具 应该 的错误，都要在结果对象内部报告，其中 <code>isError</code> 设定为真实，而不是作为 MCP 协议级错误响应。 否则，LLM将无法看到发生错误和自我纠正。</p><details class="mcp-en"><summary>英文对照</summary><p>Any errors that originate from the tool SHOULD be reported inside the result object, with \`isError\` set to true, not as an MCP protocol-level error response. Otherwise, the LLM would not be able to see that an error occurred and self-correct.</p></details><p>然而，在查找工具时出现任何错误，一个显示服务器不支持工具调用的错误，或任何其他特殊条件，应当作为 MCP 错误回应报告。</p><details class="mcp-en"><summary>英文对照</summary><p>However, any errors in finding the tool, an error indicating that the server does not support tool calls, or any other exceptional conditions, should be reported as an MCP error response.</p></details><h2 id="tools-list" tabindex="-1"><code>tools/list</code> <a class="header-anchor" href="#tools-list" aria-label="Permalink to &quot;\`tools/list\`&quot;">​</a></h2><h3 id="listtoolsrequest" tabindex="-1"><code>ListToolsRequest</code> <a class="header-anchor" href="#listtoolsrequest" aria-label="Permalink to &quot;\`ListToolsRequest\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ListToolsRequest {
  jsonrpc: &quot;2.0&quot;;
  id: RequestId;
  params: PaginatedRequestParams;
  method: &quot;tools/list&quot;;
}</code></pre><p>客户端发送到服务器所拥有工具列表中。</p><details class="mcp-en"><summary>英文对照</summary><p>Sent from the client to request a list of tools the server has.</p></details><p>示例：列表工具请求</p><details class="mcp-en"><summary>英文对照</summary><p>Example: List tools request</p></details><p><em>typescript</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: &quot;list-tools-example&quot;,
  &quot;method&quot;: &quot;tools/list&quot;,
  &quot;params&quot;: {
    &quot;_meta&quot;: {
      &quot;io.modelcontextprotocol/protocolVersion&quot;: &quot;2026-07-28&quot;,
      &quot;io.modelcontextprotocol/clientInfo&quot;: {
        &quot;name&quot;: &quot;ExampleClient&quot;,
        &quot;version&quot;: &quot;1.0.0&quot;
      },
      &quot;io.modelcontextprotocol/clientCapabilities&quot;: {}
    }
  }
} </code></pre><p>jsonrpc:&quot;2.0&quot; (中文(简体) ).</p><details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: &quot;2.0&quot;</p></details><p>id: RequestId</p><p>params: PaginatedRequestParams</p><p>方法：“ 工具/ 列表”</p><details class="mcp-en"><summary>英文对照</summary><p>method: &quot;tools/list&quot;</p></details><h3 id="listtoolsresultresponse" tabindex="-1"><code>ListToolsResultResponse</code> <a class="header-anchor" href="#listtoolsresultresponse" aria-label="Permalink to &quot;\`ListToolsResultResponse\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ListToolsResultResponse {
  jsonrpc: &quot;2.0&quot;;
  id: RequestId;
  result: ListToolsResult;
}</code></pre><p>服务器对工具/列表请求的成功响应。</p><details class="mcp-en"><summary>英文对照</summary><p>A successful response from the server for a tools/list request.</p></details><p>示例：列表工具结果响应</p><details class="mcp-en"><summary>英文对照</summary><p>Example: List tools result response</p></details><p><em>typescript</em></p><pre><code>{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: &quot;list-tools-example&quot;,
  &quot;result&quot;: {
    &quot;resultType&quot;: &quot;complete&quot;,
    &quot;tools&quot;: [
      {
        &quot;name&quot;: &quot;get_weather&quot;,
        &quot;title&quot;: &quot;Weather Information Provider&quot;,
        &quot;description&quot;: &quot;Get current weather information for a location&quot;,
        &quot;inputSchema&quot;: {
          &quot;type&quot;: &quot;object&quot;,
          &quot;properties&quot;: {
            &quot;location&quot;: {
              &quot;type&quot;: &quot;string&quot;,
              &quot;description&quot;: &quot;City name or zip code&quot;
            }
          },
          &quot;required&quot;: [&quot;location&quot;]
        },
        &quot;icons&quot;: [
          {
            &quot;src&quot;: &quot;https://example.com/weather-icon.png&quot;,
            &quot;mimeType&quot;: &quot;image/png&quot;,
            &quot;sizes&quot;: [&quot;48x48&quot;]
          }
        ]
      }
    ],
    &quot;nextCursor&quot;: &quot;next-page-cursor&quot;,
    &quot;ttlMs&quot;: 3600000,
    &quot;cacheScope&quot;: &quot;public&quot;
  }
} </code></pre><p>jsonrpc:&quot;2.0&quot; (中文(简体) ).</p><details class="mcp-en"><summary>英文对照</summary><p>jsonrpc: &quot;2.0&quot;</p></details><p>id: RequestId</p><p>result: ListToolsResult</p><h3 id="listtoolsresult" tabindex="-1"><code>ListToolsResult</code> <a class="header-anchor" href="#listtoolsresult" aria-label="Permalink to &quot;\`ListToolsResult\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ListToolsResult {
  _meta?: ResultMetaObject;
  resultType: string;
  nextCursor?: string;
  ttlMs: number;
  cacheScope: &quot;public&quot; | &quot;private&quot;;
  tools: Tool[];
  [key: string]: unknown;
}</code></pre><p>服务器返回的工具/列表请求结果。</p><details class="mcp-en"><summary>英文对照</summary><p>The result returned by the server for a tools/list request.</p></details><p>示例：带有光标和 TTL 的工具列表</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Tools list with cursor and TTL</p></details><p><em>typescript</em></p><pre><code>{
  &quot;resultType&quot;: &quot;complete&quot;,
  &quot;tools&quot;: [
    {
      &quot;name&quot;: &quot;get_weather&quot;,
      &quot;title&quot;: &quot;Weather Information Provider&quot;,
      &quot;description&quot;: &quot;Get current weather information for a location&quot;,
      &quot;inputSchema&quot;: {
        &quot;type&quot;: &quot;object&quot;,
        &quot;properties&quot;: {
          &quot;location&quot;: {
            &quot;type&quot;: &quot;string&quot;,
            &quot;description&quot;: &quot;City name or zip code&quot;
          }
        },
        &quot;required&quot;: [&quot;location&quot;]
      },
      &quot;icons&quot;: [
        {
          &quot;src&quot;: &quot;https://example.com/weather-icon.png&quot;,
          &quot;mimeType&quot;: &quot;image/png&quot;,
          &quot;sizes&quot;: [&quot;48x48&quot;]
        }
      ]
    }
  ],
  &quot;nextCursor&quot;: &quot;next-page-cursor&quot;,
  &quot;ttlMs&quot;: 300000,
  &quot;cacheScope&quot;: &quot;public&quot;
} </code></pre><p>_meta?: ResultMetaObject</p><p>resultType: string</p><p>表示结果的类型，使客户端能够确定如何解析结果对象。</p><details class="mcp-en"><summary>英文对照</summary><p>Indicates the type of the result, which allows the client to determine how to parse the result object.</p></details><p>执行本协议版本的服务器 必须 包括此字段。 对于向后兼容，当客户端收到服务器执行更早协议版本的结果(不包括 <code>resultType</code> )时，客户端 必须 将缺字段作为 <code>&quot;complete&quot;</code> 处理。</p><details class="mcp-en"><summary>英文对照</summary><p>Servers implementing this protocol version MUST include this field. For backward compatibility, when a client receives a result from a server implementing an earlier protocol version (which does not include \`resultType\`), the client MUST treat the absent field as \`&quot;complete&quot;\`.</p></details><p>nextCursor?: string</p><p>代表上次返回结果后 pagination 位置的不透明符号。 如果存在，可能有更多的成果。</p><details class="mcp-en"><summary>英文对照</summary><p>An opaque token representing the pagination position after the last returned result. If present, there may be more results available.</p></details><p>ttlMs: number</p><p>服务器给出的提示，表示客户端可缓存响应多久（毫秒）再重新获取。 语义学类似于HTTP缓存控制最大年龄。</p><details class="mcp-en"><summary>英文对照</summary><p>A hint from the server indicating how long (in milliseconds) the client MAY cache this response before re-fetching. Semantics are analogous to HTTP Cache-Control max-age.</p></details><p>0，反应 应该 被视为立即stale，客户端 可以 每次需要结果时都会重新拉近。</p><details class="mcp-en"><summary>英文对照</summary><p>If 0, The response SHOULD be considered immediately stale, The client MAY re-fetch every time the result is needed.</p></details><p>如果肯定，客户 应该 在收到回复后，认为这些数毫秒的结果是新鲜的。</p><details class="mcp-en"><summary>英文对照</summary><p>If positive, the client SHOULD consider the result fresh for this many milliseconds after receiving the response.</p></details><p>缓存范围：&quot;公&quot; QQ&quot;私&quot;</p><details class="mcp-en"><summary>英文对照</summary><p>cacheScope: &quot;public&quot; | &quot;private&quot;</p></details><p>表示缓存响应的预期范围，类似于HTTP <code>Cache-Control: public</code> vs <code>Cache-Control: private</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>Indicates the intended scope of the cached response, analogous to HTTP \`Cache-Control: public\` vs \`Cache-Control: private\`.</p></details><p><code>&quot;public&quot;</code> :该回复不包含用户特定数据。 任何客户端或中介(如共享网关，缓存代理) 可以 缓存响应，并跨授权背景服务。</p><details class="mcp-en"><summary>英文对照</summary><p>\`&quot;public&quot;\`: The response does not contain user-specific data. Any client or intermediary (e.g., shared gateway, caching proxy) MAY cache the response and serve it across authorization contexts.</p></details><p><code>&quot;private&quot;</code> :反应 可以 仅在同一授权范围内缓存和再利用。 Caches 不得 跨授权背景共享(例如，不同的访问符需要不同的缓存).</p><details class="mcp-en"><summary>英文对照</summary><p>\`&quot;private&quot;\`: The response MAY be cached and reused only within the same authorization context. Caches MUST NOT be shared across authorization contexts (e.g., a different access token requires a different cache).</p></details><p>tools: Tool[]</p><h3 id="tool" tabindex="-1"><code>Tool</code> <a class="header-anchor" href="#tool" aria-label="Permalink to &quot;\`Tool\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface Tool {
  icons?: Icon[];
  name: string;
  title?: string;
  description?: string;
  inputSchema: { $schema?: string; type: &quot;object&quot;; [key: string]: unknown };
  outputSchema?: { $schema?: string; [key: string]: unknown };
  annotations?: ToolAnnotations;
  _meta?: MetaObject;
}</code></pre><p>客户端可以调用的工具的定义。</p><details class="mcp-en"><summary>英文对照</summary><p>Definition for a tool the client can call.</p></details><p>示例：默认2020-12 输入方案</p><details class="mcp-en"><summary>英文对照</summary><p>Example: With default 2020-12 input schema</p></details><p><em>typescript</em></p><pre><code>{
  &quot;name&quot;: &quot;calculate_sum&quot;,
  &quot;description&quot;: &quot;Add two numbers&quot;,
  &quot;inputSchema&quot;: {
    &quot;type&quot;: &quot;object&quot;,
    &quot;properties&quot;: {
      &quot;a&quot;: { &quot;type&quot;: &quot;number&quot; },
      &quot;b&quot;: { &quot;type&quot;: &quot;number&quot; }
    },
    &quot;required&quot;: [&quot;a&quot;, &quot;b&quot;]
  }
} </code></pre><p>示例：带有明确的07号输入图</p><details class="mcp-en"><summary>英文对照</summary><p>Example: With explicit draft-07 input schema</p></details><p><em>typescript</em></p><pre><code>{
  &quot;name&quot;: &quot;calculate_sum&quot;,
  &quot;description&quot;: &quot;Add two numbers&quot;,
  &quot;inputSchema&quot;: {
    &quot;$schema&quot;: &quot;http://json-schema.org/draft-07/schema#&quot;,
    &quot;type&quot;: &quot;object&quot;,
    &quot;properties&quot;: {
      &quot;a&quot;: { &quot;type&quot;: &quot;number&quot; },
      &quot;b&quot;: { &quot;type&quot;: &quot;number&quot; }
    },
    &quot;required&quot;: [&quot;a&quot;, &quot;b&quot;]
  }
} </code></pre><p>示例：无参数</p><details class="mcp-en"><summary>英文对照</summary><p>Example: With no parameters</p></details><p><em>typescript</em></p><pre><code>{
  &quot;name&quot;: &quot;get_current_time&quot;,
  &quot;description&quot;: &quot;Returns the current server time&quot;,
  &quot;inputSchema&quot;: {
    &quot;type&quot;: &quot;object&quot;,
    &quot;additionalProperties&quot;: false
  }
} </code></pre><p>示例：配制输入方案</p><details class="mcp-en"><summary>英文对照</summary><p>Example: With a composition input schema</p></details><p><em>typescript</em></p><pre><code>{
  &quot;name&quot;: &quot;find_resource&quot;,
  &quot;title&quot;: &quot;Resource Finder&quot;,
  &quot;description&quot;: &quot;Find a resource by ID or name&quot;,
  &quot;inputSchema&quot;: {
    &quot;type&quot;: &quot;object&quot;,
    &quot;properties&quot;: {
      &quot;id&quot;: {
        &quot;type&quot;: &quot;string&quot;,
        &quot;description&quot;: &quot;Resource ID&quot;
      },
      &quot;name&quot;: {
        &quot;type&quot;: &quot;string&quot;,
        &quot;description&quot;: &quot;Resource name&quot;
      }
    },
    &quot;oneOf&quot;: [{ &quot;required&quot;: [&quot;id&quot;] }, { &quot;required&quot;: [&quot;name&quot;] }]
  }
} </code></pre><p>示例：结构化内容的输出计划</p><details class="mcp-en"><summary>英文对照</summary><p>Example: With output schema for structured content</p></details><p><em>typescript</em></p><pre><code>{
  &quot;name&quot;: &quot;get_weather_data&quot;,
  &quot;title&quot;: &quot;Weather Data Retriever&quot;,
  &quot;description&quot;: &quot;Get current weather data for a location&quot;,
  &quot;inputSchema&quot;: {
    &quot;type&quot;: &quot;object&quot;,
    &quot;properties&quot;: {
      &quot;location&quot;: {
        &quot;type&quot;: &quot;string&quot;,
        &quot;description&quot;: &quot;City name or zip code&quot;
      }
    },
    &quot;required&quot;: [&quot;location&quot;]
  },
  &quot;outputSchema&quot;: {
    &quot;type&quot;: &quot;object&quot;,
    &quot;properties&quot;: {
      &quot;temperature&quot;: {
        &quot;type&quot;: &quot;number&quot;,
        &quot;description&quot;: &quot;Temperature in celsius&quot;
      },
      &quot;conditions&quot;: {
        &quot;type&quot;: &quot;string&quot;,
        &quot;description&quot;: &quot;Weather conditions description&quot;
      },
      &quot;humidity&quot;: {
        &quot;type&quot;: &quot;number&quot;,
        &quot;description&quot;: &quot;Humidity percentage&quot;
      }
    },
    &quot;required&quot;: [&quot;temperature&quot;, &quot;conditions&quot;, &quot;humidity&quot;]
  }
} </code></pre><p>示例：带有数组输出方案</p><details class="mcp-en"><summary>英文对照</summary><p>Example: With an array output schema</p></details><p><em>typescript</em></p><pre><code>{
  &quot;name&quot;: &quot;list_users&quot;,
  &quot;title&quot;: &quot;User List&quot;,
  &quot;description&quot;: &quot;Returns a list of all users&quot;,
  &quot;inputSchema&quot;: {
    &quot;type&quot;: &quot;object&quot;,
    &quot;properties&quot;: {}
  },
  &quot;outputSchema&quot;: {
    &quot;type&quot;: &quot;array&quot;,
    &quot;items&quot;: {
      &quot;type&quot;: &quot;object&quot;,
      &quot;properties&quot;: {
        &quot;id&quot;: {
          &quot;type&quot;: &quot;string&quot;,
          &quot;description&quot;: &quot;User ID&quot;
        },
        &quot;name&quot;: {
          &quot;type&quot;: &quot;string&quot;,
          &quot;description&quot;: &quot;User name&quot;
        },
        &quot;email&quot;: {
          &quot;type&quot;: &quot;string&quot;,
          &quot;description&quot;: &quot;User email&quot;
        }
      },
      &quot;required&quot;: [&quot;id&quot;, &quot;name&quot;, &quot;email&quot;]
    }
  }
} </code></pre><p>icons?: Icon[]</p><p>可选的一组大小图标，客户端可以在用户界面中显示。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional set of sized icons that the client can display in a user interface.</p></details><p>支持渲染图标的客户端 必须 至少支持以下的 MIME 类型：</p><details class="mcp-en"><summary>英文对照</summary><p>Clients that support rendering icons MUST support at least the following MIME types:</p></details><p><code>image/png</code> - PNG 图像(安全，普遍兼容)</p><details class="mcp-en"><summary>英文对照</summary><p>\`image/png\` - PNG images (safe, universal compatibility)</p></details><p><code>image/jpeg</code> (和 <code>image/jpg</code> ) - JPEG 图像(安全，通用兼容)</p><details class="mcp-en"><summary>英文对照</summary><p>\`image/jpeg\` (and \`image/jpg\`) - JPEG images (safe, universal compatibility)</p></details><p>支持渲染图标的客户端 应该 也支持：</p><details class="mcp-en"><summary>英文对照</summary><p>Clients that support rendering icons SHOULD also support:</p></details><p><code>image/svg+xml</code> - SVG图像(可缩放但需要安全防范)</p><details class="mcp-en"><summary>英文对照</summary><p>\`image/svg+xml\` - SVG images (scalable but requires security precautions)</p></details><p><code>image/webp</code> - WebP 图像(现代，高效格式)</p><details class="mcp-en"><summary>英文对照</summary><p>\`image/webp\` - WebP images (modern, efficient format)</p></details><p>name: string</p><p>用于程序或逻辑用途，但用作过去规范或倒置(如果标题不在场)中的显示名称。</p><details class="mcp-en"><summary>英文对照</summary><p>Intended for programmatic or logical use, but used as a display name in past specs or fallback (if title isn&#39;t present).</p></details><p>title?: string</p><p>用于UI和最终用户背景——优化后可以人读易懂，甚至不熟悉特定域名的用户也容易理解。</p><details class="mcp-en"><summary>英文对照</summary><p>Intended for UI and end-user contexts — optimized to be human-readable and easily understood, even by those unfamiliar with domain-specific terminology.</p></details><p>如果不提供，则应当使用名称来显示(工具除外，工具 <code>annotations.title</code> 应优先于使用 <code>name</code> ，如果存在的话).</p><details class="mcp-en"><summary>英文对照</summary><p>If not provided, the name should be used for display (except for Tool, where \`annotations.title\` should be given precedence over using \`name\`, if present).</p></details><p>description?: string</p><p>人可读工具描述。</p><details class="mcp-en"><summary>英文对照</summary><p>A human-readable description of the tool.</p></details><p>客户端可以利用这个方法来提高LLM对可用工具的理解。 可以认为是&quot;物&quot;对模型。</p><details class="mcp-en"><summary>英文对照</summary><p>This can be used by clients to improve the LLM&#39;s understanding of available tools. It can be thought of like a &quot;hint&quot; to the model.</p></details><p>输入Schema: { $schema?: 字符串; 类型：“对象”; [关键：字符串]: 未知 }</p><details class="mcp-en"><summary>英文对照</summary><p>inputSchema: { $schema?: string; type: &quot;object&quot;; [key: string]: unknown }</p></details><p>A JSON Schema 对象定义工具的预期参数。</p><details class="mcp-en"><summary>英文对照</summary><p>A JSON Schema object defining the expected parameters for the tool.</p></details><p>工具参数总是JSON对象，所以 <code>type: &quot;object&quot;</code> 在根上需要。 除此以外，<code>type</code> 可以与 JSON Schema 2020-12 的任意关键字并列，包括组合关键字（<code>oneOf</code>、<code>anyOf</code>、<code>allOf</code>、<code>not</code>）、条件关键字（<code>if</code>、<code>then</code>、<code>else</code>）、引用关键字（<code>$ref</code>、<code>$defs</code>、<code>$anchor</code>）和其他标准验证或注解关键字。</p><details class="mcp-en"><summary>英文对照</summary><p>Tool arguments are always JSON objects, so \`type: &quot;object&quot;\` is required at the root. Beyond that, any JSON Schema 2020-12 keyword may appear alongside \`type\` — including composition keywords (\`oneOf\`, \`anyOf\`, \`allOf\`, \`not\`), conditional keywords (\`if\`/\`then\`/\`else\`), reference keywords (\`$ref\`, \`$defs\`, \`$anchor\`), and any other standard validation or annotation keywords.</p></details><p>在使用组成关键词时，在chema root上声明 <code>properties</code> ，并保持分支存在断言，如 <code>required</code> . 在一个类型错误上失败的子schema与一个不适用的无法区分，因此在 <code>oneOf</code> 分支内放置的类型限制对于任何分支不匹配者都不适用。</p><details class="mcp-en"><summary>英文对照</summary><p>When using composition keywords, declare \`properties\` at the schema root and keep the branches to presence assertions such as \`required\`. A subschema that fails on a type error is indistinguishable from one that does not apply, so type constraints placed inside \`oneOf\` branches are not enforced for whichever branch does not match.</p></details><p>属性计程器可能携带一个 <code>x-mcp-header</code> 注解，以将参数值反射到 Streamable HTTP 传输上的HTTP头。 见 Streamable HTTP 传输规范的有效性和提取规则。</p><details class="mcp-en"><summary>英文对照</summary><p>Property schemas may carry an \`x-mcp-header\` annotation to mirror the argument value into an HTTP header on the Streamable HTTP transport. See the Streamable HTTP transport specification for the validity and extraction rules.</p></details><p>默认为 JSON Schema 2020-12，因为没有提供明确 <code>$schema</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>Defaults to JSON Schema 2020-12 when no explicit \`$schema\` is provided.</p></details><p>输出计划 ?: {$schema ?:string; [关键：string]: 未知 }</p><details class="mcp-en"><summary>英文对照</summary><p>outputSchema?: { $schema?: string; [key: string]: unknown }</p></details><p>一个可选 JSON Schema 对象定义工具输出的结构返回到一个CallTooLResult的结构化Content字段。 这可以是任何有效的 JSON Schema 2020-12.</p><details class="mcp-en"><summary>英文对照</summary><p>An optional JSON Schema object defining the structure of the tool&#39;s output returned in the structuredContent field of a CallToolResult. This can be any valid JSON Schema 2020-12.</p></details><p>默认为 JSON Schema 2020-12，因为没有提供明确 <code>$schema</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>Defaults to JSON Schema 2020-12 when no explicit \`$schema\` is provided.</p></details><p>annotations?: ToolAnnotations</p><p>可选附加工具信息。</p><details class="mcp-en"><summary>英文对照</summary><p>Optional additional tool information.</p></details><p>显示名称优先顺序为： <code>title</code> , <code>annotations.title</code> ，然后是 <code>name</code> .</p><details class="mcp-en"><summary>英文对照</summary><p>Display name precedence order is: \`title\`, \`annotations.title\`, then \`name\`.</p></details><p>_meta?: MetaObject</p><h3 id="toolannotations" tabindex="-1"><code>ToolAnnotations</code> <a class="header-anchor" href="#toolannotations" aria-label="Permalink to &quot;\`ToolAnnotations\`&quot;">​</a></h3><p><em>typescript</em></p><pre><code>interface ToolAnnotations {
  title?: string;
  readOnlyHint?: boolean;
  destructiveHint?: boolean;
  idempotentHint?: boolean;
  openWorldHint?: boolean;
}</code></pre><p>描述工具给客户端的附加属性。</p><details class="mcp-en"><summary>英文对照</summary><p>Additional properties describing a Tool to clients.</p></details><p>注： <code>ToolAnnotations</code> 中的所有属性均为提示。 无法保证它们能提供对工具行为的忠实描述(包括描述性如 <code>title</code> ).</p><details class="mcp-en"><summary>英文对照</summary><p>NOTE: all properties in \`ToolAnnotations\` are hints. They are not guaranteed to provide a faithful description of tool behavior (including descriptive properties like \`title\`).</p></details><p>客户端绝不应当根据从不信任服务器收到的 <code>ToolAnnotations</code> 来做工具使用决定。</p><details class="mcp-en"><summary>英文对照</summary><p>Clients should never make tool use decisions based on \`ToolAnnotations\` received from untrusted servers.</p></details><p>示例：仅读工具</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Read-only tool</p></details><p><em>typescript</em></p><pre><code>{
  &quot;title&quot;: &quot;Web Search&quot;,
  &quot;readOnlyHint&quot;: true,
  &quot;openWorldHint&quot;: true
} </code></pre><p>示例：破坏、 独家工具</p><details class="mcp-en"><summary>英文对照</summary><p>Example: Destructive, idempotent tool</p></details><p><em>typescript</em></p><pre><code>{
  &quot;title&quot;: &quot;Delete File&quot;,
  &quot;readOnlyHint&quot;: false,
  &quot;destructiveHint&quot;: true,
  &quot;idempotentHint&quot;: true,
  &quot;openWorldHint&quot;: false
} </code></pre><p>title?: string</p><p>工具的可读标题。</p><details class="mcp-en"><summary>英文对照</summary><p>A human-readable title for the tool.</p></details><p>readOnlyHint?: boolean</p><p>如果为真，则工具不会修改其环境。</p><details class="mcp-en"><summary>英文对照</summary><p>If true, the tool does not modify its environment.</p></details><p>默认：假</p><details class="mcp-en"><summary>英文对照</summary><p>Default: false</p></details><p>destructiveHint?: boolean</p><p>如果真实，该工具可能会对其环境进行破坏性更新。 如果错误，该工具只执行添加剂更新。</p><details class="mcp-en"><summary>英文对照</summary><p>If true, the tool may perform destructive updates to its environment. If false, the tool performs only additive updates.</p></details><p>(此财产只在 <code>readOnlyHint == false</code> 时才有意义)</p><details class="mcp-en"><summary>英文对照</summary><p>(This property is meaningful only when \`readOnlyHint == false\`)</p></details><p>默认：真实</p><details class="mcp-en"><summary>英文对照</summary><p>Default: true</p></details><p>idempotentHint?: boolean</p><p>如果真如此，反复使用同样论据调用工具不会对其环境产生额外影响。</p><details class="mcp-en"><summary>英文对照</summary><p>If true, calling the tool repeatedly with the same arguments will have no additional effect on its environment.</p></details><p>(此财产只在 <code>readOnlyHint == false</code> 时才有意义)</p><details class="mcp-en"><summary>英文对照</summary><p>(This property is meaningful only when \`readOnlyHint == false\`)</p></details><p>默认：假</p><details class="mcp-en"><summary>英文对照</summary><p>Default: false</p></details><p>openWorldHint?: boolean</p><p>如果真有，这个工具可能与外部实体的&quot;开放世界&quot;相互作用。 如果错误，则工具的交互领域关闭。 例如，一个网络搜索工具的世界是开放的，而一个内存工具的世界则不是。</p><details class="mcp-en"><summary>英文对照</summary><p>If true, this tool may interact with an &quot;open world&quot; of external entities. If false, the tool&#39;s domain of interaction is closed. For example, the world of a web search tool is open, whereas that of a memory tool is not.</p></details><p>默认：真实</p><details class="mcp-en"><summary>英文对照</summary><p>Default: true</p></details><hr><p><a href="/LearnAgent/mcp/official.html">返回官方文档中文译本目录</a> · <a href="/LearnAgent/mcp/intro.html">MCP 专题</a></p>`,2934)])])}const q=t(r,[["render",p]]);export{d as __pageData,q as default};
