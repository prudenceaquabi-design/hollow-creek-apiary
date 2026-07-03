const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

navToggle.addEventListener("click", function() {
  navMenu.classList.toggle("open");
});
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function() {
  if (window.scrollY > 300) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});
backToTop.addEventListener("click", function() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
const statNumbers = document.querySelectorAll(".stat-number");

statNumbers.forEach(function(stat) {
  const target = Number(stat.dataset.target);
  let current = 0;

  const counter = setInterval(function() {
    current = current + 1;
    stat.textContent = current;

    if (current >= target) {
      clearInterval(counter);
    }
  }, 50);
});
const filterButtons = document.querySelectorAll(".filter-btn");
const honeyCards = document.querySelectorAll(".honey-card");

console.log(filterButtons);
console.log(honeyCards);

filterButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    const filter = button.dataset.filter;

    filterButtons.forEach(function(btn) {
      btn.classList.remove("active");
    });
    button.classList.add("active");

    honeyCards.forEach(function(card) {
      const category = card.dataset.category;

      if (filter === "all" || category === filter) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const messageError = document.getElementById("messageError");

  let isValid = true;

  if (name === "") {
    nameError.textContent = "Please enter your name.";
    isValid = false;
  } else {
    nameError.textContent = "";
  }

  if (email === "") {
    emailError.textContent = "Please enter your email.";
    isValid = false;
  } else {
    emailError.textContent = "";
  }

  if (message === "") {
    messageError.textContent = "Please enter a message.";
    isValid = false;
  } else {
    messageError.textContent = "";
  }

  if (isValid) {
    const formData = new FormData(contactForm);

    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    })
    .then(function(response) {
      return response.json();
    })
    .then(function(data) {
      console.log(data);
      alert("Message sent! We'll get back to you soon.");
      contactForm.reset();
    })
    .catch(function(error) {
      console.log(error);
      alert("Something went wrong. Please try again.");
    });
  }
});
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(function(item) {
  const question = item.querySelector(".faq-question");

  question.addEventListener("click", function() {
    const isOpen = item.classList.contains("open");

    faqItems.forEach(function(faq) {
      faq.classList.remove("open");
    });

    if (!isOpen) {
      item.classList.add("open");
    }
  });
});
const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
});

revealElements.forEach(function(el) {
  observer.observe(el);
});