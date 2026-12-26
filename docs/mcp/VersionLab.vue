<script setup>
import { ref, computed } from 'vue'
const dates = ['2024-11-05','2025-03-26','2025-06-18','2025-11-25','2026-07-28']
const selected = ref(4)
const modern = computed(() => selected.value === 4)
const transport = computed(() => [
  'HTTP+SSE 或 stdio。HTTP 先连接 SSE 取得消息地址。',
  '支持 Streamable HTTP。本版允许批处理。',
  '移除批处理。后续 HTTP 请求带 MCP-Protocol-Version。',
  '握手仍在。可协商实验性 Tasks。',
  '按请求携带版本与能力。可先用 server/discover 探测。'
][selected.value])
const request = computed(() => {
  const protocolVersion = dates[selected.value]
  const clientInfo = { name: 'learnagent', version: '1.0' }
  const params = modern.value ? {
    _meta: {
      'io.modelcontextprotocol/protocolVersion':protocolVersion,
      'io.modelcontextprotocol/clientCapabilities':{},
      'io.modelcontextprotocol/clientInfo':clientInfo
    },
    name:'alarm_snapshot', arguments:{ service:'checkout' }
  } : {protocolVersion, capabilities:{}, clientInfo}
  return JSON.stringify({jsonrpc:'2.0',id:1,method:modern.value?'tools/call':'initialize',params}, null, 2)
})
</script>

<template>
  <section class="lab" aria-label="版本对照实验">
    <div class="options">
      <button v-for="(v,i) in dates" :key="v" :aria-pressed="selected===i"
        @click="selected=i">{{v}}</button>
    </div>
    <div aria-live="polite">
      <div class="route" v-if="modern">直接调用 tools/call → 接收结果</div>
      <div class="route" v-else>initialize → 收到协商结果 → notifications/initialized → tools/call</div>
      <div>{{transport}}</div>
      <div class="caption">首条 JSON-RPC 请求 · {{dates[selected]}}</div>
      <pre tabindex="0">{{ request }}</pre>
    </div>
  </section>
</template>

<style scoped>
.lab {border:1px solid var(--vp-c-divider); padding:18px; border-radius:14px; margin:20px 0; font-size:15px;line-height:1.75}
.options {display:flex;flex-wrap:wrap;gap:6px}
button {padding:5px 9px; border:1px solid var(--vp-c-divider);font-size:13px;border-radius:7px;font-variant-numeric:tabular-nums}
button[aria-pressed=true] {background:var(--vp-c-brand-3);color:white}
button:hover {border-color:var(--vp-c-brand-1)}
.route {font-weight:600;color:var(--vp-c-brand-1);margin:16px 0 6px;overflow-wrap:anywhere}
.caption {font-size:13px;color:var(--vp-c-text-2); margin-top:16px}
.lab pre {background:var(--vp-code-block-bg);padding:14px;border-radius:8px;font-size:12px;line-height:1.65;overflow:auto;margin:6px 0 0}
</style>
