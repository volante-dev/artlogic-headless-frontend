import {beginAutomaticScroll} from "../../lib/header/scroll-intent";
import {mountMasterpiecesScroll} from "./scroll";
/* Port of the owner-approved 040 prototype. All DOM queries are scoped to this route. */
export function masterpiecesRailProgress({top,height,lastMarker,viewport,scroll,maxScroll}) {
  if(height<=0)return 0;
  const clamp=value=>Math.max(0,Math.min(1,value)),head=viewport*0.68;
  if(lastMarker>head)return clamp((head-top)/height);
  // Keep the pen aligned with every year marker. Only the final segment reaches
  // the viewport's lower edge, so reading the last object also completes the rail.
  const prefix=clamp((lastMarker-top)/height),start=scroll+lastMarker-head;
  const end=Math.min(scroll+top+height-viewport+24,maxScroll);
  const tail=end<=start?1:clamp((scroll-start)/(end-start));
  return prefix+(1-prefix)*tail;
}
export function mountMasterpiecesMotion(
  root,
  gsap,
  ScrollTrigger,
  ScrollToPlugin,
  Observer,
) {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, Observer);
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const retreatId = "masterpieces-retreat-" + crypto.randomUUID();
  const scene = root.querySelector(".is-cinematic");

  const heroMedia = gsap.matchMedia(root);
  heroMedia.add(
    {
      normal: "(prefers-reduced-motion: no-preference)",
      quiet: "(prefers-reduced-motion: reduce)",
      room: "(min-height: 661px)",
    },
    (context) => {
      if (context.conditions.quiet || !context.conditions.room) return;
      root.classList.add("has-salle-scroll");
      const intro = gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(
          ".salle-image",
          { y: 20, opacity: 0.3, duration: 1, clearProps: "transform" },
          0,
        )
        .from(
          ".salle-title-entrance",
          { y: 20, opacity: 0.3, duration: 0.8 },
          0.12,
        )
        .from(
          ".salle-copy-entrance,.salle-entry-entrance",
          { y: 14, opacity: 0.3, duration: 0.7, stagger: 0.08 },
          0.28,
        );
      const retreat = gsap.timeline({
        defaults: { ease: "sine.inOut" },
        scrollTrigger: {
          id: retreatId,
          trigger: scene.parentElement,
          start: "top top",
          end: () => "+=" + scene.clientHeight * 0.4,
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (self.progress > 0.01 && intro.progress() < 1) intro.progress(1);
          },
        },
      });
      retreat
        .to(".salle-title-motion", { y: -24, autoAlpha: 0, duration: 0.35 }, 0)
        .to(
          ".salle-copy-motion,.salle-entry-motion",
          { y: -16, autoAlpha: 0, duration: 0.35 },
          0.02,
        )
        .to(
          ".salle-object-motion",
          { y: () => -scene.clientHeight * 0.04, scale: 0.97, duration: 1 },
          0,
        )
        .to(".salle-object-motion", { autoAlpha: 0, duration: 0.72 }, 0.18)
        .to(".salle-light", { opacity: 1, duration: 1 }, 0);
      return () => {
        intro.kill();
        root.classList.remove("has-salle-scroll");
      };
    },
  );

  const chapters = [...root.querySelectorAll(".memory-chapter")];
  const yearLinks = [...root.querySelectorAll(".index-years a")];
  const index = root.querySelector(".chronicle-index");
  let navigationTween, scrollInput;
  const inputMedia = gsap.matchMedia(root);
  inputMedia.add("(prefers-reduced-motion: no-preference)", () => {
    const input = mountMasterpiecesScroll(root, gsap, Observer, () => {
      navigationTween?.kill();
      navigationTween = null;
    });
    scrollInput = input;
    return () => { input.destroy(); scrollInput = null; };
  });
  function navigate(target) {
    scrollInput?.stop();
    navigationTween?.kill();
    const node = target.querySelector(".date-node");
    const frameTop =
      target.getBoundingClientRect().top + scrollY - index.offsetHeight;
    const head = innerHeight * 0.68;
    const nodeRect = node?.getBoundingClientRect();
    // On short viewports, reach the marker as well as the chapter heading.
    const markerTop = nodeRect
      ? nodeRect.top + nodeRect.height / 2 + scrollY - head + 1
      : frameTop;
    const destination = Math.max(frameTop, markerTop);
    const release = beginAutomaticScroll("masterpieces-index", "reset-destination");
    const complete = () => {
      release();
      const heading = target.querySelector("h2") || target;
      if (!heading.hasAttribute("tabindex"))
        heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    };
    navigationTween = gsap.to(window, {
      scrollTo: { y: destination, autoKill: true },
      duration: reduced() ? 0 : 0.85,
      ease: "power3.inOut",
      onComplete: complete,
      onInterrupt: release,
    });
  }
  const off = [];
  root.querySelectorAll("[data-year-link],[data-back-top]").forEach((link) => {
    const click = (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
        return;
      const target = root.querySelector(link.getAttribute("href"));
      if (!target) return;
      event.preventDefault();
      navigate(target);
    };
    link.addEventListener("click", click);
    off.push(() => link.removeEventListener("click", click));
  });
  const SVG = "http://www.w3.org/2000/svg";
  // Purpose-drawn monoline numerals: one pen sequence, not a stock typewriter effect.
  const digits = {
    0: [
      "M34 11 C18 11 11 27 11 51 C11 76 19 91 34 91 C49 91 56 76 56 51 C56 27 49 11 34 11",
    ],
    1: ["M18 29 L35 12 L35 90", "M21 90 H50"],
    2: ["M12 30 C14 16 24 10 36 11 C52 12 58 24 54 36 C50 49 29 62 13 89 H57"],
    3: [
      "M13 18 C27 7 51 9 54 26 C57 40 43 49 29 49 C46 46 60 58 56 74 C52 94 27 97 12 82",
    ],
    4: ["M46 12 L11 65 H59", "M46 12 V91"],
    5: ["M54 12 H16 L13 47 C31 36 56 43 57 65 C59 89 32 100 12 82"],
    6: [
      "M52 15 C31 3 12 27 11 54 C9 78 19 93 35 91 C52 90 60 70 52 56 C43 40 22 43 12 58",
    ],
    7: ["M11 12 H58 L23 91"],
    8: [
      "M34 49 C8 43 9 11 34 11 C61 11 60 40 34 49 C1 58 6 92 34 92 C63 92 67 58 34 49",
    ],
    9: [
      "M55 46 C46 62 22 60 14 45 C4 24 22 6 39 12 C53 16 58 33 55 53 C51 82 36 98 15 85",
    ],
  };
  function svgElement(name, attributes = {}) {
    const element = document.createElementNS(SVG, name);
    Object.entries(attributes).forEach(([key, value]) =>
      element.setAttribute(key, String(value)),
    );
    return element;
  }
  function prepareYear(chapter) {
    const heading = chapter.querySelector(".memory-date h2");
    const year = chapter.dataset.year;
    const drawing = svgElement("svg", {
      viewBox: "0 0 288 104",
      class: "year-drawing",
      "aria-hidden": "true",
      focusable: "false",
    });
    const strokes = [];
    [...year]
      .filter((digit) => /^\d$/.test(digit))
      .forEach((digit, i) => {
        const group = svgElement("g", { transform: `translate(${i * 72} 0)` });
        const nib = svgElement("circle", { r: 2.5, class: "year-nib" });
        for (const d of digits[digit] || []) {
          group.append(svgElement("path", { d, class: "year-ghost" }));
          const path = svgElement("path", { d, class: "year-stroke" });
          group.append(path);
          strokes.push({ path, nib });
        }
        group.append(nib);
        drawing.append(group);
      });
    const fallback = document.createElement("span");
    fallback.className = "year-fallback";
    fallback.textContent = year;
    const original = heading.textContent;
    if (/^\d{4}$/.test(year)) {
      heading.replaceChildren(fallback, drawing);
      heading.classList.add("year-enhanced");
    }
    off.push(() => {
      heading.textContent = original;
      heading.classList.remove("year-enhanced");
      node.replaceChildren();
    });
    const node = chapter.querySelector(".date-node");
    const nodeSvg = svgElement("svg", {
      viewBox: "0 0 32 32",
      class: "node-drawing",
      "aria-hidden": "true",
    });
    const track = svgElement("circle", {
      cx: 16,
      cy: 16,
      r: 7,
      class: "node-track",
    });
    const arc = svgElement("circle", {
      cx: 16,
      cy: 16,
      r: 7,
      class: "node-arc",
    });
    const ink = svgElement("circle", {
      cx: 16,
      cy: 16,
      r: 6.8,
      class: "node-ink",
    });
    nodeSvg.append(track, arc, ink);
    node.replaceChildren(nodeSvg);
    return { heading, strokes, node, arc, ink };
  }
  const drawings = chapters.map(prepareYear);
  const mm = gsap.matchMedia(root);
  mm.add(
    {
      normal: "(prefers-reduced-motion: no-preference)",
      reduced: "(prefers-reduced-motion: reduce)",
    },
    (context) => {
      const quiet = context.conditions.reduced;
      const axis = root.querySelector(".chronicle-axis");
      const progress = axis.querySelector(".chronicle-progress");
      let track = axis.querySelector(".chronicle-track");
      if (!track) {
        track = document.createElement("span");
        track.className = "chronicle-track";
        axis.prepend(track);
      }
      const setProgress = gsap.quickSetter(progress, "scaleY");
      let maxScroll=0;
      const markers = [];
      let initialized = false;
      const retreat = !quiet ? ScrollTrigger.getById(retreatId) : null;
      let arrival = null;
      if (retreat) {
        const element = document.createElement("span");
        element.className = "chronicle-arrival";
        element.setAttribute("aria-hidden", "true");
        const ink = document.createElement("span");
        ink.className = "arrival-ink";
        const stem = document.createElement("span");
        stem.className = "arrival-stem";
        const curve = svgElement("svg", {
          class: "arrival-curve",
          "aria-hidden": "true",
          focusable: "false",
        });
        const path = svgElement("path");
        curve.append(path);
        ink.append(stem, curve);
        const dot = document.createElement("span");
        dot.className = "arrival-dot";
        element.append(ink, dot);
        root.querySelector(".chronicle").append(element);
        const ghost = drawings[0].heading.querySelectorAll(".year-ghost");
        gsap.set(index, { autoAlpha: 0 });
        gsap.set(ghost, { opacity: 0 });
        const fade = gsap
          .timeline({ paused: true, defaults: { ease: "power2.out" } })
          .to(ink, { opacity: 0, duration: 0.35 }, 0)
          .to(index, { autoAlpha: 1, duration: 0.35 }, 0)
          .to(ghost, { opacity: 0.12, duration: 0.3 }, 0.05);
        arrival = {
          element,
          ink,
          stem,
          curve,
          path,
          dot,
          fade,
          arrived: false,
          height: 0,
          start: 0,
          end: 0,
          mobile: false,
          length: 0,
        };
      }
      function alignRail() {
        maxScroll=ScrollTrigger.maxScroll(window);
        const node = drawings[0].node.getBoundingClientRect();
        const frame = root.querySelector(".chronicle").getBoundingClientRect();
        const top = retreat
          ? node.top + node.height / 2 - frame.top
          : -index.offsetHeight;
        axis.style.top = top + "px";
        axis.style.left = node.left + node.width / 2 - frame.left - 0.5 + "px";
        // Mobile images and copy stack vertically. Anchor the rail to the last
        // actual card, not a stale scroll range measured before its media loaded.
        const lastCard = [...root.querySelectorAll(".memory-object")].at(-1);
        if (innerWidth <= 700 && lastCard) {
          let bottom = lastCard.offsetHeight, element = lastCard;
          while (element && element !== axis.parentElement) {
            bottom += element.offsetTop;
            element = element.offsetParent;
          }
          axis.style.height = Math.max(0, bottom - top) + "px";
          axis.style.bottom = "auto";
        } else {
          axis.style.removeProperty("height");
          axis.style.removeProperty("bottom");
        }
        track.style.top = node.top + node.height / 2 - frame.top - top + "px";
        if (arrival) {
          arrival.mobile = innerWidth <= 700;
          arrival.height = arrival.mobile
            ? Math.min(360, Math.max(220, innerHeight * 0.38))
            : Math.min(240, Math.max(128, innerHeight * 0.24));
          arrival.element.classList.toggle("is-curved", arrival.mobile);
          arrival.element.style.height = arrival.height + "px";
          arrival.element.style.left = arrival.mobile
            ? "0px"
            : node.left + node.width / 2 - 0.5 + "px";
          arrival.element.style.width = arrival.mobile
            ? innerWidth + "px"
            : "1px";
          arrival.dot.style.left = arrival.mobile ? "-4px" : "-3.5px";
          if (arrival.mobile) {
            const w = innerWidth,
              h = arrival.height,
              centre = w / 2;
            const end = node.left + node.width / 2;
            arrival.curve.setAttribute("viewBox", `0 0 ${w} ${h}`);
            // A straight descent, then one continuous S bend with two opposing turns.
            // Vertical tangents join the curved diagonal to both straight sections.
            arrival.path.setAttribute(
              "d",
              `M ${centre} 0 V ${h * 0.28} C ${centre} ${h * 0.58}, ${end} ${h * 0.55}, ${end} ${h * 0.85} V ${h}`,
            );
            arrival.length = arrival.path.getTotalLength();
            arrival.path.style.strokeDasharray = String(arrival.length);
          }
          arrival.start = retreat.start + (retreat.end - retreat.start) * 0.7;
          arrival.end = node.top + node.height / 2 + scrollY - innerHeight * 0.68;
        }
      }
      function updateArrival() {
        if (!arrival) return;
        const head = innerHeight * 0.68;
        const rect = drawings[0].node.getBoundingClientRect();
        const anchor = arrival.arrived ? rect.top + rect.height / 2 : head;
        const amount = arrival.arrived
          ? 1
          : gsap.utils.clamp(
              0,
              1,
              (scrollY - arrival.start) / (arrival.end - arrival.start),
            );
        arrival.element.style.top = anchor - arrival.height + "px";
        if (arrival.mobile) {
          arrival.path.style.strokeDashoffset = String(
            arrival.length * (1 - amount),
          );
          arrival.path.style.opacity = amount > 0 ? "1" : "0";
          const point = arrival.path.getPointAtLength(arrival.length * amount);
          arrival.dot.style.transform = `translate(${point.x}px,${point.y}px)`;
        } else {
          arrival.stem.style.transform = "scaleY(" + amount + ")";
          arrival.dot.style.transform =
            "translateY(" + arrival.height * amount + "px)";
        }
        arrival.dot.style.opacity = !arrival.arrived && amount > 0 ? "1" : "0";
      }
      function updateRail() {
        const head = innerHeight * 0.68,
          rect = axis.getBoundingClientRect();
        const last=drawings[drawings.length-1].node.getBoundingClientRect();
        setProgress(masterpiecesRailProgress({top:rect.top,height:rect.height,lastMarker:last.top+last.height/2,viewport:innerHeight,scroll:scrollY,maxScroll}));
        let active = -1;
        markers.forEach((marker, index) => {
          const r = marker.node.getBoundingClientRect();
          const reached = r.top + r.height / 2 <= head;
          marker.setReached(reached, !initialized);
          if (reached) active = index;
        });
        yearLinks.forEach((link, index) => {
          if (index === active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
        initialized = true;
        updateArrival();
      }
      chapters.forEach((chapter, i) => {
        const { strokes, node, arc, ink } = drawings[i];
        const arcLength = arc.getTotalLength();
        gsap.set(arc, {
          strokeDasharray: arcLength,
          strokeDashoffset: arcLength,
        });
        gsap.set(ink, { scale: 0, svgOrigin: "16 16" });
        const sequence = quiet
          ? null
          : gsap
              .timeline({
                paused: true,
                defaults: { ease: "power3.out" },
                onUpdate: function () {
                  chapter.dataset.yearState = this.progress() === 0 ? "waiting" : this.progress() === 1 ? "complete" : this.reversed() ? "erasing" : "writing";
                },
                onReverseComplete: () => {
                  chapter.dataset.yearState = "waiting";
                },
                onComplete: () => {
                  chapter.dataset.yearState = "complete";
                },
              })
              .to(
                arc,
                { strokeDashoffset: 0, duration: 0.38, ease: "power2.inOut" },
                0,
              )
              .to(
                ink,
                {
                  scale: 1,
                  svgOrigin: "16 16",
                  duration: 0.35,
                  ease: "power2.out",
                },
                0,
              );
        let penTime = 0.12;
        strokes.forEach(({ path, nib }) => {
          const length = path.getTotalLength();
          gsap.set(path, {
            strokeDasharray: length,
            strokeDashoffset: quiet ? 0 : length,
            opacity: quiet ? 1 : 0,
          });
          gsap.set(nib, { opacity: 0 });
          if (quiet) return;
          const duration = gsap.utils.clamp(0.11, 0.46, length / 480);
          sequence.to(
            path,
            {
              strokeDashoffset: 0,
              duration,
              ease: "sine.inOut",
              onUpdate: function () {
                const progress = this.progress(),
                  point = path.getPointAtLength(length * progress);
                path.style.opacity = progress > 0 ? "1" : "0";
                nib.setAttribute("cx", point.x);
                nib.setAttribute("cy", point.y);
                nib.style.opacity = progress > 0 && progress < 1 ? "1" : "0";
              },
              onComplete: () => {
                path.style.opacity = "1";
                nib.style.opacity = "0";
              },
            },
            penTime,
          );
          penTime += duration + 0.025;
        });
        if (!quiet) chapter.querySelectorAll(".memory-object").forEach(card => {
          gsap.fromTo(card, {y: 20, opacity: 0}, {
            y: 0, opacity: 1, duration: 0.7, ease: "power3.out",
            scrollTrigger: {trigger: card, start: "top 94%", toggleActions: "play none none reverse"},
          });
        });
        let reachedState;
        function setReached(reached, immediate) {
          if (reachedState === reached) return;
          reachedState = reached;
          chapter.dataset.yearReached = String(reached);
          yearLinks.find(link => link.hash === "#" + chapter.id)?.classList.toggle("is-reached", reached);
          if (i === 0 && arrival) {
            arrival.arrived = reached;
            arrival.dot.style.opacity = "0";
            if (immediate) arrival.fade.progress(reached ? 1 : 0).pause();
            else if (reached) arrival.fade.play();
            else arrival.fade.reverse();
          }
          if (quiet) {
            gsap.set(arc, {strokeDashoffset: reached ? 0 : arcLength});
            gsap.set(ink, {scale: reached ? 1 : 0, svgOrigin: "16 16"});
            chapter.dataset.yearState = "complete";
          } else if (immediate) {
            sequence.progress(reached ? 1 : 0).pause();
            chapter.dataset.yearState = reached ? "complete" : "waiting";
          } else if (reached) sequence.play();
          else sequence.reverse();
        }
        chapter.dataset.yearState = "waiting";
        markers.push({chapter, node, setReached});

      });
      alignRail();
      ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: "clamp(bottom top)",
        onUpdate: updateRail,
        onRefreshInit: alignRail,
        onRefresh: () => {
          alignRail();
          updateRail();
        },
      });
      updateRail();
      return () => {
        arrival?.element.remove();
        axis.style.removeProperty("top");
        axis.style.removeProperty("left");
        axis.style.removeProperty("height");
        axis.style.removeProperty("bottom");
        drawings.forEach((_drawing, index) => {
          delete chapters[index].dataset.yearReached;
          delete chapters[index].dataset.yearState;
          yearLinks[index]?.classList.remove("is-reached");
        });
        track.style.removeProperty("top");
      };
    },
  );
  let alive = true, refreshFrame = 0;
  const chronicle = root.querySelector(".chronicle");
  let width = chronicle.offsetWidth, height = chronicle.offsetHeight;
  const resize = new ResizeObserver(() => {
    if (width === chronicle.offsetWidth && height === chronicle.offsetHeight) return;
    width = chronicle.offsetWidth; height = chronicle.offsetHeight;
    cancelAnimationFrame(refreshFrame);
    refreshFrame = requestAnimationFrame(() => { if (alive) ScrollTrigger.refresh(); });
  });
  resize.observe(chronicle);
  document.fonts.ready.then(() => {
    if (alive) ScrollTrigger.refresh();
  });
  return () => {
    alive = false;
    resize.disconnect();
    cancelAnimationFrame(refreshFrame);
    navigationTween?.kill();
    inputMedia.revert();
    mm.revert();
    heroMedia.revert();
    off.forEach((cleanup) => cleanup());
  };
}
