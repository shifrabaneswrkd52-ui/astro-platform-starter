// Cart functionality
let cart = [];
let total = 0;

function initCart() {
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    const cartCount = document.querySelector('.cart-count');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const product = this.closest('.product');
            const title = product.querySelector('.product-title').textContent;
            const priceText = product.querySelector('.product-price').textContent;
            const price = parseInt(priceText.replace(/\D/g, ''));
            
            // Add to cart array
            cart.push({
                title: title,
                price: price
            });
            
            // Update cart count
            cartCount.textContent = cart.length;
            
            // Update cart UI
            updateCartUI();
            
            // Show notification
            alert(`Đã thêm "${title}" vào giỏ hàng!`);
        });
    });
    
    function updateCartUI() {
        // Clear current items
        cartItems.innerHTML = '';
        
        // Reset total
        total = 0;
        
        if (cart.length === 0) {
            cartItems.innerHTML = '<p>Giỏ hàng của bạn đang trống.</p>';
        } else {
            cart.forEach((item, index) => {
                total += item.price;
                
                const cartItem = document.createElement('div');
                cartItem.style.display = 'flex';
                cartItem.style.justifyContent = 'space-between';
                cartItem.style.marginBottom = '10px';
                cartItem.style.paddingBottom = '10px';
                cartItem.style.borderBottom = '1px solid #2a2a3e';
                
                cartItem.innerHTML = `
                    <div>${item.title}</div>
                    <div>${item.price.toLocaleString('vi-VN')}đ</div>
                `;
                
                cartItems.appendChild(cartItem);
            });
        }
        
        // Update total
        cartTotal.textContent = `${total.toLocaleString('vi-VN')}đ`;
    }
}