/*
 * Breadcrumbs for prototype pages: Prototypes > Project > Prototype.
 *
 * Add this just before </body> in a prototype's index.html (the file lives in <slug>/):
 *   <script src="../breadcrumbs.js" defer></script>
 *
 * The trail is built from prototypes.json using the page's folder name (its slug), so a
 * prototype needs no configuration. It renders in a shadow root so it never picks up the
 * prototype's own styles, and it sits outside the device frame.
 */
(() => {
  const script = document.currentScript;
  if (!script || document.querySelector("[data-gallery-breadcrumbs]")) return;

  const base = new URL(".", script.src);
  const slug = decodeURIComponent(new URL(".", location.href).pathname.split("/").filter(Boolean).pop() || "");
  const slugify = (text) =>
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

  const styles = `
    :host {
      position: fixed;
      top: 16px;
      left: 16px;
      z-index: 2147483000;
      font: 13px/18px -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Helvetica, Arial, sans-serif;
      -webkit-font-smoothing: antialiased;
    }

    ol {
      display: flex;
      align-items: center;
      margin: 0;
      padding: 6px 14px 6px 10px;
      list-style: none;
      border: 1px solid #2a2a2a;
      border-radius: 999px;
      background: rgba(16, 16, 16, 0.82);
      -webkit-backdrop-filter: blur(12px);
      backdrop-filter: blur(12px);
    }

    li {
      display: flex;
      align-items: center;
      white-space: nowrap;
    }

    li + li::before {
      content: "/";
      margin: 0 8px;
      color: #5a5a5a;
    }

    a {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      border-radius: 4px;
      color: #b8b8b8;
      text-decoration: none;
      transition: color 200ms ease;
    }

    a:hover {
      color: #fff;
      text-decoration: underline;
      text-underline-offset: 3px;
    }

    a:focus-visible {
      outline: 2px solid #fff;
      outline-offset: 2px;
    }

    [aria-current="page"] {
      color: #f2f2f2;
      font-weight: 600;
    }

    svg {
      flex: none;
    }

    /* Phones: the prototype fills the screen, so the trail sits below it instead of over it. */
    @media (max-width: 500px) {
      :host {
        position: static;
        display: block;
        padding: 16px;
      }

      ol {
        width: fit-content;
        max-width: 100%;
        overflow-x: auto;
      }
    }
  `;

  function crumb(label, href) {
    const item = document.createElement("li");
    if (href) {
      const link = document.createElement("a");
      link.href = href;
      link.textContent = label;
      item.append(link);
    } else {
      const current = document.createElement("span");
      current.setAttribute("aria-current", "page");
      current.textContent = label;
      item.append(current);
    }
    return item;
  }

  function render(entry) {
    const trail = document.createElement("ol");

    const home = crumb("Prototypes", base.href);
    const arrow = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    arrow.setAttribute("width", "14");
    arrow.setAttribute("height", "14");
    arrow.setAttribute("viewBox", "0 0 16 16");
    arrow.setAttribute("fill", "none");
    arrow.setAttribute("aria-hidden", "true");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", "M10 3.5 5.5 8l4.5 4.5");
    path.setAttribute("stroke", "currentColor");
    path.setAttribute("stroke-width", "1.6");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");
    arrow.append(path);
    home.firstChild.prepend(arrow);
    trail.append(home);

    const title = entry ? entry.title : document.title;
    const project = entry && entry.project;
    // When the prototype is named after its project, one crumb is enough.
    if (project && project.trim().toLowerCase() !== title.trim().toLowerCase()) {
      trail.append(crumb(project, `${base.href}#${slugify(project)}`));
    }
    trail.append(crumb(title));

    const host = document.createElement("div");
    host.setAttribute("data-gallery-breadcrumbs", "");
    const nav = document.createElement("nav");
    nav.setAttribute("aria-label", "Breadcrumb");
    nav.append(trail);
    const style = document.createElement("style");
    style.textContent = styles;
    host.attachShadow({ mode: "open" }).append(style, nav);
    document.body.append(host);
  }

  fetch(new URL("prototypes.json", base), { cache: "no-store" })
    .then((response) => response.json())
    .then((prototypes) => render(prototypes.find((prototype) => prototype.slug === slug)))
    .catch(() => render());
})();
