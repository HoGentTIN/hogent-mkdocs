// Override print-site plugin's generate_toc() to support Material's `toc.integrate`.
// TODO: remove once https://github.com/timvink/mkdocs-print-site-plugin/issues/143 is fixed.
function generate_toc() {
  const toc =
    document.querySelector(".md-sidebar--secondary ul") ??
    document.querySelector(".md-sidebar--primary .md-nav--secondary > ul") ??
    document.querySelector("#toc-collapse ul");
  const target = document.querySelector("#print-page-toc nav");
  if (!toc || !target) return;
  const clone = toc.cloneNode(true);
  clone.removeAttribute("data-md-component");
  clone.removeAttribute("data-md-scrollfix");
  target.insertAdjacentElement("beforeend", clone);
}
