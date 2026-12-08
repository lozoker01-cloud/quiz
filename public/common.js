const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const AVATARS = ['🦊','🐼','🐯','🦁','🐸','🐵','🐙','🦄','🐲','🐧','🦉','🐶','🐱','🐰','🐨','🦖','👽','🤖','👻','🎃','🧙','🧛','🥷','👸'];
async function keepAwake() { try { if (navigator.wakeLock) await navigator.wakeLock.request('screen'); } catch (e) {} }
function toggleFullscreen() {
  const d = document, el = d.documentElement;
  const on = d.fullscreenElement || d.webkitFullscreenElement;
  if (on) (d.exitFullscreen || d.webkitExitFullscreen).call(d);
  else {
    const f = el.requestFullscreen || el.webkitRequestFullscreen;
    if (f) f.call(el).catch(() => {}); else alert('Safari на iPad: «Поделиться» → «На экран Домой», затем откройте игру с иконки.');
  }
  keepAwake();
}
document.getElementById('fs').onclick = (e) => { e.stopPropagation(); toggleFullscreen(); };
document.addEventListener('click', keepAwake, { once: true });
function confetti() {
  const box = document.createElement('div'); box.className = 'confetti';
  const cols = ['#ffd23f','#ff4d6d','#06d6a0','#4cc9f0','#b388ff'];
  for (let i = 0; i < 90; i++) {
    const p = document.createElement('i');
    p.style.cssText = `left:${Math.random()*100}%;background:${cols[i%5]};animation-delay:${Math.random()*2}s;animation-duration:${3+Math.random()*3}s`;
    box.appendChild(p);
  }
  document.body.appendChild(box); setTimeout(() => box.remove(), 8000);
}
/* Деньги летят из точки касания */
function moneyBurst(x, y) {
  const em = ['💵','💸','💰','🪙','💶'];
  for (let i = 0; i < 16; i++) {
    const el = document.createElement('div');
    el.className = 'money'; el.textContent = em[Math.floor(Math.random() * em.length)];
    el.style.left = x + 'px'; el.style.top = y + 'px'; el.style.fontSize = (28 + Math.random() * 34) + 'px';
    document.body.appendChild(el);
    const dx = (Math.random() - .5) * 520, up = 150 + Math.random() * 300, rot = (Math.random() - .5) * 720;
    el.animate([
      { transform: 'translate(-50%,-50%) scale(.4)', opacity: 1 },
      { transform: `translate(calc(-50% + ${dx * .6}px), calc(-50% - ${up}px)) rotate(${rot * .5}deg) scale(1.1)`, opacity: 1, offset: .4 },
      { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${window.innerHeight * .7}px)) rotate(${rot}deg) scale(1)`, opacity: 0 }
    ], { duration: 1600 + Math.random() * 900, easing: 'ease-in' }).onfinish = () => el.remove();
  }
}
function enableMoney() {
  const h = e => { const t = e.touches ? e.touches[0] : e; if (e.target.closest && e.target.closest('button')) return; moneyBurst(t.clientX, t.clientY); };
  document.addEventListener('pointerdown', h);
}
