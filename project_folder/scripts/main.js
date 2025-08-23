// Khởi tạo ứng dụng
document.addEventListener('DOMContentLoaded', function() {
    // Khởi tạo các component
    initSlider();
    initCart();
    
    // Dropdown menu functionality
    const dropdownContainers = document.querySelectorAll('.dropdown-container');
    
    dropdownContainers.forEach(container => {
        const toggle = container.querySelector('.dropdown-toggle');
        
        toggle.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Close other dropdowns
            dropdownContainers.forEach(otherContainer => {
                if (otherContainer !== container) {
                    otherContainer.classList.remove('active');
                }
            });
            
            // Toggle current dropdown
            container.classList.toggle('active');
        });
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.dropdown-container')) {
            dropdownContainers.forEach(container => {
                container.classList.remove('active');
            });
        }
    });
    
    // Mobile menu toggle for dropdowns
    if (window.innerWidth <= 768) {
        const navItems = document.querySelectorAll('.main-nav ul li');
        navItems.forEach(item => {
            item.addEventListener('click', function(e) {
                if (this.querySelector('.dropdown-menu')) {
                    e.preventDefault();
                    this.classList.toggle('active');
                }
            });
        });
    }
    
    // Wishlist functionality
    const wishlistButtons = document.querySelectorAll('.wishlist');
    
    wishlistButtons.forEach(button => {
        button.addEventListener('click', function() {
            this.classList.toggle('active');
            
            if (this.classList.contains('active')) {
                this.innerHTML = '<i class="fas fa-heart"></i>';
                this.style.backgroundColor = 'var(--primary-color)';
                this.style.color = 'white';
                showNotification('Đã thêm vào danh sách yêu thích');
            } else {
                this.innerHTML = '<i class="far fa-heart"></i>';
                this.style.backgroundColor = '#f5f5f5';
                this.style.color = '#333';
                showNotification('Đã xóa khỏi danh sách yêu thích');
            }
        });
    });
    
    // Notification function
    function showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        
        // Style the notification
        notification.style.position = 'fixed';
        notification.style.bottom = '20px';
        notification.style.right = '20px';
        notification.style.backgroundColor = 'var(--dark-color)';
        notification.style.color = 'white';
        notification.style.padding = '10px 20px';
        notification.style.borderRadius = '4px';
        notification.style.zIndex = '2000';
        notification.style.boxShadow = '0 3px 10px rgba(0, 0, 0, 0.2)';
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.3s';
        
        // Add to document
        document.body.appendChild(notification);
        
        // Show notification
        setTimeout(() => {
            notification.style.opacity = '1';
        }, 10);
        
        // Hide after 3 seconds
        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
});