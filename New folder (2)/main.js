document.addEventListener('DOMContentLoaded', () => {
	const swiper = new Swiper('.mySwiper', {
		loop: true,
		autoplay: { delay: 2500, disableOnInteraction: false },
		pagination: { el: '.swiper-pagination', clickable: true },
		navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
		on: {
			slideChange: function () {
				console.log('Slide changed -> index:', this.realIndex);
			}
		}
	});

	// Log navigation clicks too
	document.querySelectorAll('.swiper-button-next, .swiper-button-prev').forEach(btn => {
		btn.addEventListener('click', () => console.log('Navigation button clicked'));
	});
});
