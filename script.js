(function () {
  "use strict";

  // 内嵌资源（用于 GitHub Pages，避免二进制文件）
  var embedded = window.__RESUME_ASSETS__ || {};
  if (embedded.photo) {
    var photo = document.getElementById("profilePhoto");
    if (photo) photo.src = embedded.photo;
  }
  if (embedded.resume) {
    ["resumeDownloadTop", "resumeDownloadContact"].forEach(function (id) {
      var link = document.getElementById(id);
      if (link) {
        link.href = embedded.resume;
        link.setAttribute("download", "李钰泉-律师助理-简历.pdf");
      }
    });
  }

  // 年份
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 滚动进度
  var progressBar = document.getElementById("progressBar");
  function updateProgress() {
    if (!progressBar) return;
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? window.scrollY / max : 0;
    progressBar.style.width = Math.min(100, Math.max(0, ratio * 100)) + "%";
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();

  // 板块切换
  var tabControls = document.querySelectorAll("[data-tab]");
  var panels = document.querySelectorAll(".tab-panel");
  var tabbar = document.querySelector(".tabbar");
  var nav = document.getElementById("nav");
  var menuToggle = document.getElementById("menuToggle");

  function closeMenu() {
    if (!nav || !menuToggle) return;
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "打开菜单");
  }

  function activateTab(name, scroll) {
    if (!name) return;
    panels.forEach(function (panel) {
      var on = panel.getAttribute("data-panel") === name;
      panel.hidden = !on;
      panel.classList.toggle("active", on);
    });
    tabControls.forEach(function (control) {
      var on = control.getAttribute("data-tab") === name;
      control.classList.toggle("active", on);
      if (control.classList.contains("tab")) control.setAttribute("aria-selected", on ? "true" : "false");
    });
    if (scroll && tabbar) tabbar.scrollIntoView({ behavior: "smooth", block: "start" });
    updateProgress();
  }

  tabControls.forEach(function (control) {
    control.addEventListener("click", function (event) {
      if (control.tagName === "A") event.preventDefault();
      var name = control.getAttribute("data-tab");
      activateTab(name, true);
      closeMenu();
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", "#panel-" + name);
      }
    });
  });

  // 根据 URL hash 初始化板块
  var hashName = (window.location.hash || "").replace("#panel-", "");
  if (hashName && document.querySelector('[data-panel="' + hashName + '"]')) {
    activateTab(hashName, false);
  }

  // 移动端菜单
  if (menuToggle && nav) {
    menuToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
      menuToggle.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
    });
  }

  // 复制联系方式
  var toast = document.getElementById("toast");
  var toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 2200);
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var input = document.createElement("textarea");
      input.value = text;
      input.setAttribute("readonly", "");
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.select();
      try {
        var ok = document.execCommand("copy");
        document.body.removeChild(input);
        ok ? resolve() : reject();
      } catch (err) {
        document.body.removeChild(input);
        reject(err);
      }
    });
  }
  document.querySelectorAll(".copy-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      copyText(btn.getAttribute("data-copy") || "").then(function () {
        showToast("已复制到剪贴板");
        var old = btn.textContent;
        btn.textContent = "已复制";
        setTimeout(function () { btn.textContent = old; }, 1800);
      }).catch(function () {
        showToast("复制失败，请手动选择文本");
      });
    });
  });

  // 打印
  var printBtn = document.getElementById("printBtn");
  if (printBtn) printBtn.addEventListener("click", function () { window.print(); });
})();
