// Bước 1: Tìm và lấy thanh điều hướng (header) có class là 'navbar'
const navbar = document.querySelector('.navbar');
const logo = document.querySelector('.logo');
const hero = document.querySelector('.hero-section');

function returnHome() {
    document.querySelector('#trang-chu').scrollIntoView({ behavior: 'smooth' });
    hero.classList.remove('memory-return');
    requestAnimationFrame(() => hero.classList.add('memory-return'));
}

if (logo && hero) {
    logo.addEventListener('click', returnHome);
    logo.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            returnHome();
        }
    });
}

// Bước 2: Lắng nghe sự kiện "cuộn chuột" (scroll) trên cửa sổ trình duyệt
window.addEventListener('scroll', () => {
    
    // Nếu vị trí cuộn từ trên cùng xuống vượt quá 50 pixel
    if (window.scrollY > 50) {
        // Thêm class 'scrolled' vào navbar
        navbar.classList.add('scrolled');
    } else {
        // Nếu cuộn ngược lên lại sát trên cùng, thì xóa class 'scrolled' đi
        navbar.classList.remove('scrolled');
    }
    
});

/* =========================================
   XỬ LÝ BẬT/TẮT POPUP LIÊN HỆ
   ========================================= */
// 1. Tìm nút Liên hệ trên thanh điều hướng và cái khung Modal
const lienHeBtn = document.querySelector('a[href="#lien-he"]');
const modalOverlay = document.getElementById('lien-he-modal');
const modalContent = modalOverlay?.querySelector('.modal-content');
let lastFocusedElement;

function closeContactModal() {
    if (!modalOverlay?.classList.contains('active')) return;
    modalOverlay.classList.remove('active');
    lastFocusedElement?.focus();
}

// 2. Lệnh mở Modal khi nhấn vào "Liên hệ"
if (lienHeBtn && modalOverlay) {
    lienHeBtn.addEventListener('click', function(event) {
        event.preventDefault(); // Ngăn chặn web tự động cuộn xuống dưới
        lastFocusedElement = document.activeElement;
        modalOverlay.classList.add('active'); // Bật hiệu ứng hiển thị
        modalContent?.focus();
    });
}

// 3. Lệnh đóng Modal khi nhấn ra ngoài hộp trắng
if (modalOverlay) {
    modalOverlay.addEventListener('click', function(event) {
        // Nếu nơi chuột nhấn vào chính là lớp nền đen (.modal-overlay) thì mới đóng
        if (event.target === modalOverlay) {
            closeContactModal(); // Tắt hiệu ứng hiển thị
        }
    });
}

document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeContactModal();
});

const scrapbookCards = document.querySelectorAll('.cf-card');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

if (finePointer.matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    scrapbookCards.forEach(card => {
        card.addEventListener('pointermove', event => {
            if (event.pointerType !== 'mouse') return;
            const bounds = card.getBoundingClientRect();
            const rotateY = ((event.clientX - bounds.left) / bounds.width - 0.5) * 8;
            const rotateX = ((event.clientY - bounds.top) / bounds.height - 0.5) * -8;
            const lightX = ((event.clientX - bounds.left) / bounds.width) * 100;
            const lightY = ((event.clientY - bounds.top) / bounds.height) * 100;
            card.style.setProperty('--card-rotate-x', `${rotateX.toFixed(2)}deg`);
            card.style.setProperty('--card-rotate-y', `${rotateY.toFixed(2)}deg`);
            card.style.setProperty('--card-light-x', `${lightX.toFixed(1)}%`);
            card.style.setProperty('--card-light-y', `${lightY.toFixed(1)}%`);
        });
        card.addEventListener('pointerleave', () => {
            card.style.removeProperty('--card-rotate-x');
            card.style.removeProperty('--card-rotate-y');
            card.style.removeProperty('--card-light-x');
            card.style.removeProperty('--card-light-y');
        });
    });
}