/*
 * A figure drawn with the Hairline kernel: the connector that carries an entry from a phone to Tally.
 * It takes an empty element, draws into it, and returns its controls plus destroy().
 * Colours come from the --hairline-* variables in globals.css.
 */
import HL from "./kernel";

const {
  Cam, clamp, facing, fit, prism, proj, rings, spring, stepS, rrect, poly, seg, lerp, flatDot, mk, place, pointer, put, register, disposer, solid, ringAt,
} = HL;

/** Turns an element into a figure: the svg, and the name a screen reader hears. */
function host(el, name, label, viewBox = '0 0 400 320', fitTo = 'xMidYMid meet') {
  HL.inject(document);
  el.setAttribute('data-hairline', name);
  el.setAttribute('role', 'img');
  el.setAttribute('aria-label', label);
  return mk('svg', { viewBox, preserveAspectRatio: fitTo, 'aria-hidden': 'true' }, el);
}

/** Stops the figure and takes back everything it added, so React can mount it twice. */
const undo = (el, svg, bag) => () => {
  bag.dispose();
  svg.remove();
  for (const name of ['data-hairline', 'role', 'aria-label']) el.removeAttribute(name);
};

/** A rounded box standing on the ground; lift() redraws it higher up. */
function box(g, P, front, [x0, y0, x1, y1], z0, z1, r, b) {
  const [ring, inner] = rings(x0, y0, x1, y1, r, b);
  const s = solid(g);
  const lift = (dz) => put(s, prism(P, front, ring, inner, z0 + dz, z1 + dz));
  lift(0);
  return { g: s.g, sil: s.sil, cr: s.cr, lift };
}

/* ---------------------------------------------------------------- relay */

function relay(el, label) {
  // a wide strip: the box keeps its size, a little right of the middle so the status line has room,
  // and the cable runs to whatever edge there is
  const FROM = -330, TO = 540, MID = 200;
  const svg = host(el, 'relay', label, '-290 62 800 176', 'xMidYMid slice');
  const bag = disposer();
  const C = Cam(45, 0.5, 2.1);
  fit(C, [[-34, -34, 0], [34, 34, 0], [34, -34, 0], [-34, 34, 0], [0, 0, 44]], MID, 166);
  const P = proj(C), front = facing(C);
  const g = mk('g', {}, svg);

  const y = P(0, 0, 0)[1];
  const cable = mk('path', { class: 'nf dash', d: seg([FROM, y], [TO, y]) }, g);

  // the entry: a slip of paper standing on the cable, painted before the box so it passes behind it
  const slip = mk('g', {}, g);
  mk('path', { class: 'hi', d: poly(rrect(-17, y - 44, 17, y - 2, 4).map((q) => [q.u, q.v])) }, slip);
  mk('path', { class: 'nf', d: seg([-9, y - 34], [3, y - 34]) + seg([-9, y - 26], [9, y - 26]) + seg([-9, y - 18], [9, y - 18]) + seg([1, y - 10], [9, y - 10]) }, slip);
  slip.style.opacity = 0;

  box(g, P, front, [-30, -30, 30, 30], 0, 5, 12, 2.2);
  const body = box(g, P, front, [-22, -22, 22, 22], 5, 23, 9, 2);
  const groove = mk('path', { class: 'nf lo' }, g);
  const lamp = flatDot(g, C, 2.6, 'dot m');
  const lift = spring(0, { eps: 0.02 });
  let t = -1, speed = 0, near = 0;

  const light = (on) => {
    body.sil.classList.toggle('hi', on);
    cable.classList.toggle('hi', on);
    cable.classList.toggle('dash', !on);
    lamp.setAttribute('class', on ? 'dot' : 'dot m');
  };
  function draw() {
    body.lift(lift.x);
    groove.setAttribute('d', poly(ringAt(P, rrect(-14, -14, 14, 14, 6), 23 + lift.x)));
    place(lamp, P(0, 0, 23 + lift.x));
  }

  const loop = register(el, (dt) => {
    let moving = stepS(lift, dt);
    if (t >= 0) {
      t = Math.min(t + dt * speed, 1);
      // in along the cable, a moment inside while the entry is posted and read back, then out
      const cx = t < 0.4 ? lerp(FROM, MID, t / 0.4) : t < 0.6 ? MID : lerp(MID, TO, (t - 0.6) / 0.4);
      slip.setAttribute('transform', `translate(${cx.toFixed(2)} 0)`);
      slip.style.opacity = Math.abs(cx - MID) < 40 ? 0 : 1;
      lift.t = Math.abs(cx - MID) < 70 ? 16 : near;
      moving = true;
      if (t >= 1) {
        t = -1;
        slip.style.opacity = 0;
        lift.t = near;
        light(false);
      }
    }
    draw();
    return moving;
  });
  bag.add(loop.unregister);
  bag.add(pointer(el, {
    move: (p) => {
      near = 9 * clamp(1 - Math.abs(p[0] - 250) / 120, 0, 1);
      if (t < 0) lift.t = near;
      loop.wake();
    },
    leave: () => {
      near = 0;
      if (t < 0) lift.t = 0;
      loop.wake();
    },
  }));
  draw();
  return {
    send(ms) {
      t = 0;
      speed = 1000 / ms;
      light(true);
      loop.wake();
    },
    destroy: undo(el, svg, bag),
  };
}

export { relay };
