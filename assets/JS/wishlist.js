let wishButtons=document.querySelectorAll(".wishlist-btn");
wishButtons.forEach(button=>{
    button.addEventListener("click",function(){
        let product={
            name:this.dataset.name,
            price:this.dataset.price
        };
        let wishlist=JSON.parse(localStorage.getItem("wishlist")) || [];
        let exists=wishlist.find(item=>item.name === product.name);
        if(!exists){
            wishlist.push(product);
            localStorage.setItem("wishlist",
            JSON.stringify(wishlist));
            alert(product.name+" added to Wishlist ❤️");
        }
        else {
            alert("Already in Wishlist ❤️");
        }
    });
});