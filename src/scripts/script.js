
// Import the necessary elements.
const button = document.querySelector('button.menu-button')
const icon = document.querySelector('svg.menu-icon')
const overlay = document.querySelector('div.overlay')
const media = window.matchMedia("(width < 600px)")
const sidebar = document.getElementById("sidebar")

// Handle the sidebar opening/closing through the button.
button?.addEventListener('click', () => {
    toggleSidebar()
});

// Update the sidebar when the media changes.
media.addEventListener('change', (e) => updateSidebar(e))

// Handle the sidebar closing through the overlay.
overlay?.addEventListener('click', () => {
    closeSidebar()
});

// Initial updates.
updateSidebar(media)
updateAccessibility()


function closeSidebar() {
    // Close the sidebar and the menu button.
    icon?.classList.remove('active')
    sidebar?.classList.remove('show')
    updateAccessibility()
}

function toggleSidebar() {
    // Toggle (open or close) the sidebar and the menu button.
    icon?.classList.toggle('active')
    sidebar?.classList.toggle('show')
    updateAccessibility()
}

function updateAccessibility() {
    // Update the accessibility attributes.
    if (sidebar.classList.contains('show')) {
        button?.setAttribute('aria-expanded', 'true')
        sidebar?.removeAttribute('inert')
    }
    else {
        button?.setAttribute('aria-expanded', 'false')
        sidebar?.setAttribute('inert', '')
    }
    console.log(button.attributes)
}

function updateSidebar(e) {
    // Update the sidebar.
    const isMobile = e.matches
    if (!isMobile) {
        closeSidebar()
    }
}