const searchBox = document.getElementById("searchBox");
function searchProducts() {
    const value = searchBox.value.toLowerCase();
    const products = document.querySelectorAll(".products,.products-items");
    products.forEach(product => {
        const name = product.querySelector("p").textContent.toLowerCase();
        product.style.display = name.includes(value) ? "block" : "none";
    });
}
searchBox.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        searchProducts();
    }
});