const menuButton=document.querySelector(".menu-toggle");
const nav=document.querySelector(".main-nav");
menuButton.addEventListener("click",()=>{
  const opened=nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded",String(opened));
  menuButton.textContent=opened?"✕":"☰";
});
document.querySelectorAll(".nav-content a").forEach(link=>link.addEventListener("click",()=>{
  if(innerWidth<=760){nav.classList.remove("open");menuButton.textContent="☰";menuButton.setAttribute("aria-expanded","false");}
}));
const slides=[...document.querySelectorAll(".slide")];
const dots=[...document.querySelectorAll(".dot")];
let current=0;
let timer;
function showSlide(index){
  current=(index+slides.length)%slides.length;
  slides.forEach((slide,i)=>slide.classList.toggle("active",i===current));
  dots.forEach((dot,i)=>dot.classList.toggle("active",i===current));
}
function restartTimer(){clearInterval(timer);timer=setInterval(()=>showSlide(current+1),6500);}
dots.forEach(dot=>dot.addEventListener("click",()=>{showSlide(Number(dot.dataset.slide));restartTimer();}));
document.querySelector(".slider-arrow.prev").addEventListener("click",()=>{showSlide(current-1);restartTimer();});
document.querySelector(".slider-arrow.next").addEventListener("click",()=>{showSlide(current+1);restartTimer();});
restartTimer();
document.querySelector("#searchForm").addEventListener("submit",event=>{
  event.preventDefault();
  const query=event.currentTarget.querySelector("input").value.trim();
  if(query) alert("البحث التجريبي عن: "+query);
});
document.querySelector(".language-button").addEventListener("click",()=>alert("هذه نسخة تعليمية باللغة العربية."));

/* معالج النموذج المضاف */
const contactForm = document.querySelector("#contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const fullName = this.fullName.value.trim();
    const email = this.email.value.trim();
    const phone = this.phone.value.trim();
    const message = this.message.value.trim();
    if (!fullName || !email || !phone || !message) {
      alert("الرجاء ملء جميع الحقول المطلوبة.");
      return;
    }
    alert(
      "تم استلام معلوماتك بنجاح:\n" +
      "الاسم: " + fullName + "\n" +
      "البريد الإلكتروني: " + email + "\n" +
      "الهاتف: " + phone + "\n" +
      "النص: " + message
    );
    this.reset();
  });
}