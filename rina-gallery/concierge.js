const PROFILE_KEY = "rina.island.concierge.profile.v1";
const BOOKINGS_KEY = "rina.island.concierge.bookings.v1";
const ZONE = "Asia/Tehran";
const SLOTS = ["11:00", "13:00", "15:00", "17:00"];
const MODES = { visit: "مراجعه حضوری", phone: "مشاوره تلفنی" };
const ADDRESS = "میدان هروی، مرکز خرید هدیش مال، طبقه اول، واحد ۱۶۶";
const format = (options) => new Intl.DateTimeFormat("fa-IR", { timeZone: ZONE, ...options });
const fullDate = format({ weekday: "long", day: "numeric", month: "long" });
const weekday = format({ weekday: "short" });
const dayNumber = format({ day: "numeric" });
const monthName = format({ month: "long" });
const faDigits = (str) => String(str).replace(/[0-9]/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
const escapeHtml = (str) => String(str ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
const obj = (s) => s && typeof s === "object" && !Array.isArray(s);
const fieldId = (id) => encodeURIComponent(String(id));

function read(key, fallback) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return data ?? fallback;
  } catch {
    return fallback;
  }
}
function profile() {
  const data = read(PROFILE_KEY, {});
  return obj(data) ? data : {};
}
function bookings() {
  const data = read(BOOKINGS_KEY, []);
  return Array.isArray(data) ? data.filter((b) => obj(b) && b.id && MODES[b.mode] && /^\d{4}-\d{2}-\d{2}$/.test(b.day) && SLOTS.includes(b.time)) : [];
}
function write(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}
function todayKey() {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: ZONE, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
  const get = (type) => parts.find((p) => p.type === type).value;
  return [get("year"), get("month"), get("day")].join("-");
}
const asDate = (key) => new Date(key + "T12:00:00Z");
function comingDays() {
  const start = asDate(todayKey());
  return Array.from({ length: 7 }, (_, i) => new Date(start.valueOf() + 86400000 * (i + 1)).toISOString().slice(0, 10));
}
function isUpcoming(b) {
  return new Date(b.day + "T" + b.time + ":00+03:30").valueOf() > Date.now();
}
export function activeBooking() {
  return bookings().filter(isUpcoming).sort((a, b) => (a.day + a.time).localeCompare(b.day + b.time))[0] || null;
}
function phoneValue(value) {
  const raw = String(value).trim().replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d))
    .replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[\s()-]/g, "");
  return raw.replace(/^(?:\+98|0098)/, "0");
}
const productName = (p) => String(p?.name || p?.title || "");
const productImage = (p) => typeof p?.image === "string" ? p.image : "";
function savedProducts(ctx) {
  const ids = new Set(Array.from(ctx.savedIds || [], String));
  return (ctx.products || []).filter((p) => ids.has(String(p.id)));
}
function icon(ctx, name, size = 20) {
  return ctx.icon ? ctx.icon(name, size) : "";
}
function pageIntro(en, title, lead) {
  return '<header class="rgc-intro"><p class="rgc-eyebrow" lang="en" dir="ltr">' + en + '</p><h1>' + title + '</h1><p class="rgc-lead">' + lead + '</p></header>';
}
function productRef(ctx, id) {
  return (ctx.products || []).find((p) => String(p.id) === String(id));
}
function productRow(ctx, p, removable) {
  const name = productName(p);
  const img = productImage(p);
  const id = escapeHtml(fieldId(p.id));
  const passiveIcon = icon(ctx, "diamond");
  return '<div class="rgc-piece"><button class="rgc-piece-open" type="button" data-rgc-product="' + id + '"><span class="rgc-piece-pic">' +
    (img ? '<img alt="" loading="lazy" src="' + escapeHtml(img) + '">' : passiveIcon) +
    '</span><span class="rgc-piece-text"><strong>' + escapeHtml(name) + '</strong><span>مشاهده جزئیات</span></span></button>' +
    (removable ? '<button class="rgc-icon-button" type="button" data-rgc-unsave="' + id + '" aria-label="حذف ' + escapeHtml(name) + ' از علاقه‌مندی‌ها">' + icon(ctx, "close", 17) + '</button>' : '') + '</div>';
}
function bindProducts(container, ctx) {
  container.querySelectorAll("[data-rgc-product]").forEach((el) => el.addEventListener("click", () => {
    const p = productRef(ctx, decodeURIComponent(el.dataset.rgcProduct));
    if (p) ctx.openProduct(p.id);
  }));
}
function editContact(form) {
  const name = form.elements.name.value.trim().replace(/\s+/g, " ");
  const phone = phoneValue(form.elements.phone.value);
  const errors = {
    name: name.length < 2 ? "نام خود را در دست‌کم دو حرف وارد کنید." : "",
    phone: !/^09[0-9]{9}$/.test(phone) ? "شماره موبایل را با ۰۹ و در ۱۱ رقم وارد کنید." : ""
  };
  Object.entries(errors).forEach(([key, text]) => {
    const input = form.elements[key];
    input.setAttribute("aria-invalid", text ? "true" : "false");
    form.querySelector('[data-error="' + key + '"]').textContent = text;
  });
  const first = Object.keys(errors).find((key) => errors[key]);
  if (first) form.elements[first].focus();
  return first ? null : { name, phone };
}
function contactFields(p = {}) {
  return '<div class="rgc-fields"><label class="rgc-label">نام و نام خانوادگی<input type="text" name="name" autocomplete="name" value="' + escapeHtml(p.name) + '" maxlength="90" required aria-describedby="rgc-name-error"><small id="rgc-name-error" data-error="name"></small></label><label class="rgc-label">شماره موبایل<input type="tel" name="phone" autocomplete="tel" dir="ltr" inputmode="tel" value="' + escapeHtml(p.phone) + '" placeholder="۰۹۱۲…" maxlength="24" required aria-describedby="rgc-phone-error"><small id="rgc-phone-error" data-error="phone"></small></label></div>';
}
function appointmentCard(ctx, d, p) {
  return '<aside class="rgc-aside"><div class="rgc-ticket"><div class="rgc-ticket-top"><span lang="en" dir="ltr">RINA</span><span>گالری طلای رینا</span></div><div class="rgc-ticket-body"><p>کارت مشاوره</p><h2 data-rgc-summary="mode">' + MODES[d.mode] + '</h2><div class="rgc-ticket-row">' + icon(ctx, "calendar", 19) + '<span data-rgc-summary="day">' + fullDate.format(asDate(d.day)) + '</span></div><div class="rgc-ticket-row">' + icon(ctx, "clock", 19) + '<span data-rgc-summary="time">' + (d.time ? 'ساعت ' + faDigits(d.time) : 'زمان را انتخاب کنید') + '</span></div><div class="rgc-ticket-row" data-rgc-summary="piece"' + (p ? '' : ' hidden') + '>' + icon(ctx, "diamond", 19) + '<span>' + escapeHtml(productName(p)) + '</span></div></div><div class="rgc-ticket-foot"><span lang="en" dir="ltr">PRIVATE APPOINTMENT</span><span aria-hidden="true">✦</span></div></div><div class="rgc-address"><span class="rgc-medallion">' + icon(ctx, "pin", 21) + '</span><div><h3>گالری رینا</h3><p>' + ADDRESS + '</p><a dir="ltr" href="tel:+982121005684">۰۲۱ ۲۱۰۰ ۵۶۸۴</a></div></div></aside>';
}
function applySummary(container, d, ctx) {
  container.querySelector('[data-rgc-summary="mode"]').textContent = MODES[d.mode];
  container.querySelector('[data-rgc-summary="day"]').textContent = fullDate.format(asDate(d.day));
  container.querySelector('[data-rgc-summary="time"]').textContent = d.time ? "ساعت " + faDigits(d.time) : "زمان را انتخاب کنید";
  const product = productRef(ctx, d.productId);
  const line = container.querySelector('[data-rgc-summary="piece"]');
  line.hidden = !product;
  line.querySelector("span").textContent = productName(product);
}
function available(d, t) {
  return !bookings().some((b) => b.day === d && b.time === t);
}
function timeChoices(d) {
  return SLOTS.map((t) => {
    const disabled = !available(d.day, t);
    return '<label class="rgc-choice rgc-time"><input type="radio" name="time" value="' + t + '"' + (t === d.time ? " checked" : "") + (disabled ? " disabled" : "") + '><span dir="ltr">' + faDigits(t) + '</span></label>';
  }).join("");
}
function dayChoices(days, d) {
  return days.map((day) => {
    const date = asDate(day);
    return '<label class="rgc-choice rgc-day"><input type="radio" name="day" aria-label="' + fullDate.format(date) + '" value="' + day + '"' + (day === d.day ? " checked" : "") + '><span><small>' + weekday.format(date) + '</small><b>' + dayNumber.format(date) + '</b><small>' + monthName.format(date) + '</small></span></label>';
  }).join("");
}
function modeChoices(ctx, mode) {
  return Object.entries(MODES).map(([v, name]) =>
    '<label class="rgc-choice rgc-mode"><input type="radio" name="mode" value="' + v + '"' + (mode === v ? " checked" : "") + '><span>' + icon(ctx, v === "visit" ? "pin" : "phone") + name + '</span></label>'
  ).join("");
}
function sectionLabel(text, hint) {
  return '<legend class="rgc-legend">' + text + (hint ? '<small>' + hint + '</small>' : '') + '</legend>';
}
function formNotice() {
  return '<p class="rgc-notice" role="status" aria-live="polite"></p>';
}
function stepMark(step) {
  return '<div class="rgc-steps" aria-label="مراحل رزرو"><span ' + (step === 1 ? 'aria-current="step"' : '') + '><b>۱</b> انتخاب زمان</span><i></i><span ' + (step === 2 ? 'aria-current="step"' : '') + '><b>۲</b> مشخصات شما</span></div>';
}
export function renderConsultation(container, ctx) {
  const days = comingDays();
  const saved = profile();
  const selected = productRef(ctx, ctx.preferredProductId);
  const draft = { day: days[0], mode: "visit", time: "", productId: selected?.id ?? "", contact: saved };
  const intro = pageIntro("PRIVATE APPOINTMENT", "مشاوره با رینا", "برای دیدن یک قطعه از نزدیک یا گفت‌وگو با گالری، زمان دلخواهتان را انتخاب کنید.");
  function draw(step, focus = false) {
    const list = ctx.products || [];
    const select = list.length ? '<label class="rgc-label rgc-product-select">قطعه مورد نظر <small>اختیاری</small><select name="piece"><option value="">هنوز انتخاب نکرده‌ام</option>' +
      list.map((p) => '<option value="' + escapeHtml(p.id) + '"' + (String(p.id) === String(draft.productId) ? ' selected' : '') + '>' + escapeHtml(productName(p)) + '</option>').join("") + '</select></label>' : '';
    const first = '<fieldset class="rgc-fieldset">' + sectionLabel("نوع مشاوره") + '<div class="rgc-modes">' + modeChoices(ctx, draft.mode) + '</div></fieldset><fieldset class="rgc-fieldset">' + sectionLabel("انتخاب روز") + '<div class="rgc-days">' + dayChoices(days, draft) + '</div></fieldset><fieldset class="rgc-fieldset">' + sectionLabel("انتخاب ساعت", "به وقت تهران") + '<div class="rgc-times">' + timeChoices(draft) + '</div></fieldset>' + select;
    const second = '<div class="rgc-contact-head"><h2>مشخصات شما</h2><p>اطلاعات تماس شما در این دستگاه ذخیره می‌شود و در پروفایلتان در دسترس است.</p></div>' + contactFields(draft.contact);
    container.innerHTML = '<section class="rgc-shell">' + intro + '<div class="rgc-layout"><div class="rgc-main">' + stepMark(step) + '<form class="rgc-form" novalidate>' + (step === 1 ? first : second) + formNotice() + '<div class="rgc-actions"><button type="submit" class="rgc-primary">' + (step === 1 ? 'ادامه و تکمیل مشخصات' : 'ثبت رزرو آزمایشی') + '</button>' + (step === 2 ? '<button type="button" data-back class="rgc-secondary">ویرایش زمان</button>' : '') + '</div><p class="rgc-demo">رزرو آزمایشی روی این دستگاه ذخیره می‌شود. برای هماهنگی نهایی با گالری تماس بگیرید.</p></form></div>' + appointmentCard(ctx, draft, productRef(ctx, draft.productId)) + '</div></section>';
    const form = container.querySelector("form");
    const notice = form.querySelector(".rgc-notice");
    if (focus) {
      const firstElement = step === 1 ? form.querySelector('[name="mode"]:checked') : form.elements.name;
      firstElement?.focus({ preventScroll: true });
      form.scrollIntoView({ block: "nearest", behavior: "instant" });
    }
    form.addEventListener("change", (ev) => {
      const { name, value } = ev.target;
      if (name === "day") {
        draft.day = value;
        if (!available(draft.day, draft.time)) draft.time = "";
        form.querySelector(".rgc-times").innerHTML = timeChoices(draft);
      }
      if (name === "time") draft.time = value;
      if (name === "mode") draft.mode = value;
      if (name === "piece") draft.productId = value;
      notice.textContent = "";
      applySummary(container, draft, ctx);
    });
    form.querySelector("[data-back]")?.addEventListener("click", () => {
      draft.contact = { name: form.elements.name.value, phone: form.elements.phone.value };
      draw(1, true);
    });
    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      if (step === 1) {
        if (!draft.time || !available(draft.day, draft.time)) {
          notice.textContent = "برای ادامه، یک ساعت آزاد انتخاب کنید.";
          form.querySelector('input[name="time"]:not(:disabled)')?.focus();
          return;
        }
        draw(2, true);
        return;
      }
      const contact = editContact(form);
      if (!contact) return;
      draft.contact = contact;
      if (!comingDays().includes(draft.day) || !available(draft.day, draft.time)) {
        draft.day = comingDays()[0];
        days.splice(0, days.length, ...comingDays());
        draft.time = "";
        draw(1, true);
        container.querySelector(".rgc-notice").textContent = "این زمان دیگر قابل انتخاب نیست. لطفاً زمان تازه‌ای انتخاب کنید.";
        return;
      }
      const newBooking = { id: crypto.randomUUID?.() || String(Date.now()), mode: draft.mode, day: draft.day, time: draft.time, productId: draft.productId, ...contact };
      if (!write(BOOKINGS_KEY, [...bookings(), newBooking])) {
        notice.textContent = "ذخیره رزرو ممکن نشد. دسترسی مرورگر به فضای ذخیره‌سازی را بررسی کنید.";
        return;
      }
      if (!profile().name) write(PROFILE_KEY, contact);
      ctx.refreshIsland?.();
      showConfirmation(container, ctx, newBooking);
    });
  }
  draw(1);
}
function showConfirmation(container, ctx, b) {
  container.innerHTML = '<section class="rgc-shell"><div class="rgc-confirm"><span class="rgc-medallion">' + icon(ctx, "check", 28) + '</span><p class="rgc-eyebrow" lang="en" dir="ltr">APPOINTMENT</p><h1 tabindex="-1">رزرو آزمایشی شما ثبت شد</h1><p>' + escapeHtml(b.name) + '، جزئیات این مشاوره در پروفایل شما روی همین دستگاه در دسترس است.</p><div class="rgc-summary-inline"><strong>' + MODES[b.mode] + '</strong><span>' + fullDate.format(asDate(b.day)) + '، ساعت ' + faDigits(b.time) + '</span></div><p class="rgc-demo">برای نهایی‌کردن نوبت با گالری تماس بگیرید.</p><div class="rgc-actions"><button class="rgc-primary" type="button" data-profile>مشاهده پروفایل</button><a class="rgc-secondary" href="tel:+982121005684">تماس با گالری</a></div></div></section>';
  container.querySelector("[data-profile]").onclick = () => ctx.navigate("profile");
  const heading = container.querySelector("h1");
  heading.focus();
  heading.scrollIntoView({ block: "center", behavior: "instant" });
}
function appointmentItem(ctx, b) {
  const p = productRef(ctx, b.productId);
  const date = asDate(b.day);
  return '<article class="rgc-booking"><div class="rgc-booking-date"><b>' + dayNumber.format(date) + '</b><span>' + monthName.format(date) + '</span></div><div class="rgc-booking-copy"><h3>' + MODES[b.mode] + '</h3><p>' + fullDate.format(date) + '، ساعت ' + faDigits(b.time) + '</p>' + (p ? '<p>' + escapeHtml(productName(p)) + '</p>' : '') + '<small>' + (isUpcoming(b) ? 'رزرو آزمایشی' : 'پایان‌یافته') + '</small></div>' + (isUpcoming(b) ? '<button type="button" class="rgc-text-action" data-cancel="' + escapeHtml(b.id) + '">لغو رزرو</button>' : '') + '</article>';
}
export function renderProfile(container, ctx) {
  const p = profile();
  const saved = savedProducts(ctx);
  const appts = bookings().sort((a,b) => (a.day + a.time).localeCompare(b.day + b.time));
  const intro = pageIntro("YOUR GALLERY", "پروفایل من", "انتخاب‌های دلخواه و مشاوره‌های رینا را اینجا پیدا کنید.");
  const avatar = String(p.name || "").trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join("‌");
  const appointmentList = appts.length ? appts.map((b) => appointmentItem(ctx,b)).join("") : '<p class="rgc-empty">هنوز مشاوره‌ای ثبت نکرده‌اید.</p>';
  const pieces = saved.length ? saved.map((item) => productRow(ctx, item, true)).join("") : '<p class="rgc-empty">روی قلب کنار هر قطعه بزنید تا در این مجموعه نگهش دارید.</p>';
  container.innerHTML = '<section class="rgc-shell">' + intro + '<div class="rgc-profile-layout"><aside class="rgc-account"><div class="rgc-avatar">' + (escapeHtml(avatar) || icon(ctx, "user", 29)) + '</div><h2>' + escapeHtml(p.name || "مهمان گالری") + '</h2><p>' + (p.phone ? '<bdi dir="ltr">' + escapeHtml(faDigits(p.phone)) + '</bdi>' : 'پروفایل شخصی روی این دستگاه') + '</p><button class="rgc-secondary" type="button" data-edit>' + (p.name ? 'ویرایش مشخصات' : 'تکمیل مشخصات') + '</button><div class="rgc-stats"><div><b>' + faDigits(saved.length) + '</b><span>علاقه‌مندی</span></div><div><b>' + faDigits(appts.filter(isUpcoming).length) + '</b><span>نوبت پیش‌رو</span></div></div></aside><div class="rgc-profile-content"><section class="rgc-block" aria-labelledby="rgc-appt-title"><div class="rgc-block-tit"><h2 id="rgc-appt-title">مشاوره‌های من</h2><button class="rgc-text-action" type="button" data-book>رزرو مشاوره</button></div><div>' + appointmentList + '</div></section><section id="saved-pieces" class="rgc-block" aria-labelledby="rgc-saved-title"><div class="rgc-block-tit"><h2 id="rgc-saved-title">علاقه‌مندی‌ها</h2><button class="rgc-text-action" type="button" data-catalog>دیدن مجموعه</button></div><div>' + pieces + '</div></section><p class="rgc-demo">اطلاعات پروفایل و رزروهای آزمایشی فقط در همین مرورگر ذخیره می‌شوند.</p><p class="rgc-notice" role="status" aria-live="polite"></p></div></div></section>';
  container.querySelector("[data-book]").onclick = () => ctx.navigate("consultation");
  container.querySelector("[data-catalog]").onclick = () => ctx.navigate("products");
  container.querySelector("[data-edit]").onclick = () => {
    const account = container.querySelector(".rgc-account");
    account.innerHTML = '<form class="rgc-edit" novalidate><h2>مشخصات من</h2>' + contactFields(p) + formNotice() + '<div class="rgc-actions"><button class="rgc-primary" type="submit">ذخیره</button><button type="button" class="rgc-secondary" data-dismiss>انصراف</button></div></form>';
    const form = account.querySelector("form");
    form.elements.name.focus();
    form.querySelector("[data-dismiss]").onclick = () => {
      renderProfile(container, ctx);
      container.querySelector("[data-edit]")?.focus();
    };
    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const contact = editContact(form);
      if (!contact) return;
      if (!write(PROFILE_KEY, contact)) {
        form.querySelector(".rgc-notice").textContent = "ذخیره مشخصات در این مرورگر ممکن نشد.";
        return;
      }
      renderProfile(container, ctx);
      container.querySelector(".rgc-notice").textContent = "مشخصات شما ذخیره شد.";
      container.querySelector("[data-edit]").focus();
    });
  };
  bindProducts(container, ctx);
  container.querySelectorAll("[data-rgc-unsave]").forEach((btn) => btn.onclick = () => {
    const item = productRef(ctx, decodeURIComponent(btn.dataset.rgcUnsave));
    if (!item) return;
    ctx.toggleSaved(item.id);
    // App-level toggles may rerender this route and provide a fresh context.
    if (!btn.isConnected) return;
    renderProfile(container, ctx);
    container.querySelector("[data-rgc-unsave], [data-catalog]")?.focus();
  });
  container.querySelectorAll("[data-cancel]").forEach((btn) => btn.onclick = () => {
    const id = btn.dataset.cancel;
    const item = btn.closest(".rgc-booking");
    const existing = item.querySelector(".rgc-cancel-prompt");
    if (existing) return;
    const panel = document.createElement("div");
    panel.className = "rgc-cancel-prompt";
    panel.innerHTML = '<p>این نوبت از پروفایل شما حذف شود؟</p><button class="rgc-secondary" type="button" data-keep>نگه‌داشتن نوبت</button><button class="rgc-text-action" type="button" data-remove>بله، لغو شود</button>';
    item.append(panel);
    panel.querySelector("[data-keep]").focus();
    panel.querySelector("[data-keep]").onclick = () => { panel.remove(); btn.focus(); };
    panel.querySelector("[data-remove]").onclick = () => {
      if (!write(BOOKINGS_KEY, bookings().filter((b) => b.id !== id))) {
        container.querySelector(".rgc-notice").textContent = "لغو رزرو ممکن نشد.";
        return;
      }
      ctx.refreshIsland?.();
      renderProfile(container, ctx);
      container.querySelector(".rgc-notice").textContent = "رزرو آزمایشی لغو شد.";
      container.querySelector("[data-book]").focus();
    };
  });
}
