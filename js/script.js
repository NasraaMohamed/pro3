// main.js
document.addEventListener("DOMContentLoaded", function () {
  // ======= أمان + التعامل مع كل .container بدون errors =======
  document.querySelectorAll(".container").forEach(section => {
    const copyBtn = section.querySelector(".copyBtn");
    const copiedMsg = section.querySelector(".copied-alert");
    const modalEl = section.querySelector(".copyModal");
    const okBtn = section.querySelector(".okBtn");
    const outputBox = section.querySelector(".outputBox");

    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        if (copiedMsg) copiedMsg.classList.remove("d-none");
        if (modalEl && typeof bootstrap !== "undefined") {
          const myModal = new bootstrap.Modal(modalEl);
          myModal.show();
        } else if (modalEl) {
          console.warn("Bootstrap JS مش محمّل، المودال مش هيتفتح.");
        }
      });
    }

    if (okBtn && copiedMsg) {
      okBtn.addEventListener("click", () => {
        copiedMsg.classList.add("d-none");
      });
    }

    if (outputBox) {
      outputBox.addEventListener("focus", () => {
        if (outputBox.value === "Translate here...\n") {
          outputBox.setSelectionRange(outputBox.value.length, outputBox.value.length);
        }
      });

      outputBox.addEventListener("input", () => {
        if (!outputBox.value.startsWith("Translate here...\n")) {
          outputBox.value = "Translate here...\n";
          outputBox.setSelectionRange(outputBox.value.length, outputBox.value.length);
        }
      });
    }
  });

  // ======= progress animation =======
  function isInViewport(el) {
    const rect = el.getBoundingClientRect();
    return rect.top < window.innerHeight && rect.bottom >= 0;
  }

  const progressBars = document.querySelectorAll(".animate-bar");

  window.addEventListener("scroll", function () {
    progressBars.forEach(bar => {
      if (isInViewport(bar) && bar.style.width === "0%") {
        bar.style.transition = "width 2s ease-in-out";
        bar.style.width = "100%";
      }
    });
  });
});
