// Select the button element from the DOM
const button = document.querySelector(".button");

// Add click event listener to the button
button.addEventListener("click", (e) => {
  // Prevents default button behavior (useful if inside a form)
  e.preventDefault;

  // Add the 'animate' class to trigger CSS animation
  button.classList.add("animate");

  // Remove the 'animate' class after 600ms to allow re-triggering
  setTimeout(() => {
    button.classList.remove("animate");
  }, 600);
});
