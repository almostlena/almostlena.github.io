// Osiem butelek mleka ukrytych na stronie. Stoją w zdjęciach: przyciski .milk w index.html (--x, --y, --b = miejsce i szerokość w % zdjęcia). Teksty i podpowiedzi poniżej.
{
  const SAY = ['Behind me. In the FLOWER aisle. Of course.', 'Behind my back. Literally behind my back.', 'I sat there for an hour. It was leaning on me.', 'It came to the meeting. I didn’t.', 'It was looking over my shoulder the whole trip.', 'My own lawyer was hiding evidence. I am my lawyer.', 'I fainted because I couldn’t find it. It was holding my elbow.', 'HE HAD IT. He had it the WHOLE TIME.'];
  const HINT = ['Start in the flower aisle. Look behind my shoulder.', 'Loud shoes, white wall. What is behind my back?', 'The tiger on the steps. Someone is leaning on her.', 'White suit. Check behind the sleeve.', 'On the boat. Look over my shoulder.', 'The lawyer. Something is sitting on her sofa.', 'Black dress, grey sofa. What is my elbow leaning on?', 'One place left. Search the boss.'];
  const all = [...document.querySelectorAll('.milk')], $ = i => document.getElementById(i), chip = $('chip'), dlg = $('dyplom');
  let got = []; try { got = (JSON.parse(localStorage.getItem('milk')) || []).filter(n => n > 0 && n < 9); } catch (e) {}
  const save = () => { try { localStorage.setItem('milk', JSON.stringify(got)); } catch (e) {} };
  let timer;
  const draw = () => {
    for (const b of all) b.classList.toggle('got', got.includes(+b.dataset.n));
    chip.hidden = !got.length; chip.querySelector('b').textContent = `${got.length}/8`;
    const won = got.length === 8; [...$('tray').children].forEach((e, i) => e.classList.toggle('full', i < got.length));
    $('stan').textContent = won ? 'All eight. Unbelievable.' : `${got.length} of 8 found`; $('hint').hidden = won; $('open').hidden = !won; document.body.classList.toggle('won', won); $('milkrow').textContent = won ? 'FINALLY' : 'lol no';
  };
  const tell = t => { const s = $('chipsay'); s.textContent = t; s.classList.add('on'); clearTimeout(timer); timer = setTimeout(() => s.classList.remove('on'), 4200); };
  const MOO = ['Moooo! You found my milk.', 'Moo. That means thank you.', 'Do NOT ring the bell.', 'I said do not ring the bell.', 'Moooove along now.'];
  let k = 0; const moo = i => { k = i; const m = $('moo'); m.textContent = MOO[k % MOO.length]; m.classList.remove('pop'); void m.offsetWidth; m.classList.add('pop'); };
  $('krowa').addEventListener('click', () => moo(k + 1)); $('krowa').addEventListener('keydown', e => { if (e.key === 'Enter') moo(k + 1); });
  const win = () => { const im = dlg.querySelector('img'); if (!im.src) im.src = im.dataset.src; $('when').textContent = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); dlg.showModal(); moo(0); };
  for (const b of all) b.addEventListener('click', e => {
    e.stopPropagation(); const n = +b.dataset.n; if (got.includes(n)) return;
    got.push(n); save(); draw(); tell(SAY[n - 1]); if (got.length === 8) setTimeout(win, 1600);
  });
  const hint = () => { const n = [1, 2, 3, 4, 5, 6, 7, 8].find(i => !got.includes(i)); tell(HINT[n - 1]); };
  chip.addEventListener('click', () => got.length === 8 ? win() : hint()); $('hint').addEventListener('click', hint); $('open').addEventListener('click', win);
  $('again').addEventListener('click', () => { got = []; save(); draw(); dlg.close(); });
  $('close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  draw();
}
