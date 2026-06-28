// ==========================================
// 1. LOGIC NHẠC NỀN & MÀN HÌNH CHỜ (WELCOME OVERLAY)
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    const bgMusic = document.getElementById('bgMusic');
    const musicToggle = document.getElementById('musicToggle');
    const musicIcon = document.getElementById('musicIcon');
    const welcomeOverlay = document.getElementById('welcomeOverlay');
    const startBtn = document.getElementById('startBtn');
    
    let isPlaying = false;

    function setPlayingState() {
        isPlaying = true;
        musicIcon.classList.remove('fa-music');
        musicIcon.classList.add('fa-compact-disc', 'music-spin');
        musicToggle.classList.add('music-playing');
        musicToggle.style.borderColor = 'rgba(212, 175, 55, 0.8)';
    }

    function setPausedState() {
        isPlaying = false;
        musicIcon.classList.remove('fa-compact-disc', 'music-spin');
        musicIcon.classList.add('fa-music');
        musicToggle.classList.remove('music-playing');
        musicToggle.style.borderColor = 'rgba(212, 175, 55, 0.5)';
    }

    // Khi click Mở Thiệp
    startBtn.addEventListener('click', function() {
        // Bật nhạc
        bgMusic.play().then(() => {
            setPlayingState();
        }).catch(err => console.log("Trình duyệt chặn autoplay:", err));

        // Mờ dần màn hình chờ
        welcomeOverlay.style.opacity = '0';
        welcomeOverlay.style.transform = 'scale(1.1)'; // Hiệu ứng phóng to nhẹ khi biến mất
        
        // Hiện nút nhạc lướt từ dưới lên
        setTimeout(() => {
            musicToggle.style.opacity = '1';
            musicToggle.style.transform = 'translateY(0)';
        }, 500);

        // Xóa hẳn màn hình chờ
        setTimeout(() => {
            welcomeOverlay.style.display = 'none';
        }, 1000);
    });

    // Nút bật/tắt nhạc
    musicToggle.addEventListener('click', function() {
        if (isPlaying) {
            bgMusic.pause();
            setPausedState();
        } else {
            bgMusic.play();
            setPlayingState();
        }
    });
});


// ==========================================
// 2. TÍCH HỢP GOOGLE APPS SCRIPT FORM
// ==========================================
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby4j-IUE5iIaJwiII4N_rw1KnIQeZDHlcGdLwGpoBZ2HBv0b6VWjfSWndI9dqebiKDqKA/exec';


// ==========================================
// 3. ĐỒNG HỒ ĐẾM NGƯỢC
// ==========================================
const countDownDate = new Date("July 5, 2026 10:00:00").getTime();
const countdownFunction = setInterval(function() {
    const now = new Date().getTime();
    const distance = countDownDate - now;

    if (distance < 0) {
        clearInterval(countdownFunction);
        document.getElementById("countdown").innerHTML = "<div class='text-3xl font-bold text-uetGold animate-pulse drop-shadow-md'>Buổi lễ đang hoặc đã diễn ra!</div>";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerHTML = days < 10 ? "0" + days : days;
    document.getElementById("hours").innerHTML = hours < 10 ? "0" + hours : hours;
    document.getElementById("minutes").innerHTML = minutes < 10 ? "0" + minutes : minutes;
    document.getElementById("seconds").innerHTML = seconds < 10 ? "0" + seconds : seconds;
}, 1000);


// ==========================================
// 4. HIỆU ỨNG FADE-IN KHI CUỘN TRANG (MƯỢT MÀ)
// ==========================================
document.addEventListener("DOMContentLoaded", function() {
    const observerOptions = { 
        root: null, 
        rootMargin: '0px 0px -10% 0px',
        threshold: 0.1 
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('is-visible');
                }, index * 100); // Tăng nhẹ thời gian delay để tạo hiệu ứng bậc thang rõ hơn
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in-section').forEach(el => observer.observe(el));
});


// ==========================================
// 5. XỬ LÝ SUBMIT FORM
// ==========================================
document.getElementById("rsvpForm").addEventListener("submit", function(e) {
    e.preventDefault();
    
    const btn = this.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin mr-2"></i> Đang gửi xác nhận...';
    btn.disabled = true;
    btn.classList.add('opacity-80', 'cursor-not-allowed');

    const formData = {
        hoTen: document.getElementById("inputName").value,
        moiQuanHe: document.getElementById("selectRelation").value,
        thamDu: document.querySelector('input[name="attendance"]:checked').value,
        loiChuc: document.getElementById("txtMessage").value
    };

    fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', 
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
    })
    .then(() => {
        btn.innerHTML = '<i class="fa-solid fa-check mr-2"></i> Đã gửi thành công!';
        btn.classList.remove('bg-uetBlue', 'hover:bg-uetDark');
        btn.classList.add('bg-green-600', 'text-white');
        
        setTimeout(() => {
            this.reset();
            btn.innerHTML = originalText;
            btn.disabled = false;
            btn.classList.remove('opacity-80', 'cursor-not-allowed', 'bg-green-600');
            btn.classList.add('bg-uetBlue', 'hover:bg-uetDark');
        }, 3000);
    })
    .catch(error => {
        console.error('Lỗi kết nối:', error);
        btn.innerHTML = '<i class="fa-solid fa-triangle-exclamation mr-2"></i> Lỗi! Vui lòng thử lại';
        btn.classList.remove('bg-uetBlue');
        btn.classList.add('bg-red-600');
        btn.disabled = false;
    });
});