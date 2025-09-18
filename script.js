document.addEventListener('DOMContentLoaded', (event) => {
    const startButton = document.getElementById('startButton');

    startButton.addEventListener('click', () => {
        alert('Games will be here soon! Get ready to play!');
    });

    const quotes = [
        "🎮 Life is a game, play it with a smile!",
        "💖 Little wins bring the biggest smiles.",
        "🌸 Every level is a chance to shine.",
        "🕹️ Play. Laugh. Repeat.",
        "🌈 Games are better when played with joy."
    ];

    const quoteText = document.getElementById('quote-text');
    let currentQuoteIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeWriter() {
        const currentQuote = quotes[currentQuoteIndex];
        
        if (isDeleting) {
            // Erase characters
            charIndex--;
            quoteText.textContent = currentQuote.substring(0, charIndex);
        } else {
            // Type characters
            charIndex++;
            quoteText.textContent = currentQuote.substring(0, charIndex);
        }

        let typingSpeed = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === currentQuote.length) {
            typingSpeed = 2000; // Pause at the end of typing
            isDeleting = true;
        } else if (isDeleting && charIndex < 0) {
            isDeleting = false;
            currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;
            typingSpeed = 500; // Pause before starting to type the next quote
        }
        
        setTimeout(typeWriter, typingSpeed);
    }

    typeWriter();
});