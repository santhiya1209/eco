/*login*/
document.getElementById('loginForm').addEventListener('submit', function(event) {
    // Prevent the default form submission
    event.preventDefault(); 

    // Get the popup element
    const popup = document.getElementById('popup');
    
    // Display the popup
    popup.style.display = 'flex';

    // Hide the popup after 3 seconds
    setTimeout(() => {
        popup.style.display = 'none';
    }, 3000); 
});

/*signin*/
document.getElementById('signInForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the form from submitting normally

    // Get input values
    const password = document.getElementById('password').value;
    const retypePassword = document.getElementById('retypePassword').value;

    // Password validation
    if (password !== retypePassword) {
        alert('Password and Retype Password do not match.');
        return; // Stop the function if passwords don't match
    }

    // Display the success popup
    const popup = document.getElementById('success-popup');
    popup.style.display = 'block';

    // Hide the popup after 3 seconds
    setTimeout(function() {
        popup.style.display = 'none';
        // Clear the form
        document.getElementById('signInForm').reset();
    }, 3000);
});
/*faq*/
document.addEventListener('DOMContentLoaded', () => {
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.closest('.faq-item');
            faqItem.classList.toggle('active');
        });
    });
});
/*images*/
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('.gallery-img');
    let currentIndex = 0;

    function changeImage() {
        // Remove 'active' class from all images
        images.forEach(img => img.classList.remove('active'));

        // Add 'active' class to the next image
        images[currentIndex].classList.add('active');

        // Update index to show the next image, looping back to the start
        currentIndex = (currentIndex + 1) % images.length;
    }

    // Set the first image to be active initially
    images[currentIndex].classList.add('active');

    // Change image every 3 seconds (3000 milliseconds)
    setInterval(changeImage, 3000);
});