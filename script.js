document.addEventListener('DOMContentLoaded', function() {
    
    const contactForm = document.getElementById('contactForm');

    contactForm.addEventListener('submit', function(event) {
        
        event.preventDefault();

        const fullName = document.getElementById('fullName').value;
        const email = document.getElementById('email').value;
        const country = document.getElementById('country').value;
        const comments = document.getElementById('comments').value;

        if (fullName.trim() === '' || email.trim() === '' || country.trim() === '' || comments.trim() === '') {
            alert('Please fill in all fields before submitting.');
        } else {
            alert('Form submitted successfully!');
            
            contactForm.reset();
        }
    });
});