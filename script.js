document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".slide");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const slideIndicator = document.getElementById("slideIndicator");
  const dotsContainer = document.getElementById("dotsContainer");
  const nextTrigger = document.querySelector(".next-trigger");
  const nextTriggerGallery = document.querySelector(".next-trigger-gallery");

  let currentSlide = 0;

  // Create pagination dots
  if (dotsContainer) {
    dotsContainer.innerHTML = "";
    slides.forEach((_, index) => {
      const dot = document.createElement("div");
      dot.classList.add("dot");
      if (index === 0) dot.classList.add("active");
      dot.addEventListener("click", () => goToSlide(index));
      dotsContainer.appendChild(dot);
    });
  }

  const dots = document.querySelectorAll(".dot");

  function animateBars(slide) {
    if (!slide) return;
    slide.querySelectorAll(".progress").forEach((bar) => {
      bar.style.width = "0";
      setTimeout(() => {
        bar.style.width = bar.getAttribute("data-width") || "0%";
      }, 100);
    });
  }

  function goToSlide(index) {
    if (!slides.length) return;
    slides[currentSlide].classList.remove("active");
    if (dots[currentSlide]) dots[currentSlide].classList.remove("active");

    currentSlide = index;

    slides[currentSlide].classList.add("active");
    if (dots[currentSlide]) dots[currentSlide].classList.add("active");

    if (slideIndicator) {
      slideIndicator.textContent = `Slide ${currentSlide + 1} / ${slides.length}`;
    }
    if (prevBtn) prevBtn.disabled = currentSlide === 0;
    if (nextBtn) nextBtn.disabled = currentSlide === slides.length - 1;

    animateBars(slides[currentSlide]);
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      if (currentSlide > 0) goToSlide(currentSlide - 1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      if (currentSlide < slides.length - 1) goToSlide(currentSlide + 1);
    });
  }

  if (nextTrigger) {
    nextTrigger.addEventListener("click", () => goToSlide(1));
  }

  if (nextTriggerGallery) {
    nextTriggerGallery.addEventListener("click", () => goToSlide(7));
  }

  // Interactive Detail Modal Logic
  const modal = document.getElementById("detailModal");
  const modalTag = document.getElementById("modalTag");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalPoints = document.getElementById("modalPoints");
  const modalLink = document.getElementById("modalLink");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const modalOkBtn = document.getElementById("modalOkBtn");

  function openModal(item) {
    if (!modal) return;
    modalTag.textContent = item.getAttribute("data-tag") || "Details";
    modalTitle.textContent = item.getAttribute("data-title") || "";
    modalDesc.textContent = item.getAttribute("data-desc") || "";

    modalPoints.innerHTML = "";
    const pointsRaw = item.getAttribute("data-points");
    if (pointsRaw) {
      pointsRaw.split("|").forEach((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        modalPoints.appendChild(li);
      });
    }

    const linkUrl = item.getAttribute("data-link");
    const linkLabel = item.getAttribute("data-link-label") || "Open Link";
    if (linkUrl && modalLink) {
      modalLink.href = linkUrl;
      modalLink.textContent = linkLabel;
      modalLink.classList.remove("hidden");
    } else if (modalLink) {
      modalLink.classList.add("hidden");
    }

    modal.classList.remove("hidden");
  }

  function closeModal() {
    if (modal) modal.classList.add("hidden");
  }

  document.querySelectorAll(".clickable").forEach((item) => {
    item.addEventListener("click", () => openModal(item));
  });

  if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
  if (modalOkBtn) modalOkBtn.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  // Photo Gallery Lightbox Logic
  const photoModal = document.getElementById("photoModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const closePhotoBtn = document.getElementById("closePhotoBtn");

  document.querySelectorAll(".gallery-card").forEach((card) => {
    card.addEventListener("click", () => {
      const img = card.querySelector("img");
      if (!img || !photoModal) return;
      lightboxImg.src = img.src;
      lightboxCaption.textContent = card.getAttribute("data-caption") || "";
      photoModal.classList.remove("hidden");
    });
  });

  function closePhotoModal() {
    if (photoModal) photoModal.classList.add("hidden");
  }

  if (closePhotoBtn) closePhotoBtn.addEventListener("click", closePhotoModal);
  if (photoModal) {
    photoModal.addEventListener("click", (e) => {
      if (e.target === photoModal) closePhotoModal();
    });
  }

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (modal && !modal.classList.contains("hidden")) {
      if (e.key === "Escape") closeModal();
      return;
    }
    if (photoModal && !photoModal.classList.contains("hidden")) {
      if (e.key === "Escape") closePhotoModal();
      return;
    }
    if (e.key === "ArrowRight" && currentSlide < slides.length - 1) {
      goToSlide(currentSlide + 1);
    } else if (e.key === "ArrowLeft" && currentSlide > 0) {
      goToSlide(currentSlide - 1);
    }
  });

  // Finish presentation button
  const celebrateBtn = document.getElementById("celebrateBtn");
  const finalNote = document.getElementById("finalNote");

  if (celebrateBtn && finalNote) {
    celebrateBtn.addEventListener("click", () => {
      finalNote.classList.remove("hidden");
      celebrateBtn.textContent = "Presentation Completed!";
      celebrateBtn.style.backgroundColor = "#16a34a";
      celebrateBtn.style.backgroundImage = "none";
    });
  }

  // Light / Dark Mode Toggle (Day & Night)
  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    if (localStorage.getItem("theme") === "dark") {
      document.body.classList.add("dark-mode");
      themeToggle.textContent = "Light Mode";
    }

    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
      const isDark = document.body.classList.contains("dark-mode");
      themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
      localStorage.setItem("theme", isDark ? "dark" : "light");
    });
  }

  // Initial state
  goToSlide(0);
});