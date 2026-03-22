const para = document.querySelector("p");
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const originalText = para.innerText;
let interval = null;

para.addEventListener("mouseenter", () => {
    let iteration = 0;
    
    clearInterval(interval);

    para.classList.add("shuffling");
    
    interval = setInterval(() => {
        para.innerText = originalText
            .split("")
            .map((letter, index) => {
                // If we've reached this index, show the real letter
                if (index < iteration) {
                    return originalText[index];
                }
                // Otherwise, keep it random
                return alphabet[Math.floor(Math.random() * 26)];
            })
            .join("");
        
        // Stop when we've cycled through the whole length
        if (iteration >= originalText.length) { 
            clearInterval(interval);
        }
        
        // This controls the speed of the "locking" (0.3 = fast, 0.1 = slow)
        iteration += 1 / 3; 
    }, 30);
});

para.addEventListener("mouseleave", () => {
    clearInterval(interval);
    para.innerText = originalText;
    para.classList.remove("shuffling");
});