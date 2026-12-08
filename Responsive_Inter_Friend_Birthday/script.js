
const FRIEND_NAME = "Chandrakala";
const SECRET_PIN = "2007";


// PAGE NAVIGATION

const pages = document.querySelectorAll(".page");

function showPage(pageId) {

  pages.forEach(function(page) {
    page.classList.remove("active");
  });

  document.getElementById(pageId).classList.add("active");

  window.scrollTo(0, 0);

  if (pageId === "scratchPage" && !scratchDone) {
    requestAnimationFrame(drawScratchLayer);
  }

  if (pageId === "memoryPage") {
    updatePhotoCards();
  }

}


// FRIEND'S NAME

document.querySelectorAll(".friend-name").forEach(function(item) {
  item.textContent = FRIEND_NAME;
});


// PIN UNLOCK

document.getElementById("unlockBtn").addEventListener("click", function() {

  const pin = document.getElementById("pinInput").value;

  const error = document.getElementById("pinError");

  if (pin === SECRET_PIN) {

    error.textContent = "";

    showPage("welcomePage");

  } else {

    error.textContent = "Oops! That's not the right PIN. Try again ❤️";

  }

});


document.getElementById("pinInput").addEventListener("keydown", function(event) {

  if (event.key === "Enter") {
    document.getElementById("unlockBtn").click();
  }

});


// NEXT BUTTONS

document.querySelectorAll("[data-next]").forEach(function(button) {

  button.addEventListener("click", function() {

    showPage(button.dataset.next);

  });

});


// SIX PHOTO ANIMATION

const photoCards = document.querySelectorAll(".photo-card");

const photoCounter = document.getElementById("photoCounter");

let currentPhoto = 0;


function updatePhotoCards() {

  const total = photoCards.length;

  photoCards.forEach(function(card, index) {

    card.classList.remove(
      "active-photo",
      "left-photo",
      "right-photo",
      "far-left",
      "far-right",
      "hidden-photo"
    );

    let difference = (index - currentPhoto + total) % total;

    if (difference > total / 2) {
      difference -= total;
    }

    if (difference === 0) {

      card.classList.add("active-photo");

    } else if (difference === -1) {

      card.classList.add("left-photo");

    } else if (difference === 1) {

      card.classList.add("right-photo");

    } else if (difference === -2) {

      card.classList.add("far-left");

    } else if (difference === 2) {

      card.classList.add("far-right");

    } else {

      card.classList.add("hidden-photo");

    }

  });

  photoCounter.textContent = (currentPhoto + 1) + " / " + total;

}


function nextPhoto() {

  currentPhoto = (currentPhoto + 1) % photoCards.length;

  updatePhotoCards();

}


function previousPhoto() {

  currentPhoto =
    (currentPhoto - 1 + photoCards.length) % photoCards.length;

  updatePhotoCards();

}


photoCards.forEach(function(card, index) {

  card.addEventListener("click", function() {

    currentPhoto = index;

    updatePhotoCards();

  });

});


document.getElementById("photoNext").addEventListener("click", nextPhoto);

document.getElementById("photoPrev").addEventListener("click", previousPhoto);


// MOBILE PHOTO SWIPE

const photoStage = document.getElementById("photoStage");

let touchStartX = 0;


photoStage.addEventListener("touchstart", function(event) {

  touchStartX = event.changedTouches[0].screenX;

}, { passive: true });


photoStage.addEventListener("touchend", function(event) {

  const touchEndX = event.changedTouches[0].screenX;

  const difference = touchEndX - touchStartX;

  if (Math.abs(difference) > 40) {

    if (difference < 0) {
      nextPhoto();
    } else {
      previousPhoto();
    }

  }

}, { passive: true });


updatePhotoCards();


// FOUR FRIENDSHIP HEARTS

const friendshipMessages = [

  "Can you believe our friendship is almost entering its 6th year? What started as a simple friendship has become one of the most beautiful parts of my life. I would choose this bond a thousand times again. ❤️",

  "All our silly talks, endless laughter, little fights, college memories and crazy moments are treasures I will never forget. Even the smallest moments became special because we shared them together. 🥹",

  "Our trio will always have a special place in my heart. Three different personalities, countless memories and one beautiful friendship. No distance or busy schedule can erase what we share. 🌙",

  "This is just the beginning! More birthdays, more trips, more pictures, more laughter and countless memories are waiting for us. Here's to our almost 6th year and a lifetime of friendship. Love you always! 💗"

];


const heartItems = document.querySelectorAll(".heart-item");

const messageDisplay = document.getElementById("balloonMessage");

const messageCount = document.getElementById("balloonCount");

const continueButton = document.getElementById("balloonContinue");

let discoveredMessages = 0;


heartItems.forEach(function(heart, index) {

  heart.addEventListener("click", function() {

    if (heart.classList.contains("selected")) {
      return;
    }

    heart.classList.add("selected");

    discoveredMessages++;

    messageDisplay.textContent = friendshipMessages[index];

    messageDisplay.style.animation = "none";

    messageDisplay.offsetHeight;

    messageDisplay.style.animation = "messageAppear 0.5s ease";

    messageCount.textContent =
      discoveredMessages + " / 4 messages discovered";

    if (discoveredMessages === 4) {

      messageDisplay.textContent =
        "Four little messages, one big feeling: I'm so lucky to have you in my life. Here's to forever, Chandrakala! ❤️";

      continueButton.classList.remove("hidden");

    }

  });

});


function resetFriendshipHearts() {

  discoveredMessages = 0;

  heartItems.forEach(function(heart) {

    heart.classList.remove("selected");

  });

  messageDisplay.textContent =
    "Choose a heart and discover a message waiting just for you. 💌";

  messageCount.textContent = "0 / 4 messages discovered";

  continueButton.classList.add("hidden");

}


// SCRATCH CARD

const scratchCanvas = document.getElementById("scratchLayer");

const scratchContext = scratchCanvas.getContext("2d");

let scratchDone = false;

let isScratching = false;


function drawScratchLayer() {

  if (scratchDone) {
    return;
  }

  const rect = scratchCanvas.getBoundingClientRect();

  if (!rect.width || !rect.height) {
    return;
  }

  const ratio = window.devicePixelRatio || 1;

  scratchCanvas.width = Math.round(rect.width * ratio);

  scratchCanvas.height = Math.round(rect.height * ratio);

  scratchContext.setTransform(ratio, 0, 0, ratio, 0, 0);

  scratchContext.globalCompositeOperation = "source-over";

  const gradient = scratchContext.createLinearGradient(
    0, 0, rect.width, rect.height
  );

  gradient.addColorStop(0, "#ffe3a1");

  gradient.addColorStop(0.5, "#dca94e");

  gradient.addColorStop(1, "#fff0bd");

  scratchContext.fillStyle = gradient;

  scratchContext.fillRect(0, 0, rect.width, rect.height);

  scratchContext.fillStyle = "#713b16";

  scratchContext.font = "bold 22px Poppins";

  scratchContext.textAlign = "center";

  scratchContext.fillText(
    "SCRATCH HERE ♥",
    rect.width / 2,
    rect.height / 2
  );

  scratchContext.font = "13px Poppins";

  scratchContext.fillText(
    "A surprise is waiting",
    rect.width / 2,
    rect.height / 2 + 30
  );

  scratchContext.globalCompositeOperation = "destination-out";

}


function scratchAt(event) {

  if (!isScratching || scratchDone) {
    return;
  }

  const rect = scratchCanvas.getBoundingClientRect();

  const x = event.clientX - rect.left;

  const y = event.clientY - rect.top;

  scratchContext.beginPath();

  scratchContext.arc(x, y, 25, 0, Math.PI * 2);

  scratchContext.fill();

}


scratchCanvas.addEventListener("pointerdown", function(event) {

  if (scratchDone) {
    return;
  }

  isScratching = true;

  scratchCanvas.setPointerCapture(event.pointerId);

  scratchAt(event);

});


scratchCanvas.addEventListener("pointermove", function(event) {

  scratchAt(event);

});


scratchCanvas.addEventListener("pointerup", function() {

  isScratching = false;

  checkScratchProgress();

});


scratchCanvas.addEventListener("pointercancel", function() {

  isScratching = false;

});


function checkScratchProgress() {

  if (scratchDone) {
    return;
  }

  const imageData = scratchContext.getImageData(
    0,
    0,
    scratchCanvas.width,
    scratchCanvas.height
  );

  let transparent = 0;

  let total = 0;

  for (let i = 3; i < imageData.data.length; i += 64) {

    total++;

    if (imageData.data[i] < 50) {
      transparent++;
    }

  }

  const percentage = (transparent / total) * 100;

  if (percentage >= 30) {

    scratchDone = true;

    scratchCanvas.style.display = "none";

    document.getElementById("scratchHint").textContent =
      "Your beautiful message is revealed! ❤️";

    document.getElementById("scratchContinue")
      .classList.remove("hidden");

  }

}


// GIFT OPENING

const giftBox = document.getElementById("giftBox");


function openGift() {

  if (giftBox.classList.contains("opened")) {
    return;
  }

  giftBox.classList.add("opened");

  document.getElementById("giftMessage").classList.remove("hidden");

  document.getElementById("giftContinue").classList.remove("hidden");

}


giftBox.addEventListener("click", openGift);


giftBox.addEventListener("keydown", function(event) {

  if (event.key === "Enter" || event.key === " ") {

    event.preventDefault();

    openGift();

  }

});


// CAKE CANDLE

document.getElementById("flame").addEventListener("click", function() {

  this.classList.add("out");

  document.getElementById("wishMessage").textContent =
    "May every wish in your heart come true. Keep shining, birthday girl! ✨❤️";

  document.getElementById("cakeContinue").classList.remove("hidden");

});


// REPLAY EVERYTHING

document.getElementById("replayBtn").addEventListener("click", function() {

  // Reset photos

  currentPhoto = 0;

  updatePhotoCards();


  // Reset friendship hearts

  resetFriendshipHearts();


  // Reset scratch card

  scratchDone = false;

  isScratching = false;

  scratchCanvas.style.display = "block";

  document.getElementById("scratchContinue").classList.add("hidden");

  document.getElementById("scratchHint").textContent =
    "Scratch here to reveal your message ✨";


  // Reset gift

  giftBox.classList.remove("opened");

  document.getElementById("giftMessage").classList.add("hidden");

  document.getElementById("giftContinue").classList.add("hidden");


  // Reset candle

  document.getElementById("flame").classList.remove("out");

  document.getElementById("wishMessage").textContent = "";

  document.getElementById("cakeContinue").classList.add("hidden");


  // Reset PIN

  document.getElementById("pinInput").value = "";

  document.getElementById("pinError").textContent = "";


  // Return to beginning

  showPage("lockPage");

});


// RESIZE SCRATCH CARD

window.addEventListener("resize", function() {

  if (
    document.getElementById("scratchPage").classList.contains("active") &&
    !scratchDone
  ) {

    drawScratchLayer();

  }

});
