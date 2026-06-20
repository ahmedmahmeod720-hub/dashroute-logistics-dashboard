document.addEventListener("DOMContentLoaded", () => {
    const menuLinks = document.querySelectorAll(".menu-link");

    menuLinks.forEach(link => {
        link.addEventListener("click", () => {
            // تحديث رابط القائمة النشط
            document.querySelector(".menu-link.active").classList.remove("active");
            link.classList.add("active");

            // تبديل الأقسام والصفحات المعروضة بسلاسة
            document.querySelector(".page-section.active-page").classList.remove("active-page");

            const pageTarget = link.getAttribute("data-page");
            document.getElementById(`page-${pageTarget}`).classList.add("active-page");
        });
    });
});