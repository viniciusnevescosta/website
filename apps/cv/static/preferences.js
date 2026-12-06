document.querySelectorAll(".languages [data-lang]").forEach(link => {
  link.addEventListener("click", () => {
    try { localStorage.setItem("resume-lang", link.dataset.lang); } catch {}
  });
});

const download = document.querySelector("a.download");
const statusPopup = document.querySelector(".pdf-status");
download.addEventListener("click", async event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (download.getAttribute("aria-busy") === "true") return;

  download.setAttribute("aria-busy", "true");
  statusPopup.textContent = statusPopup.dataset.loading;
  try {
    const response = await fetch(download.href, { cache: "no-store" });
    if (!response.ok || !response.headers.get("Content-Type")?.startsWith("application/pdf")) {
      throw new Error("PDF unavailable");
    }
    const file = document.createElement("a");
    const url = URL.createObjectURL(await response.blob());
    file.href = url;
    file.download = new URL(download.href).pathname.split("/").pop();
    document.body.append(file);
    file.click();
    file.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    statusPopup.textContent = "";
  } catch {
    statusPopup.textContent = statusPopup.dataset.error;
  } finally {
    download.removeAttribute("aria-busy");
  }
});
