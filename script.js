const WA_NUMBER = "62817854777";
const waLink = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

document.querySelectorAll("[data-wa]").forEach((el) => {
  el.href = waLink(el.dataset.wa);
  el.target = "_blank";
  el.rel = "noopener";
});

const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
burger.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  burger.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
  })
);

const tabs = document.querySelectorAll(".tab");
tabs.forEach((tab) =>
  tab.addEventListener("click", () => {
    tabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
      const panel = document.getElementById(t.getAttribute("aria-controls"));
      panel.hidden = !active;
      panel.classList.toggle("is-active", active);
    });
  })
);

document.getElementById("quoteForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const d = new FormData(e.target);
  const nama = (d.get("nama") || "").trim();
  const msg = [
    `Halo Universal Indonesia${nama ? `, saya ${nama}` : ""}. Saya mau minta estimasi terjemahan tersumpah:`,
    `• Bahasa tujuan: ${d.get("bahasa")}`,
    `• Dokumen: ${d.get("dokumen")}`,
    `• Keperluan: ${d.get("keperluan")}`,
    `• Kecepatan: ${d.get("kecepatan")}`,
    "",
    "Dokumennya akan saya kirim di chat ini.",
  ].join("\n");
  window.open(waLink(msg), "_blank", "noopener");
});

document.getElementById("year").textContent = new Date().getFullYear();
