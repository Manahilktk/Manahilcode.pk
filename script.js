// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      target.scrollIntoView({ behavior: 'smooth' });
    });
  });
  
  // Simple sendMessage placeholder
  function sendMessage() {
    alert("Message sent! I'll contact you soon.");
  }
  const mobileBtn = document.getElementById('mobileBtn');
mobileBtn.addEventListener('click', ()=>{ alert('Mobile menu demo: Use the top links'); });

function sendMessage(){
  const name = document.getElementById('name').value || 'Name not provided';
  const contactinfo = document.getElementById('contactinfo').value || '';
  const message = document.getElementById('message').value || '';
  const subject = encodeURIComponent('New Contact — ' + name);
  const body = encodeURIComponent('Contact: ' + contactinfo + '\n\n' + message);
  window.location.href = `mailto:your.email@example.com?subject=${subject}&body=${body}`;
}

const elements = document.querySelectorAll('.wow-slide');
window.addEventListener('scroll', ()=>{
  const triggerBottom = window.innerHeight * 0.85;
  elements.forEach(el => { if(el.getBoundingClientRect().top < triggerBottom){ el.classList.add('show'); } });
});

// Interactive floating elements on cursor move
const floatingEls = document.querySelectorAll('.floating');
document.addEventListener('mousemove', e => {
  const x = e.clientX / window.innerWidth - 0.5;
  const y = e.clientY / window.innerHeight - 0.5;
  floatingEls.forEach((el, idx) => {
    const factor = (idx + 1) * 15;
    el.style.transform = `translate(${x*factor}px, ${y*factor}px)`;
  });
});
// Optional: Fade-in effect when the extra content comes into viewport
const extraSection = document.querySelector('#extra-content');

function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return rect.top < window.innerHeight && rect.bottom >= 0;
}

function checkExtraSection() {
  if (isInViewport(extraSection)) {
    extraSection.classList.add('animate__fadeInUp');
    window.removeEventListener('scroll', checkExtraSection);
  }
}

window.addEventListener('scroll', checkExtraSection);
checkExtraSection(); // Initial check in case already in view
const chatToggle = document.getElementById('chatToggle');
const chatBox = document.getElementById('chatBox');
const chatInput = document.getElementById('chatInput');
const chatMessages = document.getElementById('chatMessages');
const sendBtn = document.getElementById('sendBtn');
 

document.addEventListener("DOMContentLoaded", function() {
    const chatToggle = document.getElementById('chatToggle');
    const chatBox = document.getElementById('chatBox');
    const chatInput = document.getElementById('chatInput');
    const chatMessages = document.getElementById('chatMessages');
    const sendBtn = document.getElementById('sendBtn');
  
    // Chatbox open/close
    chatToggle.addEventListener('click', () => {
      chatBox.classList.toggle('show');
      chatInput.focus();
    });
  
    // Send message on button click or Enter
    sendBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') sendMessage();
    });
  
    function sendMessage() {
      const msg = chatInput.value.trim();
      if (!msg) return;
  
      // User message
      const userDiv = document.createElement('div');
      userDiv.classList.add('user');
      userDiv.textContent = msg;
      chatMessages.appendChild(userDiv);
  
      // Bot reply
      const botDiv = document.createElement('div');
      botDiv.classList.add('bot');
      botDiv.textContent = getBotReply(msg);
      chatMessages.appendChild(botDiv);
  
      // Scroll to bottom
      chatMessages.scrollTop = chatMessages.scrollHeight;
  
      // Clear input
      chatInput.value = '';
    }
  
    function getBotReply(msg) {
      const text = msg.toLowerCase();
  
      if (text.includes('hello') || text.includes('hi')) return 'Hello! 👋 How can I help you today?';
      if (text.includes('website')) return 'I can help build or update your website! 🚀';
      if (text.includes('portfolio')) return 'Check my portfolio section to see my projects!';
      if (text.includes('contact')) return 'You can reach me via the contact form or chat here!';
  
      // Fallback reply if keywords not matched
      return "For any urgent queries, feel free to contact Manahil KTK directly—she's ready to help!";
    }
  });
   
  // Social icons click animation
document.querySelectorAll('.social-icon').forEach(icon => {
    icon.addEventListener('click', () => {
      icon.style.transform = 'scale(1.5) rotate(15deg)';
      setTimeout(() => {
        icon.style.transform = 'scale(1) rotate(0deg)';
      }, 300);
    });
  });
  const likeBtn = document.getElementById('likeBtn');

likeBtn.addEventListener('click', () => {
  likeBtn.style.transform = 'scale(1.5)';
  setTimeout(() => { likeBtn.style.transform = 'scale(1)'; }, 200);

  // Confetti
  confetti({
    particleCount: 150,
    spread: 120,
    origin: { y: 0.6 },
    colors: ['#ff4081','#7c4dff','#00f7ff','#ffd700','#ff6ec7','#42f584']
  });
});
 
// Global visitor counter using countapi.xyz
fetch('https://api.countapi.xyz/hit/manahilktk/websitevisits')
  .then(res => res.json())
  .then(data => {
    document.getElementById('visitCount').innerText = data.value;
  })
  .catch(err => {
    console.error('Visitor counter failed', err);
  });



  document.addEventListener('DOMContentLoaded', () => {
  
    // Quiz buttons
    const buttons = document.querySelectorAll('.quiz-btn');
  
    // Popup elements
    const quizPopup = document.getElementById('quizPopup');
    const quizMessage = document.getElementById('quizMessage');
    const closePopup = document.getElementById('closePopup');
  
    // Sound elements
    const correctSound = document.getElementById('correctSound');
    const wrongSound = document.getElementById('wrongSound');
  
    // Add click listeners to quiz buttons
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        
        if(btn.dataset.answer === 'correct'){
          // Correct answer
          correctSound.play();
          quizMessage.textContent = "Yehh! 🎉 Correct answer!";
  
          // Confetti effect
          confetti({
            particleCount: 150,
            spread: 120,
            origin: { y: 0.6 },
            colors: ['#ff4081','#7c4dff','#00f7ff','#ffd700','#ff6ec7','#42f584']
          });
  
        } else {
          // Wrong answer
          wrongSound.play();
          quizMessage.textContent = "Ohh noo! 😅 Try again!";
        }
  
        // Show popup
        quizPopup.style.display = 'block';
      });
    });
  
    // Close popup
    closePopup.addEventListener('click', () => {
      quizPopup.style.display = 'none';
    });
  
  });
   
  // Optional: If you want click to do something like redirect
document.querySelector('.floating-box-left').addEventListener('click', () => {
    // Example: redirect to email or contact page
    window.location.href = "mailto:manahilirshad221@gamil.com";
  });
     
// EmailJS integration
// Add your EmailJS userID, serviceID, templateID
emailjs.init("YOUR_USER_ID");

const form = document.getElementById("contactForm");
const message = document.getElementById("formMessage");

form.addEventListener("submit", function(event) {
  event.preventDefault();
  
  emailjs.sendForm("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", this)
    .then(() => {
      message.style.display = "block";
      form.reset();
      setTimeout(() => { modal.style.display = "none"; message.style.display = "none"; }, 5000);
    }, (err) => {
      alert("Oops! Something went wrong. Please try again later.");
      console.error(err);
    });
});
document.querySelector(".form-popup").classList.add("active");
