/**
 * TRÌNH ĐIỀU KHIỂN THIỆP MỜI KIẾM LAI - NHO GIA (TỐI ƯU HÓA & MỞ RỘNG)
 */
document.addEventListener('DOMContentLoaded', function() {
    
    // ==========================================
    // 1. LOGIC ÂM THANH & SCREEN CHỜ KHAI PHONG
    // ==========================================
    const bgMusic = document.getElementById('bgMusic');
    const musicToggle = document.getElementById('musicToggle');
    const musicIcon = document.getElementById('musicIcon');
    const welcomeOverlay = document.getElementById('welcomeOverlay');
    const startBtn = document.getElementById('startBtn');
    let isPlaying = false;

    function activateMusic() {
        isPlaying = true;
        musicIcon.classList.remove('fa-music');
        musicIcon.classList.add('fa-compact-disc', 'music-spin-slow');
    }

    function deactivateMusic() {
        isPlaying = false;
        musicIcon.classList.remove('fa-compact-disc', 'music-spin-slow');
        musicIcon.classList.add('fa-music');
    }

    startBtn.addEventListener('click', function() {
        bgMusic.play().then(() => {
            activateMusic();
        }).catch(err => console.log("Hệ thống chặn tự phát nhạc: ", err));

        welcomeOverlay.style.transition = "opacity 1.2s cubic-bezier(0.25, 1, 0.5, 1), transform 1.2s cubic-bezier(0.25, 1, 0.5, 1)";
        welcomeOverlay.style.opacity = '0';
        welcomeOverlay.style.transform = 'scale(1.1) translateY(-20px)';
        
        setTimeout(() => { welcomeOverlay.style.display = 'none'; }, 1200);
        
        // Khởi động mưa hoa đào khi mở thư
        createPetals();
    });

    musicToggle.addEventListener('click', function() {
        if (isPlaying) { bgMusic.pause(); deactivateMusic(); } 
        else { bgMusic.play(); activateMusic(); }
    });

    // ==========================================
    // 2. HIỆU ỨNG MƯA HOA ĐÀO (PARTICLE SYSTEM)
    // ==========================================
    function createPetals() {
        const petalCount = 25; // Số lượng cánh hoa
        for (let i = 0; i < petalCount; i++) {
            let petal = document.createElement('div');
            petal.className = 'petal';
            
            // Randomize kích thước, vị trí và thời gian
            let size = Math.random() * 8 + 6; 
            petal.style.width = `${size}px`;
            petal.style.height = `${size * 1.2}px`;
            petal.style.left = `${Math.random() * 100}vw`;
            
            let fallDuration = Math.random() * 10 + 10; // Rơi trong 10-20s
            let swayDuration = Math.random() * 3 + 2;   // Lắc lư trong 2-5s
            let delay = Math.random() * 10;
            
            petal.style.animationDuration = `${fallDuration}s, ${swayDuration}s`;
            petal.style.animationDelay = `${delay}s, ${delay}s`;
            
            document.body.appendChild(petal);
        }
    }

    // ==========================================
    // 3. HIỆU ỨNG TILT 3D PARALLAX CHO CÁC THẺ (CARDS)
    // ==========================================
    const tiltCards = document.querySelectorAll('.card-soft, .bamboo-card');
    
    tiltCards.forEach(card => {
        card.classList.add('tilt-card');
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position within the element
            const y = e.clientY - rect.top;  // y position within the element
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Tính toán góc nghiêng (điều chỉnh mẫu số để tăng/giảm biên độ nghiêng)
            const rotateX = ((y - centerY) / centerY) * -5; // Max nghiêng 5 độ
            const rotateY = ((x - centerX) / centerX) * 5;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
            card.style.transition = 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)';
        });
        
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'transform 0.1s ease-out'; // Gỡ transition để hover mượt hơn
        });
    });

    // ==========================================
    // 4. MẠCH ĐẾM NGƯỢC THỜI GIAN
    // ==========================================
    const targetDate = new Date("July 5, 2026 10:00:00").getTime();
    const runCountdown = setInterval(function() {
        const timeLeft = targetDate - new Date().getTime();
        if (timeLeft < 0) {
            clearInterval(runCountdown);
            document.getElementById("countdown").innerHTML = 
                "<div class='font-thuPhap text-2xl font-bold text-chuSa animate-pulse'>Thời khắc đại điển đã điểm!</div>";
            return;
        }
        document.getElementById("days").innerText = Math.floor(timeLeft / (1000 * 60 * 60 * 24)).toString().padStart(2, '0');
        document.getElementById("hours").innerText = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)).toString().padStart(2, '0');
        document.getElementById("minutes").innerText = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60)).toString().padStart(2, '0');
        document.getElementById("seconds").innerText = Math.floor((timeLeft % (1000 * 60)) / 1000).toString().padStart(2, '0');
    }, 1000);

    // ==========================================
    // 5. HIỆU ỨNG HIỂN THỊ DẦN KHI CUỘN CÓ STAGGER (ĐỘ TRỄ)
    // ==========================================
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Nếu element có data-delay, áp dụng độ trễ
                const delay = entry.target.getAttribute('data-delay') || '0';
                entry.target.style.transitionDelay = `${delay}ms`;
                entry.target.classList.add('is-visible');
                // Tùy chọn ngừng theo dõi sau khi đã hiện: scrollObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: "0px 0px -50px 0px" });

    // Lắng nghe tất cả các class reveal
    document.querySelectorAll('.reveal-element, .reveal-left, .reveal-right, .reveal-scale').forEach((el, index) => {
        scrollObserver.observe(el);
    });

    // ==========================================
    // 6. PHI CÁP TRUYỀN TIN
    // ==========================================
    const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby4j-IUE5iIaJwiII4N_rw1KnIQeZDHlcGdLwGpoBZ2HBv0b6VWjfSWndI9dqebiKDqKA/exec';
    document.getElementById("rsvpForm").addEventListener("submit", function(e) {
        e.preventDefault();
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fa-solid fa-feather fa-spin mr-2"></i> Đang truyền thư đi...';
        submitBtn.disabled = true;

        const packageData = {
            hoTen: document.getElementById("inputName").value,
            moiQuanHe: document.getElementById("selectRelation").value,
            thamDu: document.querySelector('input[name="attendance"]:checked').value,
            loiChuc: document.getElementById("txtMessage").value
        };

        fetch(SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors', 
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(packageData)
        })
        .then(() => {
            submitBtn.innerHTML = '<i class="fa-solid fa-stamp mr-2"></i> Đã khắc tin thành công!';
            submitBtn.style.backgroundColor = '#2e7d32'; 
            submitBtn.style.color = '#ffffff';
            setTimeout(() => {
                this.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                submitBtn.style.backgroundColor = '';
                submitBtn.style.color = '';
            }, 3000);
        })
        .catch(err => {
            console.error("Lỗi đường cáp: ", err);
            submitBtn.innerHTML = '<i class="fa-solid fa-circle-exclamation mr-2"></i> Lỗi đường truyền!';
            submitBtn.disabled = false;
        });
    });
});