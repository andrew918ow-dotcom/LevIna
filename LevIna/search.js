const searchInput = document.getElementById("searchInput");
const products = document.querySelectorAll(".product-card");

searchInput.addEventListener("keyup", function () {

    const value = this.value.toLowerCase().trim();

    products.forEach(product => {

        const title = product.querySelector("h3").textContent.toLowerCase();
        const text = product.querySelector("p").textContent.toLowerCase();

        if (title.includes(value) || text.includes(value)) {

            product.style.display = "block";

        } else {

            product.style.display = "none";

        }

    });

});