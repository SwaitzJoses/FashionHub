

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