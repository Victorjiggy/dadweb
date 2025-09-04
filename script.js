        const cartModal = document.getElementById("cartModal");
  const cartIcons = document.querySelectorAll(".cart-icon");
  const closeCartBtn = document.getElementById("closeCartBtn");
  const cartItemsContainer = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const cartTotal = document.getElementById("cartTotal");
  const emptyCartMsg = document.getElementById("emptyCart");

  let cart = [];

  // Open & close modal
  function openCart() {
    cartModal.classList.remove("hidden");
    cartModal.classList.add("flex");
  }
  function closeCart() {
    cartModal.classList.add("hidden");
    cartModal.classList.remove("flex");
  }

  cartIcons.forEach(icon => {
    icon.addEventListener("click", (e) => {
      e.preventDefault();
      openCart();
    });
  });
  closeCartBtn.addEventListener("click", closeCart);
  cartModal.addEventListener("click", (e) => {
    if (e.target === cartModal) closeCart();
  });

  // Add to cart
  document.querySelectorAll(".add-to-cart").forEach(btn => {
    btn.addEventListener("click", () => {
      const name = btn.getAttribute("data-name");
      const price = parseInt(btn.getAttribute("data-price"));
      const img = btn.getAttribute("data-img");

      const existing = cart.find(item => item.name === name);
      if (existing) {
        existing.qty++;
      } else {
        cart.push({ name, price, img, qty: 1 });
      }
      updateCart();
    });
  });

  // Update cart UI
  function updateCart() {
    cartItemsContainer.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
      emptyCartMsg.style.display = "block";
    } else {
      emptyCartMsg.style.display = "none";
    }

    cart.forEach((item, index) => {
      total += item.price * item.qty;

      const div = document.createElement("div");
      div.className = "flex items-center justify-between border-b pb-3";

      div.innerHTML = `
        <div class="flex items-center space-x-4">
          <img src="${item.img}" class="w-16 h-16 rounded object-cover">
          <div>
            <h3 class="font-semibold">${item.name}</h3>
            <p class="text-sm text-gray-600">₦${item.price.toLocaleString()}</p>
          </div>
        </div>
        <div class="flex items-center space-x-3">
          <button class="decrease px-2 py-1 border rounded hover:bg-gray-200" data-index="${index}">-</button>
          <span>${item.qty}</span>
          <button class="increase px-2 py-1 border rounded hover:bg-gray-200" data-index="${index}">+</button>
          <button class="remove text-red-500" data-index="${index}">&times;</button>
        </div>
      `;
      cartItemsContainer.appendChild(div);
    });

    cartCount.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
    cartTotal.textContent = `Total: ₦${total.toLocaleString()}`;

    // Quantity controls
    document.querySelectorAll(".increase").forEach(btn => {
      btn.addEventListener("click", () => {
        cart[btn.dataset.index].qty++;
        updateCart();
      });
    });
    document.querySelectorAll(".decrease").forEach(btn => {
      btn.addEventListener("click", () => {
        if (cart[btn.dataset.index].qty > 1) {
          cart[btn.dataset.index].qty--;
        } else {
          cart.splice(btn.dataset.index, 1);
        }
        updateCart();
      });
    });
    document.querySelectorAll(".remove").forEach(btn => {
      btn.addEventListener("click", () => {
        cart.splice(btn.dataset.index, 1);
        updateCart();
      });
    });
  }  
         
         // Mobile Menu Toggle
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const mainNav = document.getElementById('mainNav');
        
        mobileMenuBtn.addEventListener('click', () => {
            mainNav.classList.toggle('active');
        });
        
      
        // Dropdown Menu
        const dropdownToggles = document.querySelectorAll('.main-nav > ul > li');
        
        dropdownToggles.forEach(toggle => {
            toggle.addEventListener('mouseenter', () => {
                const dropdown = toggle.querySelector('.dropdown-menu');
                if (dropdown) {
                    dropdown.style.display = 'block';
                }
            });
            
            toggle.addEventListener('mouseleave', () => {
                const dropdown = toggle.querySelector('.dropdown-menu');
                if (dropdown) {
                    dropdown.style.display = 'none';
                }
            });
        });

        // Add to Cart Button
        const addToCartButtons = document.querySelectorAll('.add-to-cart');
        
        addToCartButtons.forEach(button => {
            button.addEventListener('click', () => {
                alert('Product added to cart!');
            });
        });
        
        // Wishlist Button
        const wishlistButtons = document.querySelectorAll('.wishlist-btn');
        
        wishlistButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.target.classList.toggle('fas');
                e.target.classList.toggle('far');
                if (e.target.classList.contains('fas')) {
                    alert('Product added to wishlist!');
                }
            });
        });
        
        // Newsletter Form
        const newsletterForm = document.querySelector('.newsletter-form');
        
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = newsletterForm.querySelector('input').value;
            if (email) {
                alert(`Thank you for subscribing with ${email}!`);
                newsletterForm.querySelector('input').value = '';
            }
        });

        // Animate cards when they come into view
const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, { threshold: 0.2 });

cards.forEach(card => observer.observe(card));


/*card mordal*/
// Gallery
function changeMainImage(element) {
  const mainImage = document.getElementById("main-image");
  mainImage.src = element.src;

  document.querySelectorAll(".thumbnails img").forEach(img => img.classList.remove("active"));
  element.classList.add("active");
}

// Quantity
function increaseQuantity() {
  let q = document.getElementById("quantity");
  q.value = parseInt(q.value) + 1;
}
function decreaseQuantity() {
  let q = document.getElementById("quantity");
  if (parseInt(q.value) > 1) q.value = parseInt(q.value) - 1;
}

// Tabs
document.getElementById("description-tab").addEventListener("click", () => switchTab("description"));
document.getElementById("specs-tab").addEventListener("click", () => switchTab("specs"));
document.getElementById("reviews-tab").addEventListener("click", () => switchTab("reviews"));

function switchTab(tab) {
  document.querySelectorAll(".tabs button").forEach(btn => btn.classList.remove("active"));
  document.querySelectorAll(".tab-content div").forEach(content => content.classList.add("hidden"));

  document.getElementById(tab + "-tab").classList.add("active");
  document.getElementById(tab + "-content").classList.remove("hidden");
}


// Change gallery image
function changeMainImage(element) {
  const mainImage = document.getElementById("main-image");
  mainImage.src = element.src;
}

// Quantity
function increaseQuantity() {
  const q = document.getElementById("quantity");
  q.value = parseInt(q.value) + 1;
}
function decreaseQuantity() {
  const q = document.getElementById("quantity");
  if (parseInt(q.value) > 1) {
    q.value = parseInt(q.value) - 1;
  }
}



    



