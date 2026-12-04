document.getElementById("copyright-year").textContent =
  new Date().getFullYear();

// ===== TYPING EFFECT =====
const words = ["Full-Stack Developer", "Informatics Engineering Student"];
let wordIndex = 0,
  charIndex = 0,
  isDeleting = false;
const typedElement = document.getElementById("typedText");

function typeEffect() {
  const current = words[wordIndex];
  if (!isDeleting) {
    typedElement.textContent = current.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) {
      isDeleting = true;
      setTimeout(typeEffect, 2000);
      return;
    }
    setTimeout(typeEffect, 80);
  } else {
    typedElement.textContent = current.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      setTimeout(typeEffect, 400);
      return;
    }
    setTimeout(typeEffect, 40);
  }
}
typeEffect();

// ===== NAV TOGGLE =====
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
navToggle.addEventListener("click", () => {
  navToggle.classList.toggle("active");
  navLinks.classList.toggle("open");
});
const navItems = document.querySelectorAll(".nav-links a");
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", function () {
    navToggle.classList.remove("active");
    navLinks.classList.remove("open");
    navItems.forEach((item) => item.classList.remove("active"));
    this.classList.add("active");
  });
});

function setActiveLinkByHash() {
  const currentHash = window.location.hash || "#home";
  const activeLink = document.querySelector(
    `.nav-links a[href="${currentHash}"]`,
  );
  if (activeLink) {
    navItems.forEach((item) => item.classList.remove("active"));
    activeLink.classList.add("active");
  }
}

window.addEventListener("DOMContentLoaded", () => {
  setActiveLinkByHash();
});

// ===== SCROLL-ACTIVE NAV =====
const sections = Array.from(navItems)
  .map((item) => {
    const id = item.getAttribute("href");
    return document.querySelector(id);
  })
  .filter(Boolean);

function updateActiveByScroll() {
  const offset = 120;
  const passed = sections
    .map((sec) => ({ sec, top: sec.getBoundingClientRect().top }))
    .filter((s) => s.top <= offset);

  if (passed.length === 0) {
    navItems.forEach((item) => item.classList.remove("active"));
    try {
      history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search,
      );
    } catch (e) {}
    return;
  }

  passed.sort((a, b) => b.top - a.top);
  const chosen = passed[0].sec;
  const id = `#${chosen.id}`;
  const activeLink = document.querySelector(`.nav-links a[href="${id}"]`);
  if (activeLink && !activeLink.classList.contains("active")) {
    navItems.forEach((item) =>
      item.classList.toggle("active", item.getAttribute("href") === id),
    );
    try {
      history.replaceState(null, "", id);
    } catch (e) {}
  }
}

let scrollTimeout;
window.addEventListener(
  "scroll",
  () => {
    if (scrollTimeout) clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(updateActiveByScroll, 60);
  },
  { passive: true },
);
window.addEventListener("resize", updateActiveByScroll);
window.addEventListener("DOMContentLoaded", updateActiveByScroll);

// ===== NAV SCROLL =====
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});

// ===== SCROLL REVEAL =====
const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
);
reveals.forEach((el) => observer.observe(el));

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

console.log(
  "%c✨ Nurhaliza Octaviani · Pinterest Style Portfolio",
  "font-size:20px; font-weight:700; color:#c44536;",
);
console.log(
  "%c🎨 Clean, aesthetic, and modern.",
  "font-size:14px; color:#3d3531;",
);
// ===== MODAL CAROUSEL =====
const modal = document.getElementById("profileModal");
const closeBtn = document.getElementById("modalClose");
const track = document.getElementById("carouselTrack");
const slides = document.querySelectorAll(".carousel-slide");
const dots = document.querySelectorAll(".carousel-dots span");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
let currentIndex = 0;
const totalSlides = slides.length;
let touchStartX = 0;
let touchEndX = 0;

// Buka modal saat avatar diklik
const avatar = document.querySelector(".hero-avatar");
if (avatar) {
  avatar.addEventListener("click", function (e) {
    e.stopPropagation();

    modal.classList.add("active");
    document.body.classList.add("modal-open"); // Tambahkan ini
    document.body.style.overflow = "hidden";

    currentIndex = 0;
    updateCarousel();
  });
}

// Tutup modal
function closeModal() {
  modal.classList.remove("active");
  document.body.classList.remove("modal-open"); // Tambahkan ini
  document.body.style.overflow = "";
}
if (closeBtn) closeBtn.addEventListener("click", closeModal);
modal.addEventListener("click", function (e) {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && modal.classList.contains("active")) closeModal();
});

// ===== CERTIFICATE VIEWER =====
const certificateModal = document.getElementById("certificateModal");
const certificateModalClose = document.getElementById("certificateModalClose");
const certificateModalTitle = document.getElementById("certificateModalTitle");
const certificateViewer = document.getElementById("certificateViewer");
let activeCertificateFiles = [];
let activeCertificateIndex = 0;
let activeCertificateTitles = [];
let activeCertificateBaseTitle = "";

let certificateRenderToken = 0;

function closeCertificateModal() {
  certificateModal.classList.remove("active");
  document.body.style.overflow = "";
  certificateViewer.querySelectorAll("video").forEach((v) => v.pause());
  setTimeout(() => {
    if (!certificateModal.classList.contains("active"))
      certificateViewer.innerHTML = "";
  }, 350);
}

function createCertificateSlide(file, title) {
  const slide = document.createElement("div");
  slide.className = "certificate-slide";
  let ready;

  if (
    /youtube\.com\/embed|youtube-nocookie\.com\/embed|drive\.google\.com/i.test(
      file,
    )
  ) {
    const frame = document.createElement("iframe");
    frame.title = title;
    frame.allowFullscreen = true;
    frame.allow =
      "accelerometer; autoplay; encrypted-media; picture-in-picture";
    ready = new Promise((res) => {
      frame.onload = res;
    });
    frame.src = file;
    slide.appendChild(frame);
  } else if (/\.(mp4|webm)$/i.test(file)) {
    const video = document.createElement("video");
    video.controls = true;
    video.preload = "metadata";
    ready = new Promise((res) => {
      video.onloadeddata = res;
      video.onerror = res;
    });
    video.src = file;
    slide.appendChild(video);
  } else if (/\.pdf$/i.test(file)) {
    const frame = document.createElement("iframe");
    frame.title = title;
    ready = new Promise((res) => {
      frame.onload = res;
    });
    frame.src = file;
    slide.appendChild(frame);
    const open = document.createElement("a");
    open.href = file;
    open.target = "_blank";
    open.rel = "noopener";
    open.className = "cert-open";
    open.innerHTML =
      '<i class="fas fa-external-link-alt"></i> Buka di tab baru';
    slide.appendChild(open);
  } else {
    const image = document.createElement("img");
    image.alt = title;
    ready = new Promise((res) => {
      image.onload = res;
      image.onerror = res;
    });
    image.src = file;
    slide.appendChild(image);
  }

  const timeout = new Promise((res) => setTimeout(res, 1500));
  return { slide, ready: Promise.race([ready, timeout]) };
}

function preloadNeighbors() {
  const n = activeCertificateFiles.length;
  if (n < 2) return;
  [1, -1].forEach((step) => {
    const f = activeCertificateFiles[(activeCertificateIndex + step + n) % n];
    if (/\.(png|jpe?g|webp|gif)$/i.test(f)) new Image().src = f;
  });
}

function renderCertificate() {
  const index = activeCertificateIndex;
  const file = activeCertificateFiles[index];
  const title = activeCertificateTitles[index] || activeCertificateBaseTitle;
  certificateModalTitle.textContent = title;
  const token = ++certificateRenderToken;

  let stage = certificateViewer.querySelector(".certificate-stage");
  if (!stage) {
    certificateViewer.innerHTML = "";
    stage = document.createElement("div");
    stage.className = "certificate-stage";
    certificateViewer.appendChild(stage);

    if (activeCertificateFiles.length > 1) {
      const navigation = document.createElement("div");
      navigation.className = "certificate-navigation";
      navigation.innerHTML = `
                        <button type="button" data-certificate-step="-1" aria-label="Sebelumnya"><i class="fas fa-chevron-left"></i> Sebelumnya</button>
                        <span class="certificate-page-count"></span>
                        <button type="button" data-certificate-step="1" aria-label="Berikutnya">Berikutnya <i class="fas fa-chevron-right"></i></button>
                    `;
      certificateViewer.appendChild(navigation);
    }
  }

  const counter = certificateViewer.querySelector(".certificate-page-count");
  if (counter)
    counter.textContent = `${index + 1} / ${activeCertificateFiles.length}`;

  const { slide, ready } = createCertificateSlide(file, title);
  stage.appendChild(slide);

  ready.then(() => {
    if (token !== certificateRenderToken) {
      slide.remove();
      return;
    }
    requestAnimationFrame(() => {
      stage.querySelectorAll(".certificate-slide.is-active").forEach((old) => {
        old.classList.remove("is-active");
        old.querySelectorAll("video").forEach((v) => v.pause());
        setTimeout(() => old.remove(), 400);
      });
      slide.classList.add("is-active");
      preloadNeighbors();
    });
  });
}

document.querySelectorAll(".cert-card, .proj-btn").forEach((card) => {
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "button");

  card.addEventListener("click", function () {
    activeCertificateFiles = (
      this.dataset.certificates ||
      this.dataset.certificate ||
      ""
    )
      .split("|")
      .filter(Boolean);
    activeCertificateIndex = 0;
    activeCertificateTitles = (this.dataset.certificateTitles || "")
      .split("|")
      .filter(Boolean);
    activeCertificateBaseTitle = this.dataset.certificateTitle || "Sertifikat";
    certificateModalTitle.textContent =
      activeCertificateTitles[0] || activeCertificateBaseTitle;

    certificateViewer.innerHTML = "";

    if (!activeCertificateFiles.length) {
      certificateViewer.innerHTML =
        '<div class="certificate-empty">Gambar atau file PDF sertifikat belum ditambahkan.</div>';
    } else {
      renderCertificate();
    }

    certificateModal.classList.add("active");
    document.body.style.overflow = "hidden";
  });

  card.addEventListener("keydown", function (event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      this.click();
    }
  });
});

certificateViewer.addEventListener("click", function (event) {
  let certTouchX = 0;
  certificateViewer.addEventListener(
    "touchstart",
    (e) => {
      certTouchX = e.changedTouches[0].screenX;
    },
    { passive: true },
  );
  certificateViewer.addEventListener(
    "touchend",
    (e) => {
      const diff = certTouchX - e.changedTouches[0].screenX;
      if (Math.abs(diff) < 50 || activeCertificateFiles.length < 2) return;
      const n = activeCertificateFiles.length;
      activeCertificateIndex =
        (activeCertificateIndex + (diff > 0 ? 1 : -1) + n) % n;
      renderCertificate();
    },
    { passive: true },
  );
  const stepButton = event.target.closest("[data-certificate-step]");
  if (!stepButton || activeCertificateFiles.length < 2) return;
  const step = Number(stepButton.dataset.certificateStep);
  activeCertificateIndex =
    (activeCertificateIndex + step + activeCertificateFiles.length) %
    activeCertificateFiles.length;
  renderCertificate(step > 0 ? "next" : "prev");
});

if (certificateModalClose)
  certificateModalClose.addEventListener("click", closeCertificateModal);
if (certificateModal) {
  certificateModal.addEventListener("click", function (event) {
    if (event.target === certificateModal) closeCertificateModal();
  });
}
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && certificateModal.classList.contains("active"))
    closeCertificateModal();
  if (
    certificateModal.classList.contains("active") &&
    activeCertificateFiles.length > 1
  ) {
    if (event.key === "ArrowRight") {
      activeCertificateIndex =
        (activeCertificateIndex + 1) % activeCertificateFiles.length;
      renderCertificate("next");
    } else if (event.key === "ArrowLeft") {
      activeCertificateIndex =
        (activeCertificateIndex - 1 + activeCertificateFiles.length) %
        activeCertificateFiles.length;
      renderCertificate("prev");
    }
  }
});

// Navigasi carousel
function updateCarousel() {
  track.style.transform = `translateX(-${currentIndex * 100}%)`;
  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === currentIndex);
  });
}

function goTo(index) {
  if (index < 0) index = totalSlides - 1;
  if (index >= totalSlides) index = 0;
  currentIndex = index;
  updateCarousel();
}

if (prevBtn) prevBtn.addEventListener("click", () => goTo(currentIndex - 1));
if (nextBtn) nextBtn.addEventListener("click", () => goTo(currentIndex + 1));

dots.forEach((dot) => {
  dot.addEventListener("click", function () {
    const index = parseInt(this.dataset.index);
    goTo(index);
  });
});

// Swipe support (touch)
const carouselContainer = document.getElementById("carouselContainer");
if (carouselContainer) {
  carouselContainer.addEventListener(
    "touchstart",
    function (e) {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true },
  );
  carouselContainer.addEventListener(
    "touchend",
    function (e) {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 40) {
        if (diff > 0) goTo(currentIndex + 1);
        else goTo(currentIndex - 1);
      }
    },
    { passive: true },
  );
}

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");
  const submitBtn = document.getElementById("submitBtn");
  const originalBtnText = submitBtn.innerHTML;

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // Mencegah redirect halaman

    // Tampilkan status loading pada tombol
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';

    // Siapkan data formulir
    const formData = new FormData(form);

    // Kirim data ke Netlify menggunakan fetch
    fetch("/", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams(formData).toString(),
    })
      .then((response) => {
        if (response.ok) {
          // Sukses: Tampilkan pesan dan reset form
          alert("Terima kasih! Pesan Anda telah berhasil terkirim.");
          form.reset();
        } else {
          // Gagal dari sisi server
          alert("Maaf, terjadi kesalahan. Silakan coba lagi nanti.");
        }
      })
      .catch((error) => {
        // Gagal karena masalah jaringan, dll.
        console.error("Error:", error);
        alert("Maaf, terjadi kesalahan jaringan. Silakan coba lagi.");
      })
      .finally(() => {
        // Kembalikan tombol ke keadaan semula
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
      });
  });
});
document.querySelectorAll("[data-more]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const section = btn.closest("section");

    const open = section.classList.toggle("show-more");

    section
      .querySelectorAll(btn.dataset.more)
      .forEach((el) => el.classList.add("visible"));

    const labels = {
      ".cert-extra": "Lihat semua sertifikat",
      ".org-extra": "Lihat semua organisasi",
      ".project-extra": "Lihat semua proyek",
    };
    btn.innerHTML = open
      ? '<i class="fas fa-chevron-up"></i> Tampilkan lebih sedikit'
      : '<i class="fas fa-chevron-down"></i> ' + labels[btn.dataset.more];
  });
});
