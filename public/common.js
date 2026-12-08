const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const AVATARS = ['🦊','🐼','🐯','🦁','🐸','🐵','🐙','🦄','🐲','🐧','🦉','🐶','🐱','🐰','🐨','🦖','👽','🤖','👻','🎃','🧙','🧛','🥷','👸'];
async function keepAwake() { try { if (navigator.wakeLock) await navigator.wakeLock.request('screen'); } catch (e) {} }
function toggleFullscreen() {
  const d = document, el = d.documentElement;
  const on = d.fullscreenElement || d.webkitFullscreenElement;
  if (on) (d.exitFullscreen || d.webkitExitFullscreen).call(d);
  else {
    const f = el.requestFullscreen || el.webkitRequestFullscreen;
    if (f) f.call(el).catch(() => {}); else alert('Safari на iPad: нажмите «Поделиться» → «На экран Домой», затем откройте игру с иконки.');
  }
  keepAwake();
}
document.getElementById('fs').onclick = toggleFullscreen;
document.addEventListener('click', keepAwake, { once: true });
function confetti() {
  const box = document.createElement('div'); box.className = 'confetti';
  const cols = ['#ffd23f','#ff4d6d','#06d6a0','#4cc9f0','#b388ff'];
  for (let i = 0; i < 90; i++) {
    const p = document.createElement('i');
    p.style.cssText = `left:${Math.random()*100}%;background:${cols[i%5]};animation-delay:${Math.random()*2}s;animation-duration:${3+Math.random()*3}s;transform:rotate(${Math.random()*360}deg)`;
    box.appendChild(p);
  }
  document.body.appendChild(box); setTimeout(() => box.remove(), 8000);
}
