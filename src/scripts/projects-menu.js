// Keyboard accessibility techniques based on:
// https://www.dfm2html.com/tutorials/accessible-drop-down-menus-in-2026-without-a-framework/
// The technique using popover was avoided as the exit animation is still not
// well supported accross browsers.

import { mediaIndex, isTactileScreen } from './media.js';

// Call the necessary elements.
const navigationButtons =
	[...document.getElementsByClassName('navigation-button')];
const projectsMenuButtons =
	[...document.getElementsByClassName('projects-menu-button')];
const projectsMenuContainers =
	[...document.getElementsByClassName('projects-menu-container')];
const projectsMenuIcons =
	[...document.getElementsByClassName('projects-menu-icon')];

// Deactivate the hover effect of navigation buttons when using a tactile
// screen.
if (isTactileScreen()) {
	navigationButtons.forEach(button => {
		button.classList.add('no-hover');
	})
}

// Handle the projects menu open/close through mouse click.
projectsMenuButtons.forEach(button => {
	button.addEventListener('click', () => {
		toggleProjectsMenu();
	});
})

// Handle the projects menu open/close through mouse hover (only for not tactile
// screen and wide screen configuration).
if (!isTactileScreen()) {
	projectsMenuButtons[0].addEventListener('mouseover', () => {
		showProjectsMenu();
	})
	projectsMenuButtons[0].addEventListener('mouseout', () => {
		hideProjectsMenu();
	})
	projectsMenuContainers[0].addEventListener('mouseover', () => {
		showProjectsMenu();
	})
	projectsMenuContainers[0].addEventListener('mouseout', () => {
		hideProjectsMenu();
	});
}

// Close the menu of a click is made out the projects button and menu.
projectsMenuButtons.forEach((_, index) => {
	document.body.addEventListener('click', (e) => {
		if (!projectsMenuContainers[index].contains(e.target)
			&& !projectsMenuButtons[index].contains(e.target)) {
			hideProjectsMenuIndex(index);
		};
	});
})

// Handle the projects menu opening through Enter.
projectsMenuButtons.forEach((button, index) => {
	button.addEventListener('keydown', (e) => {
		switch (e.key) {
			case 'Enter':
				e.preventDefault()
				showProjectsMenu()
				const firstChild =
					projectsMenuContainers[index]
					.querySelector('.sub-navigation-button')
				firstChild.focus()
				break;
		};
	});
})

// Handle navigation in the projects menu through ArrowDown, ArrowUp, Home, End,
// and Escape or Tab for closing.
projectsMenuContainers.forEach((container, mainindex) => {
	const items = container.querySelectorAll('.sub-navigation-button');
	items.forEach((item, index) => {
		const len = items.length;
		item.setAttribute('tabindex', '-1');
		item.addEventListener('keydown', (e) => {
			switch (e.key) {
				case 'ArrowDown':
					e.preventDefault()
					items[(index + 1) % len].focus()
					break;
				case 'ArrowUp':
					e.preventDefault()
					items[(index - 1 + len) % len].focus()
					break;
				case 'Home':
					e.preventDefault()
					items[0].focus()
					break;
				case 'End':
					e.preventDefault()
					items[len - 1].focus()
					break;
				case 'Escape':
				case 'Tab':
					e.preventDefault()
					projectsMenuButtons[mainindex].focus()
					hideProjectsMenu()
					break;
			};
		});
	});
})

// Functions definition.
// The class 'show' is not native! You must define a CSS property <element>.show
// that defines the behaviour, possibly with animations.

function hideProjectsMenu() {
	// Hide the projects menu.
	projectsMenuContainers[mediaIndex].classList.remove('show')
	projectsMenuIcons[mediaIndex].classList.remove('active')
	updateProjectsMenuAccessibility();
}

export function hideProjectsMenuIndex(index) {
	// Hide the projects menu.
	projectsMenuContainers[index].classList.remove('show')
	projectsMenuIcons[index].classList.remove('active')
	updateProjectsMenuAccessibility();
}

function showProjectsMenu() {
	// Show the projects menu.
	projectsMenuContainers[mediaIndex].classList.add('show')
	projectsMenuIcons[mediaIndex].classList.add('active')
	updateProjectsMenuAccessibility();
}

function toggleProjectsMenu() {
	// Toggle (show/hide) the projects menu.
	projectsMenuContainers[mediaIndex].classList.toggle('show')
	projectsMenuIcons[mediaIndex].classList.toggle('active')
	updateProjectsMenuAccessibility();
}

function updateProjectsMenuAccessibility() {
	// Update the accessibility attributes.
	const value =
		projectsMenuContainers[mediaIndex].classList.contains('show') ?
		'true' : 'false'
	projectsMenuButtons[mediaIndex].setAttribute('aria-expanded', value);
}
