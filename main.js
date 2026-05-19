                                            //index.html الصفحةالاولى 
                                            
                                   //الصور المتحركة ف اول الصفحة 
let slides = document.querySelectorAll(".slide");
let current = 0;
function showSlide(index) {
  if (slides.length > 0 && slides[index]) {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[index].classList.add("active");
  }
}
// تعديل السطر 10 ليكون آمناً
document.querySelector(".next")?.addEventListener('click', () => {
  current++;
  if (current >= slides.length) current = 0;
  showSlide(current);
});
// تعديل السطر الخاص بـ prev ليكون آمناً أيضاً
document.querySelector(".prev")?.addEventListener('click', () => {
  current--;
  if (current < 0) current = slides.length - 1;
  showSlide(current);
});

                                        //تغيير الكلام بدلا من كلمة الكل فى الناف بار
const searchDropdown = document.getElementById('search-dropdown');
const displaySpan = document.getElementById('display-span');
searchDropdown.addEventListener('change', function() {
const selectedText = this.options[this.selectedIndex].text;
displaySpan.textContent = selectedText;
});
                                       // عمل الخلفية للمسدج بالون الغامق
const dropdown = document.querySelector('.dropdown');
const cloud = document.querySelector('.cloud');
const account = document.querySelector('.account');

// لو الـ dropdown موجود والـ cloud موجود نفذ الكود
dropdown?.addEventListener('mouseenter', () => {
    cloud?.classList.add('show'); // ضيفي الـ ? هنا كمان
});

dropdown?.addEventListener('mouseleave', () => {
    cloud?.classList.remove('show');
});

// نفس الكلام للـ account
account?.addEventListener('mouseenter', () => {
    cloud?.classList.add('show');
});

account?.addEventListener('mouseleave', () => {
    cloud?.classList.remove('show');
});

                                             //الخلفية لكن للأكونت
function openSidebar() {
    // ضيف كلاس الـ open عشان تتحرك القائمة
    document.getElementById("side-menu").classList.add("open");
    // ظهر الغيمة السوداء
    document.getElementById("sidebar-overlay").style.display = "block";
    // امنع السكرول في الموقع طول ما القائمة مفتوحة
    document.body.style.overflow = "hidden";
}
function closeSidebar() {
    // شيل كلاس الـ open عشان ترجع القائمة لليمن وتختفي
    document.getElementById("side-menu").classList.remove("open");
    // اخفي الغيمة
    document.getElementById("sidebar-overlay").style.display = "none";
    // رجع السكرول عادي
    document.body.style.overflow = "auto";
}
                                      //أكتر من سلايدر في الصفحة
// ازرار الشريط
// 1. نجلب كل حاويات السلايدر الموجودة في الصفحة
const allSliders = document.querySelectorAll('.product-slider-container');
allSliders.forEach((slider) => {
    // 2. داخل كل سلايدر، نبحث عن العناصر الخاصة به هو فقط
    const wrapper = slider.querySelector('.product-wrapper');
    const nextBtn = slider.querySelector('.next-btn');
    const prevBtn = slider.querySelector('.prev-btn');
    nextBtn.addEventListener('click', () => {
        // تحريك السكرول لليمين لهذا السلايدر فقط
        wrapper.scrollLeft += 300; 
    });
    prevBtn.addEventListener('click', () => {
        // تحريك السكرول لليسار لهذا السلايدر فقط
        wrapper.scrollLeft -= 300;
    });
});












                                    //mobiles.html
                                //لكي يتم عمل اسلايد للصور فى mobile-slider
const mobwrapper = document.querySelector('.mobile-wrapper');
const nextBt = document.querySelector('.next-bt');
const prevBt = document.querySelector('.prev-bt');
const scrollAmount = 300;
nextBt?.addEventListener('click', () => {
    mobwrapper.scrollBy({
        left: scrollAmount, 
        behavior: 'smooth'
    });
});
prevBt?.addEventListener('click', () => {
    mobwrapper.scrollBy({
        left: -scrollAmount, 
        behavior: 'smooth'
    });
});
                                //لكي يتم عمل اسلايد للصور فى mobile-slider2
const wrapperlat = document.getElementById('latest-wrapper');
const nextBtnlat = document.getElementById('next-latest');
const prevBtnlat = document.getElementById('prev-latest');
function getScrollAmount() {
    const card = document.querySelector('.slider2-card');
    const cardWidth = card.offsetWidth;
    const gap = 25;
    return (cardWidth + gap) * 6; 
}
nextBtnlat?.addEventListener('click', () => {
    wrapperlat.scrollLeft += getScrollAmount();
});
prevBtnlat?.addEventListener('click', () => {
    wrapperlat.scrollLeft -= getScrollAmount();
});










                                 
                                       /* electronics.html */
                                       //لكي يتم عمل اسلايد لاول اسلايد في الالكترونيات
const elecWrapper = document.querySelector('.elec-wrapper');
const nextBtnelec = document.querySelector('.next-btn-elec');
const prevBtnelec = document.querySelector('.prev-btn-elec');
// تحديد مسافة التحرك (عرض كارد واحدة أو رقم ثابت)
const scrollStepelec = 300; 
// زر التالي (غالباً بيحرك لليسار في العربي)
nextBtnelec?.addEventListener('click', () => {
    elecWrapper.scrollBy({
        left: scrollStepelec, // القيمة سالبة لأننا بنتحرك عكس الاتجاه في الـ RTL
        behavior: 'smooth'
    });
});
// زر السابق (بيحرك لليمين)
prevBtnelec?.addEventListener('click', () => {
    elecWrapper.scrollBy({
        left: -scrollStepelec, 
        behavior: 'smooth'
    });
});










                                        //  home-cosmetics
// const elecWrapper = document.querySelector('.elec-wrapper');
const nextBtnehome = document.querySelector('.next-btn-home');
const prevBtnehome = document.querySelector('.prev-btn-home');
// تحديد مسافة التحرك (عرض كارد واحدة أو رقم ثابت)
const scrollStephome = 300; 
// زر التالي (غالباً بيحرك لليسار في العربي)
nextBtnehome?.addEventListener('click', () => {
    elecWrapper.scrollBy({
        left: scrollStepelec, // القيمة سالبة لأننا بنتحرك عكس الاتجاه في الـ RTL
        behavior: 'smooth'
    });
});
// زر السابق (بيحرك لليمين)
prevBtnehome?.addEventListener('click', () => {
    elecWrapper.scrollBy({
        left: -scrollStepelec, 
        behavior: 'smooth'
    });
});










                                       //fashion.html
const sliders = document.querySelectorAll('.elec-wrapper');
sliders.forEach((wrapper) => {
    const parent = wrapper.parentElement; 
    const nextBtn = parent.querySelector('.next-btn-fash');
    const prevBtn = parent.querySelector('.prev-btn-fash');
    
    const scrollStep = 300;

    nextBtn?.addEventListener('click', () => {
        wrapper.scrollBy({
            left: scrollStep,
            behavior: 'smooth'
        });
    });
    prevBtn?.addEventListener('click', () => {
        wrapper.scrollBy({
            left: -scrollStep,
            behavior: 'smooth'
        });
    });
});










                                   //supermarket.html
const supWrapper = document.querySelector('.sup-wrapper');
const nextBtnesup = document.querySelector('.next-btn-sup');
const prevBtnesup = document.querySelector('.prev-btn-sup');
const scrollStepsup = 300; 
nextBtnesup?.addEventListener('click', () => {
    supWrapper.scrollBy({
        left: scrollStepsup, // القيمة سالبة لأننا بنتحرك عكس الاتجاه في الـ RTL
        behavior: 'smooth'
    });
});
prevBtnesup?.addEventListener('click', () => {
    supWrapper.scrollBy({
        left: -scrollStepsup, 
        behavior: 'smooth'
    });
});












                                    //video.html
const slidersvid = document.querySelectorAll('.latest-wrapper');
slidersvid.forEach((wrappervid) => {
    const parentvid = wrappervid.parentElement; 
    const nextBtnvid = parentvid.querySelector('.video-btn-prev');
    const prevBtnvid = parentvid.querySelector('.video-btn-next');
    const scrollStep = 300;
    nextBtnvid?.addEventListener('click', () => {
        wrappervid.scrollBy({
            left: scrollStep,
            behavior: 'smooth'
        });
    });
    prevBtnvid?.addEventListener('click', () => {
        wrappervid.scrollBy({
            left: -scrollStep,
            behavior: 'smooth'
        });
    });
});











                                     //bazaar.html
const scrollContainer = document.getElementById('categories-section');
const nextBtnbazzar = document.getElementById('nextBtnbazaar');
const prevBtnbazaar = document.getElementById('prevBtnbazaar');
nextBtnbazzar?.addEventListener('click', () => {
    scrollContainer.scrollBy({
        left: -300,
        behavior: 'smooth'
    });
});
prevBtnbazaar?.addEventListener('click', () => {
    scrollContainer.scrollBy({
        left: 300,
        behavior: 'smooth'
    });
});

                                    //    لكي يتم عمل فلتر للمنتجات 
document.addEventListener('DOMContentLoaded', function() {
    const tabs = document.querySelectorAll('.tabs-list li');
    const cards = document.querySelectorAll('.product-card-bazaar');
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const filterValue = this.getAttribute('data-filter');
            cards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                if (!filterValue || filterValue === "all") {
                    card.style.display = 'block';
                } 
                else if (cardCategory === filterValue) {
                    card.style.display = 'block';
                } 
                else {
                    card.style.display = 'none';
                }
            });
        });
    });
});










                                                                      //today's-offer.html
                              // لكي يتم عمل اسلايد اللى موجودة ف اول الصفحة 
const contentSlider = document.querySelector('.content-slider-today');
const nextBtn = document.querySelector('.next-today');
const prevBtn = document.querySelector('.prev-today');
nextBtn?.addEventListener('click', () => {
        contentSlider.scrollLeft += scrollAmount; 
});
prevBtn?.addEventListener('click', () => {
    contentSlider.scrollLeft -= scrollAmount;
});

                                                                   // لكي يتم عمل الفلتر الخاص بالسلايد اللى اللى اعلى الصفحة
document.addEventListener('DOMContentLoaded', function() {
    const tabstoday = document.querySelectorAll('.content-slider-today a');
    const cardstoday = document.querySelectorAll('.product-card-today');
    tabstoday.forEach(tab => {
        tab.addEventListener('click', function(e) {
            e.preventDefault(); // منع الصفحة إنها تطلع لفوق لما تدوسي على اللينك
            const filterValue = this.getAttribute('data-filter');
            cardstoday.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                if (!filterValue || filterValue === "all") {
                    card.style.display = 'block';
                } 
                else if (cardCategory) {
                    const categoriesArray = cardCategory.split(' ');
                    if (categoriesArray.includes(filterValue)) {
                        card.style.display = 'block'; // إظهار
                    } else {
                        card.style.display = 'none';  // إخفاء
                    }
                } 
                else {
                    card.style.display = 'none';
                }
            });
        });
    });
});

                                                                   // لكي يتم زيادة عدد السلة مع كل اضافة اوردر
const cartCountSpan = document.querySelector('.cart-count');
const addButtons = document.querySelectorAll('.add-to-cart-btn');
const cartemptycontainer = document.getElementById('cart-empty-container');
// 1. جلب مصفوفة المنتجات من الـ localStorage أو إنشاء واحدة فارغة لو كانت السلة فارغة
let cartItems = JSON.parse(localStorage.getItem('cartItemsArray')) || [];
// 2. تحديث عداد السلة الإجمالي فور تحميل أي صفحة
updateCartCountBadge();
// 3. تشغيل السلة تلقائياً وعرض المنتجات إذا كنا واقفين داخل صفحة السلة
if (cartemptycontainer) {
    renderCartPage();
}
// 4. الاستماع لضغطات أزرار الإضافة (في الصفحة الرئيسية)
if (addButtons.length > 0) {
    addButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            // الوصول لأقرب كرت منتج تم الضغط عليه لسحب بياناته الحقيقية
            const productCard = e.target.closest('.product-card-today') || e.target.closest('.product-card-bazaar');
            
            // بيانات افتراضية في حال لم يجد الكرت، لضمان تشغيل الكود وتجربته فوراً
            let imgSrc = "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600";
            let title = "تي شيرت رجالي";
            let price = "299 جنيه";
            let productId = "default-id";
            // إذا عثر على الكرت، يسحب البيانات منه ديناميكياً
            if (productCard) {
                imgSrc = productCard.querySelector('img')?.src || imgSrc;
                title = productCard.querySelector('.prod-title')?.textContent || productCard.querySelector('.product-title')?.textContent || title;
                price = productCard.querySelector('.prod-price')?.textContent || productCard.querySelector('.amount')?.textContent || price;
                productId = productCard.getAttribute('data-id') || Date.now().toString(); // مميز فريد لكل منتج
            }
            // إنشاء كائن للمنتج الجديد
            const product = {
                id: productId,
                img: imgSrc,
                title: title,
                price: price
            };
            // إضافة المنتج للمصفوفة وحفظها في الـ localStorage
            cartItems.push(product);
            localStorage.setItem('cartItemsArray', JSON.stringify(cartItems));
            // تحديث العداد والأنميشن
            updateCartCountBadge();
            animateCartBadge();
        });
    });
}
// 5. دالة تحديث رقم العداد الإجمالي فوق أيقونة السلة
function updateCartCountBadge() {
    if (cartCountSpan) {
        cartCountSpan.textContent = cartItems.length;
    }
}
// 6. الدالة السحرية المسؤولة عن قراءة البيانات ورسمها داخل صفحة السلة فور فتحها
function renderCartPage() {
    if (!cartemptycontainer) return;
    // تفريغ المحتوى الثابت أولاً
    cartemptycontainer.innerHTML = '';
    // إذا كانت المصفوفة فارغة، نظهر رسالة السلة فارغة
    if (cartItems.length === 0) {
        cartemptycontainer.innerHTML = '<h2 style="text-align:center; padding: 20px;">عربة تسوق Amazon الخاصة بك فارغة</h2>';
        return;
    }
    // بناء الديفات لكل المنتجات الموجودة في الـ localStorage
    cartItems.forEach((item, index) => {
        const myContent = `
        <div class="when-cart-notempty" data-index="${index}">
            <div>
              <img src="${item.img}" alt="صورة المنتج">
            </div>
            <div class="cartcontent-name">
              <h2>${item.title}</h2>
              <h3>${item.price}</h3>
            </div>
            <div class="toadd-count">
              <div class="box">
                <div class="delete-item-btn" style="cursor:pointer;" onclick="deleteProductFromCart(${index})">
                    <i class="fa-solid fa-trash-can"></i>
                </div>
                <hr style="border: 1px solid black;">
                <div>1</div>
                <hr style="border: 1px solid black;">
                <div>+</div>
              </div>
            </div>
        </div>
        `;
        cartemptycontainer.insertAdjacentHTML('beforeend', myContent);
    });
}
// 7. دالة حذف منتج معين عند الضغط على سلة المهملات داخل السلة
window.deleteProductFromCart = function(index) {
    cartItems.splice(index, 1); // مسح العنصر من المصفوفة
    localStorage.setItem('cartItemsArray', JSON.stringify(cartItems)); // حفظ التعديل
    updateCartCountBadge(); // تحديث العداد
    renderCartPage(); // إعادة رسم السلة فوراً
};
// دالة الأنميشن الخاصة بكِ كما هي
function animateCartBadge() {
    if (cartCountSpan) {
        cartCountSpan.style.transform = 'scale(1.3)';
        cartCountSpan.style.transition = 'transform 0.1s ease';
        setTimeout(() => {
            cartCountSpan.style.transform = 'scale(1)';
        }, 100);
    }
}










// ==========================================
// الجزء الأول: تشغيله في الصفحة الرئيسية عند الضغط على المنتج
// ==========================================
// ==========================================
// الجزء الأول المطور: تشغيله في الصفحة الرئيسية عند الضغط على المنتج
// ==========================================

// نستمع للضغطة في الصفحة كلها وعندما يضغط المستخدم على أي مكان نتحقق هل هو كرت منتج أم لا
document.addEventListener('click', (e) => {
    // 1. تحديد الكارت المضغوط عليه (سواء today أو bazaar)
    const card = e.target.closest('.product-card-today') || e.target.closest('.product-card-bazaar');
    
    // لو الضغطة مش على كارت، أو ضغط على زرار السلة الصغير (+) نوقف الكود
    if (!card || e.target.classList.contains('add-to-cart-btn')) return;

    // منع أي سلوك افتراضي
    e.preventDefault();

    // 2. استخراج العنوان الذكي (بناءً على نوع الكارت)
    const titleText = card.querySelector('.prod-title')?.textContent?.trim() || 
                      card.querySelector('.product-title')?.textContent?.trim() || 
                      "منتج بدون اسم";

    // 3. استخراج السعر الحالي الذكي
    // لو الكارت bazaar هيجيب الـ .amount، لو today هيجيب الـ .prod-price
    let priceText = "";
    const amountEl = card.querySelector('.amount');
    const prodPriceEl = card.querySelector('.prod-price');
    
    if (amountEl) {
        priceText = amountEl.textContent.trim(); // هيجيب 485
    } else if (prodPriceEl) {
        // في كارت today السعر جواه عناصر sup، فـ textContent بيجيب "29900جنيه"
        // عشان كده هننظفه ونآخد الرقم الأساسي بس (أول 3 أرقام مثلاً أو قبل الـ sup)
        priceText = prodPriceEl.childNodes[0]?.textContent?.trim() || prodPriceEl.textContent.trim();
    }
    // تنظيف السعر من كلمة جنيه أو كسور لو وجدوا مؤقتاً لتوحيد الشكل
    priceText = priceText.replace(/جنيه/g, '').trim();

    // 4. استخراج السعر السابق (القديم) إن وجد
    let oldPriceText = card.querySelector('.list-price-today')?.textContent?.trim() || "";
    oldPriceText = oldPriceText.replace(/سعر القائمة:/g, '').replace(/جنيه/g, '').trim();

    // 5. استخراج نسبة الخصم
    const discountText = card.querySelector('.discount-badge-today')?.textContent?.trim() || "-25%";

    // 6. استخراج الصورة
    const imgSrc = card.querySelector('img')?.src || "";

    // تجميع الكائن النهائي
    const productData = {
        title: titleText,
        brand: card.getAttribute('data-brand') || "انفينيتي ناتشورالز",
        discount: discountText,
        price: priceText, // هيتخزن رقم صافي مثل: "299" أو "485"
        oldPrice: oldPriceText || priceText, // لو مفيش سعر قديم هيحط الحالي
        img: imgSrc,
        weight: card.getAttribute('data-weight') || "250 جرام",
        scent: card.getAttribute('data-scent') || "أزهار",
        age: card.getAttribute('data-age') || "بالغين",
        skin: card.getAttribute('data-skin') || "الكل",
        benefit: card.getAttribute('data-benefit') || "توحيد اللون"
    };

    // حفظ في الـ LocalStorage والانتقال لصفحة المنتج
    localStorage.setItem('currentProduct', JSON.stringify(productData));
    window.location.href = 'product.html'; 
});
document.addEventListener('DOMContentLoaded', () => {
    // التحقق من أننا في صفحة المنتج عن طريق الكلاس الأساسي للعنوان
    const dynamicTitleEl = document.querySelector('.productpage-title');
    
    if (dynamicTitleEl) {
        const product = JSON.parse(localStorage.getItem('currentProduct'));

        if (product) {
            // 1. تحديث العنوان
            dynamicTitleEl.textContent = product.title;

            // 2. تحديث رابط العلامة التجارية
            const brandLink = document.querySelector('.productpage-brand-link');
            if (brandLink) brandLink.textContent = `العلامة التجارية: ${product.brand}`;
            
            // 3. تحديث نسبة الخصم
            const discountEl = document.querySelector('.productpage-discount-percent');
            if (discountEl) discountEl.textContent = product.discount.includes('%') ? product.discount : `-${product.discount}`;
            
            // 4. تحديث السعر الحالي الجديد
            const currentPriceEl = document.querySelector('.productpage-current-price');
            if (currentPriceEl) {
                currentPriceEl.textContent = `${product.price} جنيه`;
            }
            
            // 5. تحديث السعر السابق (القديم)
            const oldPriceEl = document.querySelector('.productpage-old-price span');
            if (oldPriceEl) {
                oldPriceEl.textContent = `${product.oldPrice} جنيه`;
            }
            
            // 6. تحديث السعر الطائر في البوكس الجانبي الأيسر وتنسيق الـ sup
            const mainPriceBox = document.querySelector('.productpage-main-price');
            if (mainPriceBox) {
                const numericPrice = parseInt(product.price) || 0;
                mainPriceBox.innerHTML = `${numericPrice}<sup>00</sup><sup>جنيه</sup>`;
            }
            
            // 7. تحديث الصور (الرئيسية والمصغرات)
            const mainImg = document.getElementById('productpage-main-img');
            if (mainImg) mainImg.src = product.img;
            
            const thumb1 = document.getElementById('thumb-1');
            const thumb2 = document.getElementById('thumb-2');
            if (thumb1) thumb1.src = product.img;
            if (thumb2) thumb2.src = product.img;
            
            // 8. تحديث تفاصيل الجدول بالأسفل
            const fields = {
                '.table-brand': product.brand,
                '.table-weight': product.weight,
                '.table-scent': product.scent,
                '.table-age': product.age,
                '.table-skin': product.skin,
                '.table-benefit': product.benefit
            };
            
            for (let selector in fields) {
                const el = document.querySelector(selector);
                if (el) el.textContent = fields[selector];
            }
        }
    }
});








                                        // عمل عرض المزيد للقسم فى الاسيد
function toggleMenu() {
    const extraCategories = document.getElementById('extra-categories');
    const btnText = document.querySelector('.btn-text');
    const btnIcon = document.querySelector('#toggle-categories i');
    if (extraCategories) {
        if (extraCategories.style.display === "none" || extraCategories.style.display === "") {
            extraCategories.style.display = "block"; // إظهار
            btnText.textContent = 'عرض أقل';
            btnIcon.style.transform = "rotate(180deg)";
            console.log("تم الإظهار");
        } else {
            extraCategories.style.display = "none"; // إخفاء
            btnText.textContent = 'عرض المزيد';
            btnIcon.style.transform = "rotate(0deg)";
            console.log("تم الإخفاء");
        }
    } else {
        console.error("لم يتم العثور على عنصر extra-categories");
    }
}

                             // عمل عرض المزيد للعلامة التجارية فى الاسيد
function toggleBrands() {
    // تحديد القائمة المخفية بالـ ID الجديد
    const brandExtra = document.getElementById('brand-extra');
    // تحديد الزرار اللي اتداس عليه (عشان نغير النص والأيقونة جواه)
    const btn = document.getElementById('toggle-brands');
    const btnText = btn.querySelector('.btn-text');
    const btnIcon = btn.querySelector('i');
    if (brandExtra) {
        // لو القائمة مخفية اظهرها، ولو ظاهرة اخفيها
        if (brandExtra.style.display === "none" || brandExtra.style.display === "") {
            brandExtra.style.display = "block";
            btnText.textContent = 'عرض أقل';
            btnIcon.style.transform = "rotate(180deg)";
        } else {
            brandExtra.style.display = "none";
            btnText.textContent = 'عرض المزيد';
            btnIcon.style.transform = "rotate(0deg)";
        }
    }
}

document.addEventListener('DOMContentLoaded', function() {
    // تحديد كل أزرار الراديو الخاصة بالأقسام
    const categoryRadios = document.querySelectorAll('input[name="category"]');
    // تحديد كل كروت المنتجات
    const productCards = document.querySelectorAll('.product-card-today');

    categoryRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            // نجيب قيمة الفلتر من الراديو اللي اتعلم عليه
            const filterValue = this.getAttribute('data-filter');
            
            productCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');

                // 1. لو اخترنا "الكل" (all)، اظهر كل المنتجات
                if (filterValue === 'all') {
                    card.style.display = 'block';
                } 
                // 2. لو الكارت جواه داتا كاتيغوري
                else if (cardCategory) {
                    // تقطيع النص الكلمات منفصلة بناءً على المسافات
                    const categoriesArray = cardCategory.split(' ');

                    // التأكد لو كلمة الفلتر موجودة جوه الـ array بتاعة الكارت
                    if (categoriesArray.includes(filterValue)) {
                        card.style.display = 'block'; // إظهار
                    } else {
                        card.style.display = 'none';  // إخفاء
                    }
                } 
                // 3. لو الكارت معندوش داتا كاتيغوري أصلاً، اخفيه
                else {
                    card.style.display = 'none';
                }
            });
        });
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const inputMin = document.getElementById('input-min');
    const inputMax = document.getElementById('input-max');
    const priceMinText = document.getElementById('price-min');
    const priceMaxText = document.getElementById('price-max');
    const sliderWrapper = document.querySelector('.slider-price-wrapper');

    if (inputMin && inputMax && priceMinText && priceMaxText && sliderWrapper) {
        
        function formatNumber(num) {
            return Number(num).toLocaleString('en-US') + ' جنيه';
        }

        function updateSlider() {
            let minVal = parseInt(inputMin.value);
            let maxVal = parseInt(inputMax.value);

            if (minVal > maxVal) {
                inputMin.value = maxVal;
                minVal = maxVal;
            }

            priceMinText.textContent = formatNumber(minVal);
            priceMaxText.textContent = formatNumber(maxVal);

            // حساب النسب المئوية للسحب
            const maxLimit = parseInt(inputMin.max);
            const percent1 = (minVal / maxLimit) * 100;
            const percent2 = (maxVal / maxLimit) * 100;

            // هنا السحر: بنلون الـ wrapper نفسه بالـ linear-gradient بناءً على مكان الدوائر
            sliderWrapper.style.background = `linear-gradient(to left, #ddd ${percent1}%, #1f63a6 ${percent1}%, #1f63a6 ${percent2}%, #ddd ${percent2}%)`;
        }

        inputMin.addEventListener('input', updateSlider);
        inputMax.addEventListener('input', updateSlider);

        // تشغيل مبدئي أول ما الصفحة تفتح
        updateSlider();
    }
});