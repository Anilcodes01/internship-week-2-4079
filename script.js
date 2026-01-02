const followBtn = document.getElementById("follow-btn");
const detailsBtn = document.getElementById("details-btn");
const detailsContainer = document.getElementById("details-container");

followBtn.addEventListener("click", function () {
  followBtn.classList.toggle("active");

  if (followBtn.classList.contains("active")) {
    followBtn.innerText = "Following";
  } else {
    followBtn.innerText = "Follow";
  }
});

detailsBtn.addEventListener("click", function () {
  detailsContainer.classList.toggle("visible");

  if (detailsContainer.classList.contains("visible")) {
    detailsBtn.innerText = "Hide Details";
  } else {
    detailsBtn.innerText = "View Details";
  }
});
