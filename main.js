document.addEventListener('DOMContentLoaded', function () {
    // 1. Lấy các phần tử cần thiết
    const openBtn = document.getElementById('btn-open-menu');
    const closeBtn = document.getElementById('btn-close-menu');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    const navLinks = document.querySelectorAll('.nav-link');

    // 2. Hàm mở menu
    function openMenu() {
        sidebar.classList.add('active');
        overlay.classList.add('active');
    }

    // 3. Hàm đóng menu
    function closeMenu() {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
    }

    // 4. Gán sự kiện click
    openBtn.addEventListener('click', openMenu);
    closeBtn.addEventListener('click', closeMenu);
    overlay.addEventListener('click', closeMenu); // Bấm ra ngoài cũng đóng

    // Khi bấm vào link trong menu thì cũng tự đóng menu lại
    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });
});