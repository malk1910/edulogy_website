// LOADER

window.addEventListener("load", function() {
    const loader = document.getElementById("loader");
    const mainContent = document.getElementById("main-content");

    
    setTimeout(() => {
        loader.style.display = "none";
        mainContent.style.display = "block";
    }, 1000); 
});


// THE NAVBARS IN SCROLLING

const topNavbar = document.querySelector('.top-navbar');
const bottomNavbar = document.querySelector('.bottom-navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    topNavbar.classList.add('hide-top');
    bottomNavbar.classList.add('show-bottom');
  } else {
    topNavbar.classList.remove('hide-top');
    bottomNavbar.classList.remove('show-bottom');
  }
});

// BURGER BARS
const burger = document.querySelector('.burger-lines');
const menu = document.querySelector('.menu-bar');

if (burger && menu) {
  burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    menu.classList.toggle('active');
  });
}



document.querySelectorAll(".dropbtn").forEach(btn => {
    btn.addEventListener("click", function () {
      const parentLi = this.parentElement;
  
      parentLi.classList.toggle("active");
    });
  });
  
// document.querySelectorAll(".dropbtn").forEach(btn => {
//   btn.onclick = function () {
//     this.classList.toggle("show");
//   };
// });

// const track = document.querySelector(".cards-track");
// const next = document.querySelector(".arrow.right");
// const prev = document.querySelector(".arrow.left");

// let position = 0;

// next.onclick = () => {
//   position -= 280;
//   track.style.transform = `translateX(${position}px)`;
// };

// prev.onclick = () => {
//   position += 280;
//   track.style.transform = `translateX(${position}px)`;
// };


// THE SLIDER IN COURSE SECTION
const track = document.querySelector(".cards-track");
const next = document.querySelector(".arrow.right");
const prev = document.querySelector(".arrow.left");

const cardWidth = 280;
let position = 0;

track.innerHTML += track.innerHTML;

next.onclick = () => {
  position -= cardWidth;
  track.style.transition = "0.4s";
  track.style.transform = `translateX(${position}px)`;

  if (Math.abs(position) >= track.children.length / 2 * cardWidth) {
    setTimeout(() => {
      track.style.transition = "none";
      position = 0;
      track.style.transform = `translateX(${position}px)`;
    }, 400);
  }
};

prev.onclick = () => {
  if (position === 0) {
    track.style.transition = "none";
    position = -(track.children.length / 2) * cardWidth;
    track.style.transform = `translateX(${position}px)`;
  }
  setTimeout(() => {
    track.style.transition = "0.4s";
    position += cardWidth;
    track.style.transform = `translateX(${position}px)`;
  }, 20);
};


// STATISTICS SECTION

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
  let start = 60;
  const target = +counter.dataset.target;
  const speed = 30; 

  const updateCounter = () => {
    const increment = Math.ceil((target - start) / speed);

    if (start < target) {
      start += increment;
      counter.innerText = start;
      setTimeout(updateCounter, 40);
    } else {
      counter.innerText = target;
    }
  };

  updateCounter();
});


