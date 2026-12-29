const swiper = new Swiper(".brands-swiper", {
	slidesPerView: "auto",
	spaceBetween: 16,
	pagination: {
		el: ".swiper-pagination",
		clickable: true,
	},
});
const brands = document.querySelector(".brands");
const button = document.querySelector(".more");
const text = button.querySelector("span");

function toggleBrands() {
	brands.classList.toggle("is-open");

	if (brands.classList.contains("is-open")) {
		text.textContent = "Скрыть";
	} else {
		text.textContent = "Показать все";
	}
}

button.addEventListener("click", toggleBrands);
