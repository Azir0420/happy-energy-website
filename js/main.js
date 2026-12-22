/**
 * 喜哉い能量｜網站互動初始化
 * A05：集中管理 WOW.js 初始化，尊重使用者的減少動態效果偏好。
 * A08：補上行動版導覽收合與聯絡表單未設定寄送服務時的防呆提示。
 */
(function () {
    'use strict';

    function initSiteAnimations() {
        var animatedElements = document.querySelectorAll('.wow');
        var prefersReducedMotion = window.matchMedia &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        // 使用者偏好減少動態效果時，直接顯示內容，不啟動捲動動畫。
        if (prefersReducedMotion) {
            animatedElements.forEach(function (element) {
                element.style.visibility = 'visible';
                element.classList.remove('wow');
            });
            return;
        }

        // 防止 WOW.js 未載入時造成整頁內容維持隱藏。
        if (typeof window.WOW !== 'function') {
            animatedElements.forEach(function (element) {
                element.style.visibility = 'visible';
            });
            console.warn('WOW.js 尚未載入，已顯示所有動畫內容。');
            return;
        }

        new window.WOW({
            boxClass: 'wow',
            animateClass: 'animate__animated',
            offset: 80,
            mobile: true,
            live: true,
            resetAnimation: true
        }).init();
    }

    /**
     * A08：在手機版導覽選單點選錨點後收合選單。
     * Bootstrap bundle 由 index.html 載入；若元件不存在則安靜略過。
     */
    function initMobileNavigation() {
        var navbarMenu = document.getElementById('navbarMenu');
        if (!navbarMenu || !window.bootstrap || !window.bootstrap.Collapse) {
            return;
        }

        navbarMenu.querySelectorAll('a[href^="#"]').forEach(function (link) {
            link.addEventListener('click', function () {
                if (window.matchMedia && window.matchMedia('(min-width: 992px)').matches) {
                    return;
                }

                var collapse = window.bootstrap.Collapse.getOrCreateInstance(navbarMenu, {
                    toggle: false
                });
                collapse.hide();
            });
        });
    }

    /**
     * A08：目前表單尚未連接寄送服務。
     * 阻止瀏覽器以預設 GET 方式重新載入頁面，並清楚告知訪客訊息尚未寄出。
     * 待設定 Formspree / EmailJS / 後端 API 後，再替換此防呆處理。
     */
    function initContactFormGuard() {
        var form = document.getElementById('contactForm');
        if (!form) {
            return;
        }

        form.addEventListener('submit', function (event) {
            // 目前沒有 action 或已設定的寄送端點，不可假裝送出成功。
            if (!form.hasAttribute('action') || !form.getAttribute('action').trim()) {
                event.preventDefault();

                var status = form.querySelector('[data-contact-status]');
                if (!status) {
                    status = document.createElement('p');
                    status.setAttribute('data-contact-status', '');
                    status.setAttribute('role', 'status');
                    status.setAttribute('aria-live', 'polite');
                    status.className = 'small mt-3 mb-0';
                    form.appendChild(status);
                }

                status.textContent = '目前尚未設定 Email 收件服務，訊息尚未寄出。請改用頁面提供的聯絡方式，或稍後再試。';
                status.style.color = '#A88724';
            }
        });
    }

    function initSiteInteractions() {
        initMobileNavigation();
        initContactFormGuard();
    }

    function initSite() {
        initSiteAnimations();
        initSiteInteractions();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initSite, { once: true });
    } else {
        initSite();
    }
}());
