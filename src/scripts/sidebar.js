import { isLowWidthScreen, media } from './media.js';
import { hideProjectsMenuIndex } from './projects-menu.js'

// Call the necessary elements.
const overlay = document.getElementById('overlay');
const sidebar = document.getElementById('sidebar');
const sidebarButton = document.getElementById('sidebar-button');
const sidebarIcon = document.getElementById('sidebar-icon');
const headerBackground = document.querySelector('header > [id="background"]');

// Update the sidebar when the media changes.
media.addEventListener('change', () => updateSidebar())

// Handle the sidebar closing through the overlay.
overlay.addEventListener('click', () => closeSidebar())

// Handle the sidebar opening/closing through the button.
sidebarButton.addEventListener('click', () => toggleSidebar())

// Functions definition.

function closeSidebar() {
    // Close the sidebar and the sidebar button.
    headerBackground.classList.remove('switchOff')
    sidebar.classList.remove('show')
    sidebarIcon.classList.remove('active')
    updateAccessibility();
}

function toggleSidebar() {
    // Toggle (open or close) the sidebar and the sidebar button.
    headerBackground.classList.toggle('switchOff')
    sidebar.classList.toggle('show')
    sidebarIcon.classList.toggle('active')
    updateAccessibility();
}

function updateAccessibility() {
    // Update the accessibility attributes.
    if (sidebar.classList.contains('show')) {
        sidebarButton.setAttribute('aria-expanded', 'true')
        sidebar.removeAttribute('inert');
    }
    else {
        sidebarButton.setAttribute('aria-expanded', 'false')
        sidebar.setAttribute('inert', '');
    }
}

function updateSidebar() {
    // Update the sidebar.
    if (!isLowWidthScreen()) {
        hideProjectsMenuIndex(1);
        closeSidebar();
    };
}

// Initialise.
updateAccessibility()
updateSidebar()
