// ฟังก์ชันสำหรับเล่นเพลง
const audio = document.getElementById('bgMusic');

function playMusic() {
    audio.play().then(() => {
        // เมื่อเพลงเริ่มเล่นแล้ว ให้ลบ Event Listener ออกเพื่อไม่ให้รันซ้ำ
        window.removeEventListener('click', playMusic);
        window.removeEventListener('mousemove', playMusic);
    }).catch((error) => {
        console.log("Autoplay was prevented. Waiting for interaction.");
    });
}

// รอให้มีการคลิก หรือ ขยับเมาส์ แล้วค่อยเล่นเพลง
window.addEventListener('click', playMusic);
window.addEventListener('mousemove', playMusic);

// --- ส่วนนี้คือโค้ดเดิมที่ทำให้ปุ่ม No วิ่งหนี (ใส่ต่อท้ายได้เลย) ---
function moveRandomEl(elm) {
    elm.style.position = "absolute";
    elm.style.top = Math.floor(Math.random() * 90 + 5) + "%";
    elm.style.left = Math.floor(Math.random() * 90 + 5) + "%";
}

const moveRandom = document.querySelector("#move-random");
if (moveRandom) {
    moveRandom.addEventListener("mouseenter", function(e) {
        moveRandomEl(e.target);
    });
}