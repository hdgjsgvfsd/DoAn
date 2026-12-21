(function () {
  "use strict";

  // 1. Bat/tat menu chinh tren di dong
  const nutmenu = document.querySelector("[data-nutmenu]");
  const menuchinh = document.querySelector("[data-menuchinh]");
  if (nutmenu && menuchinh) {
    nutmenu.addEventListener("click", () => {
      const mo = menuchinh.classList.toggle("dangmo");
      nutmenu.setAttribute("aria-expanded", String(mo));
      nutmenu.textContent = mo ? "✕" : "☰";
    });
  }

  // 2. Hien muot khi cuon (IntersectionObserver)
  const khoihien = document.querySelectorAll(".hienlen");
  if ("IntersectionObserver" in window && khoihien.length > 0) {
    const trinhxem = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("dahien");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -20px 0px" }
    );
    khoihien.forEach((el) => trinhxem.observe(el));
  } else {
    khoihien.forEach((el) => el.classList.add("dahien"));
  }

  // 3. Tu dong danh dau muc dang doc tren thanh menu
  const linkmuc = Array.from(document.querySelectorAll("[data-linkmuc]"));
  if (linkmuc.length > 0) {
    const dichmuc = linkmuc
      .map((link) => {
        const id = (link.getAttribute("href") || "").replace("#", "");
        const el = id ? document.getElementById(id) : null;
        return el ? { link, el } : null;
      })
      .filter(Boolean);

    const chonmuc = (linkchon) => {
      linkmuc.forEach((l) => l.classList.remove("dangdoc"));
      if (linkchon) linkchon.classList.add("dangdoc");
    };

    if (dichmuc.length > 0) {
      chonmuc(dichmuc[0].link);
    }

    if ("IntersectionObserver" in window && dichmuc.length > 0) {
      const trinhdoc = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const found = dichmuc.find((t) => t.el === entry.target);
              if (found) chonmuc(found.link);
            }
          });
        },
        { rootMargin: "-25% 0px -55% 0px", threshold: 0.05 }
      );
      dichmuc.forEach((t) => trinhdoc.observe(t.el));
    }

    linkmuc.forEach((link) => {
      link.addEventListener("click", () => chonmuc(link));
    });
  }

  // 4. Khung phong to anh (Trang 8 - phu-kien.html)
  const khungphongto = document.querySelector("[data-phongto]");
  const nutphongto = document.querySelectorAll("[data-anhphongto]");
  if (khungphongto && nutphongto.length > 0) {
    const anhpt = khungphongto.querySelector("img");
    const tieudept = khungphongto.querySelector("[data-tieude]");
    const motapt = khungphongto.querySelector("[data-mota]");
    const nutdong = khungphongto.querySelector("[data-dongphongto]");

    const dongphongto = () => {
      khungphongto.classList.remove("dangmo");
      khungphongto.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    };

    nutphongto.forEach((btn) => {
      btn.addEventListener("click", () => {
        anhpt.src = btn.getAttribute("data-anhphongto") || "";
        anhpt.alt = btn.getAttribute("data-tieudephongto") || "";
        tieudept.textContent = btn.getAttribute("data-tieudephongto") || "";
        motapt.textContent = btn.getAttribute("data-motaphongto") || "";
        khungphongto.classList.add("dangmo");
        khungphongto.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
      });
    });

    if (nutdong) nutdong.addEventListener("click", dongphongto);
    khungphongto.addEventListener("click", (e) => {
      if (e.target === khungphongto) dongphongto();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && khungphongto.classList.contains("dangmo")) {
        dongphongto();
      }
    });
  }

  // 5. Thong bao nho khi bam link nhom chua ghep bai
  const linknhom = document.querySelectorAll("[data-ghichunhom]");
  if (linknhom.length > 0) {
    const thongbaonho = document.createElement("div");
    thongbaonho.className = "thongbaonho";
    thongbaonho.setAttribute("role", "status");
    thongbaonho.setAttribute("aria-live", "polite");
    document.body.appendChild(thongbaonho);
    let bohen = null;

    linknhom.forEach((link) => {
      link.addEventListener("click", (e) => {
        const href = link.getAttribute("href") || "";
        if (href.startsWith("#")) {
          e.preventDefault();
          thongbaonho.textContent = link.getAttribute("data-ghichunhom") || "";
          thongbaonho.classList.add("hien");
          clearTimeout(bohen);
          bohen = setTimeout(() => thongbaonho.classList.remove("hien"), 4000);
        }
      });
    });
  }

  // 6. Ghi nhan yeu cau thue trang phuc (form-trang-phuc.html)
  const formthue = document.getElementById("formthue");
  if (formthue) {
    const ngaynhan = document.getElementById("ngaynhan");
    const ngaytra = document.getElementById("ngaytra");
    const thongbaothue = document.getElementById("thongbaothue");

    formthue.addEventListener("reset", () => {
      setTimeout(() => {
        thongbaothue.hidden = true;
      }, 0);
    });

    formthue.addEventListener("submit", (e) => {
      e.preventDefault();

      const sailich =
        ngaynhan.value &&
        ngaytra.value &&
        new Date(ngaytra.value) < new Date(ngaynhan.value);

      if (!formthue.checkValidity() || sailich) {
        thongbaothue.innerHTML =
          "<strong>Chưa gửi được yêu cầu.</strong> Vui lòng kiểm tra lại thông tin.";
        thongbaothue.hidden = false;
        thongbaothue.scrollIntoView({ behavior: "smooth", block: "nearest" });
        return;
      }

      thongbaothue.innerHTML =
        "<strong>Đã gửi yêu cầu.</strong> Yêu cầu đăng ký thuê trang phục của bạn đã được ghi nhận. Chúng tôi sẽ chuyển thông tin đến đơn vị cho thuê và liên hệ xác nhận với bạn trong thời gian sớm nhất.";
      thongbaothue.hidden = false;
      thongbaothue.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }
})();
