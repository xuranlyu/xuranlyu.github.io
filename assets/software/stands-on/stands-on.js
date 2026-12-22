// Look up any declaration of mathlib and show what it rests on. The numbers were counted beforehand.
(function () {
  const root = document.getElementById("stands-on");
  if (!root) return;
  const $ = (role) => root.querySelector(`[data-role="${role}"]`);
  const box = $("name");
  const list = $("list");
  const kinds = ["theorem", "definition", "type", "constructor", "axiom"];
  const axioms = ["propext", "Classical.choice", "Quot.sound"];
  let lib = null;
  let loading = null;
  let found = [];
  let mark = -1;

  async function read() {
    const answer = await fetch(root.dataset.src);
    if (!answer.ok) throw new Error(answer.status);
    const total = Number(root.dataset.size);
    let got = 0;
    const counted = answer.body.pipeThrough(
      new TransformStream({
        transform(chunk, out) {
          got += chunk.length;
          say(`Loading the library, ${(got / 1e6).toFixed(1)} of ${(total / 1e6).toFixed(1)} MB`);
          out.enqueue(chunk);
        },
      })
    );
    const bytes = await new Response(counted.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
    const view = new DataView(bytes);
    const a = view.getUint32(0, true);
    const b = view.getUint32(4, true);
    const text = new TextDecoder();
    const head = JSON.parse(text.decode(new Uint8Array(bytes, 8, a)));
    const n = head.n;
    // Each name says how many letters it shares with the one before.
    const names = new Array(n);
    let last = "";
    text
      .decode(new Uint8Array(bytes, 8 + a, b))
      .split("\n")
      .forEach(
        (line, i) =>
          (last = names[i] =
            Array.from(last)
              .slice(0, line.charCodeAt(0) - 35)
              .join("") + line.slice(1))
      );
    let at = 8 + a + b;
    const planes = (width, Type) => {
      const out = new Uint8Array(n * width);
      const from = new Uint8Array(bytes, at, n * width);
      for (let k = 0; k < width; k++) for (let i = 0; i < n; i++) out[i * width + k] = from[k * n + i];
      at += n * width;
      return new Type(out.buffer);
    };
    const below = planes(4, Uint32Array);
    const level = planes(2, Uint16Array);
    const flags = planes(1, Uint8Array);
    const module = planes(2, Uint16Array);
    const next = planes(4, Int32Array);
    const start = new Uint32Array(n);
    let sum = 0;
    for (let i = 0; i < n; i++) {
      start[i] = sum;
      sum += names[i].length + 1;
    }
    const theorems = [];
    for (let i = 0; i < n; i++) if (flags[i] >> 3 === 0 && head.mods[module[i]].startsWith("Mathlib")) theorems.push(below[i]);
    const sizes = Uint32Array.from(theorems).sort();
    return { n, names, low: names.join("\n").toLowerCase(), start, below, level, flags, module, next, mods: head.mods, sizes };
  }
  const say = (text) => ($("status").textContent = text);
  function load() {
    if (!loading) {
      loading = read()
        .then((l) => {
          lib = l;
          say("");
        })
        .catch(() => {
          loading = null;
          say("The library could not be loaded. Try again.");
        });
    }
    return loading;
  }

  const rank = (array, v) => {
    let a = 0;
    let b = array.length;
    while (a < b) {
      const m = (a + b) >> 1;
      if (array[m] <= v) a = m + 1;
      else b = m;
    }
    return a;
  };
  const exact = (name) => {
    let a = 0;
    let b = lib.n;
    // The list is sorted by code point.
    const less = (p, q) => {
      const s = Array.from(p);
      const t = Array.from(q);
      for (let i = 0; i < Math.min(s.length, t.length); i++) if (s[i] !== t[i]) return s[i].codePointAt(0) < t[i].codePointAt(0);
      return s.length < t.length;
    };
    while (a < b) {
      const m = (a + b) >> 1;
      if (less(lib.names[m], name)) a = m + 1;
      else b = m;
    }
    return lib.names[a] === name ? a : -1;
  };

  function search(query) {
    const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    const key = words.reduce((p, q) => (q.length > p.length ? q : p));
    const hits = [];
    let from = 0;
    let before = -1;
    while (hits.length < 4000) {
      const at = lib.low.indexOf(key, from);
      if (at < 0) break;
      const i = rank(lib.start, at) - 1;
      from = i + 1 < lib.n ? lib.start[i + 1] : lib.low.length;
      if (i === before) continue;
      before = i;
      const name = lib.low.slice(lib.start[i], lib.start[i] + lib.names[i].length);
      if (!words.every((w) => name.includes(w))) continue;
      const tail = name.slice(name.lastIndexOf(".") + 1);
      let score = name.length;
      if (name === key) score -= 1000;
      else if (tail === key) score -= 500;
      else if (tail.startsWith(key)) score -= 60;
      else if (name.startsWith(key)) score -= 30;
      if (lib.flags[i] >> 3) score += 25;
      hits.push([score, i]);
    }
    return hits
      .sort((p, q) => p[0] - q[0])
      .slice(0, 12)
      .map((h) => h[1]);
  }

  function offer() {
    list.replaceChildren(
      ...found.map((i, k) => {
        const li = document.createElement("li");
        li.id = `so-${k}`;
        li.role = "option";
        li.setAttribute("aria-selected", String(k === mark));
        const name = document.createElement("span");
        name.textContent = lib.names[i];
        const size = document.createElement("small");
        size.textContent = lib.below[i].toLocaleString("en-US");
        li.append(name, size);
        li.addEventListener("pointerdown", (e) => {
          e.preventDefault();
          choose(i);
        });
        return li;
      })
    );
    list.hidden = !found.length;
    box.setAttribute("aria-expanded", String(!!found.length));
    if (mark >= 0) box.setAttribute("aria-activedescendant", `so-${mark}`);
    else box.removeAttribute("aria-activedescendant");
  }
  function close() {
    found = [];
    mark = -1;
    offer();
  }

  function choose(i, quiet) {
    box.value = lib.names[i];
    close();
    show(i);
    if (!quiet) history.replaceState(null, "", `#${encodeURIComponent(lib.names[i])}`);
  }
  function show(i) {
    const count = lib.below[i];
    const used = axioms.filter((_, k) => lib.flags[i] & (1 << k));
    $("title").textContent = lib.names[i];
    $("kind").textContent = `${kinds[lib.flags[i] >> 3]} in ${lib.mods[lib.module[i]]}`;
    $("docs").href = `https://leanprover-community.github.io/mathlib4_docs/find/?pattern=${encodeURIComponent(lib.names[i])}#doc`;
    $("count").textContent = count.toLocaleString("en-US");
    $("levels").textContent = lib.level[i] + 1;
    $("axioms").textContent = used.length ? used.join(", ") : "none";
    const share = rank(lib.sizes, count - 1) / lib.sizes.length;
    $("share").textContent = `${share > 0.995 ? (100 * share).toFixed(1) : Math.round(100 * share)}%`;
    $("needle").style.left = `${100 * share}%`;
    const chain = [];
    for (let k = i; k >= 0 && chain.length < 500; k = lib.next[k]) chain.push(k);
    $("chain").replaceChildren(
      ...chain.slice(1).map((k) => {
        const li = document.createElement("li");
        const go = document.createElement("button");
        go.type = "button";
        go.textContent = lib.names[k];
        go.addEventListener("click", () => {
          choose(k);
          box.scrollIntoView({ block: "center" });
        });
        const small = document.createElement("small");
        small.textContent = lib.below[k].toLocaleString("en-US");
        li.append(go, small);
        return li;
      })
    );
    $("way").hidden = chain.length < 2;
    $("result").hidden = false;
  }

  let turn = 0;
  async function typed() {
    const mine = ++turn;
    await load();
    if (!lib || mine !== turn) return;
    found = search(box.value);
    mark = -1;
    offer();
    say(found.length || !box.value.trim() ? "" : "Nothing in the library has all of these letters.");
  }
  async function open(name) {
    await load();
    if (!lib) return;
    const i = exact(name);
    if (i >= 0) choose(i);
    else say(`There is no ${name} in this version of mathlib.`);
  }

  box.addEventListener("focus", load, { once: true });
  box.addEventListener("input", typed);
  box.addEventListener("blur", () => setTimeout(close, 120));
  box.addEventListener("keydown", (e) => {
    if (e.key === "Escape") return close();
    if (e.key === "Enter") {
      e.preventDefault();
      if (mark >= 0) choose(found[mark]);
      else if (lib && exact(box.value.trim()) >= 0) choose(exact(box.value.trim()));
      else if (found.length) choose(found[0]);
      return;
    }
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (!step || !found.length) return;
    e.preventDefault();
    mark = (mark + step + found.length) % found.length;
    offer();
    document.getElementById(`so-${mark}`).scrollIntoView({ block: "nearest" });
  });
  root.querySelectorAll("[data-open]").forEach((b) => b.addEventListener("click", () => open(b.dataset.open)));
  if (location.hash.length > 1) {
    let name = "";
    try {
      name = decodeURIComponent(location.hash.slice(1));
    } catch {
      // Not a name. Leave the first example in place.
    }
    if (name && !document.getElementById(name)) open(name);
  }
})();
