// ===== ПЕРЕКЛЮЧЕНИЕ СЕКЦИЙ =====

function nextSection(sectionNumber) {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    document.getElementById('section' + sectionNumber).classList.add('active');
}


// ===== ПОКАЗ ФИНАЛЬНОГО ЭКРАНА =====

const yesBtn = document.getElementById("yesBtn");

yesBtn.addEventListener("click", () => {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById('section3').classList.add('active');
});


// ===== ОТКРЫТЬ ПРИГЛАШЕНИЕ =====

function openInvite() {
    document.getElementById('invite').classList.remove('hidden');
}



// ===== УБЕГАЮЩАЯ КНОПКА "НЕТ" =====

const noBtn = document.getElementById("noBtn");
const buttonsContainer = document.querySelector(".buttons");

noBtn.addEventListener("mouseover", () => {

    // Размер контейнера, в котором кнопка может двигаться
    const containerRect = buttonsContainer.getBoundingClientRect();

    // Ограничиваем радиус движения кнопки внутри контейнера
    const maxX = containerRect.width - noBtn.offsetWidth - 10; // 10px отступ
    const maxY = containerRect.height - noBtn.offsetHeight - 10;

    // Случайная позиция в пределах контейнера
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    // Плавное перемещение
    noBtn.style.position = "absolute";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
})