

const cards = document.querySelectorAll(".whatsapp-card");

cards.forEach(card => {
    card.addEventListener("click", () => {

        const message =
            "Hi Fashion Hub,%0AI saw your collection on the website and would like to join the Fashion Hub WhatsApp group.";

        window.open(
            `https://wa.me/919884360491?text=${message}`,
            "_blank"
        );
    });
});


const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("active");
});

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
    });
});