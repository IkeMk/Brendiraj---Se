function handleForm(ev) {
  ev.preventDefault();

  const form = ev.target;
  const btn = form.querySelector('button[type="submit"]');
  if (btn) btn.disabled = true;

  fetch('contact.php', {
    method: 'POST',
    body: new FormData(form)
  })
      .then(async (res) => {
        const data = await res.json().catch(() => null);
        if (res.ok && data && data.ok) {
          alert('Благодариме! Нашиот тим ќе ве контактира наскоро.');
          form.reset();
        } else {
          alert('Грешка при праќање. Пробај повторно.');
        }
      })
      .catch(() => {
        alert('Грешка при праќање. Пробај повторно.');
      })
      .finally(() => {
        if (btn) btn.disabled = false;
      });
}

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  if (form) form.addEventListener('submit', handleForm);

  const testimonials = document.querySelectorAll('.testimonial');
  if (testimonials.length > 0) setInterval(nextTestimonial, 5000);
});

let currentTestimonial = 0;
function showTestimonial(i){
  const testimonials = document.querySelectorAll('.testimonial');
  testimonials.forEach((t, idx)=> t.classList.toggle('active', idx===i));
}
function nextTestimonial(){
  const testimonials = document.querySelectorAll('.testimonial');
  currentTestimonial = (currentTestimonial+1)%testimonials.length;
  showTestimonial(currentTestimonial);
}
function prevTestimonial(){
  const testimonials = document.querySelectorAll('.testimonial');
  currentTestimonial = (currentTestimonial-1+testimonials.length)%testimonials.length;
  showTestimonial(currentTestimonial);
}
