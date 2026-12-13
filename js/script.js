const menuButton = document.querySelector(".mobile_nav_button");
const mobileNavigation = document.querySelector(".mobile_navigation");
const mobileNavigationLinks = document.querySelectorAll(".mobile_navigation a");
const mobileBackdrop = document.querySelector(".mobile_nav_backdrop");


const categoryButtons = document.querySelectorAll(".category_btn");
const menuContainer = document.querySelectorAll(".menu_container");










function openMenu() {
	mobileNavigation.classList.add("menu_open");
	menuButton.setAttribute("aria-expanded", "true");
	menuButton.classList.add("menu_open");
	mobileBackdrop.classList.add("menu_open");
	
	const firstNavigationLink =  mobileNavigation.querySelector("a");
	firstNavigationLink.focus();
}

function closeMenu() {
	mobileNavigation.classList.remove("menu_open");
	menuButton.setAttribute("aria-expanded", "false");
	menuButton.classList.remove("menu_open");
	mobileBackdrop.classList.remove("menu_open");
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
mobileBackdrop.addEventListener("click", closeMenu);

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










categoryButtons.forEach(button => {
	button.addEventListener("click", () => {
		
		const selectedMenu = button.dataset.menu;
		const selectedMenuElement = document.getElementById(selectedMenu)

		categoryButtons.forEach(btn => {
			btn.classList.remove("active");
		});

		menuContainer.forEach(menu => {
			menu.classList.remove("active");
		});

		button.classList.add("active");
		selectedMenuElement.classList.add("active");

		if (window.innerWidth <= 1022) {
			selectedMenuElement.scrollIntoView({
				behavior: "smooth",
				block: "start"
			});
	
		}
	});
});