document.addEventListener('DOMContentLoaded', () => {
    // Select elements
    const inputText = document.getElementById('inputText');
    const encryptBtn = document.getElementById('encryptBtn');
    const resultCard = document.getElementById('resultCard');
    const ciphertextOutput = document.getElementById('ciphertextOutput');

    // Check if we are on a page with encryption elements
    if (!inputText || !encryptBtn) return;

    // Simple hash function to simulate AES output (deterministic hex string)
    function simulateAES128(text) {
        if (!text) return "";
        
        // Create a simple hash simulation
        let hash = 0;
        for (let i = 0; i < text.length; i++) {
            const char = text.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; // Convert to 32bit integer
        }
        
        // Generate a 32-character hex string (128 bits)
        // We use the hash as a seed and add some randomness based on length
        // to make it look like a real encryption block
        let hex = "";
        const seed = Math.abs(hash) + text.length;
        
        for (let i = 0; i < 32; i++) {
            // Pseudo-random generation based on seed
            const val = (seed * (i + 1) * 12345) % 4096;
            hex += val.toString(16).padStart(4, '0');
        }
        
        return hex;
    }

    // Handle Encryption Click
    encryptBtn.addEventListener('click', () => {
        const text = inputText.value.trim();
        
        if (!text) {
            alert("Please enter some text to encrypt.");
            return;
        }

        // Simulate processing delay for realism
        encryptBtn.textContent = "Encrypting...";
        encryptBtn.disabled = true;

        setTimeout(() => {
            const encryptedText = simulateAES128(text);
            
            // Update UI
            ciphertextOutput.textContent = encryptedText;
            resultCard.style.display = 'block';
            
            // Reset button
            encryptBtn.textContent = "Encrypt";
            encryptBtn.disabled = false;
            
            // Scroll to result on mobile
            if (window.innerWidth < 768) {
                resultCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        }, 800); // 800ms delay to simulate hardware processing
    });
});
