const cartButton = document.querySelector(".cart-button");
const cartPanel = document.querySelector(".cart-panel");
const cartClose = document.querySelector(".cart-close");
const cartItems = document.querySelector(".cart-items");
const cartEmpty = document.querySelector(".cart-empty");
const cartCount = document.querySelector(".cart-count");
const addToCartButtons = document.querySelectorAll(".add-to-cart");

const cart = [];

const renderCart = () => {
	cartItems.innerHTML = "";

	cart.forEach((item) => {
		const listItem = document.createElement("li");
		listItem.className = "cart-item";
		listItem.innerHTML = `
			<div>
				<strong>${item.name}</strong>
				<span>${item.role}</span>
			</div>`;
		cartItems.appendChild(listItem);
	});

	cartEmpty.hidden = cart.length > 0;
	cartCount.textContent = String(cart.length);
};

const toggleCart = (shouldOpen) => {
	const isHidden = cartPanel.hasAttribute("hidden");
	const willOpen = shouldOpen ?? isHidden;

	if (willOpen) {
		cartPanel.removeAttribute("hidden");
	} else {
		cartPanel.setAttribute("hidden", "");
	}
};

addToCartButtons.forEach((button) => {
	button.addEventListener("click", () => {
		const card = button.closest(".card");
		if (!card) {
			return;
		}

		const name = card.dataset.name || "Item";
		const role = card.dataset.role || "";

		cart.push({ name, role });
		renderCart();
		toggleCart(true);
	});
});

cartButton.addEventListener("click", () => {
	toggleCart();
});

cartClose.addEventListener("click", () => {
	toggleCart(false);
});

renderCart();
