// Call the main media and define the screen limit.
export const media = window.matchMedia('(width < 650px)');
export let mediaIndex;

// Update the sidebar when the media changes.
media.addEventListener('change', () => udpateMediaIndex())

// Functions definition.

export function isMobile() {
    // Define the mobile screen format condition.
    return media.matches;
}

function udpateMediaIndex() {
    // Update the media index.
    // Wide screen: 0.
    // Mobile screen: 1.
    mediaIndex = isMobile() ? 1 : 0;
}

// Initialise.
udpateMediaIndex()
