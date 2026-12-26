let animationFrameId = null;
let lastTime = 0;
let isRunning = false;

export function startGameLoop(update, render) {
    if (isRunning) {
        return;
    }

    isRunning = true;
    lastTime = performance.now();

    function frame(currentTime) {
        if (!isRunning) {
            return;
        }

        const deltaTime = Math.min(
            (currentTime - lastTime) / 1000,
            0.05
        );

        lastTime = currentTime;

        update(deltaTime);
        render();
        if (isRunning) {
            animationFrameId = requestAnimationFrame(frame);
        }
    }
    animationFrameId = requestAnimationFrame(frame);
}

export function stopGameLoop() {
    isRunning = false;

    if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
    }

    lastTime = 0;
}