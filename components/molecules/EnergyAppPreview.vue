<script setup lang="ts">
defineProps<{ title: string }>()

const flows = [{ label: 'Güneş', value: '4,2 kW' }, { label: 'Ev', value: '1,6 kW' }, { label: 'Batarya', value: '%82' }, { label: 'Şebeke', value: '0 kW' }]
</script>

<template>
  <div class="phone" role="img" :aria-label="`${title}: örnek uygulama ekranı`">
    <div class="screen">
      <p class="time"><span>09:41</span><i /></p>
      <strong>Evim</strong><span class="state">Güneşten çalışıyor</span>
      <svg viewBox="0 0 260 170" aria-hidden="true">
        <defs><linearGradient id="roof" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a4d52" /><stop offset="1" stop-color="#232528" /></linearGradient></defs>
        <circle cx="42" cy="30" r="13" fill="#f5b83d" />
        <path d="M60 86L128 44l84 34v62H60z" fill="#34373b" /><path d="M46 92L128 40l100 40-8 8-92-36-74 48z" fill="url(#roof)" />
        <path d="M134 50l70 28M150 46l-8 14M172 55l-8 14M194 64l-8 14" stroke="#6f7b8c" stroke-width="2" />
        <rect x="80" y="100" width="26" height="24" rx="2" fill="#f7dfa4" /><rect x="118" y="100" width="26" height="24" rx="2" fill="#f7dfa4" /><rect x="176" y="98" width="20" height="38" rx="2" fill="#f2f3f4" />
        <path class="flow" d="M42 44v52h118v16h16" fill="none" stroke="#f5b83d" stroke-width="2.500" />
        <path class="flow green" d="M176 126H92" fill="none" stroke="#4cd07d" stroke-width="2.500" />
      </svg>
      <dl><div v-for="flow in flows" :key="flow.label"><dd>{{ flow.value }}</dd><dt>{{ flow.label }}</dt></div></dl>
    </div>
  </div>
</template>

<style scoped>
.phone { width: 300px; padding: 9px; border-radius: 46px; background: linear-gradient(145deg, #5a5d62, #17181a 30%, #3b3d41); box-shadow: 0 0 90px rgb(255 178 84 / 0.16); }
.screen { display: flex; flex-direction: column; align-items: center; padding: 18px 20px 30px; border-radius: 38px; background: #0b0c0d; color: #fff; }
.time { display: flex; justify-content: space-between; width: 100%; margin-bottom: 26px; padding: 0 8px; font-size: 12px; font-weight: 500; } .time i { width: 20px; height: 10px; margin-top: 3px; border-radius: 3px; background: #fff; }
strong { font-size: 24px; font-weight: 500; } .state { color: #a2a3a5; font-size: 13px; } svg { width: 100%; margin: 18px 0; }
dl { width: 100%; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; } dl div { padding: 12px 14px; border-radius: 12px; background: #1b1c1e; } dd { font-size: 19px; font-weight: 500; } dt { color: #a2a3a5; font-size: 12px; }
.flow { stroke-dasharray: 7 7; }
@media (prefers-reduced-motion: no-preference) { .flow { animation: flow 1.2s linear infinite; } @keyframes flow { to { stroke-dashoffset: -28; } } }
</style>
