// Zdjęcia odpowiadają inaczej zależnie od miejsca, w które ktoś stuknie.
// Strefa: [lewo, góra, prawo, dół] jako ułamki zdjęcia (0–1), potem teksty. Wygrywa pierwsza pasująca.
// 'ME' = Lena sama w sobie: warczy, a za czwartym razem drapie. 'BG' = tło. Teksty można dowolnie zmieniać.
{
  const FACE = ['Careful. This face has teeth.', 'Go on. Hold eye contact. I dare you.', 'I saw you blink. I win.', 'Pretty? Yes. Tame? No.'];
  const HAIR = ['The mane is not for petting.', 'Red is a warning colour. Look it up.', 'You touch it, you brush it.'];
  const ME = ['Look all you like. Touch and I bite.', 'Did I say you could pet the tiger?', 'Last warning. I skipped lunch.'];
  const BITE = ['Told you.', 'And that was the friendly paw.', 'Now you match my sofa.'];
  const SHOES = ['These heels have ended careers.', 'Kneel if you must, but don’t scuff them.', 'Yes, I can run in them. At you.'];
  const BAG = ['Paws off the bag.', 'Inside: lipstick, receipts, your confidence.', 'Nice try. My wallet is empty too.'];
  const FAN = ['I’m not hot. I’m dangerous. Fine, both.', 'One snap of this and the room goes quiet.', 'Keep poking and you’re on fan duty.'];
  const Z = {
    kwiaty: [[.47, .11, .71, .35, ['I came for milk. I’m leaving with sunflowers.', ...FACE]], [.43, .03, .81, .40, HAIR], [.23, .34, .86, 1, ME], [.06, .19, .25, .35, ['Sunflowers. They turn to look at me too.', 'Pick one and you’re paying for it.']],
      [0, 0, 1, 1, ['The milk is not here. I checked twice. Slowly.', 'Yes, I smell better than all of them.', 'Bring me flowers. No, bigger.']]],
    lampart: [[.48, .16, .66, .28, ['The sunglasses stay on. You couldn’t handle it.', ...FACE]], [.47, .11, .71, .28, HAIR], [.29, .56, .46, .75, FAN], [.02, .80, .46, 1, SHOES], [.14, .27, .84, .78, ME],
      [0, 0, 1, 1, ['My steps. My rules. Your problem.', 'The leopard is fake. The attitude isn’t.', 'Rent is one pineapple. Payable now.']]],
    garnitur: [[.32, .09, .55, .33, FACE], [.47, .37, .53, .41, ['Hands off the gold.', 'It’s lucky. For me.']], [.15, .69, .57, .84, ['I’m buttoning UP. Calm down.', 'One button. One. It’s a very long process.']], [.27, .01, .72, .35, HAIR], [.10, .30, .93, 1, ME],
      [0, 0, 1, 1, ['I’m five minutes away. From starting to get ready.', 'White suit, red wine. I live dangerously.', 'I’m not late. The meeting is early.']]],
    torebka: [[.44, .10, .60, .22, FACE], [.42, .07, .63, .28, HAIR], [.54, .60, .70, .84, BAG], [.14, .70, .31, .88, SHOES], [.45, .84, .60, 1, SHOES], [.55, 0, .86, .15, ['Bars on the window. For their safety, not mine.', 'Somebody closed the curtains. Coward.']], [.20, .22, .66, .86, ME],
      [0, 0, 1, 1, ['That wall is lucky I’m leaning near it.', 'I take up space. You may have the corner.', 'Too much? Then go find less.']]],
    lodka: [[.28, .16, .42, .29, ['The glasses are up. My patience isn’t.', 'I can see you with my eyes closed.']], [.55, .17, .73, .32, ['That hand signs autographs. And complaints.', 'I’m not waving. I’m dismissing you.']], [.34, .22, .64, .49, ['Wake the tiger. See what happens.', 'I’m not asleep. I’m plotting.', ...FACE]], [.06, .17, .60, .60, HAIR], [.60, .30, 1, .50, ME], [0, .50, .86, 1, ME],
      [0, 0, 1, 1, ['You’re blocking my sun.', 'I don’t do mornings. Mornings do me a favour.', 'Is that the alarm or a very brave seagull?']]],
    mdleje: [[.55, .20, .75, .37, ['I’m not sad. I’m choosing a victim.', ...FACE]], [.57, .37, .79, .50, ['Real gold. Real attitude.', 'It’s not a leash. Cute idea, though. No.']], [.60, .12, 1, .46, HAIR], [.20, .55, .45, .80, ['These nails open more than cans.', 'You may kiss the ring. From over there.']], [0, .15, .38, .46, ['Finally, a spotlight. What took you?', 'The moon came down to look at me. Obviously.']], [.40, .05, .60, .40, ME], [0, .38, .86, 1, ME],
      [0, 0, 1, 1, ['I didn’t faint. I pounced on the sofa.', 'Bring milk or bring a doctor. Quickly.', 'This is my heartbroken face. It’s also my hungry face.']]],
    mecenas: [[.46, .58, .66, .69, ['Calling my lawyer. It’s ringing in my other hand.', 'You have the right to remain silent. Use it.']], [.50, .12, .72, .28, ['Glasses down means you’re in trouble.', 'I object to your tone. And your shoes.', ...FACE]], [.52, 0, .78, .36, ['This bun is holding up the whole legal system.', ...HAIR]], [.30, .64, .72, .93, ['Exhibit A: a bag you can’t afford to touch.', ...BAG]], [.05, 0, .42, .31, ['Modern art. Or a fence. Sustained.']], [.10, .24, .78, 1, ME],
      [0, 0, 1, 1, ['The court will now sit. On this sofa.', 'I charge by the hour. I arrive late by the hour.', 'The pineapple has the right to remain silent.']]],
    osmiornica: [[.38, .52, .56, .70, ['My eye! I had eight arms and one good eye!', 'I saw that. With the other one.']], [.72, .28, 1, .72, ['She bites. I only do paperwork.', 'Do not wake the boss. Wait. I am the boss.']], [.04, .74, .80, 1, ['That was my good arm.', 'Seven more where that came from.', 'I bill by the poke.']],
      [0, 0, 1, 1, ['I manage a tiger. You think you scare me?', 'Lena, make them stop.', 'I said no. In eight directions.']]],
  };
  const css = document.createElement('style');
  css.textContent = `.photo{cursor:pointer;-webkit-tap-highlight-color:transparent}.talk{position:absolute;z-index:5;width:max-content;max-width:min(230px,92%);padding:9px 14px;background:var(--post,#ffe066);color:#34101b;font:400 21px/1.15 "Gochi Hand",cursive;text-align:center;border-radius:16px 20px 18px 4px;box-shadow:0 4px 0 #34101b33;pointer-events:none;animation:talk .35s cubic-bezier(.3,1.7,.5,1)}
.talk.grr{background:#8f2a12;color:#fff}
.claw{position:absolute;z-index:4;pointer-events:none;overflow:visible;animation:heal 2.8s forwards}.claw path{fill:#fff8f4;stroke:#34101b;stroke-width:1.2;clip-path:inset(0 0 100% 0);animation:rip .16s ease-out forwards}.claw path:nth-child(2){animation-delay:.05s}.claw path:nth-child(3){animation-delay:.1s}.claw path:nth-child(4){animation-delay:.15s}
@keyframes rip{to{clip-path:inset(0)}}@keyframes heal{0%,80%{opacity:1}to{opacity:0}}
@keyframes talk{from{transform:scale(.3) rotate(-9deg);opacity:0}}@media(prefers-reduced-motion:reduce){.talk{animation:none}.claw path{animation:none;clip-path:none}}`;
  document.head.append(css);
  const live = Object.assign(document.createElement('div'), { role: 'status' });
  live.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)'; document.body.append(live);
  const turn = new Map(), next = list => { const i = turn.get(list) || 0; turn.set(list, i + 1); return list[i % list.length]; };

  let front = 10;
  for (const el of document.querySelectorAll('.photo')) {
    const im = el.querySelector('img'), zones = im && Z[(im.getAttribute('src') || '').replace('.jpg', '')]; if (!zones) continue;
    const pic = el.querySelector('.z') || im;
    let story, bub = null, claw = null, timer, pokes = 0, key = 0;
    const scratch = (x, y) => {
      claw?.remove(); const s = pic.clientWidth * .62;
      claw = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); claw.setAttribute('viewBox', '0 0 100 100'); claw.setAttribute('class', 'claw'); claw.setAttribute('aria-hidden', 'true');
      claw.innerHTML = [0, 1, 2, 3].map(i => { const a = 16 + i * 21, t = [12, 2, 0, 9][i], b = [84, 98, 100, 88][i]; return `<path d="M${a + 9} ${t}Q${a + 6} ${(t + b) / 2} ${a - 8} ${b}Q${a - 4} ${(t + b) / 2} ${a + 9} ${t}z"/>`; }).join('');
      claw.style.cssText = `width:${s}px;height:${s}px;left:${Math.max(0, Math.min(el.clientWidth - s, x - s / 2))}px;top:${Math.max(0, Math.min(el.clientHeight - s, y - s / 2))}px`; el.append(claw);
    };
    const say = (list, x, y) => {
      bub?.remove(); clearTimeout(timer); let grr = false;
      if (list === ME && ++pokes % 4 === 0) { grr = true; list = BITE; scratch(x, y); }
      bub = Object.assign(document.createElement('span'), { className: 'talk' + (grr ? ' grr' : ''), textContent: live.textContent = next(list) });
      el.append(bub);
      const w = el.clientWidth, h = el.clientHeight;
      bub.style.left = Math.max(4, Math.min(w - bub.offsetWidth - 4, x - 20)) + 'px';
      bub.style.top = Math.max(6, Math.min(h - bub.offsetHeight - 6, y - bub.offsetHeight - 14)) + 'px';
      timer = setTimeout(() => { bub.remove(); claw?.remove(); }, 2900 + (list === story ? 2600 : 0));
    };
    const last = zones[zones.length - 1][4], art = el.closest('article'); story = art && [art.querySelector('p').textContent];
    el.tabIndex = 0;
    el.addEventListener('click', e => {
      if (e.target.closest('a')) return;
      const t = e.target, on = pic.contains(t) || t === pic;
      if (art) art.style.zIndex = ++front;                                       // kliknięte zdjęcie wychodzi na wierzch
      if (!on) return say(story || last, el.clientWidth / 2, el.clientHeight * .9);
      if (t.classList.contains('lid')) return say(zones[0][4], el.clientWidth * .45, el.clientHeight * .5);
      const px = e.offsetX / t.clientWidth, py = e.offsetY / t.clientHeight;      // offsetX działa też na przekrzywionych zdjęciach
      say(zones.find(z => px >= z[0] && py >= z[1] && px <= z[2] && py <= z[3])?.[4] || last, pic.offsetLeft + px * pic.clientWidth, pic.offsetTop + py * pic.clientHeight);
    });
    el.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === el) { const z = zones[key++ % zones.length]; say(z[4], pic.clientWidth * (z[0] + z[2]) / 2, pic.clientHeight * (z[1] + z[3]) / 2); } });
  }

  // Pluszowe ośmiornice rozstawione po stronie: teksty są w index.html, w data-say, oddzielone kreską |
  for (const p of document.querySelectorAll('[data-say]')) {
    const list = p.dataset.say.split('|'); let i = 0, b, timer;
    if (p.tagName !== 'BUTTON') p.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); p.click(); } });
    p.addEventListener('click', e => {
      e.stopPropagation(); b?.remove(); clearTimeout(timer);
      b = Object.assign(document.createElement('span'), { className: 'talk', textContent: live.textContent = list[i++ % list.length] }); b.style.maxWidth = '210px'; p.append(b);
      const r = b.getBoundingClientRect(), w = document.documentElement.clientWidth; b.style.marginLeft = Math.max(8 - r.left, Math.min(0, w - 8 - r.right)) + 'px';
      timer = setTimeout(() => b.remove(), 2900);
    });
  }

  // Dwie ośmiornice-cenzorki kłócą się na zmianę: lewa, prawa, lewa, prawa…
  const duo = document.querySelector('.cenzor');
  if (duo) {
    const ROW = [['This is MY side.', 'You got the bigger side.'], ['Stop elbowing me.', 'I don’t HAVE elbows.'], ['Eight arms and no help.', 'I’m holding up my end!'], ['Objection!', 'Object quieter.'],
      ['I was here first.', 'By four seconds.'], ['Don’t look down.', 'YOU looked down.'], ['That’s my tentacle.', 'Then who am I holding?'], ['I’m telling Lena.', 'She can hear us, Kevin.']];
    let n = 0, seen = false; new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; }).observe(duo);
    const speak = () => {
      const who = n % 2 ? 'r' : 'l', q = duo.querySelector('.q.' + who); q.textContent = ROW[(n >> 1) % ROW.length][n % 2];
      for (const e of duo.children) e.classList.toggle('on', e.classList.contains(who)); n++;
    };
    speak(); setInterval(() => { if (seen && !document.body.classList.contains('still')) speak(); }, 2300);
  }
}
