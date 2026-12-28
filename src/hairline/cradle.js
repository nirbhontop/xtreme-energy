import { HL } from './kernel.js';
/**
 * Cradle: a six-slot charging dock with six upright cells. The pointer picks a
 * slot; that cell lifts on the 700ms tween and its neighbours rise in turn by
 * distance. One bright terminal says which slot carries the charge. The slider
 * is the lift, in world units.
 *
 * Pattern: discrete items. Tweens, a stagger by distance, a static hit test on
 * each cell's rest and target planes, and geometry that carries identity.
 */
const {
  Cam, clamp, facing, fit, flatDot, prism, proj, rings, rrect, unproj,
  mk, place, pointer, put, reflect, register, disposer, solid,
  tdone, tset, tval, tween,
} = HL;

const N = 6, CELL = 28, X0 = -14, X1 = N * CELL - 14, CY = 4, R = 7.6;
const YT0 = -12, YT1 = 30, YS0 = -29, SPINE_TOP = 17, BAR_Z = 4.5;
const H0 = [17, 27, 21, 33, 19, 25];
const SHARE = [1, 0.58, 0.32, 0.16, 0.08, 0.04];
const cx = (i) => i * CELL + CELL / 2;
const cellRing = (i, r) => rrect(cx(i) - r, CY - r, cx(i) + r, CY + r, r, 6);

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let lift = clamp(value, 6, 42), over = -1, lastOver = -1;

  const C = Cam(45, 0.5, 1.48);
  fit(C, [
    [X0, YS0, -8], [X1, YT1, -8], [X0, YT1, 0], [X1, YT1, 0],
    [cx(0) - R, CY - R, H0[0] + 44], [cx(N - 1) + R, CY + R, H0[N - 1] + 44],
    [cx(0) - R, CY - R, H0[0]], [cx(N - 1) + R, CY + R, 0],
  ], 200, 164);
  const P = proj(C), front = facing(C);
  const g = mk("g", {}, svg);

  // The dock: a rear spine, a low plinth, and a front bar holding six terminals.
  const spine = rings(X0 - 3, YS0, X1 + 3, -14, 8, 2);
  const tray = rings(X0, YT0, X1, YT1, 11, 2.3);
  const bar = rings(X0 + 23, 21, X1 - 23, 29, 4, 1.4);
  reflect(svg, g, P, front, tray[0], -8, 15);
  put(solid(g), prism(P, front, spine[0], spine[1], -8, SPINE_TOP));
  put(solid(g), prism(P, front, tray[0], tray[1], -8, 0));

  // A shallow groove along the spine's top reads as the charging rail.
  const railA = P(X0 + 10, -21.5, SPINE_TOP), railB = P(X1 - 10, -21.5, SPINE_TOP);
  mk("path", { class: "nf lo", d: `M${railA[0].toFixed(2)} ${railA[1].toFixed(2)}L${railB[0].toFixed(2)} ${railB[1].toFixed(2)}` }, g);

  // Cells, painted left to right (equal depth, so larger x is nearer).
  const cells = [];
  for (let i = 0; i < N; i++) {
    const el = solid(g);
    cells.push({ el, z: tween(0), dot: flatDot(el.g, C, 0.95, "dot off"), drawn: H0[i] });
  }

  put(solid(g), prism(P, front, bar[0], bar[1], 0, BAR_Z));
  const terminals = [];
  for (let i = 0; i < N; i++) terminals.push(flatDot(g, C, 1.05, "dot off"));

  function paintState() {
    for (let i = 0; i < N; i++) {
      const on = i === over;
      cells[i].el.sil.classList.toggle("hi", on);
      cells[i].dot.classList.toggle("dot", on);
      cells[i].dot.classList.toggle("off", !on);
      terminals[i].classList.toggle("dot", on);
      terminals[i].classList.toggle("off", !on);
    }
  }

  function drawCell(i, h) {
    const c = cells[i];
    put(c.el, prism(P, front, cellRing(i, R), cellRing(i, R - 1.8), 0, h));
    place(c.dot, P(cx(i), CY, h + 0.4));
    c.drawn = h;
  }

  for (let i = 0; i < N; i++) {
    drawCell(i, H0[i]);
    place(terminals[i], P(cx(i), 25, BAR_Z + 0.3));
  }
  paintState();
  read.textContent = "rest";

  const B = register(stage, (_dt, now) => {
    let moving = false;
    for (let i = 0; i < N; i++) {
      const c = cells[i], h = H0[i] + Math.max(0, tval(c.z, now));
      if (Math.abs(h - c.drawn) > 0.015) drawCell(i, h);
      if (!tdone(c.z, now)) moving = true;
    }
    return moving;
  });
  bag.add(B.unregister);

  function retarget() {
    const now = performance.now();
    for (let i = 0; i < N; i++) {
      const d = over >= 0 ? Math.abs(i - over) : Math.abs(i - (lastOver >= 0 ? lastOver : 0));
      const target = over >= 0 ? lift * SHARE[Math.min(d, SHARE.length - 1)] : 0;
      tset(cells[i].z, target, now, d * 55);
    }
    paintState();
    read.textContent = over >= 0 ? `cell ${over + 1}` : "rest";
    B.wake();
  }

  // Static hit test: each slot's rest-top plane and its own target-top plane.
  function hit([sx, sy]) {
    let pick = -1, best = 1e9;
    for (let i = 0; i < N; i++) {
      for (const z of [H0[i], H0[i] + lift]) {
        const w = unproj(C, sx, sy, z);
        const d = Math.hypot(w[0] - cx(i), w[1] - CY);
        if (d < R + 2.6 && d < best) { best = d; pick = i; }
      }
    }
    return pick;
  }

  function setActive(a) {
    if (a === over) return;
    lastOver = over;
    over = a;
    retarget();
  }

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { lift = clamp(v, 6, 42); if (over >= 0) retarget(); },
    destroy: bag.dispose,
  };
}

export const cradleFigure = {
  name: "cradle",
  means: "A six-slot charging dock. Point at a cell and it lifts while its neighbours rise in turn.",
  rules: [1, 2, 4, 5, 8, 9],
  range: [12, 30, 38],
  tour: [[184, 100], [243, 122], [302, 161], null],
  mount,
};
