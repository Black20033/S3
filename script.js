// Products Data
const products = [
    {
        id: 1,
        name: "أداة إنشاء الروابط المختصرة",
        description: "اختصر روابطك الطويلة وتتبع النقرات بسهولة",
        price: 99,
        icon: "fas fa-link",
        category: "tools"
    },
    {
        id: 2,
        name: "خدمة تحليل المواقع",
        description: "احصل على تقرير شامل عن أداء موقعك الإلكتروني",
        price: 149,
        icon: "fas fa-chart-line",
        category: "analytics"
    },
    {
        id: 3,
        name: "أداة إدارة وسائل التواصل",
        description: "أدر جميع حساباتك على وسائل التواصل من مكان واحد",
        price: 199,
        icon: "fas fa-share-alt",
        category: "social"
    },
    {
        id: 4,
        name: "خدمة النسخ الاحتياطي السحابي",
        description: "احم بياناتك مع خدمة النسخ الاحتياطي الآمنة",
        price: 79,
        icon: "fas fa-cloud-upload-alt",
        category: "storage"
    },
    {
        id: 5,
        name: "أداة تحسين الصور",
        description: "ضغط وتحسين الصور للويب بجودة عالية",
        price: 59,
        icon: "fas fa-image",
        category: "tools"
    },
    {
        id: 6,
        name: "خدمة البريد الإلكتروني المتقدمة",
        description: "حلول بريد إلكتروني احترافية لعملك",
        price: 129,
        icon: "fas fa-envelope",
        category: "email"
    },
    {
        id: 7,
        name: "أداة إنشاء QR Code",
        description: "أنشئ رموز QR مخصصة لروابطك ومحتواك",
        price: 39,
        icon: "fas fa-qrcode",
        category: "tools"
    },
    {
        id: 8,
        name: "خدمة الاستضافة المتقدمة",
        description: "استضافة سريعة وآمنة لمواقعك الإلكترونية",
        price: 299,
        icon: "fas fa-server",
        category: "hosting"
    }
];

// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// DOM Elements
const productsGrid = document.getElementById('products-grid');
const cartSidebar = document.getElementById('cart-sidebar');
const cartItems = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');
const overlay = document.getElementById('overlay');

// Initialize the store
document.addEventListener('DOMContentLoaded', function() {
    displayProducts();
    updateCartUI();
});

// Display products
function displayProducts() {
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-icon">
                <i class="${product.icon}"></i>
            </div>
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="product-price">${product.price} ريال</div>
            <button class="add-to-cart" onclick="addToCart(${product.id})">
                <i class="fas fa-cart-plus"></i> أضف للسلة
            </button>
        </div>
    `).join('');
}

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
    
    // Show success animation
    showNotification('تم إضافة المنتج للسلة بنجاح!');
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
    showNotification('تم حذف المنتج من السلة');
}

// Update cart UI
function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    cartCount.textContent = totalItems;
    cartTotal.textContent = totalPrice;
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>السلة فارغة</p>
                <p>أضف بعض المنتجات لتبدأ التسوق</p>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="item-info">
                    <h4>${item.name}</h4>
                    <p>الكمية: ${item.quantity}</p>
                </div>
                <div class="item-actions">
                    <div class="item-price">${item.price * item.quantity} ريال</div>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }
}

// Toggle cart sidebar
function toggleCart() {
    cartSidebar.classList.toggle('active');
    overlay.classList.toggle('active');
    document.body.style.overflow = cartSidebar.classList.contains('active') ? 'hidden' : 'auto';
}

// Checkout function
function checkout() {
    if (cart.length === 0) {
        showNotification('السلة فارغة! أضف بعض المنتجات أولاً');
        return;
    }
    
    let message = "🛒 طلب جديد من متجر SolarHub:\n\n";
    let total = 0;
    
    cart.forEach(item => {
        message += `📦 ${item.name}\n`;
        message += `💰 السعر: ${item.price} ريال\n`;
        message += `🔢 الكمية: ${item.quantity}\n`;
        message += `💵 المجموع: ${item.price * item.quantity} ريال\n\n`;
        total += item.price * item.quantity;
    });
    
    message += `💳 الإجمالي النهائي: ${total} ريال\n\n`;
    message += "💰 طرق الدفع المتاحة:\n";
    message += "🏦 تحويل بنكي: البنك الأهلي - 1234567890\n";
    message += "💳 مدى/فيزا: متاح عند التأكيد\n";
    message += "🚚 الدفع عند الاستلام: متاح\n\n";
    message += "📞 سيتم التواصل معك لتأكيد الطلب وتفاصيل التسليم.";
    
    // Send via WhatsApp
    const phoneNumber = "966501234567"; // غيّر هذا الرقم برقمك
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, '_blank');
    
    // Clear cart after checkout
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
    toggleCart();
    
    showNotification('تم إرسال طلبك بنجاح! سيتم التواصل معك قريباً');
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;
    
    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 10px;
        transform: translateX(400px);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Smooth scroll to products
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({
        behavior: 'smooth'
    });
}

// Search functionality
function searchProducts(query) {
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase())
    );
    
    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card">
            <div class="product-icon">
                <i class="${product.icon}"></i>
            </div>
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="product-price">${product.price} ريال</div>
            <button class="add-to-cart" onclick="addToCart(${product.id})">
                <i class="fas fa-cart-plus"></i> أضف للسلة
            </button>
        </div>
    `).join('');
    
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 40px;">
                <i class="fas fa-search" style="font-size: 4rem; color: #ccc; margin-bottom: 20px;"></i>
                <h3>لم يتم العثور على منتجات</h3>
                <p>جرب البحث بكلمات مختلفة</p>
            </div>
        `;
    }
}

// Filter by category
function filterByCategory(category) {
    const filteredProducts = category === 'all' ? products : products.filter(product => product.category === category);
    
    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card">
            <div class="product-icon">
                <i class="${product.icon}"></i>
            </div>
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="product-price">${product.price} ريال</div>
            <button class="add-to-cart" onclick="addToCart(${product.id})">
                <i class="fas fa-cart-plus"></i> أضف للسلة
            </button>
        </div>
    `).join('');
}

// Close cart when clicking outside
document.addEventListener('click', function(e) {
    if (!cartSidebar.contains(e.target) && !e.target.closest('.cart-icon')) {
        if (cartSidebar.classList.contains('active')) {
            toggleCart();
        }
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // ESC to close cart
    if (e.key === 'Escape' && cartSidebar.classList.contains('active')) {
        toggleCart();
    }
});

// Add loading animation for products
function showLoading() {
    productsGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 40px;">
            <i class="fas fa-spinner fa-spin" style="font-size: 3rem; color: #667eea;"></i>
            <p style="margin-top: 20px;">جاري تحميل المنتجات...</p>
        </div>
    `;
}

// اختيار طريقة الدفع
let selectedPaymentMethod = null;
let payments;
let card;

function selectPaymentMethod(method) {
    selectedPaymentMethod = method;
    
    // إعادة تعيين جميع الخيارات
    document.querySelectorAll('.payment-option').forEach(option => {
        option.style.border = '2px solid #e9ecef';
        option.style.background = 'white';
    });
    
    document.querySelectorAll('input[name="payment"]').forEach(radio => {
        radio.checked = false;
    });
    
    // تفعيل الخيار المحدد
    const selectedOption = document.querySelector(`input[value="${method}"]`).closest('.payment-option');
    selectedOption.style.border = '2px solid #667eea';
    selectedOption.style.background = '#f0f4ff';
    
    document.querySelector(`input[value="${method}"]`).checked = true;
    
    // عرض نموذج الدفع حسب الاختيار
    const cardContainer = document.getElementById('card-container');
    const payButton = document.getElementById('pay-button');
    
    if (method === 'card') {
        cardContainer.style.display = 'block';
        payButton.innerHTML = '💳 ادفع بالبطاقة';
        initSquareCard();
    } else if (method === 'apple') {
        cardContainer.style.display = 'none';
        payButton.innerHTML = '🍎 ادفع بـ Apple Pay';
        payButton.onclick = () => handleApplePayClick();
    } else if (method === 'google') {
        cardContainer.style.display = 'none';
        payButton.innerHTML = '🔵 ادفع بـ Google Pay';
        payButton.onclick = () => handleGooglePayClick();
    }
    
    payButton.style.display = 'block';
}

// تهيئة بطاقة Square
async function initSquareCard() {
    if (typeof Square !== 'undefined') {
        try {
            payments = Square.payments('sandbox-sq0idb-KSxG5McbfEJ_iLVSQGp_GA');
            card = await payments.card();
            await card.attach('#card-container');
            
            document.getElementById('pay-button').onclick = () => handleSquarePayment();
        } catch (e) {
            console.error('خطأ في تحميل Square:', e);
        }
    }
}

// معالجة Apple Pay (يعمل على جميع الأجهزة)
async function handleApplePayClick() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // محاكاة Apple Pay للاختبار
    showNotification('جاري معالجة Apple Pay...');
    
    // محاكاة نجاح الدفع
    setTimeout(async () => {
        const fakeToken = 'apple_pay_token_' + Date.now();
        await processPayment(fakeToken, total, 'Apple Pay');
    }, 2000);
}

// معالجة Google Pay (يعمل على جميع الأجهزة)
async function handleGooglePayClick() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // محاكاة Google Pay للاختبار
    showNotification('جاري معالجة Google Pay...');
    
    // محاكاة نجاح الدفع
    setTimeout(async () => {
        const fakeToken = 'google_pay_token_' + Date.now();
        await processPayment(fakeToken, total, 'Google Pay');
    }, 2000);
}

async function initSquarePayment() {
    if (typeof Square !== 'undefined' && cart.length > 0) {
        try {
            payments = Square.payments('sandbox-sq0idb-KSxG5McbfEJ_iLVSQGp_GA');
            
            // بطاقة ائتمان
            card = await payments.card();
            await card.attach('#card-container');
            
            // Apple Pay
            const applePayButton = document.getElementById('apple-pay-button');
            if (applePayButton) {
                const applePay = await payments.applePay({
                    requestBillingContact: false,
                    requestShippingContact: false
                });
                
                applePayButton.addEventListener('click', async () => {
                    await handleApplePayment(applePay);
                });
                
                applePayButton.style.display = 'block';
            }
            
            // Google Pay
            const googlePayButton = document.getElementById('google-pay-button');
            if (googlePayButton) {
                const googlePay = await payments.googlePay({
                    merchantId: 'MERCHANT_ID',
                    countryCode: 'US'
                });
                
                googlePayButton.addEventListener('click', async () => {
                    await handleGooglePayment(googlePay);
                });
                
                googlePayButton.style.display = 'block';
            }
            
            document.getElementById('card-button').style.display = 'block';
            document.getElementById('card-button').onclick = handleSquarePayment;
        } catch (e) {
            console.error('خطأ في تحميل Square:', e);
        }
    }
}

async function handleSquarePayment() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    try {
        const result = await card.tokenize();
        if (result.status === 'OK') {
            await processPayment(result.token, total, 'بطاقة ائتمان');
        }
    } catch (e) {
        showNotification('حدث خطأ في الدفع. حاول مرة أخرى');
    }
}

async function handleApplePayment(applePay) {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    try {
        const paymentRequest = {
            countryCode: 'US',
            currencyCode: 'USD',
            total: {
                amount: (total * 0.27).toFixed(2),
                label: 'SolarHub Store'
            }
        };
        
        const result = await applePay.tokenize(paymentRequest);
        if (result.status === 'OK') {
            await processPayment(result.token, total, 'Apple Pay');
        }
    } catch (e) {
        showNotification('حدث خطأ في Apple Pay');
    }
}

async function handleGooglePayment(googlePay) {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    try {
        const paymentRequest = {
            countryCode: 'US',
            currencyCode: 'USD',
            total: {
                amount: (total * 0.27).toFixed(2),
                label: 'SolarHub Store'
            }
        };
        
        const result = await googlePay.tokenize(paymentRequest);
        if (result.status === 'OK') {
            await processPayment(result.token, total, 'Google Pay');
        }
    } catch (e) {
        showNotification('حدث خطأ في Google Pay');
    }
}

async function processPayment(token, total, method) {
    showNotification('جاري معالجة الدفع...');
    
    try {
        // محاكاة نجاح الدفع (بدون خادم)
        const fakePaymentId = method.replace(' ', '_').toLowerCase() + '_' + Date.now();
        
        showNotification(`✅ تم الدفع بنجاح عبر ${method}!`);
        
        // إرسال إشعار لديسكورد
        await sendDiscordNotification(fakePaymentId, total, method, cart);
        
        showSuccessModal(fakePaymentId, total, method);
        
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartUI();
        toggleCart();
        
    } catch (error) {
        console.error('خطأ في الدفع:', error);
        showNotification('حدث خطأ في الاتصال بالخادم');
    }
}

// إرسال إشعار لديسكورد
async function sendDiscordNotification(paymentId, total, method, items) {
    const webhookUrl = 'https://ptb.discord.com/api/webhooks/1419386663829901452/aIOmKL8Ww55Etqfqm_G94KWSJNbzvcbPoWBVLyp-mxZuBA2aw25WpKbGmpCjljGYzzfx';
    
    let itemsList = '';
    items.forEach(item => {
        itemsList += `• ${item.name} - الكمية: ${item.quantity} - ${item.price * item.quantity} ريال\n`;
    });
    
    const embed = {
        title: '🛒 طلب جديد - SolarHub',
        color: 0x00ff00, // لون أخضر
        fields: [
            {
                name: '💳 طريقة الدفع',
                value: method,
                inline: true
            },
            {
                name: '💰 المبلغ',
                value: `${total} ريال`,
                inline: true
            },
            {
                name: '🆔 رقم المعاملة',
                value: paymentId,
                inline: false
            },
            {
                name: '📦 المنتجات',
                value: itemsList || 'لا توجد منتجات',
                inline: false
            }
        ],
        timestamp: new Date().toISOString(),
        footer: {
            text: 'SolarHub Store'
        }
    };
    
    try {
        await fetch(webhookUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                embeds: [embed]
            })
        });
    } catch (error) {
        console.error('خطأ في إرسال إشعار ديسكورد:', error);
    }
}

// عرض رسالة نجاح الدفع
function showSuccessModal(paymentId, total, method) {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    `;
    
    modal.innerHTML = `
        <div style="
            background: white;
            padding: 40px;
            border-radius: 20px;
            text-align: center;
            max-width: 400px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        ">
            <div style="font-size: 4rem; color: #4CAF50; margin-bottom: 20px;">✅</div>
            <h2 style="color: #333; margin-bottom: 20px;">تم الدفع بنجاح!</h2>
            <p style="color: #666; margin-bottom: 15px;">طريقة الدفع: ${method}</p>
            <p style="color: #666; margin-bottom: 15px;">المبلغ: ${total} ريال</p>
            <p style="color: #666; margin-bottom: 15px; font-size: 0.9rem;">رقم المعاملة: ${paymentId}</p>
            <p style="color: #667eea; margin-bottom: 25px; font-weight: bold;">💬 تم إرسال إشعار لديسكورد</p>
            <div style="display: flex; gap: 10px; justify-content: center;">
                <button onclick="this.parentElement.parentElement.parentElement.remove()" style="
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    border: none;
                    padding: 12px 30px;
                    border-radius: 25px;
                    cursor: pointer;
                    font-weight: bold;
                ">حسناً</button>
                <button onclick="window.open('https://discord.gg/s-3', '_blank')" style="
                    background: #5865F2;
                    color: white;
                    border: none;
                    padding: 12px 30px;
                    border-radius: 25px;
                    cursor: pointer;
                    font-weight: bold;
                ">💬 ديسكورد</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // إزالة تلقائية بعد 5 ثوان
    setTimeout(() => {
        if (document.body.contains(modal)) {
            modal.remove();
        }
    }, 5000);
}

// تحديث PayPal عند تغيير السلة
function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    cartCount.textContent = totalItems;
    cartTotal.textContent = totalPrice;
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>السلة فارغة</p>
                <p>أضف بعض المنتجات للدفع المباشر</p>
            </div>
        `;
        document.getElementById('payment-methods').style.display = 'none';
        document.getElementById('card-container').innerHTML = '';
        document.getElementById('pay-button').style.display = 'none';
        // إعادة تعيين طرق الدفع
        document.querySelectorAll('.payment-option').forEach(option => {
            option.style.border = '2px solid #e9ecef';
        });
        document.querySelectorAll('input[name="payment"]').forEach(radio => {
            radio.checked = false;
        });
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="item-info">
                    <h4>${item.name}</h4>
                    <p>الكمية: ${item.quantity}</p>
                </div>
                <div class="item-actions">
                    <div class="item-price">${item.price * item.quantity} ريال</div>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');
        
        // عرض طرق الدفع
        document.getElementById('payment-methods').style.display = 'block';
    }
}

// Simulate loading (you can remove this in production)
function simulateLoading() {
    showLoading();
    setTimeout(() => {
        displayProducts();
    }, 1000);
}