const player = document.getElementById("dino"); // Укажешь свой id

const jumpHeight = 100; // Высота прыжка (px)
const jumpDuration = 500; // Длительность прыжка (мс)

let isJumping = false;

// Настраиваем плавность
player.style.transition = `transform ${jumpDuration / 2}ms ease-out`;

document.addEventListener("keydown", (e) => {
    if (e.code !== "ArrowUp" || isJumping) return;

    isJumping = true;

    // Прыжок вверх
    player.style.transform = `translateY(-${jumpHeight}px)`;

    // Возвращение вниз
    setTimeout(() => {
        player.style.transition = `transform ${jumpDuration / 2}ms ease-in`;
        player.style.transform = "translateY(0)";

        setTimeout(() => {
            player.style.transition = `transform ${jumpDuration / 2}ms ease-out`;
            isJumping = false;
        }, jumpDuration / 2);

    }, jumpDuration / 2);
});