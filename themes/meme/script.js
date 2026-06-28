document.addEventListener('DOMContentLoaded', function() {
            
    // ==========================================
    // 1. QUẢN LÝ ÂM THANH & PHÁO GIẤY
    // ==========================================
    const bgMusic = document.getElementById('bgMusic');
    const musicToggle = document.getElementById('musicToggle');
    const musicIcon = document.getElementById('musicIcon');
    const welcomeOverlay = document.getElementById('welcomeOverlay');
    const startBtn = document.getElementById('startBtn');
    let isPlaying = false;

    // Hàm bắn pháo giấy lung linh
    function shootConfetti() {
        if(typeof confetti !== 'undefined') {
            const duration = 3 * 1000;
            const end = Date.now() + duration;

            (function frame() {
                confetti({
                    particleCount: 6,
                    angle: 60,
                    spread: 60,
                    origin: { x: 0 },
                    colors: ['#ff007f', '#ffea00', '#ff69b4', '#ffffff']
                });
                confetti({
                    particleCount: 6,
                    angle: 120,
                    spread: 60,
                    origin: { x: 1 },
                    colors: ['#ff007f', '#ffea00', '#ff69b4', '#ffffff']
                });
                if (Date.now() < end) {
                    requestAnimationFrame(frame);
                }
            }());
        }
    }

    function playAudio() {
        isPlaying = true;
        musicIcon.classList.remove('fa-music');
        musicIcon.classList.add('fa-compact-disc', 'music-spin-slow');
    }

    function stopAudio() {
        isPlaying = false;
        musicIcon.classList.remove('fa-compact-disc', 'music-spin-slow');
        musicIcon.classList.add('fa-music');
    }

    // Bấm mở thiệp
    startBtn.addEventListener('click', function() {
        shootConfetti(); 
        bgMusic.play().then(() => {
            playAudio();
        }).catch(err => console.log("Autoplay bị chặn, cần tương tác: ", err));

        welcomeOverlay.style.opacity = "0";
        welcomeOverlay.style.transform = "scale(1.1) translateY(-50px)";
        setTimeout(() => {
            welcomeOverlay.style.display = "none";
        }, 700);
    });

    musicToggle.addEventListener('click', function() {
        if (isPlaying) { bgMusic.pause(); stopAudio(); } 
        else { bgMusic.play(); playAudio(); }
    });


    // ==========================================
    // 2. BỘ ĐẾM NGƯỢC CHUẨN XỊN
    // ==========================================
    const targetDate = new Date("July 05, 2026 10:00:00").getTime();
    
    const countdownInterval = setInterval(function() {
        const now = new Date().getTime();
        const timeLeft = targetDate - now;

        if (timeLeft <= 0) {
            clearInterval(countdownInterval);
            document.getElementById("countdown").innerHTML = "<h2 class='text-3xl md:text-5xl text-chuSaGenZ font-black blink-text col-span-4 py-8 drop-shadow-lg'>ĐÃ RA CHUỒNG GÀ THÀNH CÔNG! 🎉</h2>";
            return;
        }

        const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

        document.getElementById("days").innerText = days.toString().padStart(2, '0');
        document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
        document.getElementById("minutes").innerText = minutes.toString().padStart(2, '0');
        document.getElementById("seconds").innerText = seconds.toString().padStart(2, '0');
    }, 1000);


    // ==========================================
    // 3. LOGIC NÚT CHẠY TRỐN TỐI ƯU TOÀN DIỆN
    // ==========================================
    const btnNo = document.getElementById('btn-no');
    const btnYes = document.getElementById('btn-yes');
    const inputName = document.getElementById('inputName');

    function setupNoButton() {
        btnNo.style.position = 'absolute';
        btnNo.style.left = '65%'; 
        btnNo.style.top = '0';
        btnNo.style.transform = 'none';
        btnNo.style.transition = 'none';
    }
    setupNoButton();

    const runawayLogic = (e) => {
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        
        btnNo.style.position = 'fixed';
        btnNo.style.transition = 'all 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        
        const maxX = viewportWidth - btnNo.offsetWidth - 25;
        const maxY = viewportHeight - btnNo.offsetHeight - 25;

        const randomX = Math.max(25, Math.floor(Math.random() * maxX));
        const randomY = Math.max(25, Math.floor(Math.random() * maxY));

        btnNo.style.left = randomX + 'px';
        btnNo.style.top = randomY + 'px';
    };

    btnNo.addEventListener('mouseover', runawayLogic);
    btnNo.addEventListener('touchstart', function(e) {
        e.preventDefault(); 
        runawayLogic();
    }, {passive: false});


    // ==========================================
    // 4. CHỐT ĐƠN & BẮN DATA VỀ GOOGLE SHEETS
    // ==========================================
    btnYes.addEventListener('click', function(e) {
        e.preventDefault();
        
        if(!inputName.value.trim()) {
            alert("Ét o ét! Ní quên nhập tên kìa, định đi ăn cỗ ẩn danh hả má? 😤");
            inputName.focus();
            return;
        }

        const nameVal = inputName.value.trim();
        const relationVal = document.getElementById('selectRelation').value;
        const messageVal = document.getElementById('txtMessage').value.trim();
        
        // Đổi trạng thái nút để tránh hội bạn spam click
        const originalText = btnYes.innerHTML;
        btnYes.innerHTML = "Đang gửi tín hiệu... ⏳";
        btnYes.disabled = true;
        btnYes.style.opacity = "0.7";

        // Chuẩn bị dữ liệu đóng gói gửi đi
        const scriptURL = 'https://script.google.com/macros/s/AKfycby4j-IUE5iIaJwiII4N_rw1KnIQeZDHlcGdLwGpoBZ2HBv0b6VWjfSWndI9dqebiKDqKA/exec';
        const formData = new FormData();
        
        // Tên các trường (name, relation, message) sẽ được gửi lên Google Script
        formData.append('name', nameVal);
        formData.append('relation', relationVal);
        formData.append('message', messageVal);

        // Bắn API
        fetch(scriptURL, { method: 'POST', body: formData })
            .then(response => {
                // Thành công thì nhả nút ra
                btnYes.innerHTML = originalText;
                btnYes.disabled = false;
                btnYes.style.opacity = "1";
                
                // Múa pháo giấy và khịa nhẹ
                shootConfetti(); 
                setTimeout(() => {
                    alert(`Biết ngay là khum thoát được tui mà hả bà ní [${nameVal}]! 🔥\nHẹn gặp ở Hội trường Nguyễn Văn Đạo (UET) nha, nhớ mang theo phong bì dày dày chứ khum là tới công chiện với bảnh đó! Đỉnh nóc kịch trần bay phấp phớiii 🎉💅`);
                    document.getElementById("rsvpForm").reset();
                    setupNoButton(); // Reset lại vị trí nút "Khum rảnh"
                }, 400);
            })
            .catch(error => {
                console.error('Lỗi rồi ní ơi!', error.message);
                alert("Ét o ét, hệ thống đang bị quá tải vô tri! Ní thử lại sau nha 😭");
                btnYes.innerHTML = originalText;
                btnYes.disabled = false;
                btnYes.style.opacity = "1";
            });
    });
});document.addEventListener('DOMContentLoaded', function() {
            
    // ==========================================
    // 1. QUẢN LÝ ÂM THANH & PHÁO GIẤY
    // ==========================================
    const bgMusic = document.getElementById('bgMusic');
    const musicToggle = document.getElementById('musicToggle');
    const musicIcon = document.getElementById('musicIcon');
    const welcomeOverlay = document.getElementById('welcomeOverlay');
    const startBtn = document.getElementById('startBtn');
    let isPlaying = false;

    // Hàm bắn pháo giấy lung linh
    function shootConfetti() {
        if(typeof confetti !== 'undefined') {
            const duration = 3 * 1000;
            const end = Date.now() + duration;

            (function frame() {
                confetti({
                    particleCount: 6,
                    angle: 60,
                    spread: 60,
                    origin: { x: 0 },
                    colors: ['#ff007f', '#ffea00', '#ff69b4', '#ffffff']
                });
                confetti({
                    particleCount: 6,
                    angle: 120,
                    spread: 60,
                    origin: { x: 1 },
                    colors: ['#ff007f', '#ffea00', '#ff69b4', '#ffffff']
                });
                if (Date.now() < end) {
                    requestAnimationFrame(frame);
                }
            }());
        }
    }

    function playAudio() {
        isPlaying = true;
        musicIcon.classList.remove('fa-music');
        musicIcon.classList.add('fa-compact-disc', 'music-spin-slow');
    }

    function stopAudio() {
        isPlaying = false;
        musicIcon.classList.remove('fa-compact-disc', 'music-spin-slow');
        musicIcon.classList.add('fa-music');
    }

    // Bấm mở thiệp
    startBtn.addEventListener('click', function() {
        shootConfetti(); 
        bgMusic.play().then(() => {
            playAudio();
        }).catch(err => console.log("Autoplay bị chặn, cần tương tác: ", err));

        welcomeOverlay.style.opacity = "0";
        welcomeOverlay.style.transform = "scale(1.1) translateY(-50px)";
        setTimeout(() => {
            welcomeOverlay.style.display = "none";
        }, 700);
    });

    musicToggle.addEventListener('click', function() {
        if (isPlaying) { bgMusic.pause(); stopAudio(); } 
        else { bgMusic.play(); playAudio(); }
    });


    // ==========================================
    // 2. BỘ ĐẾM NGƯỢC CHUẨN XỊN
    // ==========================================
    const targetDate = new Date("July 05, 2026 10:00:00").getTime();
    
    const countdownInterval = setInterval(function() {
        const now = new Date().getTime();
        const timeLeft = targetDate - now;

        if (timeLeft <= 0) {
            clearInterval(countdownInterval);
            document.getElementById("countdown").innerHTML = "<h2 class='text-3xl md:text-5xl text-chuSaGenZ font-black blink-text col-span-4 py-8 drop-shadow-lg'>ĐÃ RA CHUỒNG GÀ THÀNH CÔNG! 🎉</h2>";
            return;
        }

        const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

        document.getElementById("days").innerText = days.toString().padStart(2, '0');
        document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
        document.getElementById("minutes").innerText = minutes.toString().padStart(2, '0');
        document.getElementById("seconds").innerText = seconds.toString().padStart(2, '0');
    }, 1000);


    // ==========================================
    // 3. LOGIC NÚT CHẠY TRỐN TỐI ƯU TOÀN DIỆN
    // ==========================================
    const btnNo = document.getElementById('btn-no');
    const btnYes = document.getElementById('btn-yes');
    const inputName = document.getElementById('inputName');

    function setupNoButton() {
        btnNo.style.position = 'absolute';
        btnNo.style.left = '65%'; 
        btnNo.style.top = '0';
        btnNo.style.transform = 'none';
        btnNo.style.transition = 'none';
    }
    setupNoButton();

    const runawayLogic = (e) => {
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        
        btnNo.style.position = 'fixed';
        btnNo.style.transition = 'all 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        
        const maxX = viewportWidth - btnNo.offsetWidth - 25;
        const maxY = viewportHeight - btnNo.offsetHeight - 25;

        const randomX = Math.max(25, Math.floor(Math.random() * maxX));
        const randomY = Math.max(25, Math.floor(Math.random() * maxY));

        btnNo.style.left = randomX + 'px';
        btnNo.style.top = randomY + 'px';
    };

    btnNo.addEventListener('mouseover', runawayLogic);
    btnNo.addEventListener('touchstart', function(e) {
        e.preventDefault(); 
        runawayLogic();
    }, {passive: false});


    // ==========================================
    // 4. CHỐT ĐƠN & BẮN DATA VỀ GOOGLE SHEETS
    // ==========================================
    btnYes.addEventListener('click', function(e) {
        e.preventDefault();
        
        if(!inputName.value.trim()) {
            alert("Ét o ét! Ní quên nhập tên kìa, định đi ăn cỗ ẩn danh hả má? 😤");
            inputName.focus();
            return;
        }

        const nameVal = inputName.value.trim();
        const relationVal = document.getElementById('selectRelation').value;
        const messageVal = document.getElementById('txtMessage').value.trim();
        
        // Đổi trạng thái nút để tránh hội bạn spam click
        const originalText = btnYes.innerHTML;
        btnYes.innerHTML = "Đang gửi tín hiệu... ⏳";
        btnYes.disabled = true;
        btnYes.style.opacity = "0.7";

        // Đồng bộ key dữ liệu giống hệt với script.js mà Google Script đang nhận
        const packageData = {
            hoTen: nameVal,
            moiQuanHe: relationVal,
            thamDu: "Chắc chắn đi (Bấm nút Yes)", // Gán mặc định vì logic bên bạn là bắt buộc bấm Yes
            loiChuc: messageVal
        };

        const scriptURL = 'https://script.google.com/macros/s/AKfycby4j-IUE5iIaJwiII4N_rw1KnIQeZDHlcGdLwGpoBZ2HBv0b6VWjfSWndI9dqebiKDqKA/exec';

        // Bắn API với cấu hình JSON và no-cors giống script.js
        fetch(scriptURL, { 
            method: 'POST', 
            mode: 'no-cors',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(packageData)
        })
        .then(() => {
            // Thành công thì nhả nút ra (dùng .then rỗng vì no-cors không trả về response đọc được)
            btnYes.innerHTML = originalText;
            btnYes.disabled = false;
            btnYes.style.opacity = "1";
            
            // Múa pháo giấy và khịa nhẹ
            shootConfetti(); 
            setTimeout(() => {
                alert(`Biết ngay là khum thoát được tui mà hả bà ní [${nameVal}]! 🔥\nHẹn gặp ở Hội trường Nguyễn Văn Đạo (UET) nha, nhớ mang theo phong bì dày dày chứ khum là tới công chiện với bảnh đó! Đỉnh nóc kịch trần bay phấp phớiii 🎉💅`);
                document.getElementById("rsvpForm").reset();
                setupNoButton(); // Reset lại vị trí nút "Khum rảnh"
            }, 400);
        })
        .catch(error => {
            console.error('Lỗi rồi ní ơi!', error.message);
            alert("Ét o ét, hệ thống đang bị quá tải vô tri! Ní thử lại sau nha 😭");
            btnYes.innerHTML = originalText;
            btnYes.disabled = false;
            btnYes.style.opacity = "1";
        });
    });
});