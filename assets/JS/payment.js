document.getElementById("pay-btn").onclick = function (){
    if (window.grand <= 0){
        alert("Your cart is empty!");
        return;
    }
    var options = {
        key: "rzp_test_T98Hk65CP5zrfy",
        amount: window.grand * 100,
        currency: "INR",
        name: "ToyBazaar",
        description: "Purchase of Kids Toys",
        image: "images/logo.png",
        handler: function (response) {
            alert("Payment Successful!");
            localStorage.removeItem("cart");
            window.location.href = "success.html";
        },
        theme: {
            color: "rgb(46, 76, 131)"
        }
    };
    var rzp = new Razorpay(options);
    rzp.open();
};