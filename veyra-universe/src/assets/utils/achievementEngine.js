const ACHIEVEMENT_STORAGE_KEY = "veyra-achievements";

export const ACHIEVEMENTS = Object.freeze({
    LOST_FRAGMENTS_COMPLETED: "lost-fragments-completed",
});

export function getAchievements() {
    try {
        const storedAchievements = localStorage.getItem(
            ACHIEVEMENT_STORAGE_KEY
        );

        if (!storedAchievements) return [];
        
        const achievements = JSON.parse(storedAchievements);

        return Array.isArray(achievements) ? achievements : [];
    } catch (error) {
        console.warn("Failed to retrieve achievements:", error);
        return [];
    }
}

export function hasAchievement(achievementId) {
    return getAchievements().includes(achievementId);
}

export function unlockAchievement(achievementId) {
    if (!Object.values(ACHIEVEMENTS).includes(achievementId)) {
        return false;
    }

    const achievements = getAchievements();

    if (achievements.includes(achievementId)) {
        return true;
    }

    try {
        achievements.push(achievementId);

        localStorage.setItem(
            ACHIEVEMENT_STORAGE_KEY,
            JSON.stringify(achievements)
        );

        return true;
    } catch (error) {
        console.warn("Failed to unlock achievement:", error);
        return false;
    }
}