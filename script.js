const hamburger = document.querySelector(".hamburger")
const navLinks = document.querySelector(".nav-links")

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active")
  hamburger.classList.toggle("active")
})

// Close menu when link is clicked
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active")
    hamburger.classList.remove("active")
  })
})

// Smooth scrolling for nav links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({ behavior: "smooth" })
    }
  })
})

const contactForm = document.getElementById("contactForm")
contactForm.addEventListener("submit", (e) => {
  e.preventDefault()

  const formData = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    subject: document.getElementById("subject").value,
    message: document.getElementById("message").value,
  }

  // Validate form data
  if (!formData.name || !formData.email || !formData.subject || !formData.message) {
    alert("Please fill in all fields.")
    return
  }

  console.log("[v0] Form submitted:", formData)
  alert("Thank you for your message! I will get back to you soon.")
  contactForm.reset()
})

const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.animation = "fadeIn 0.8s ease-out forwards"
      entry.target.style.opacity = "1"
    }
  })
}, observerOptions)

// Observe various card elements
document.querySelectorAll(".project-card").forEach((card) => {
  observer.observe(card)
})

document.querySelectorAll(".skill-card").forEach((card) => {
  observer.observe(card)
})

document.querySelectorAll(".dashboard-item").forEach((item) => {
  observer.observe(item)
})

document.querySelectorAll(".cert-card").forEach((card) => {
  observer.observe(card)
})

document.querySelectorAll(".about-card").forEach((card) => {
  observer.observe(card)
})

window.addEventListener("scroll", () => {
  let current = ""
  const sections = document.querySelectorAll("section")

  sections.forEach((section) => {
    const sectionTop = section.offsetTop
    const sectionHeight = section.clientHeight
    if (scrollY >= sectionTop - 200) {
      current = section.getAttribute("id")
    }
  })

  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.classList.remove("active")
    if (link.getAttribute("href").slice(1) === current) {
      link.classList.add("active")
    }
  })
})

window.addEventListener("scroll", () => {
  const hero = document.querySelector(".hero-visual")
  if (hero) {
    hero.style.transform = `translateY(${window.scrollY * 0.5}px)`
  }
})

function animateCounters() {
  const statNumbers = document.querySelectorAll(".stat-number")

  statNumbers.forEach((stat) => {
    const finalValue = stat.textContent
    const numericValue = Number.parseInt(finalValue.replace(/\D/g, ""))
    const suffix = finalValue.replace(/[0-9]/g, "")

    let currentValue = 0
    const increment = Math.ceil(numericValue / 50)

    const interval = setInterval(() => {
      currentValue += increment
      if (currentValue >= numericValue) {
        stat.textContent = finalValue
        clearInterval(interval)
      } else {
        stat.textContent = currentValue + suffix
      }
    }, 30)
  })
}

// Trigger counter animation when stats section is visible
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !entry.target.classList.contains("animated")) {
        animateCounters()
        entry.target.classList.add("animated")
        statsObserver.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.5 },
)

const statsSection = document.querySelector(".stats")
if (statsSection) {
  statsObserver.observe(statsSection)
}

window.addEventListener("load", () => {
  document.body.style.opacity = "1"
})

document.addEventListener("DOMContentLoaded", () => {
  const profilePhoto = document.getElementById("profilePhoto")

  // Uncomment and update the URL below with your profile photo
  // profilePhoto.src = 'YOUR_PROFILE_PHOTO_URL_HERE';

  // Function to update project image URLs
  window.updateProjectImage = (index, imageUrl) => {
    const projectImages = document.querySelectorAll(".project-image-url")
    if (projectImages[index]) {
      projectImages[index].src = imageUrl
    }
  }

  // Initialize first image as active when page loads
  document.querySelectorAll(".project-gallery").forEach((gallery) => {
    const firstImage = gallery.querySelector("img")
    if (firstImage) {
      firstImage.classList.add("active")
    }
  })

  // Add click handlers to gallery containers for updating images
  document.querySelectorAll(".gallery-container").forEach((container) => {
    container.addEventListener("click", (e) => {
      // Check if clicking on a specific image
      if (e.target.tagName === "IMG") {
        const imageUrl = prompt("Enter the new image URL for this screenshot:")
        if (imageUrl) {
          e.target.src = imageUrl
        }
      }
    })
  })
})

function downloadResume() {
  const resumeUrl = "./resume.pdf"; 

  fetch(resumeUrl)
    .then((response) => {
      if (!response.ok) throw new Error("Resume file not found");
      return response.blob();
    })
    .then((blob) => {
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "Prem_Raj_Resume.pdf"; 
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    })
    .catch((error) => {
      console.error("Download failed:", error);
      alert("Resume file not found. Please make sure resume.pdf is in the same folder as index.html");
    });
}


document.querySelectorAll(".project-image-container").forEach((container, index) => {
  container.addEventListener("click", function () {
    const imageUrl = prompt("Enter the image URL for this project screenshot:")
    if (imageUrl) {
      const img = this.querySelector(".project-image-url")
      img.src = imageUrl
    }
  })
})

function showImage(dotElement, imageIndex) {
  // Get the parent project card
  const projectCard = dotElement.closest(".project-card")
  const galleryContainer = projectCard.querySelector(".gallery-container")
  const images = galleryContainer.querySelectorAll("img")
  const dots = projectCard.querySelectorAll(".dot")

  // Remove active class from all images and dots
  images.forEach((img) => img.classList.remove("active"))
  dots.forEach((dot) => dot.classList.remove("active"))

  // Add active class to selected image and dot
  images[imageIndex].classList.add("active")
  dotElement.classList.add("active")
}

function updateCertImage(imgElement) {
  const imageUrl = prompt("Enter the certificate image URL (JPG, PNG):")
  if (imageUrl) {
    imgElement.src = imageUrl
    imgElement.style.objectFit = "cover"
  }
}

// Education Section
document.addEventListener("DOMContentLoaded", () => {
            const educationItems = document.querySelectorAll(".education-item");
            const observerOptions = {
                threshold: 0.1,
                rootMargin: "0px 0px -100px 0px",
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = "1";
                        observer.unobserve(entry.target);
                    }
                });
            }, observerOptions);

            educationItems.forEach((item) => {
                observer.observe(item);
            });

            // Add click interaction to education items
            educationItems.forEach((item) => {
                item.addEventListener("click", function () {
                    this.classList.toggle("expanded");
                    const content = this.querySelector(".item-content");
                    content.style.transform = this.classList.contains("expanded") ? "scale(1.05)" : "scale(1)";
                });
            });
        });
        // sending mail via nodemailer
        document.getElementById("contact-form")
        .addEventListener("submit", async function (e) {
  e.preventDefault();

  const data = {
    name: document.querySelector("input[name='name']").value,
    email: document.querySelector("input[name='email']").value,
    projectType: document.querySelector("select[name='projectType']").value,
    message: document.querySelector("textarea[name='message']").value,
  };

  try {
    const response = await fetch("/api/sendEmail", {
      method: "POST",   // 🔥 IMPORTANT
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();
    alert(result.message);

  } catch (error) {
    alert("Something went wrong");
  }
});
