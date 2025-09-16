function copyFromTarget(selector) {
  const el = document.querySelector(selector);
  if (!el) return;
  let text = "";
  if (el.tagName.toLowerCase() === "a") {
    text = el.href;
  } else {
    text = el.textContent.trim();
  }
  navigator.clipboard.writeText(text).then(() => {
    const btns = document.querySelectorAll(`[data-target="${selector}"]`);
    btns.forEach((b)=>{
      const orig = b.textContent;
      b.textContent = "Copied!";
      b.classList.add("copied");
      setTimeout(()=>{ b.textContent = "Copy"; b.classList.remove("copied");}, 1200);
    });
  });
}

document.querySelectorAll(".copy").forEach(btn => {
  btn.addEventListener("click", () => {
    const target = btn.getAttribute("data-target");
    copyFromTarget(target);
  });
});
