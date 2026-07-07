let buttons = document.querySelectorAll(".b1");
buttons.forEach(button => {
    button.addEventListener("click", function(){
        let product = {
            name: this.dataset.name,
            price: Number(this.dataset.price),
            quantity:1
        };
        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        let existing = cart.find(item => item.name === product.name);
        if(existing){
            existing.quantity++;
        }else{
            cart.push(product);
        }
        localStorage.setItem("cart", JSON.stringify(cart));
        alert(product.name + " added to cart.");
    });
});