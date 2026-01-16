 let lastScroll = 0;
  const topbar = document.querySelector('.topbar');
  window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;
    if (currentScroll > lastScroll && currentScroll > 700) {
      topbar.style.top = "-80px";
    } else {
      topbar.style.top = "0";
    }
    lastScroll = currentScroll;
  });

  // Subscription Modal
  document.getElementById('subscribeForm').addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('nameInput').value;
    const email = document.getElementById('emailInput').value;
    alert(`Thank you ${name}! You are subscribed with ${email}`);
    const modal = bootstrap.Modal.getInstance(document.getElementById('subscriptionModal'));
    modal.hide();
    this.reset();
  });

  // Scroll animations
  const scrollElements = document.querySelectorAll(".scroll-left, .scroll-right");

  const elementInView = (el, offset = 0) => {
    const elementTop = el.getBoundingClientRect().top;
    return elementTop <= (window.innerHeight || document.documentElement.clientHeight) - offset;
  };

  const displayScrollElement = (element) => element.classList.add("show");
  const hideScrollElement = (element) => element.classList.remove("show");

  const handleScrollAnimation = () => {
    scrollElements.forEach(el => {
      if (elementInView(el, 100)) displayScrollElement(el);
      else hideScrollElement(el);
    });
  };

  window.addEventListener("scroll", handleScrollAnimation);
  // trigger on page load
  handleScrollAnimation();

    document.getElementById('subscribeForm2').addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('nameInput').value;
    const email = document.getElementById('emailInput').value;
    alert(`Thank you ${name}! You are subscribed with ${email}`);
    const modal = bootstrap.Modal.getInstance(document.getElementById('subscriptionModal2'));
    modal.hide();
    this.reset();
  });
  