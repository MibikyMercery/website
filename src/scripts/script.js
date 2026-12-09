
// Import the necessary elements.
const overlay = document.getElementById('overlay')
const media = window.matchMedia('(width < 600px)')
const sidebar = document.getElementById('sidebar')
const sidebarButton = document.getElementById('sidebar-button')
const sidebarIcon = document.getElementById('sidebar-icon')

// Handle the sidebar opening/closing through the button.
sidebarButton.addEventListener('click', () => toggleSidebar());

// Update the sidebar when the media changes.
media.addEventListener('change', (e) => updateSidebar(e))

// Handle the sidebar closing through the overlay.
overlay.addEventListener('click', () => closeSidebar());

// Initialise.
updateSidebar(media)
updateAccessibility()


function closeSidebar() {
    // Close the sidebar and the sidebar button.
    sidebar.classList.remove('show')
    sidebarIcon.classList.remove('active')
    updateAccessibility()
}

function toggleSidebar() {
    // Toggle (open or close) the sidebar and the sidebar button.
    sidebar.classList.toggle('show')
    sidebarIcon.classList.toggle('active')
    updateAccessibility()
}

function updateAccessibility() {
    // Update the accessibility attributes.
    if (sidebar.classList.contains('show')) {
        sidebarButton.setAttribute('aria-expanded', 'true')
        sidebar.removeAttribute('inert')
    }
    else {
        sidebarButton.setAttribute('aria-expanded', 'false')
        sidebar.setAttribute('inert', '')
    }
}

function updateSidebar(e) {
    // Update the sidebar.
    const isMobile = e.matches
    if (!isMobile) {
        closeSidebar()
    }
}