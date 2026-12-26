import { isKeyPressed } from "./inputManager.js";

export function createPlayer() {
    return {
        x: 100,
        y: 100,
        width: 32,
        height: 48,
        speed: 200,
        velocityX: 0,
        velocityY: 0
    };
}

export function updatePlayer(player, deltaTime, worldWidth, worldHeight) {
    player.velocityX = 0;
    player.velocityY = 0;

    if (isKeyPressed("KeyA")) {
        player.velocityX -= player.speed;
    }

    if (isKeyPressed("KeyD")) {
        player.velocityX += player.speed;
    }

    if (isKeyPressed("KeyW")) {
        player.velocityY -= player.speed;
    }

    if (isKeyPressed("KeyS")) {
        player.velocityY += player.speed;
    }

    if (player.velocityX !== 0 && player.velocityY !== 0) {
        player.velocityX /= Math.SQRT2;
        player.velocityY /= Math.SQRT2;
    }

    player.x += player.velocityX * deltaTime;
    player.y += player.velocityY * deltaTime;

    player.x = Math.max(
        0,
        Math.min(player.x, worldWidth - player.width)
    );

    player.y = Math.max(
        0,
        Math.min(player.y, worldHeight - player.height)
    );
}