
/* ==========================================
   SUKHDA JYOTISH
   Complete Website JavaScript
   ========================================== */


/* 1. BUSINESS WHATSAPP NUMBER */

// India country code + business WhatsApp number

const WHATSAPP_NUMBER = "917696958960";


/* 2. AUTOMATIC COPYRIGHT YEAR */

// Get the copyright year element

const yearElement = document.getElementById("year");

// Display the current year automatically

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* 3. APPOINTMENT FORM AND WHATSAPP INTEGRATION */

// Select the appointment form

const appointmentForm = document.getElementById("appointmentForm");


if (appointmentForm) {

    appointmentForm.addEventListener("submit", function (event) {

        // Prevent the website from refreshing

        event.preventDefault();


        // Collect customer information

        const name = document.getElementById("name").value.trim();

        const phone = document.getElementById("phone").value.trim();

        const service = document.getElementById("service").value;

        const message = document.getElementById("message").value.trim();


        // Validate customer name

        if (!name) {

            alert("Please enter your name.");

            document.getElementById("name").focus();

            return;
        }


        // Validate customer's phone number

        if (!/^[0-9]{10}$/.test(phone)) {

            alert("Please enter a valid 10-digit phone number.");

            document.getElementById("phone").focus();

            return;
        }


        // Validate service selection

        if (!service) {

            alert("Please select a service.");

            document.getElementById("service").focus();

            return;
        }


        // Validate business WhatsApp number

        if (!/^[0-9]{10,15}$/.test(WHATSAPP_NUMBER)) {

            alert("Business WhatsApp number is not configured correctly.");

            return;
        }


        // Create the customer enquiry message

        const whatsappMessage =

            `Namaste Sukhda Jyotish,

I would like to request a consultation.

CUSTOMER DETAILS

Name: ${name}

Phone Number: ${phone}

Service Required: ${service}

Message: ${message || "No additional message provided."}

Thank you.`;


        // Convert the message into a WhatsApp URL

        const whatsappURL =

            `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;


        // Open WhatsApp in a new tab

        const whatsappWindow = window.open(
            whatsappURL,
            "_blank",
            "noopener,noreferrer"
        );


        // If the browser blocks the popup, open WhatsApp in the current tab

        if (!whatsappWindow) {

            window.location.href = whatsappURL;

        }

    });

}


/* 4. MOBILE NAVIGATION */

// Select all navigation links inside the mobile menu

const navigationLinks = document.querySelectorAll(

    "#navbarMenu .nav-link, #navbarMenu .btn"

);


// Find the Bootstrap navigation menu

const navbarMenu = document.getElementById("navbarMenu");


// Add click functionality to navigation links

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        // Check whether the mobile menu is currently being used

        if (
            navbarMenu &&
            window.innerWidth < 992 &&
            window.bootstrap
        ) {

            // Close the menu after selecting a link

            const collapse =

                window.bootstrap.Collapse.getOrCreateInstance(
                    navbarMenu,
                    { toggle: false }
                );

            collapse.hide();

        }

    });

});


/* 5. PHONE NUMBER INPUT RESTRICTION */

// Allow only digits in the phone number field

const phoneInput = document.getElementById("phone");

if (phoneInput) {

    phoneInput.addEventListener("input", function () {

        this.value = this.value
            .replace(/[^0-9]/g, "")
            .slice(0, 10);

    });

}


/* ==========================================
   END OF SUKHDA JYOTISH JAVASCRIPT
   ========================================== */

// ==========================================
// 6. SCROLL REVEAL ANIMATIONS
// ==========================================

const revealElements = document.querySelectorAll(
    "#about .about-photo, " +
    "#about .col-lg-6, " +
    ".service-card, " +
    ".feature-card, " +
    ".contact-info, " +
    ".contact-form"
);

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (
    reducedMotion ||
    !("IntersectionObserver" in window)
) {

    revealElements.forEach(function (element) {
        element.classList.add("is-visible");
    });

} else {

    const revealObserver = new IntersectionObserver(

        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12,
            rootMargin: "0px 0px -30px 0px"
        }

    );

    revealElements.forEach(function (element, index) {

        element.classList.add("reveal-on-scroll");

        // Slightly stagger the service and feature cards
        if (
            element.classList.contains("service-card") ||
            element.classList.contains("feature-card")
        ) {
            element.style.transitionDelay =
                `${(index % 3) * 120}ms`;
        }

        revealObserver.observe(element);

    });

}
