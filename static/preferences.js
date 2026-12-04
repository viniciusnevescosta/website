document.querySelectorAll(".languages [data-lang]").forEach(link => {
  link.addEventListener("click", () => {
    try { localStorage.setItem("resume-lang", link.dataset.lang); } catch {}
  });
});
