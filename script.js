// ================= MOBILE MENU =================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuBtn.setAttribute("aria-expanded", isOpen);

        menuBtn.textContent = isOpen ? "×" : "☰";

    });


    document.querySelectorAll(".nav-links a").forEach((link) => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuBtn.setAttribute("aria-expanded", "false");

            menuBtn.textContent = "☰";

        });

    });

}


// ================= LIGHTBOX =================

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxCategory = document.getElementById("lightboxCategory");
const lightboxClose = document.getElementById("lightboxClose");

const artworkButtons = document.querySelectorAll(
    ".art-image, .spiritual-image"
);


function openLightbox(image, title, category) {

    if (!lightbox || !lightboxImage) {
        return;
    }

    lightboxImage.src = image;
    lightboxImage.alt = title;

    if (lightboxTitle) {
        lightboxTitle.textContent = title;
    }

    if (lightboxCategory) {
        lightboxCategory.textContent = category;
    }

    lightbox.classList.add("active");

    lightbox.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";
}


function closeLightbox() {

    if (!lightbox) {
        return;
    }

    lightbox.classList.remove("active");

    lightbox.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    if (lightboxImage) {
        lightboxImage.src = "";
    }
}


// Open artwork

artworkButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const image = button.getAttribute("data-image");
        const title = button.getAttribute("data-title");
        const category = button.getAttribute("data-category");

        openLightbox(image, title, category);

    });

});


// Close button

if (lightboxClose) {

    lightboxClose.addEventListener("click", () => {

        closeLightbox();

    });

}


// Close when clicking outside image

if (lightbox) {

    lightbox.addEventListener("click", (event) => {

        if (event.target === lightbox) {

            closeLightbox();

        }

    });

}


// Close with Escape key

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        closeLightbox();

    }

});


// ================= WHATSAPP =================

// Replace the number below with the artist's WhatsApp number
// when you are ready.

const whatsappBtn = document.getElementById("whatsappBtn");

if (whatsappBtn) {

    whatsappBtn.addEventListener("click", (event) => {

        event.preventDefault();

        const phoneNumber = "923009434319";

        const message =
            "Hello Canvas & Soul Arts! I am interested in your artwork.";

        if (!phoneNumber) {

            alert(
                "WhatsApp contact will be added soon. Please use the email option for now."
            );

            return;

        }

        const whatsappURL =
            "https://wa.me/" +
            phoneNumber +
            "?text=" +
            encodeURIComponent(message);

        window.open(
            whatsappURL,
            "_blank",
            "noopener,noreferrer"
        );

    });

}


// ================= CURRENT YEAR =================

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent =
        new Date().getFullYear();

}
