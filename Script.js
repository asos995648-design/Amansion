const products = [
    {
        title: "THE ULTIMATE<br>BURGER HAVEN",
        name: "The Ultimate Burger Haven",
        price: 56,
        desc: "Welcome to our Burger Paradise, where every bite is a journey into flavor perfection! Indulge in a symphony of premium ingredients, expertly crafted patties, and mouthwatering sauces."
    },
    {
        title: "DOUBLE CHEEZ<br>BLAST BURGER",
        name: "Double Cheez Blast Burger",
        price: 299,
        desc: "Loaded with double melted cheddar layers, flame-grilled juicy patties, and rich smoky cheese sauce crafted for true cheese lovers."
    },
    {
        title: "SPICY CRISPY<br>CHICKEN KING",
        name: "Spicy Crispy Chicken King",
        price: 319,
        desc: "Extra crunchy spiced chicken fillet topped with fresh iceberg lettuce, jalapeños, and fiery signature habanero mayo."
    },
    {
        title: "CLASSIC SMOKED<br>BBQ DELIGHT",
        name: "Classic Smoked BBQ Delight",
        price: 249,
        desc: "Slow-smoked patty glazed in hickory BBQ sauce with caramelized onions, crisp pickles, and toasted brioche buns."
    },
    {
        title: "SUPREME VEGGIE<br>CRUNCH FEAST",
        name: "Supreme Veggie Crunch Feast",
        price: 199,
        desc: "Crispy herb-infused veggie patty layered with farm-fresh tomatoes, crunchy lettuce, and creamy garlic aioli."
    }
];

let currentOrderItem = { name: "The Ultimate Burger Haven", price: 56 };
let userPhone = "";

function showSection(sectionName) {
    const sections = document.querySelectorAll(".view-section");
    const navLinks = document.querySelectorAll(".nav-links a");

    sections.forEach(sec => sec.classList.remove("active-view"));
    navLinks.forEach(link => link.classList.remove("active"));

    const targetView = document.getElementById(`${sectionName}-view`);
    const targetNav = document.getElementById(`nav-${sectionName}`);

    if (targetView) targetView.classList.add("active-view");
    if (targetNav) targetNav.classList.add("active");
}

document.addEventListener("DOMContentLoaded", () => {
    const thumbCards = document.querySelectorAll(".thumb-card");
    const mainHeroImg = document.getElementById("main-hero-img");
    const heroTitle = document.getElementById("hero-title");
    const heroDesc = document.getElementById("hero-desc");
    const heroOrderBtn = document.getElementById("hero-order-btn");

    thumbCards.forEach((card, index) => {
        card.addEventListener("click", () => {
            thumbCards.forEach(c => c.classList.remove("active"));
            card.classList.add("active");

            const clickedImgSrc = card.querySelector("img").src;
            const item = products[index] || products[0];

            mainHeroImg.style.opacity = "0";
            mainHeroImg.style.transform = "scale(0.92)";
            heroTitle.style.opacity = "0";

            setTimeout(() => {
                mainHeroImg.src = clickedImgSrc;
                heroTitle.innerHTML = item.title;
                heroDesc.innerText = item.desc;
                heroOrderBtn.setAttribute("onclick", `openOrderModal('${item.name}', ${item.price})`);

                mainHeroImg.style.opacity = "1";
                mainHeroImg.style.transform = "scale(1)";
                heroTitle.style.opacity = "1";
            }, 200);
        });
    });
});

function selectMenuCard(cardElement, itemName, price) {
    document.querySelectorAll(".menu-item").forEach(item => {
        item.classList.remove("selected-menu-card");
    });
    cardElement.classList.add("selected-menu-card");
}

function openOrderModal(itemName, price) {
    currentOrderItem = { name: itemName, price: price };
    document.getElementById("modal-item-name").innerText = itemName;
    document.getElementById("modal-item-price").innerText = `₹${price}`;
    
    resetModalSteps();
    document.getElementById("order-modal").classList.add("open");
}

function closeOrderModal() {
    document.getElementById("order-modal").classList.remove("open");
}

function resetModalSteps() {
    document.querySelectorAll(".order-step").forEach(s => s.classList.remove("active-step"));
    document.getElementById("step-phone").classList.add("active-step");
    
    document.getElementById("dot-1").classList.add("active");
    document.getElementById("dot-2").classList.remove("active");
    document.getElementById("dot-3").classList.remove("active");

    document.getElementById("phone-error").innerText = "";
    document.getElementById("otp-error").innerText = "";
    document.getElementById("location-error").innerText = "";
    document.querySelectorAll(".otp-box").forEach(box => box.value = "");
}

function sendOTP() {
    const phoneInput = document.getElementById("phone-input").value.trim();
    const errorEl = document.getElementById("phone-error");

    if (!/^[6-9]\d{9}$/.test(phoneInput)) {
        errorEl.innerText = "Please enter a valid 10-digit mobile number.";
        return;
    }

    userPhone = phoneInput;
    errorEl.innerText = "";
    document.getElementById("display-phone").innerText = userPhone;

    document.getElementById("step-phone").classList.remove("active-step");
    document.getElementById("step-otp").classList.add("active-step");
    document.getElementById("dot-2").classList.add("active");
    document.querySelectorAll(".otp-box")[0].focus();
}

function moveNext(el, index) {
    el.value = el.value.replace(/[^0-9]/g, "");
    const boxes = document.querySelectorAll(".otp-box");
    if (el.value && index < boxes.length - 1) {
        boxes[index + 1].focus();
    }
}

function verifyOTP() {
    const boxes = document.querySelectorAll(".otp-box");
    let otp = "";
    boxes.forEach(b => otp += b.value);

    const errorEl = document.getElementById("otp-error");
    if (otp.length < 4) {
        errorEl.innerText = "Please enter the 4-digit OTP.";
        return;
    }

    errorEl.innerText = "";
    document.getElementById("step-otp").classList.remove("active-step");
    document.getElementById("step-location").classList.add("active-step");
    document.getElementById("dot-3").classList.add("active");
}

function resetToPhone() {
    resetModalSteps();
}

function detectLocation() {
    const locInput = document.getElementById("location-input");
    const errorEl = document.getElementById("location-error");

    if (!navigator.geolocation) {
        errorEl.innerText = "Geolocation is not supported by your browser.";
        return;
    }

    locInput.value = "Fetching current location...";
    navigator.geolocation.getCurrentPosition(
        (pos) => {
            const lat = pos.coords.latitude.toFixed(5);
            const lng = pos.coords.longitude.toFixed(5);
            locInput.value = `GPS Coordinates: ${lat}, ${lng} (Verified Delivery Pin)`;
            errorEl.innerText = "";
        },
        () => {
            locInput.value = "";
            errorEl.innerText = "Location access denied. Please type your address manually.";
        }
    );
}

function confirmOrder() {
    const address = document.getElementById("location-input").value.trim();
    const errorEl = document.getElementById("location-error");

    if (address.length < 6) {
        errorEl.innerText = "Please enter a complete delivery address.";
        return;
    }

    errorEl.innerText = "";
    document.getElementById("step-location").classList.remove("active-step");
    document.getElementById("step-success").classList.add("active-step");

    document.getElementById("success-details").innerHTML = `
        <strong>${currentOrderItem.name}</strong> (₹${currentOrderItem.price})<br>
        Mobile: +91 ${userPhone}<br>
        Delivering to: ${address}
    `;
}