// Tamam '.faq-item' (jin mein sawal aur jawab dono hain) ko select kiya
const faqItems = document.querySelectorAll('.faq-item');
// Search bar ko uski ID 'faq-search' ke zariye select kiya
const searchInput = document.getElementById('faq-search');
// Accordion (Click karne par sawal khulne ka logic)
faqItems.forEach(item => {
    // Har item ke andar se uska sawal (button) aur icon select kiya
    const question = item.querySelector('.faq-question');
    const icon = item.querySelector('.faq-icon');
    
    // Jab kisi sawal (button) par click ho, to ye function chalay
    question.addEventListener('click', () => {
        // Jis sawal par click kiya gaya hai, us par 'active' class lagaye ya hataye (Toggle)
        item.classList.toggle('active');
        // Agar item 'active' ho chuka hai, to icon ko '-' kar do
        if (item.classList.contains('active')) {
            icon.innerText = '-';
        } else {
            icon.innerText = '+';
        }
    });
});
//Jab user search bar mein kuch type kare ,to (keyup event),ye function chalay
searchInput.addEventListener('keyup', (e) => {
    // Jo kuch type kiya gaya hai, usay 'lowercase' (choti abc) mein convert kiya taake match karne mein aasani ho
    const searchTerm = e.target.value.toLowerCase();
    
    // Dobara har FAQ item par loop chalaya taake search ke mutabiq dikhaya ya chupaya ja sake
    faqItems.forEach(item => {
        
        // Sawal (question) aur Jawab (answer) ke andar maujood text ko lowercase mein nikal liya
        const questionText = item.querySelector('.faq-question').innerText.toLowerCase();
        const answerText = item.querySelector('.faq-answer').innerText.toLowerCase();
        
        // Check kiya ke kya search kiya gaya lafz (searchTerm) sawal ya jawab mein maujood hai?
        const matches = questionText.includes(searchTerm) || answerText.includes(searchTerm);
        
        // Agar lafz mil jata hai (matches is true)
        if (matches) {
            item.style.display = 'block'; // To wo sawal screen par dikhayen
        } else {
            item.style.display = 'none';  // Warna us sawal ko screen se chhupa (hide) dein
        }
    });
});