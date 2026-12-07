let objArr = JSON.parse(localStorage.getItem("productDetail")) || [];

let productCard = document.getElementById('product-card');
let str = "";
objArr.forEach((product) => {
    str += `<div class="card" style="width: 18rem;">
                                <span class="badge text-bg-primary">COSMETICS</span>
                                <div class="ratio ratio-1x1 overflow-hidden">
                                    <img src="./images/lipstic.webp" class="card-img-top" alt="...">
                                </div>
                                <div class="card-body">
                                    <h5 class="card-title">Stay All Day Lipstick</h5>
                                    <h4>₹349</h4>
                                    <p >MRP inclusive of all taxes</p>
                                    <p class="card-text pro-desc">Matte Lipstick provides long-lasting color that resists fading and transferring. Enjoy bold. Ideal for all-day wear.</p>
                                    <a href="#" class="btn btn-primary">ADD TO CART</a>
                                </div>
                            </div>`


                            productCard.innerHTML = str;                  
}

);




