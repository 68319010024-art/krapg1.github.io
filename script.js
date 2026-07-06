// --- SELECT DOM ELEMENTS ---
const slides = document.querySelectorAll('.slide');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const slideNumber = document.getElementById('slide-number');
const dotsContainer = document.getElementById('dots-container');

let currentSlide = 0;

// 1. สร้างจุด Navigation Dots ตามจำนวนสไลด์จริง
slides.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(index));
    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

// 2. ฟังก์ชันอัปเดตสถานะปุ่ม, ตัวเลขหน้า และจุด Dot
function updateControls() {
    // ปิดการใช้งานปุ่มถ้าอยู่หน้าแรกสุดหรือหน้าสุดท้าย
    prevBtn.disabled = currentSlide === 0;
    nextBtn.disabled = currentSlide === slides.length - 1;
    
    // เปลี่ยนตัวเลขหน้าสไลด์ด้านบน
    slideNumber.textContent = `Slide ${currentSlide + 1} of ${slides.length}`;
    
    // สลับสถานะ class active ของจุด Dot
    dots.forEach((dot, index) => {
        if (index === currentSlide) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

// 3. ฟังก์ชันเปลี่ยนหน้าสไลด์ไปยัง index ที่ต้องการ
function goToSlide(index) {
    slides[currentSlide].classList.remove('active');
    currentSlide = index;
    slides[currentSlide].classList.add('active');
    updateControls();
}

// 4. อีเวนต์ปุ่มกด ถัดไป / ย้อนกลับ
nextBtn.addEventListener('click', () => {
    if (currentSlide < slides.length - 1) {
        goToSlide(currentSlide + 1);
    }
});

prevBtn.addEventListener('click', () => {
    if (currentSlide > 0) {
        goToSlide(currentSlide - 1);
    }
});

// 5. รองรับการควบคุมด้วยคีย์บอร์ด (ปุ่มลูกศร ซ้าย-ขวา)
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' && currentSlide < slides.length - 1) {
        goToSlide(currentSlide + 1);
    } else if (e.key === 'ArrowLeft' && currentSlide > 0) {
        goToSlide(currentSlide - 1);
    }
});