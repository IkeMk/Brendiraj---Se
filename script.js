// Form and carousel logic
function handleForm(ev){
  ev.preventDefault();
  const name = ev.target.name.value;
  alert(`Благодариме, ${name}! Нашиот тим ќе ве контактира наскоро.`);
  ev.target.reset();
}
let currentTestimonial = 0;
function showTestimonial(i){
  const testimonials = document.querySelectorAll('.testimonial');
  testimonials.forEach((t, idx)=>{
    t.classList.toggle('active', idx===i);
  });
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
setInterval(nextTestimonial,5000);
