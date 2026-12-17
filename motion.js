// Ressort à la Apple : amortissement (1 = sans rebond) et réponse en secondes.
// Il part toujours de la valeur affichée et garde sa vitesse quand la cible change.
export const calm = matchMedia('(prefers-reduced-motion:reduce)');
export class Spring {
  constructor(x, draw) { this.x = this.target = x; this.v = 0; this.draw = draw; this.raf = 0; }
  stop() { cancelAnimationFrame(this.raf); this.raf = 0; return this.x; }
  set(x) { this.stop(); this.x = this.target = x; this.v = 0; this.draw(x); }
  to(target, { v = this.v, damp = 1, resp = .36, eps = .4, done } = {}) {
    this.target = target; this.v = v; this.done = done;
    if (calm.matches) { this.set(target); done?.(); return; }
    this.k = (2 * Math.PI / resp) ** 2; this.c = 4 * Math.PI * damp / resp; this.eps = eps;
    if (!this.raf) { this.last = performance.now(); this.raf = requestAnimationFrame(t => this.tick(t)); }
  }
  tick(now) {
    let dt = Math.min(.05, Math.max(0, (now - this.last) / 1000)); this.last = now;
    for (; dt > 0; dt -= 1 / 240) {
      const h = Math.min(dt, 1 / 240);
      this.v += (-this.k * (this.x - this.target) - this.c * this.v) * h; this.x += this.v * h;
    }
    if (Math.abs(this.x - this.target) < this.eps && Math.abs(this.v) < this.eps * 20) {
      this.set(this.target); this.done?.(); return;
    }
    this.raf = requestAnimationFrame(t => this.tick(t)); this.draw(this.x);
  }
}
export const project = (v, d = .998) => v / 1000 * d / (1 - d);
export const rubber = (over, size, c = .55) => over * size * c / (size + c * Math.abs(over));
// Vitesse (px/s) sur les 80 dernières ms
export class Track {
  constructor() { this.p = []; }
  add(e) { this.p.push([e.timeStamp, e.clientX, e.clientY]); while (this.p.length > 2 && e.timeStamp - this.p[0][0] > 80) this.p.shift(); }
  speed(now) {
    const a = this.p[0], b = this.p.at(-1), dt = b && (b[0] - a[0]) / 1000;
    return !dt || now - b[0] > 80 ? [0, 0] : [(b[1] - a[1]) / dt, (b[2] - a[2]) / dt];
  }
}
