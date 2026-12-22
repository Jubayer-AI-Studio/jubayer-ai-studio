// Live Bangladesh time card for the GitHub profile README.
// Served at https://jubayer-clock.pages.dev/clock.svg — rendered fresh on every request.
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function onRequest({ request }) {
  const url = new URL(request.url);
  const theme = url.searchParams.get('theme') === 'light' ? 'light' : 'dark';
  const now = new Date();
  const tz = 'Asia/Dhaka';
  const part = (opts) => new Intl.DateTimeFormat('en-US', { timeZone: tz, ...opts }).format(now);
  const time = part({ hour: '2-digit', minute: '2-digit', hour12: true });
  const date = part({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const hour = Number(part({ hour: 'numeric', hour12: false })) % 24;
  const greet = hour < 5 ? 'Good night' : hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : hour < 21 ? 'Good evening' : 'Good night';
  const awake = hour >= 9 && hour < 23;

  const c = theme === 'light'
    ? { bg1: '#F4FBF7', bg2: '#E3F4EA', line: '#CDE7D8', title: '#0F3B2A', text: '#2E4A3D', muted: '#5B7768', accent: '#0E9F6E', time: '#0F3B2A' }
    : { bg1: '#0C1F18', bg2: '#123528', line: '#1E4A39', title: '#F0E8D8', text: '#C9D8CF', muted: '#8FA89B', accent: '#10B981', time: '#FFFFFF' };

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="210" viewBox="0 0 900 210" role="img" aria-label="Jubayer Ahmad — ${esc(time)} in Dhaka">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c.bg1}"/><stop offset="1" stop-color="${c.bg2}"/></linearGradient>
    <radialGradient id="glow" cx="0.85" cy="0.2" r="0.6"><stop offset="0" stop-color="${c.accent}" stop-opacity="0.22"/><stop offset="1" stop-color="${c.accent}" stop-opacity="0"/></radialGradient>
  </defs>
  <style>
    text { font-family: 'Segoe UI', Ubuntu, 'Helvetica Neue', Arial, sans-serif; }
    .mono { font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace; }
    .pulse { animation: p 2s ease-in-out infinite; } @keyframes p { 50% { opacity: .35; } }
    .in { animation: f .8s ease-out both; } @keyframes f { from { opacity: 0; transform: translateY(6px); } }
  </style>
  <rect x="0.5" y="0.5" width="899" height="209" rx="18" fill="url(#bg)" stroke="${c.line}"/>
  <rect x="0.5" y="0.5" width="899" height="209" rx="18" fill="url(#glow)"/>

  <g class="in">
    <text x="40" y="62" font-size="15" fill="${c.accent}" font-weight="600">${esc(greet)} from Dhaka 👋</text>
    <text x="40" y="108" font-size="40" font-weight="800" fill="${c.title}">Jubayer Ahmad</text>
    <text x="40" y="142" font-size="17" fill="${c.text}">Full-Stack Developer · Web Apps · PWAs · 3D · AI</text>
    <circle class="pulse" cx="47" cy="172" r="5" fill="${awake ? c.accent : '#F59E0B'}"/>
    <text x="60" y="177" font-size="14" fill="${c.muted}">${awake ? 'Working hours in Dhaka · open to new projects' : 'Off hours in Dhaka · open to new projects'}</text>
  </g>

  <line x1="560" y1="40" x2="560" y2="170" stroke="${c.line}"/>

  <g class="in" text-anchor="end">
    <text x="860" y="62" font-size="13" fill="${c.muted}" letter-spacing="1.5">BANGLADESH STANDARD TIME</text>
    <text x="860" y="122" font-size="54" font-weight="700" fill="${c.time}" class="mono">${esc(time)}</text>
    <text x="860" y="152" font-size="16" fill="${c.text}">${esc(date)}</text>
    <text x="860" y="177" font-size="13" fill="${c.muted}">Asia/Dhaka · UTC+06:00</text>
  </g>
</svg>`;

  return new Response(svg, {
    headers: {
      'content-type': 'image/svg+xml; charset=utf-8',
      'cache-control': 'no-cache, no-store, max-age=0, must-revalidate',
      expires: '0',
    },
  });
}
