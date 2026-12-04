const menuButton = document.querySelector(".mobile_nav_button");
const mobileNavigation = document.querySelector(".mobile_navigation");
const mobileNavigationLinks = document.querySelectorAll(".mobile_navigation a");

function openMenu() {
	mobileNavigation.classList.add("menu_open");
	menuButton.setAttribute("aria-expanded", "true");
	
	const firstNavigationLink =  mobileNavigation.querySelector("a");
	firstNavigationLink.focus();
}

function closeMenu() {
	mobileNavigation.classList.remove("menu_open");
	menuButton.setAttribute("aria-expanded", "false");
}


function toggleMenu() {
	const menuIsOpen = mobileNavigation.classList.contains("menu_open");
	if (menuIsOpen) {
		closeMenu();
	} else {
		openMenu();
	}
}


menuButton.addEventListener("click", toggleMenu);


document.addEventListener("keydown",
	function (event) {
		if (
			event.key === "Escape" && mobileNavigation.classList.contains("menu_open")) {
			closeMenu();
			menuButton.focus();
		}
	}
);


mobileNavigationLinks.forEach(
	function (link) {
		link.addEventListener("click", closeMenu);
	}
);
