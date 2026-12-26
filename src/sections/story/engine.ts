/* Drives the homepage scroll story. React draws the page once; this file moves it.
   Story progress p = distance scrolled / SPAN screens; #top is as tall as p = 1.24 (set in story.css):
     0    - .08   cards leave the fan and scatter
     .11  - .25   cards open into a wheel
     .23  - .38   the wheel turns
     .34  - .5    the sky grows from a small window
     .44  - .73   the camera turns, then the view dives into its lens
     .66  - .72   inside the lens the screen turns blue
     TURNS        lines of text appear there one by one */

type Pose = [x: number, y: number, rot: number, scale: number, alpha: number];
type Point = [number, number, number];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ramp = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const inOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const out = (t: number) => 1 - (1 - t) ** 3;
const back = (t: number, s = 1.15) => 1 + (s + 1) * (t - 1) ** 3 + s * (t - 1) ** 2;
const mixPose = (a: Pose, b: Pose, t: number) => a.map((v, i) => mix(v, b[i], t)) as Pose;
const RAD = Math.PI / 180;

const SPAN = 2.65; // screens of scroll for p = 0 to 1
const TURNS = [0.7, 0.86, 0.98, 1.1]; // p at which each line on the blue screen appears
const STOPS = [0.09, 0.3, 0.55, 0.8, 0.92, 1.04, 1.17]; // p where the arrow button stops: one for each scene
const CARDS = 12, FAN = 6, ICONS = 7;
const RISE = [0.4, 0.5, 0.33, 0.57, 0.63, 0.26]; // when each fan card comes up, seconds after the page opens
const SCATTER = {
  wide: [[0.08, 0.46, -20], [0.2, 0.86, -12], [0.8, 0.84, 14], [0.38, 1.04, -8], [0.92, 0.42, 16], [0.62, 1.04, 9]],
  tall: [[0.06, 0.6, -20], [0.45, 0.66, 12], [0.94, 0.6, 16], [0.22, 0.93, -14], [0.72, 0.96, 9], [0.5, 1.3, 0]],
};
// Flight of the paper plane: seconds, x and y as shares of the screen.
const FLIGHT: Point[] = [[0.1, -0.03, 0.8], [0.22, 0.04, 0.78], [0.37, 0.13, 0.71], [0.47, 0.22, 0.6], [0.57, 0.31, 0.48], [0.64, 0.325, 0.52], [0.7, 0.26, 0.53], [0.77, 0.215, 0.5], [0.84, 0.225, 0.57], [0.92, 0.27, 0.57]];
const LAND = 1.06, MORPH = 1.75;

const spline = (pts: Point[], t: number) => {
  let i = 0;
  while (i < pts.length - 2 && t > pts[i + 1][0]) i++;
  const [a, b, c, d] = [pts[Math.max(0, i - 1)], pts[i], pts[i + 1], pts[Math.min(pts.length - 1, i + 2)]];
  const u = clamp((t - b[0]) / (c[0] - b[0]));
  const at = (k: 1 | 2) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u ** 3);
  return [at(1), at(2)] as const;
};

export function startStory(root: HTMLElement, opened: boolean) {
  const q = <T extends HTMLElement>(name: string) => root.querySelector<T>(`[data-s="${name}"]`)!;
  const all = <T extends HTMLElement>(name: string) => [...root.querySelectorAll<T>(`[data-s="${name}"]`)];
  const story = q("story"), hero = q("hero"), row = q("row"), plane = q("plane"), process = q("process"), sky = q("sky"), plate = q("plate"), camera = q("camera"), black = q("black"), says = all("say"), frameEl = q("frame"), turns = all("turn"), nav = q("nav"), nextButton = q("next"), fold = q("fold");
  const video = q<HTMLVideoElement>("video");
  const cards = all("card"), icons = all("icon");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const touch = matchMedia("(pointer: coarse)").matches;

  let W = 0, H = 0, tall = false, cw = 0, n = 1, icon = 0, storyH = 0;
  let letters: HTMLElement[] = [], edges: number[] = [], full = 0, rowTop = 0;

  const measure = () => {
    W = document.documentElement.clientWidth; H = innerHeight;
    tall = W < 820 && W < H * 1.1;
    n = tall ? Math.min(1, W / 560) : clamp(W / 1440, 0.62, 1.25);
    cw = tall ? Math.min(W * 0.3, H * 0.2) : Math.min(W / 1440, H / 780) * 218;
    const hfs = tall ? Math.min(W * 0.091, H * 0.07) : Math.min(W * 0.057, H * 0.1);
    icon = hfs * 0.62;
    const vars: Record<string, number> = {
      u: Math.min(W / 1440, H / 800), n, hfs, ic: icon, cw,
      pfs: tall ? Math.min(W * 0.061, 40) : Math.min(W * 0.034, H * 0.064),
      sfs: tall ? Math.min(W * 0.068, 40) : Math.min(W * 0.036, H * 0.07),
      mfs: tall ? Math.min(W * 0.14, H * 0.08) : Math.min(W * 0.052, H * 0.1),
      camw: tall ? Math.min(W * 0.66, H * 0.36) : Math.min(W * 0.24, H * 0.44),
    };
    for (const k in vars) root.style.setProperty(`--${k}`, k === "u" || k === "n" ? `${vars[k].toFixed(4)}px` : `${vars[k].toFixed(2)}px`);
    root.classList.toggle("is-tall", tall);

    letters = [...row.querySelectorAll<HTMLElement>("[data-l]")].filter((el) => el.offsetParent);
    const base = letters[0]?.offsetLeft ?? 0;
    edges = [0, ...letters.map((el) => el.offsetLeft + el.offsetWidth - base)];
    full = edges[edges.length - 1];
    rowTop = row.offsetHeight / 2;
    storyH = story.offsetHeight;
  };

  /* ---- Card poses ---- */
  const step = (R: number) => 2 * Math.asin(Math.min(1, (1.05 * cw) / (2 * R)));
  const onCircle = (angle: number, R: number, cx: number, top: number, alpha = 1): Pose => [cx + R * Math.sin(angle), top + R - R * Math.cos(angle), angle / RAD, 1, alpha];
  const fan = (i: number): Pose => {
    if (i >= FAN) return [W * 0.5, H * 1.4, 0, 1, 0];
    const R = tall ? W * 1.35 : (1250 * W) / 1440;
    return onCircle((i - 2.5) * step(R), R, W * 0.5, H * (tall ? 0.84 : 0.9));
  };
  const scatter = (i: number): Pose => {
    if (i >= FAN) return [W * 0.5, H * 1.4, 0, 1, 0];
    const [x, y, r] = SCATTER[tall ? "tall" : "wide"][i];
    return [x * W, y * H, r, 1, 1];
  };
  const wheel = (i: number, turn: number): Pose => {
    const R = tall ? W * 1.2 : (900 * W) / 1440, slot = ((((i + turn) % CARDS) + CARDS) % CARDS) - 5.5, angle = slot * step(R);
    return onCircle(angle, R, W * 0.5, H * (tall ? 0.76 : 0.82), clamp((62 * RAD - Math.abs(angle)) / (6 * RAD)));
  };
  const target = (i: number, p: number): Pose => {
    if (p < 0.11) return mixPose(fan(i), scatter(i), inOut(ramp(p, 0.004, 0.08)));
    const to = wheel(i, -3 * inOut(ramp(p, 0.23, 0.38)));
    return p < 0.25 ? mixPose(i < FAN ? scatter(i) : [W * 0.5, H * 1.3, 0, 1, 0], to, inOut(ramp(p, 0.11, 0.25))) : to;
  };

  const shown: Pose[] = cards.map(() => [0, 0, 0, 1, 0]);
  const drawCard = (i: number) => {
    const [x, y, r, s, a] = shown[i], el = cards[i].style;
    el.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${r.toFixed(2)}deg) scale(${s.toFixed(3)})`;
    el.opacity = a.toFixed(3);
    el.visibility = a < 0.01 ? "hidden" : "visible";
  };

  /* ---- Opening: plane, icons, letters ---- */
  let begin = opened ? -1e9 : Infinity; // ms; Infinity = still waiting for the intro film
  let shift = 0, introDone = false;
  const iconX: number[] = Array(ICONS).fill(NaN), gone: number[] = Array(ICONS).fill(0);

  const finishIntro = () => {
    introDone = true;
    row.style.transform = "";
    letters.forEach((el) => { el.style.clipPath = ""; el.style.opacity = "1"; });
    icons.forEach((el) => (el.style.opacity = "0"));
    plane.style.opacity = "0";
  };

  const drawIntro = (t: number, k: number) => {
    const N = letters.length, solid = letters.filter((el) => el.textContent!.trim()).length;
    const pace = N > 14 ? 0.1 : 0.15, at = (t - MORPH) / pace, count = clamp(Math.floor(at) + 1, 0, N);
    if (at > N + 2) return finishIntro();
    const left = letters.slice(count).filter((el) => el.textContent!.trim()).length;
    const stay = at < 0 ? ICONS : Math.ceil((ICONS * left) / solid);
    const gap = icon * 0.2, width = edges[count] + (stay ? (count ? gap * 1.6 : 0) + stay * icon + (stay - 1) * gap : 0);
    const want = (full - width) / 2;
    shift = at < 0 ? want : mix(shift, want, k);
    row.style.transform = `translate3d(${shift.toFixed(1)}px,0,0)`;

    letters.forEach((el, i) => {
      const f = clamp((at - i - 0.2) / 1.1);
      el.style.opacity = f > 0 ? "1" : "0";
      el.style.clipPath = f < 1 ? `inset(-20% ${((1 - f) * 100).toFixed(0)}% -20% -10%)` : "";
    });

    icons.forEach((el, j) => {
      const used = j < ICONS - stay;
      const x = edges[count] + (count ? gap * 1.6 : 0) + (j - (ICONS - stay)) * (icon + gap);
      if (used && !gone[j]) gone[j] = t;
      if (!used) iconX[j] = at < 0 || Number.isNaN(iconX[j]) ? x : mix(iconX[j], x, k);
      const pop = j ? ramp(t, LAND + 0.03 + j * 0.06, LAND + 0.35 + j * 0.06) : ramp(t, LAND, LAND + 0.06);
      const f = used ? ramp(t, gone[j], gone[j] + 0.24) : 0, squash = ramp(f, 0, 0.45), fade = ramp(f, 0.45, 1);
      el.style.transform = `translate3d(${(iconX[j] || 0).toFixed(1)}px,${(rowTop - icon / 2).toFixed(1)}px,0) rotate(${(-28 * squash - 62 * fade).toFixed(1)}deg) scale(${((j ? Math.max(0, back(pop)) : 1) * mix(1, 1.25, squash)).toFixed(3)},${((j ? Math.max(0, back(pop)) : 1) * mix(1, 0.16, squash)).toFixed(3)})`;
      el.style.opacity = String(pop > 0 ? 1 - fade : 0);
      el.style.filter = squash ? `brightness(${1 - squash})` : "";
    });

    if (t > FLIGHT[0][0] && t < LAND + 0.06) {
      const r = row.getBoundingClientRect(), h = hero.getBoundingClientRect();
      const path: Point[] = [...FLIGHT, [LAND, (r.left - h.left + (iconX[0] || 0) + icon / 2) / W, (r.top - h.top + rowTop) / H]];
      const [x, y] = spline(path, t), [x2, y2] = spline(path, t + 0.02), end = ramp(t, LAND, LAND + 0.06);
      const angle = t > LAND - 0.03 ? 0 : Math.atan2((y2 - y) * H, (x2 - x) * W) / RAD;
      plane.style.opacity = String(1 - end);
      plane.style.transform = `translate3d(${(x * W).toFixed(1)}px,${(y * H).toFixed(1)}px,0) translate(-50%,-50%) rotate(${(angle + 18).toFixed(1)}deg) scale(${mix(1, 0.6, end)})`;
    } else plane.style.opacity = "0";
  };

  /* ---- Every frame ---- */
  let sy = scrollY, last = performance.now(), frame = 0, skyShown = 0, playing = false;
  const state: Record<string, boolean> = {};
  const flag = (el: HTMLElement, cls: string, on: boolean, key = cls) => { if (state[key] !== on) { state[key] = on; el.classList.toggle(cls, on); } };

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    const dt = Math.min(64, now - last), ease = (w: number) => 1 - (1 - w) ** (dt / 16.67);
    last = now;
    const y = scrollY, end = storyH;
    flag(nav, "is-away", y > end - H * 0.5);
    if (y > end + H) { // far below: nothing to draw
      if (playing) { video.pause(); playing = false; }
      const got = video.buffered.length ? video.buffered.end(video.buffered.length - 1) : 0;
      if (video.src && !(got >= video.duration - 0.5)) { video.classList.remove("is-ready"); video.removeAttribute("src"); video.load(); } // a half-loaded video would hold up the photos down here
      sy = y;
      return;
    }
    sy = Math.abs(y - sy) > H * 2.5 ? y : mix(sy, y, ease(touch ? 0.4 : 0.28));

    const p = Math.max(0, sy / (SPAN * H));
    const t = (now - begin) / 1000;

    // Hero text leaves with the page and is gone before the process text arrives.
    hero.style.opacity = clamp(1 - (y - H * 0.015) / (H * 0.12)).toFixed(3);
    hero.style.visibility = y > H * 0.14 ? "hidden" : "visible";
    if (!introDone && t > 0) drawIntro(t, ease(0.2));

    // Cards
    for (let i = 0; i < CARDS; i++) {
      const to = target(i, p);
      if (p < 0.004) {
        const rise = i < FAN ? ramp(t, RISE[i], RISE[i] + 0.7) : 1;
        shown[i] = rise < 1 ? mixPose([to[0], H + cw * 1.2, to[2] + 8, 1, 1], to, rise > 0 ? back(rise) : 0) : to;
      } else {
        const k = ease(0.17 + (i % 4) * 0.02) * (touch ? 1.4 : 1);
        // A card that wraps round the back of the wheel jumps while it is invisible.
        shown[i] = to[4] < 0.02 && shown[i][4] < 0.02 ? to : mixPose(shown[i], to, k);
      }
      drawCard(i);
    }

    // Process text
    const pa = ramp(p, 0.048, 0.07);
    process.style.opacity = pa.toFixed(3);
    process.style.visibility = pa < 0.01 ? "hidden" : "visible";
    if (p > 0.052) flag(process, "is-on", true, "process"); else if (p < 0.045) flag(process, "is-on", false, "process");

    // Sky window
    const skyTo = ramp(p, 0.34, 0.5);
    skyShown = Math.abs(skyTo - skyShown) < 0.0005 ? skyTo : mix(skyShown, skyTo, ease(0.3));
    const see = skyShown > 0.001 && p < 0.76, e = inOut(skyShown);
    sky.style.visibility = see ? "visible" : "hidden";
    if (see) {
      const w0 = W * (tall ? 0.42 : 0.17), h0 = H * (tall ? 0.16 : 0.2), cy = H * (tall ? 0.44 : 0.38), f = 1 - e;
      sky.style.clipPath = `inset(${((cy - h0 / 2) * f).toFixed(1)}px ${(((W - w0) / 2) * f).toFixed(1)}px ${((H - cy - h0 / 2) * f).toFixed(1)}px round ${(14 * f).toFixed(1)}px)`;
      plate.style.transform = `scale(${mix(1.18, 1, e).toFixed(4)})`;
      const zoom = ramp(p, 0.58, 0.73) ** 1.6 * ramp(skyShown, 0.9, 1);
      const yaw = mix(-10, 10, ramp(p, 0.44, 0.62)), bob = Math.sin((now / 1000) * 1.6) * 6 * n * (1 - zoom);
      camera.style.transform = `translate(-50%,-50%) translateY(${bob.toFixed(1)}px) perspective(900px) rotateY(${yaw.toFixed(2)}deg) scale(${((mix(0.5, 1, e) * (1 + zoom * zoom * 28)) / (tall ? 1 : 2.2)).toFixed(4)})`;
      black.style.opacity = ramp(zoom, 0.45, 0.85).toFixed(3);
      says.forEach((el) => (el.style.opacity = (1 - ramp(zoom, 0.02, 0.16)).toFixed(3))); // out of the way before the lens arrives
    } else black.style.opacity = p < 0.76 ? "0" : "1"; // once the lens is dark the sky is switched off
    flag(sky, "is-on", skyShown > 0.75);
    if (p > 0.03 && !video.src && !(navigator as { connection?: { saveData?: boolean } }).connection?.saveData) video.src = video.dataset.src!;
    const play = see && skyShown > 0.98 && p < 0.7; // starting it while the window grows makes the growth stutter
    if (video.src && play !== playing) { playing = play; if (play) { video.playbackRate = 0.6; video.play().catch(() => {}); } else video.pause(); }

    const light = skyShown > 0.93 && p < 0.68;
    flag(nav, "is-light", light);
    flag(nextButton, "is-light", light, "next");

    // Inside the lens the screen turns blue and shows one line after another
    const blue = ramp(p, 0.66, 0.72);
    frameEl.style.opacity = blue.toFixed(3);
    frameEl.style.visibility = blue > 0 ? "visible" : "hidden";
    turns.forEach((el, i) => flag(el, "is-on", p >= TURNS[i] && !(p >= TURNS[i + 1]), `turn${i}`));
  };

  // Fetch the camera, sky and small pictures now: the browser skips them while they are hidden, and a quick scroll would show an empty scene.
  const pictures = new Set([...root.querySelectorAll<HTMLElement>(".st-sprite, .st-plate")].map((el) => /url\("(.+?)"\)/.exec(el.style.backgroundImage)?.[1]));
  pictures.forEach((src) => { if (src) new Image().src = src; });
  root.classList.toggle("is-calm", calm);
  measure();
  if (calm) {
    cards.forEach((_, i) => { shown[i] = fan(i); drawCard(i); });
    finishIntro();
  } else {
    if (opened) finishIntro();
    frame = requestAnimationFrame(tick);
  }
  const resize = () => { measure(); if (calm) cards.forEach((_, i) => { shown[i] = fan(i); drawCard(i); }); else if (introDone) finishIntro(); };
  addEventListener("resize", resize);
  document.fonts.ready.then(resize);
  const watch = new ResizeObserver(resize); // text or fonts changed the size of the opening
  watch.observe(fold);

  return {
    /** Called when the opening film hands over to the page. */
    open() { if (begin === Infinity) begin = performance.now(); },
    /** Arrow button: go to the next scene, and after the last one to the section below. */
    next() {
      const at = scrollY / (SPAN * H), stop = calm ? undefined : STOPS.find((v) => v > at + 0.02);
      scrollTo({ top: stop ? stop * SPAN * H : storyH, behavior: calm ? "instant" : "smooth" });
    },
    stop() { cancelAnimationFrame(frame); removeEventListener("resize", resize); watch.disconnect(); video.pause(); },
  };
}
