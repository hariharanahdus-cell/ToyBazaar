let cart = JSON.parse(localStorage.getItem("cart")) || [];
let tbody = document.getElementById("cartItems");
let grand = 0;
cart.forEach((item,index)=>{
    let total = item.price * item.quantity;
    grand += total;
    tbody.innerHTML += `
<tr>
<td>${item.name}</td>
<td>₹${item.price}</td>
<td>${item.quantity}</td>
<td>₹${total}</td>
<td>
<button onclick="removeItem(${index})">
Delete
</button>
</td>
</tr>
`;
});
document.getElementById("grandTotal").innerHTML ="Grand Total : ₹"+grand;
window.grand = grand;
function removeItem(index){
    cart.splice(index,1);
    localStorage.setItem("cart",JSON.stringify(cart));
    location.reload();
}