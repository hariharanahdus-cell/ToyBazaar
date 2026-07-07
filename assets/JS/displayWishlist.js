let wishlist =
JSON.parse(localStorage.getItem("wishlist")) || [];
let tbody =
document.getElementById("wishlistItems");
wishlist.forEach((item,index)=>{
tbody.innerHTML += `
<tr>
<td>${item.name}</td>
<td>₹${item.price}</td>
<td>
<button onclick="removeItem(${index})">
Remove
</button>
</td>
</tr>
`;
});
function removeItem(index){
wishlist.splice(index,1);
localStorage.setItem("wishlist",
JSON.stringify(wishlist));
location.reload();
}