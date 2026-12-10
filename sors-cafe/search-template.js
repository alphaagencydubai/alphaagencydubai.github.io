(() => {
  const products = /* PRODUCTS */ [];
  const original = document.querySelector("form.e-search-form");
  if (!original) return;
  const form = original.cloneNode(true);
  original.replaceWith(form);
  const input = form.querySelector('input[type="search"]');
  const output = form.querySelector('output');
  if (!input || !output) return;
  const widget = form.closest(".liquid-search") || form.parentElement;
  const searchRegion = form.closest(".e-search");
  function activate() {
    searchRegion?.classList.remove("hidden");
    if (searchRegion) searchRegion.style.visibility = "visible";
  }
  widget.tabIndex = 0;
  widget.setAttribute("aria-label", input.placeholder);
  widget.addEventListener("pointerdown", () => { activate(); input.focus(); }, {once:true});
  widget.addEventListener("focusin", activate);
  widget.addEventListener("keydown", event => {
    if (event.target === widget && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      activate();
      input.focus();
    }
  });
  const normalize = value => value.toLocaleLowerCase().replace(/ي/g,"ی").replace(/ك/g,"ک").replace(/[\u200c\s]+/g," ").trim();
  const close = () => {
    output.replaceChildren();
    output.style.display = "none";
    widget.style.removeProperty("overflow");
    input.setAttribute("aria-expanded", "false");
  };
  function render() {
    const query = normalize(input.value);
    if (!query) { close(); return []; }
    const matches = products.filter(product => normalize(product.name).includes(query)).slice(0,12);
    const list = document.createElement("ul");
    list.setAttribute("role", "listbox");
    list.style.cssText = "margin:0;padding:0;list-style:none;background:#fff;color:#333;border-radius:12px;max-height:300px;overflow:auto;text-align:right;box-shadow:0 6px 24px #0002";
    for (const product of matches) {
      const row = list.appendChild(document.createElement("li"));
      const link = row.appendChild(document.createElement("a"));
      link.setAttribute("role","option");
      link.href = product.page;
      link.textContent = product.name + (product.price ? " · " + product.price : "");
      link.style.cssText = "display:block;padding:9px 14px;color:inherit";
    }
    if (!matches.length) {
      const row = list.appendChild(document.createElement("li"));
      row.style.padding = "9px 14px";
      row.textContent = "محصولی پیدا نشد";
    }
    // Keep the search options outside Elementor's rounded, clipped mobile hero.
    document.body.appendChild(output);
    output.className = "sors-catalog-results";
    output.replaceChildren(list);
    const field = input.getBoundingClientRect();
    const availableBelow = window.innerHeight - field.bottom - 8;
    const showAbove = availableBelow < 120 && field.top > availableBelow;
    list.style.maxHeight = Math.min(300,Math.max(80,showAbove ? field.top-8 : availableBelow)) + "px";
    output.style.cssText = "display:block;position:fixed;visibility:visible;pointer-events:auto;z-index:2147483640;direction:rtl";
    output.style.left = Math.max(4,field.left) + "px";
    output.style.width = Math.min(field.width,window.innerWidth-8) + "px";
    if (showAbove) output.style.bottom = (window.innerHeight-field.top) + "px";
    else output.style.top = field.bottom + "px";
    input.setAttribute("aria-expanded","true");
    return matches;
  }
  form.addEventListener("input", event => { event.stopImmediatePropagation(); render(); }, true);
  form.addEventListener("submit", event => {
    event.preventDefault();
    event.stopImmediatePropagation();
    const matches = render();
    if (matches.length === 1) location.assign(matches[0].page);
    else output.querySelector("a")?.focus();
  }, true);
  form.addEventListener("keydown", event => {
    if (event.key === "Escape") { close(); input.focus(); }
    if (event.key === "ArrowDown" && document.activeElement === input) {
      event.preventDefault();
      render();
      output.querySelector("a")?.focus();
    }
  });
  document.addEventListener("pointerdown", event => { if (!form.contains(event.target) && !output.contains(event.target)) close(); });
})();
