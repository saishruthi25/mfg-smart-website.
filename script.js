function learnMore() {
  // Show a welcome message
  alert("Welcome to MFG SMART LTD! Discover our smart manufacturing solutions.");

  // Change the button text
  const button = document.querySelector("button");
  button.textContent = "Thanks for Clicking!";

  // Add a new paragraph below the hero section
  const heroSection = document.querySelector(".hero");
  const newParagraph = document.createElement("p");
  newParagraph.textContent = "We specialize in automation, analytics, and global manufacturing excellence.";
  newParagraph.style.marginTop = "1rem";
  heroSection.appendChild(newParagraph);

  // Scroll to the features section
  document.querySelector(".features").scrollIntoView({ behavior: "smooth" });
}
