import {
  AmbientLight,
  BoxGeometry,
  CanvasTexture,
  Color,
  DirectionalLight,
  EdgesGeometry,
  Group,
  InstancedMesh,
  LineBasicMaterial,
  LineSegments,
  MathUtils,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  SphereGeometry,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from "three";

/*
 * A processor drawn from code: heat spreader, glowing die, substrate with
 * circuit traces and travelling light pulses, and a grid of solder balls.
 * Drag to rotate (with inertia), it leans toward the cursor, and a click
 * takes it apart into labelled layers. Colours come from the page theme.
 *
 * Vanilla three.js, so the module is only fetched when the hero asks for it.
 */

const SUBSTRATE = 4;
const LAYERS = ["lid", "die", "substrate", "balls"];
// Half the width of each layer, for pointing labels at its visible edge.
const HALF = { lid: 1.4, die: 0.8, substrate: SUBSTRATE / 2, balls: 1.65 };
const REST_Y = { lid: 0.3, die: 0.17, substrate: 0, balls: -0.2 };
const APART_Y = { lid: 2.7, die: 1.3, substrate: -0.25, balls: -1.55 };

/** Parses "#rgb", "#rrggbb" or "rgb(a)(…)" from a CSS variable. Alpha is dropped. */
const toColor = (value, fallback) => {
  const text = (value || "").trim();
  const rgb = text.match(/rgba?\(([^)]+)\)/i);
  if (rgb) {
    const [r, g, b] = rgb[1].split(/[\s,/]+/).map(Number);
    return new Color().setRGB(r / 255, g / 255, b / 255, SRGBColorSpace);
  }
  if (/^#[0-9a-f]{3,8}$/i.test(text)) return new Color(text.slice(0, 7));
  return new Color(fallback);
};

/** Reads the colours the chip needs from the current theme. */
export const readPalette = () => {
  const root = document.documentElement;
  const css = getComputedStyle(root);
  const get = (name) => css.getPropertyValue(name);
  return {
    dark: root.classList.contains("dark"),
    style: root.dataset.style || "brutal",
    text: get("--text"),
    textSoft: get("--text-2"),
    accent: get("--accent"),
    accentFill: get("--accent-fill"),
    card: get("--card"),
  };
};

// Small seeded random, so the traces are the same on every visit.
const seeded = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/** Circuit paths from the die edge to the substrate edge, one bend each. */
const makeTraces = () => {
  const random = seeded(7);
  const paths = [];
  const half = SUBSTRATE / 2 - 0.12;
  const dieHalf = 0.82;
  for (let side = 0; side < 4; side += 1) {
    for (let i = 0; i < 6; i += 1) {
      const along = -0.7 + (1.4 * (i + 0.5)) / 6;
      const bend = dieHalf + 0.2 + random() * 0.6;
      const drift = along * (1.6 + random() * 0.8);
      // Built for the +x side, then rotated into place.
      let points = [
        [dieHalf, along],
        [bend, along],
        [bend + 0.25, drift],
        [half, drift],
      ];
      points = points.map(([x, z]) => {
        if (side === 1) return [-z, x];
        if (side === 2) return [-x, -z];
        if (side === 3) return [z, -x];
        return [x, z];
      });
      paths.push(points.map(([x, z]) => new Vector3(x, 0, z)));
    }
  }
  return paths;
};

const pathLength = (points) => {
  let total = 0;
  for (let i = 1; i < points.length; i += 1) total += points[i].distanceTo(points[i - 1]);
  return total;
};

const pointAlong = (points, t, out) => {
  let remaining = t * pathLength(points);
  for (let i = 1; i < points.length; i += 1) {
    const step = points[i].distanceTo(points[i - 1]);
    if (remaining <= step) return out.lerpVectors(points[i - 1], points[i], remaining / step);
    remaining -= step;
  }
  return out.copy(points[points.length - 1]);
};

const canvasTexture = (size) => {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return { canvas, texture, ctx: canvas.getContext("2d") };
};

const hex = (color) => `#${color.getHexString()}`;

export const createChipScene = ({
  canvas,
  container,
  labels = {},
  lidText = "AB-01",
  lidSub = "",
  reduced = false,
  onToggle,
}) => {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = SRGBColorSpace;

  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 6.2, 9.4);
  camera.lookAt(0, 0.25, 0);

  const ambient = new AmbientLight(0xffffff, 1.4);
  const key = new DirectionalLight(0xffffff, 2.2);
  key.position.set(4, 8, 5);
  const rim = new DirectionalLight(0xffffff, 0.8);
  rim.position.set(-5, 3, -4);
  scene.add(ambient, key, rim);

  const root = new Group();
  scene.add(root);

  // Every layer lives in its own group so it can move on its own.
  const layers = {};
  LAYERS.forEach((name) => {
    layers[name] = new Group();
    layers[name].position.y = REST_Y[name];
    root.add(layers[name]);
  });

  const edgeMaterial = new LineBasicMaterial({ color: 0x000000, transparent: true });
  const edges = [];
  const withEdges = (mesh) => {
    const line = new LineSegments(new EdgesGeometry(mesh.geometry), edgeMaterial);
    mesh.add(line);
    edges.push(line);
    return mesh;
  };

  // Substrate, its traces and the pulses that run along them.
  const substrateMaterial = new MeshStandardMaterial({ roughness: 0.7, metalness: 0.1 });
  const substrate = withEdges(
    new Mesh(new BoxGeometry(SUBSTRATE, 0.22, SUBSTRATE), substrateMaterial)
  );
  layers.substrate.add(substrate);

  const traces = makeTraces();
  const traceArt = canvasTexture(1024);
  const traceMaterial = new MeshBasicMaterial({
    map: traceArt.texture,
    transparent: true,
    depthWrite: false,
  });
  const tracePlane = new Mesh(new PlaneGeometry(SUBSTRATE, SUBSTRATE), traceMaterial);
  tracePlane.rotation.x = -Math.PI / 2;
  tracePlane.position.y = 0.112;
  layers.substrate.add(tracePlane);

  const pulseMaterial = new MeshBasicMaterial();
  const pulseGeometry = new BoxGeometry(0.09, 0.04, 0.09);
  const pulses = traces
    .filter((_, index) => index % 2 === 0)
    .map((points, index) => {
      const mesh = new Mesh(pulseGeometry, pulseMaterial);
      mesh.position.y = 0.13;
      layers.substrate.add(mesh);
      return { mesh, points, offset: (index * 0.37) % 1, speed: 0.18 + (index % 4) * 0.05 };
    });

  // Silicon die: a grid of cores that glows.
  const dieArt = canvasTexture(256);
  const dieMaterial = new MeshStandardMaterial({
    roughness: 0.35,
    metalness: 0.2,
    emissiveMap: dieArt.texture,
    emissive: 0xffffff,
    emissiveIntensity: 0.9,
  });
  const die = withEdges(new Mesh(new BoxGeometry(1.6, 0.12, 1.6), dieMaterial));
  layers.die.add(die);

  // Heat spreader with the engraving on top.
  const lidArt = canvasTexture(512);
  const lidSide = new MeshStandardMaterial({ roughness: 0.35, metalness: 0.6 });
  const lidTop = new MeshStandardMaterial({
    roughness: 0.4,
    metalness: 0.55,
    map: lidArt.texture,
  });
  const lid = withEdges(
    new Mesh(new BoxGeometry(2.8, 0.18, 2.8), [lidSide, lidSide, lidTop, lidSide, lidSide, lidSide])
  );
  layers.lid.add(lid);

  // Solder balls: one instanced mesh, 12 × 12 grid with the centre left open.
  const ballMaterial = new MeshStandardMaterial({ roughness: 0.3, metalness: 0.7 });
  const ballGeometry = new SphereGeometry(0.1, 12, 8);
  const ballSpots = [];
  for (let x = 0; x < 12; x += 1) {
    for (let z = 0; z < 12; z += 1) {
      if (x > 3 && x < 8 && z > 3 && z < 8) continue;
      ballSpots.push([-1.65 + x * 0.3, -1.65 + z * 0.3]);
    }
  }
  const balls = new InstancedMesh(ballGeometry, ballMaterial, ballSpots.length);
  const matrix = new Matrix4();
  ballSpots.forEach(([x, z], index) => {
    balls.setMatrixAt(index, matrix.makeTranslation(x, 0, z));
  });
  layers.balls.add(balls);

  /* ---------- Theme ---------- */

  const paint = (palette) => {
    const brutal = palette.style === "brutal";
    const text = toColor(palette.text, "#000000");
    const accent = toColor(palette.accent, "#0071e3");
    const fill = toColor(palette.accentFill, "#0071e3");
    const card = toColor(palette.card, "#ffffff");
    const glow = brutal ? fill : accent;

    // Brutal is flat colour with black outlines; the others are softer metal.
    const metal = brutal ? 0 : 1;
    const pcb = palette.dark ? new Color("#0e2a22") : new Color("#13392d");
    substrateMaterial.color.copy(brutal ? (palette.dark ? new Color("#1e6b4f") : new Color("#2fa77a")) : pcb);
    substrateMaterial.roughness = brutal ? 1 : 0.7;

    const lidColor = brutal
      ? card.clone()
      : card.clone().lerp(text, palette.dark ? 0.2 : 0.1).lerp(new Color("#b8bcc4"), 0.45);
    lidSide.color.copy(lidColor);
    lidSide.metalness = 0.35 * metal;
    lidSide.roughness = brutal ? 1 : 0.35;
    lidTop.metalness = 0.3 * metal;
    lidTop.roughness = brutal ? 1 : 0.4;

    dieMaterial.color.copy(new Color("#0b0f1a"));
    ballMaterial.color.copy(brutal ? new Color("#ffd84d") : new Color("#c9ccd1"));
    ballMaterial.metalness = 0.7 * metal;
    pulseMaterial.color.copy(glow).lerp(new Color("#ffffff"), 0.35);

    edgeMaterial.color.copy(brutal ? (palette.dark ? new Color("#f5f5f7") : new Color("#000000")) : text);
    edgeMaterial.opacity = brutal ? 1 : 0.12;

    // Traces.
    const t = traceArt.ctx;
    const scale = 1024 / SUBSTRATE;
    t.clearRect(0, 0, 1024, 1024);
    t.lineWidth = 5;
    t.lineCap = "round";
    t.lineJoin = "round";
    t.strokeStyle = hex(glow);
    t.fillStyle = hex(glow);
    t.globalAlpha = brutal ? 0.9 : 0.55;
    traces.forEach((points) => {
      t.beginPath();
      points.forEach((p, i) => {
        const x = (p.x + SUBSTRATE / 2) * scale;
        const y = (p.z + SUBSTRATE / 2) * scale;
        if (i === 0) t.moveTo(x, y);
        else t.lineTo(x, y);
      });
      t.stroke();
      const end = points[points.length - 1];
      t.beginPath();
      t.arc((end.x + SUBSTRATE / 2) * scale, (end.z + SUBSTRATE / 2) * scale, 9, 0, Math.PI * 2);
      t.fill();
    });
    t.globalAlpha = 1;
    traceArt.texture.needsUpdate = true;

    // Die cores.
    const d = dieArt.ctx;
    d.fillStyle = "#05070d";
    d.fillRect(0, 0, 256, 256);
    for (let x = 0; x < 4; x += 1) {
      for (let y = 0; y < 4; y += 1) {
        d.globalAlpha = 0.45 + ((x * 3 + y * 5) % 7) / 12;
        d.fillStyle = hex(glow);
        d.fillRect(18 + x * 58, 18 + y * 58, 48, 48);
      }
    }
    d.globalAlpha = 1;
    dieArt.texture.needsUpdate = true;

    // Lid engraving.
    const l = lidArt.ctx;
    l.fillStyle = hex(lidColor);
    l.fillRect(0, 0, 512, 512);
    const ink = brutal ? (palette.dark ? "#000000" : "#000000") : hex(lidColor.clone().lerp(text, 0.55));
    if (brutal) {
      l.fillStyle = hex(fill);
      l.fillRect(56, 56, 400, 400);
      l.lineWidth = 8;
      l.strokeStyle = "#000000";
      l.strokeRect(56, 56, 400, 400);
    }
    l.fillStyle = ink;
    l.textAlign = "center";
    l.textBaseline = "middle";
    l.font = "800 92px Inter, system-ui, sans-serif";
    l.fillText(lidText, 256, 232);
    l.font = "600 30px 'JetBrains Mono', ui-monospace, monospace";
    l.fillText(lidSub, 256, 318);
    // Pin-1 marker.
    l.beginPath();
    l.arc(100, 100, 14, 0, Math.PI * 2);
    l.fill();
    lidArt.texture.needsUpdate = true;

    ambient.intensity = brutal ? 2.2 : 1.4;
    key.intensity = brutal ? 1.4 : 2.2;
  };

  /* ---------- Interaction ---------- */

  const state = {
    yaw: -0.6,
    pitch: 0,
    velocity: 0,
    leanX: 0,
    leanY: 0,
    targetLeanX: 0,
    targetLeanY: 0,
    exploded: false,
    progress: 0,
    dragging: false,
    moved: 0,
    lastX: 0,
    lastY: 0,
    visible: true,
    frame: 0,
    last: 0,
    time: 0,
  };

  const onPointerDown = (event) => {
    if (event.button !== undefined && event.button !== 0) return;
    state.dragging = true;
    state.moved = 0;
    state.lastX = event.clientX;
    state.lastY = event.clientY;
    state.velocity = 0;
    canvas.setPointerCapture?.(event.pointerId);
  };
  const onPointerMove = (event) => {
    if (state.dragging) {
      const dx = event.clientX - state.lastX;
      const dy = event.clientY - state.lastY;
      state.moved += Math.abs(dx) + Math.abs(dy);
      state.lastX = event.clientX;
      state.lastY = event.clientY;
      state.velocity = dx * 0.01;
      state.yaw += dx * 0.01;
      state.pitch = MathUtils.clamp(state.pitch + dy * 0.006, -0.5, 0.6);
    }
  };
  const onPointerUp = (event) => {
    if (!state.dragging) return;
    state.dragging = false;
    canvas.releasePointerCapture?.(event.pointerId);
    if (state.moved < 6) {
      setExploded(!state.exploded);
      onToggle?.(state.exploded);
    }
  };
  // Lean toward the cursor anywhere over the hero.
  const onHover = (event) => {
    const box = container.getBoundingClientRect();
    const nx = ((event.clientX - box.left) / box.width) * 2 - 1;
    const ny = ((event.clientY - box.top) / box.height) * 2 - 1;
    state.targetLeanY = MathUtils.clamp(nx, -1.5, 1.5) * 0.35;
    state.targetLeanX = MathUtils.clamp(ny, -1.5, 1.5) * 0.18;
  };
  const onLeave = () => {
    state.targetLeanX = 0;
    state.targetLeanY = 0;
  };

  canvas.addEventListener("pointerdown", onPointerDown);
  canvas.addEventListener("pointermove", onPointerMove);
  canvas.addEventListener("pointerup", onPointerUp);
  canvas.addEventListener("pointercancel", onPointerUp);
  const hoverTarget = container.closest("section") || container;
  hoverTarget.addEventListener("pointermove", onHover, { passive: true });
  hoverTarget.addEventListener("pointerleave", onLeave);

  /* ---------- Sizing and visibility ---------- */

  let width = 0;
  let height = 0;
  let distance = 11.3;
  const resize = () => {
    // Layout size, not getBoundingClientRect: the hero scales while it
    // animates in, and the canvas would be sized to the scaled box.
    width = Math.max(1, canvas.clientWidth);
    height = Math.max(1, canvas.clientHeight);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // Narrow boxes pull the camera back so the exploded stack still fits.
    distance = width / height < 1 ? 12.4 : 11.3;
    camera.updateProjectionMatrix();
    wake();
  };
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);

  const intersection = new IntersectionObserver(([entry]) => {
    state.visible = entry.isIntersecting;
    if (state.visible) wake();
  });
  intersection.observe(canvas);
  const onVisibility = () => {
    if (!document.hidden) wake();
  };
  document.addEventListener("visibilitychange", onVisibility);

  /* ---------- Labels ---------- */

  const projected = new Vector3();
  const corner = new Vector3();
  const placeLabels = () => {
    const show = state.progress > 0.55;
    // The right-most screen point of the substrate decides where labels sit.
    let right = -Infinity;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        corner.set((sx * SUBSTRATE) / 2, 0, (sz * SUBSTRATE) / 2);
        layers.substrate.localToWorld(corner);
        corner.project(camera);
        right = Math.max(right, corner.x);
      }
    }
    const x = ((right + 1) / 2) * width + 14;
    let previous = -Infinity;
    LAYERS.forEach((name) => {
      const el = labels[name];
      if (!el) return;
      const left = Math.max(0, Math.min(x, width - el.offsetWidth - 2));
      // Each label lines up with the right-most corner of its layer.
      let best = -Infinity;
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          corner.set(sx * HALF[name], 0, sz * HALF[name]);
          layers[name].localToWorld(corner);
          corner.project(camera);
          if (corner.x > best) {
            best = corner.x;
            projected.copy(corner);
          }
        }
      }
      // Top to bottom, at least one label height apart.
      const y = Math.max(((1 - projected.y) / 2) * height, previous + 36);
      previous = y;
      el.style.transform = `translate(${left}px, ${y}px) translate(0, -50%)`;
      el.style.opacity = show ? String(Math.min(1, (state.progress - 0.55) / 0.3)) : "0";
    });
  };

  /* ---------- Loop ---------- */

  const step = (now) => {
    state.frame = 0;
    const dt = Math.min(0.05, state.last ? (now - state.last) / 1000 : 0.016);
    state.last = now;
    state.time += dt;

    if (!state.dragging) {
      state.yaw += state.velocity;
      state.velocity *= 0.93;
      if (!reduced && Math.abs(state.velocity) < 0.002) state.yaw += dt * 0.22;
      state.pitch *= 0.96;
    }
    const ease = 1 - Math.exp(-dt * 6);
    state.leanX += (state.targetLeanX - state.leanX) * ease;
    state.leanY += (state.targetLeanY - state.leanY) * ease;
    root.rotation.set(state.pitch + state.leanX, state.yaw + state.leanY, 0);

    const goal = state.exploded ? 1 : 0;
    state.progress = reduced ? goal : state.progress + (goal - state.progress) * (1 - Math.exp(-dt * 5));
    if (Math.abs(goal - state.progress) < 0.001) state.progress = goal;
    const p = state.progress;
    const eased = p * p * (3 - 2 * p);
    LAYERS.forEach((name) => {
      layers[name].position.y = MathUtils.lerp(REST_Y[name], APART_Y[name], eased);
    });
    // Step back as it comes apart, leaving room for the labels.
    camera.position.setLength(distance + eased * 3.2);
    camera.lookAt(0, 0.25 + eased * 0.35, 0);
    // Spread the layers a little sideways too, so each one reads.
    layers.lid.rotation.y = eased * 0.25;
    layers.balls.rotation.y = -eased * 0.15;

    if (!reduced) {
      pulses.forEach((pulse) => {
        const t = (pulse.offset + state.time * pulse.speed) % 1;
        pointAlong(pulse.points, t, pulse.mesh.position);
        pulse.mesh.position.y = 0.13;
      });
      dieMaterial.emissiveIntensity = 0.75 + Math.sin(state.time * 2.2) * 0.25;
    }

    renderer.render(scene, camera);
    placeLabels();

    // Keep going while something moves; otherwise sleep until woken.
    const settled =
      reduced &&
      !state.dragging &&
      Math.abs(state.velocity) < 0.0005 &&
      Math.abs(state.targetLeanX - state.leanX) < 0.001 &&
      Math.abs(state.targetLeanY - state.leanY) < 0.001 &&
      Math.abs(goal - state.progress) < 0.001;
    if (state.visible && !document.hidden && !settled) wake();
    else state.last = 0;
  };

  function wake() {
    if (state.frame || !state.visible || document.hidden) return;
    state.frame = requestAnimationFrame(step);
  }

  // Pulses start spread along their traces even before the first frame.
  pulses.forEach((pulse) => {
    pointAlong(pulse.points, pulse.offset, pulse.mesh.position);
    pulse.mesh.position.y = 0.13;
  });

  function setExploded(value) {
    state.exploded = Boolean(value);
    wake();
  }

  const rotateBy = (radians) => {
    state.velocity = 0;
    state.yaw += radians;
    wake();
  };

  const setTheme = (palette) => {
    paint(palette);
    wake();
  };

  // Hover and drag must wake a sleeping loop (reduced motion only sleeps).
  const nudge = () => wake();
  hoverTarget.addEventListener("pointermove", nudge, { passive: true });

  paint(readPalette());
  resize();
  // The engraving is drawn on a canvas: redraw once the web fonts are in.
  let disposed = false;
  document.fonts?.ready.then(() => {
    if (!disposed) setTheme(readPalette());
  });

  const dispose = () => {
    disposed = true;
    cancelAnimationFrame(state.frame);
    resizeObserver.disconnect();
    intersection.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
    canvas.removeEventListener("pointerdown", onPointerDown);
    canvas.removeEventListener("pointermove", onPointerMove);
    canvas.removeEventListener("pointerup", onPointerUp);
    canvas.removeEventListener("pointercancel", onPointerUp);
    hoverTarget.removeEventListener("pointermove", onHover);
    hoverTarget.removeEventListener("pointermove", nudge);
    hoverTarget.removeEventListener("pointerleave", onLeave);
    scene.traverse((object) => {
      object.geometry?.dispose();
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      materials.forEach((material) => material?.dispose());
    });
    [traceArt, dieArt, lidArt].forEach(({ texture }) => texture.dispose());
    renderer.dispose();
  };

  return { setExploded, setTheme, rotateBy, dispose };
};
