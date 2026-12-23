const rescues = [
  {
    title: "Our Latest Rescue: Baby Raccoons!",
    img: "images/carousel/babyraccoons.jpg",
    alt: "Baby raccoons Fizz and Bandit",
    desc: "Meet our latest rescues, Fizz and Bandit! These two little guys were found near an abandoned home.",
  },
  {
    title: "Recent Rescue: Barn Owl",
    img: "images/carousel/owl.jpg",
    alt: "Rescued barn owl",
    desc: "Oliver was brought in with a fractured wing and is making steady progress in our flight aviary.",
  },
  {
    title: "Recent Rescue: Red Fox Kit",
    img: "images/carousel/fox2.jpg",
    alt: "Rescued red fox",
    desc: "Rusty was found dehydrated near a roadside and is now thriving on a healthy diet before release.",
  },
];

let currentIndex = 0;
let isAnimating = false;

const titleEl = document.getElementById("rescue-title");
const imgEl = document.getElementById("rescue-img");
const descEl = document.getElementById("rescue-desc");
const dotsContainer = document.getElementById("rescue-dots");

// Create indicator dots based on number of rescues
rescues.forEach((_, index) => {
  const dot = document.createElement("button");
  dot.classList.add("dot");
  dot.setAttribute("aria-label", `View rescue ${index + 1}`);
  if (index === 0) dot.classList.add("active");

  dot.addEventListener("click", () => {
    const direction = index > currentIndex ? "next" : "prev";
    showSlide(index, direction);
  });

  dotsContainer.appendChild(dot);
});

function showSlide(index, direction = "next") {
  if (isAnimating) return;

  const newIndex = (index + rescues.length) % rescues.length;
  if (newIndex === currentIndex) return;

  isAnimating = true;
  currentIndex = newIndex;
  const item = rescues[currentIndex];

  // Update active dot immediately
  document.querySelectorAll(".dot").forEach((dot, i) => {
    dot.classList.toggle("active", i === currentIndex);
  });

  const outClass = direction === "next" ? "slide-out-left" : "slide-out-right";
  const prepareClass =
    direction === "next" ? "prepare-from-right" : "prepare-from-left";
  const elements = [titleEl, imgEl, descEl];

  // 1. Slide current content out
  elements.forEach((el) => el.classList.add(outClass));

  // 2. Swap content after slide-out finishes and prepare it on the opposite side
  setTimeout(() => {
    titleEl.textContent = item.title;
    descEl.textContent = item.desc;
    imgEl.alt = item.alt;

    elements.forEach((el) => {
      el.classList.remove(outClass);
      el.classList.add(prepareClass);
    });

    const slideIn = () => {
      void imgEl.offsetWidth; // Forces browser reflow before sliding in
      elements.forEach((el) => el.classList.remove(prepareClass));

      setTimeout(() => {
        isAnimating = false;
      }, 350);
    };

    imgEl.onload = slideIn;
    imgEl.src = item.img;

    if (imgEl.complete) {
      slideIn();
    }
  }, 260);
}

document.querySelector(".carousel-btn.prev").addEventListener("click", () => {
  showSlide(currentIndex - 1, "prev");
});

document.querySelector(".carousel-btn.next").addEventListener("click", () => {
  showSlide(currentIndex + 1, "next");
});
