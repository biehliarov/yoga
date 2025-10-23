import "./style.scss";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap";

// Your JS logic here

document.getElementById("toBuy").addEventListener("click", function () {
  window.location.href = "#buySection";
});
document.getElementById("buy").addEventListener("click", function () {
  window.location.href = "https://secure.wayforpay.com/button/bf4186567551b";
});

if (window.innerWidth <= 768) {
  const reviews = document.querySelector(".reviews");
  const img = reviews.querySelector("img:nth-of-type(5)");
  reviews.prepend(img); // move it to the top
}
