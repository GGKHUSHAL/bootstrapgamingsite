
document.addEventListener("DOMContentLoaded", function () {

    let cardsToShow = 9;
    let newsItems = document.querySelectorAll(".news-item");
    let moreBtn = document.querySelector(".more-stories");

    for (let i = 0; i < cardsToShow && i < newsItems.length; i++) {
        newsItems[i].style.display = "block";
        newsItems[i].classList.add("fade-up");
    }

    moreBtn.addEventListener("click", function (e) {
        e.preventDefault();

        let hiddenCards = Array.from(newsItems).filter(card => {
            return window.getComputedStyle(card).display === "none";
        }).slice(0, 6);

        hiddenCards.forEach((card, index) => {
            setTimeout(() => {
                card.style.display = "block";
                card.classList.add("fade-up");
            }, index * 100);
        });

        let stillHidden = Array.from(newsItems).some(card => {
            return window.getComputedStyle(card).display === "none";
        });

        if (!stillHidden) {
            moreBtn.style.display = "none";
        }
    });

});


// Simple search interaction
const searchInput = document.getElementById("helpSearch");

searchInput.addEventListener("focus", () => {
  searchInput.parentElement.classList.add("active");
});

searchInput.addEventListener("blur", () => {
  searchInput.parentElement.classList.remove("active");
});

// Optional: press "/" to focus search
document.addEventListener("keydown", (e) => {
  if (e.key === "/") {
    e.preventDefault();
    searchInput.focus();
  }
});

// Click animation feedback
document.querySelectorAll(".solution-card").forEach(card => {
  card.addEventListener("click", () => {
    card.classList.add("clicked");
    setTimeout(() => card.classList.remove("clicked"), 300);
  });
});

const wrapper = document.getElementById("gamesWrapper");

wrapper.addEventListener("wheel", (e) => {
  e.preventDefault();
  wrapper.scrollLeft += e.deltaY;
});

document.querySelectorAll(".service-card").forEach(card=>{
  card.addEventListener("mouseenter",()=>{
    card.style.boxShadow="0 0 30px rgba(255,255,255,0.05)";
  });
  card.addEventListener("mouseleave",()=>{
    card.style.boxShadow="none";
  });
});


const btn = document.querySelector(".help-btn");

btn.addEventListener("mouseenter", () => {
  btn.style.transform = "scale(1.05)";
});

btn.addEventListener("mouseleave", () => {
  btn.style.transform = "scale(1)";
});

 document.getElementById('subscribeForm3').addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('nameInput').value;
    const email = document.getElementById('emailInput').value;
    alert(`Thank you ${name}! You are subscribed with ${email}`);
    const modal = bootstrap.Modal.getInstance(document.getElementById('subscriptionModal3'));
    modal.hide();
    this.reset();
  });