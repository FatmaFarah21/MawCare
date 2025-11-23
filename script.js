document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const body = document.body;
  const menuToggle = document.querySelector(".menu-toggle");
  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      const isOpen = body.classList.toggle("nav-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const progressBar = document.querySelector(".scroll-progress-bar");
  if (progressBar) {
    const updateProgress = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop || 0;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? scrollTop / docHeight : 0;
      progressBar.style.transform = `scaleX(${progress})`;
    };

    const handleScroll = () => {
      window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);
  }

  const balloonOverlay = document.querySelector(".balloon-celebration");
  if (balloonOverlay) {
    const triggerBalloons = () => {
      balloonOverlay.classList.add("is-active");
      window.setTimeout(() => {
        balloonOverlay.classList.add("is-done");
      }, 6000);
    };

    triggerBalloons();
  }

  const bubbleLayer = document.querySelector(".bubble-layer");
  if (bubbleLayer) {
    let activeBubbles = 0;
    const maxBubbles = 40;

    const spawnBubble = () => {
      if (activeBubbles >= maxBubbles) return;
      const bubble = document.createElement("span");
      bubble.className = "bubble";

      const size = 10 + Math.random() * 32;
      bubble.style.width = `${size}px`;
      bubble.style.height = `${size}px`;
      bubble.style.left = `${Math.random() * 100}%`;
      bubble.style.opacity = (0.25 + Math.random() * 0.55).toFixed(2);

      const duration = 9000 + Math.random() * 8000;
      bubble.style.setProperty("--bubble-duration", `${duration}ms`);

      const drift = (Math.random() - 0.5) * 80;
      bubble.style.setProperty("--bubble-x", `${drift}px`);

      activeBubbles += 1;
      bubbleLayer.appendChild(bubble);

      bubble.addEventListener("animationend", () => {
        bubble.remove();
        activeBubbles -= 1;
      });
    };

    for (let i = 0; i < 18; i += 1) {
      window.setTimeout(spawnBubble, i * 220);
    }

    window.setInterval(spawnBubble, 480);
  }

  const sections = document.querySelectorAll(".reveal-on-scroll");
  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          if (entry.isIntersecting) {
            el.classList.add("reveal-visible");
          } else {
            el.classList.remove("reveal-visible");
          }
        });
      },
      { threshold: 0.2 }
    );

    sections.forEach((sec) => {
      if (sec.dataset.animate === "fade-left") {
        sec.classList.add("reveal-slide-left");
      }
      observer.observe(sec);
    });
  } else {
    sections.forEach((sec) => sec.classList.add("reveal-visible"));
  }

  const autoVideos = document.querySelectorAll(".auto-video");
  if ("IntersectionObserver" in window && autoVideos.length) {
    const videoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const vid = entry.target;
          if (!(vid instanceof HTMLVideoElement)) return;
          if (entry.isIntersecting) {
            vid.play().catch(() => {});
          } else {
            vid.pause();
          }
        });
      },
      { threshold: 0.35 }
    );

    autoVideos.forEach((vid) => {
      if (vid instanceof HTMLVideoElement) {
        videoObserver.observe(vid);
        vid.addEventListener("mouseenter", () => {
          vid.play().catch(() => {});
        });
      }
    });
  }

  const carousel = document.querySelector(".gallery-carousel");
  if (carousel) {
    const track = carousel.querySelector(".gallery-track");
    const slides = track ? Array.from(track.querySelectorAll(".gallery-slide")) : [];
    const prevBtn = carousel.querySelector(".carousel-control.prev");
    const nextBtn = carousel.querySelector(".carousel-control.next");
    const dotsContainer = carousel.querySelector(".carousel-dots");

    if (slides.length && dotsContainer) {
      let current = 0;
      let autoTimer = null;

      const dots = slides.map((_, index) => {
        const dot = document.createElement("button");
        dot.type = "button";
        if (index === 0) dot.classList.add("is-active");
        dot.addEventListener("click", () => {
          goToSlide(index);
          restartAuto();
        });
        dotsContainer.appendChild(dot);
        return dot;
      });

      function goToSlide(index) {
        if (!slides.length) return;
        current = (index + slides.length) % slides.length;
        slides.forEach((slide, i) => {
          slide.classList.toggle("is-active", i === current);
        });
        dots.forEach((dot, i) => {
          dot.classList.toggle("is-active", i === current);
        });
      }

      function next() {
        goToSlide(current + 1);
      }

      function prev() {
        goToSlide(current - 1);
      }

      if (nextBtn) nextBtn.addEventListener("click", () => {
        next();
        restartAuto();
      });
      if (prevBtn) prevBtn.addEventListener("click", () => {
        prev();
        restartAuto();
      });

      function startAuto() {
        autoTimer = window.setInterval(next, 5000);
      }

      function restartAuto() {
        if (autoTimer) window.clearInterval(autoTimer);
        startAuto();
      }

      startAuto();
    }
  }

  const statsContainer = document.querySelector(".about-stats");
  if (statsContainer) {
    const counterEls = statsContainer.querySelectorAll("[data-count]");

    const animateCounter = (el) => {
      if (el.dataset.started === "true") return;
      el.dataset.started = "true";
      const target = Number(el.dataset.count) || 0;
      const suffix = el.dataset.suffix || "";
      const duration = 1600;
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const value = Math.round(target * progress);
        el.textContent = `${value}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };

      requestAnimationFrame(step);
    };

    if ("IntersectionObserver" in window && counterEls.length) {
      const statsObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              counterEls.forEach((el) => animateCounter(el));
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.4 }
      );

      statsObserver.observe(statsContainer);
    } else {
      counterEls.forEach((el) => animateCounter(el));
    }
  }
});
