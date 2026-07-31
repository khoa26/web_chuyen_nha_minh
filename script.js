// Bước 1: Tìm và lấy thanh điều hướng (header) có class là 'navbar'
const navbar = document.querySelector('.navbar');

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

// 2. Lệnh mở Modal khi nhấn vào "Liên hệ"
if (lienHeBtn && modalOverlay) {
    lienHeBtn.addEventListener('click', function(event) {
        event.preventDefault(); // Ngăn chặn web tự động cuộn xuống dưới
        modalOverlay.classList.add('active'); // Bật hiệu ứng hiển thị
    });
}

// 3. Lệnh đóng Modal khi nhấn ra ngoài hộp trắng
if (modalOverlay) {
    modalOverlay.addEventListener('click', function(event) {
        // Nếu nơi chuột nhấn vào chính là lớp nền đen (.modal-overlay) thì mới đóng
        if (event.target === modalOverlay) {
            modalOverlay.classList.remove('active'); // Tắt hiệu ứng hiển thị
        }
    });
}