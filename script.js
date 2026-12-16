const menuButton = document.querySelector(".menu-toggle");
const header = document.querySelector(".site-header");
const navLinks = document.querySelectorAll(".desktop-nav a");

const closeMenu = () => {
  header?.classList.remove("menu-open");
  menuButton?.setAttribute("aria-expanded", "false");
  menuButton?.setAttribute("aria-label", "Open menu");
};

menuButton?.addEventListener("click", () => {
  const isOpen = header.classList.toggle("menu-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

navLinks.forEach((link) => link.addEventListener("click", closeMenu));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && header?.classList.contains("menu-open")) {
    closeMenu();
    menuButton?.focus();
  }
});

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

const revealTargets = document.querySelectorAll(
  ".intro-grid,.principles,.service-row,.work-card,.approach-grid,.step,.contact-head,.contact-form"
);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealTargets.forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
  });
} else {
  revealTargets.forEach((element) => element.classList.add("is-visible"));
}

const form = document.querySelector("#contact-form");
const preview = document.querySelector("#form-preview");
const previewContent = document.querySelector("#form-preview-content");
const copyButton = document.querySelector("#copy-enquiry");
const feedback = form?.querySelector(".form-feedback");
let enquiryText = "";

form?.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const project = String(data.get("project") || "").trim();

  enquiryText = [
    "Project enquiry",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    "",
    "Project:",
    project
  ].join("\\n");

  if (previewContent) previewContent.textContent = enquiryText;
  if (preview) preview.hidden = false;
  if (feedback) {
    feedback.textContent =
      "Preview created. This concept does not send or store enquiries. Connect an inbox or CRM endpoint for live submissions.";
  }
});

copyButton?.addEventListener("click", async () => {
  if (!enquiryText) return;

  try {
    if (!navigator.clipboard?.writeText) {
      throw new Error("Clipboard access is unavailable");
    }

    await navigator.clipboard.writeText(enquiryText);
    copyButton.textContent = "Copied";
    if (feedback) feedback.textContent = "Enquiry details copied. No message has been sent.";
  } catch {
    if (feedback) {
      feedback.textContent =
        "Copy is unavailable in this browser. Select the preview text and copy it manually.";
    }
  }
});
