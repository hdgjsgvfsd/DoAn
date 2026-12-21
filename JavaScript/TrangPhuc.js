/* ==========================================================================
   MAIN.JS — Tương tác thuần JavaScript (không dùng form)
   1. Bật/tắt thanh menu ngang 5 mục chính trên di động
   2. Hiện mượt các khối khi cuộn (IntersectionObserver)
   3. Tự động đánh dấu mục đang đọc trên thanh menu riêng của từng trang con
   4. Lightbox phóng to ảnh ở Trang 8 (phu-kien.html)
   5. Toast nhắc nhẹ khi bấm sang mục khác chưa gắn đường dẫn file
   ========================================================================== */

(function () {
  "use strict";

  // 1. Toggle menu ngang chính trên di động
  const toggleBtn = document.querySelector("[data-nav-toggle]");
  const primaryNav = document.querySelector("[data-primary-nav]");
  if (toggleBtn && primaryNav) {
    toggleBtn.addEventListener("click", () => {
      const open = primaryNav.classList.toggle("is-open");
      toggleBtn.setAttribute("aria-expanded", String(open));
      toggleBtn.textContent = open ? "✕" : "☰";
    });
  }

  // 2. Scroll reveal
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length > 0) {
    const revObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -20px 0px" }
    );
    reveals.forEach((el) => revObs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-revealed"));
  }

  // 3. Scroll-spy cho thanh menu riêng của từng trang con
  const sectionLinks = Array.from(document.querySelectorAll("[data-section-link]"));
  if (sectionLinks.length > 0) {
    const targets = sectionLinks
      .map((link) => {
        const id = (link.getAttribute("href") || "").replace("#", "");
        const el = id ? document.getElementById(id) : null;
        return el ? { link, el } : null;
      })
      .filter(Boolean);

    const setActive = (activeLink) => {
      sectionLinks.forEach((l) => l.classList.remove("is-section-active"));
      if (activeLink) activeLink.classList.add("is-section-active");
    };

    if (targets.length > 0) {
      setActive(targets[0].link);
    }

    if ("IntersectionObserver" in window && targets.length > 0) {
      const spyObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const found = targets.find((t) => t.el === entry.target);
              if (found) setActive(found.link);
            }
          });
        },
        { rootMargin: "-25% 0px -55% 0px", threshold: 0.05 }
      );
      targets.forEach((t) => spyObs.observe(t.el));
    }

    sectionLinks.forEach((link) => {
      link.addEventListener("click", () => setActive(link));
    });
  }

  // 4. Lightbox preview (Trang 8 - Phụ kiện & Chất liệu)
  const lightbox = document.querySelector("[data-lightbox]");
  const triggers = document.querySelectorAll("[data-lightbox-src]");
  if (lightbox && triggers.length > 0) {
    const lbImg = lightbox.querySelector("img");
    const lbTitle = lightbox.querySelector("[data-lb-title]");
    const lbDesc = lightbox.querySelector("[data-lb-desc]");
    const closeBtn = lightbox.querySelector("[data-lb-close]");

    const closeModal = () => {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    };

    triggers.forEach((btn) => {
      btn.addEventListener("click", () => {
        lbImg.src = btn.getAttribute("data-lightbox-src") || "";
        lbImg.alt = btn.getAttribute("data-lightbox-title") || "";
        lbTitle.textContent = btn.getAttribute("data-lightbox-title") || "";
        lbDesc.textContent = btn.getAttribute("data-lightbox-desc") || "";
        lightbox.classList.add("is-open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox.classList.contains("is-open")) {
        closeModal();
      }
    });
  }

  // 5. Toast nhắc nhẹ khi bấm link menu ngang sang 4 mục chưa ghép bài
  const groupLinks = document.querySelectorAll("[data-group-note]");
  if (groupLinks.length > 0) {
    const toastEl = document.createElement("div");
    toastEl.className = "toast";
    toastEl.setAttribute("role", "status");
    toastEl.setAttribute("aria-live", "polite");
    document.body.appendChild(toastEl);
    let toastTimer = null;

    groupLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        const href = link.getAttribute("href") || "";
        if (href.startsWith("#")) {
          e.preventDefault();
          toastEl.textContent = link.getAttribute("data-group-note") || "";
          toastEl.classList.add("is-visible");
          clearTimeout(toastTimer);
          toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 4000);
        }
      });
    });
  }
  // 6. Ghi nhận yêu cầu thuê trang phục (thue-trang-phuc.html)
  const rentalForm = document.getElementById("rentalForm");
  if (rentalForm) {
    const startEl = document.getElementById("startDate");
    const endEl = document.getElementById("endDate");
    const successBox = document.getElementById("rentalSuccess");

    rentalForm.addEventListener("reset", () => {
      setTimeout(() => {
        successBox.hidden = true;
      }, 0);
    });

    rentalForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (startEl.value && endEl.value && new Date(endEl.value) < new Date(startEl.value)) {
        successBox.innerHTML =
          `<h3>Vui lòng kiểm tra lại ngày thuê</h3>` +
          `<p>Ngày trả đồ cần từ ngày nhận đồ trở đi.</p>`;
        successBox.hidden = false;
        endEl.focus();
        return;
      }

      const name = document.getElementById("fullName").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const costume = document.getElementById("costume").value;
      const size = document.getElementById("size").value;
      const qty = document.getElementById("quantity").value;
      const chosenAcc = Array.from(rentalForm.querySelectorAll('input[name="acc"]:checked')).map((c) => c.value);

      successBox.innerHTML =
        "Yêu cầu đăng ký thuê trang phục của bạn đã được ghi nhận. Chúng tôi sẽ chuyển thông tin đến đơn vị cho thuê và liên hệ xác nhận với bạn trong thời gian sớm nhất.";
      successBox.hidden = false;
      successBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }
})();

