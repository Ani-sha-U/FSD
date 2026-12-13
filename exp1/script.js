
const form = document.getElementById('admissionForm');
const success = document.getElementById('success-message');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    let valid = true;

    const name = document.getElementById('fullName');
    const email = document.getElementById('email');
    const course = document.getElementById('course');
    const terms = document.getElementById('terms');

    const errors = {
        fullNameError: name.value.trim() ? '' : 'Full Name is required.',
        emailError: email.value.trim() ? '' : 'Email is required.',
        courseError: course.value ? '' : 'Please select a course.',
        termsError: terms.checked ? '' : 'You must accept the terms.'
    };

    for (let id in errors) {
        document.getElementById(id).textContent = errors[id];
        if (errors[id]) 
            valid = false;
    }

    success.classList.toggle('hidden', !valid);
});
