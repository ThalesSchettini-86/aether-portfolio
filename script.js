const menu_toggle = document.querySelector('.menu_toggle');
const site_nav = document.querySelector('.site_nav');
const nav_links = document.querySelectorAll('.site_nav a');
const SERVICE_ID = "service_ik6blzq";
const TEMPLATE_ID = "template_tkgrkqs";
const PUBLIC_KEY = "h69JsLTtrkC-TZl2S";
const form = document.getElementById("contact_form");
const form_status = document.getElementById("form_status");
const submit_button = form.querySelector("button[type='submit']");

menu_toggle.addEventListener('click', () => {
    const is_open = site_nav.classList.toggle('is-open');
    menu_toggle.setAttribute('aria-expanded', is_open);
    menu_toggle.setAttribute(
        'aria-label', is_open ? 'Close navigation menu' : 'Open navigation menu'
    );
});

nav_links.forEach(link => {
    link.addEventListener('click', () => {
        site_nav.classList.remove('is-open');
        menu_toggle.setAttribute('aria-expanded', 'false');
        menu_toggle.setAttribute('aria-label', 'Open navigation menu');
    });
});

document.addEventListener('keydown', event => {
    if(event.key === 'Escape'){
        site_nav.classList.remove('is-open');
        menu_toggle.setAttribute('aria-expanded', 'false');
        menu_toggle.setAttribute('aria-label', 'Open navigation menu');
        menu_toggle.focus();
    }
});

form.addEventListener("submit", function(event){
    event.preventDefault();
    submit_button.disabled = true;
    submit_button.textContent = "Sending...";
    form_status.textContent = "Sending your message...";

    emailjs.sendForm(
        SERVICE_ID,
        TEMPLATE_ID,
        form,
        PUBLIC_KEY
    )
    .then(function() {
        form_status.textContent = "Message sent successfully!";
        form.reset();
    })
    .catch(function(error) {
        console.error("EmailJS error:", error);
        form_status.textContent = "Something went wrong :( Please try again";
    })
    .finally(function() {
        submit_button.disabled = false;
        submit_button.textContent = "Submit";
    });
});