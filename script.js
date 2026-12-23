const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const header = document.querySelector(".header");
const onScroll = () => header.classList.toggle("is-stuck", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

const toggle = document.querySelector(".nav-toggle");
const mobileNav = document.getElementById("mobile-nav");
toggle.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!open));
  mobileNav.hidden = open;
});
mobileNav.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    toggle.setAttribute("aria-expanded", "false");
    mobileNav.hidden = true;
  })
);

const revealItems = document.querySelectorAll("[data-reveal]");
if (reduceMotion) {
  revealItems.forEach((el) => el.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry, i) => {
        if (!entry.isIntersecting) return;
        const siblings = [...entry.target.parentElement.children].filter((c) => c.hasAttribute("data-reveal"));
        const delay = Math.min(siblings.indexOf(entry.target), 6) * 70;
        setTimeout(() => entry.target.classList.add("is-visible"), delay);
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
  );
  revealItems.forEach((el) => revealObserver.observe(el));
}

const counters = document.querySelectorAll("[data-count]");
const animateCount = (el) => {
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix || "";
  const duration = 1400;
  let start = null;
  const step = (ts) => {
    if (start === null) start = ts;
    const progress = Math.min((ts - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(target * eased) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};
const countObserver = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      animateCount(entry.target);
      obs.unobserve(entry.target);
    });
  },
  { threshold: 0.6 }
);
if (!reduceMotion) {
  counters.forEach((el) => {
    el.textContent = "0";
    countObserver.observe(el);
  });
}

const form = document.querySelector(".quote");
const status = form.querySelector(".quote__status");
const fallback = form.querySelector(".quote__fallback");
const mailLink = fallback.querySelector("a");
const requestText = fallback.querySelector("textarea");

// Windows cuts mailto links at 2083 characters without warning, so a long supply list would arrive incomplete.
const MAX_MAILTO_LENGTH = 2000;

const validate = (field) => {
  const { valid } = field.validity;
  field.setAttribute("aria-invalid", String(!valid));
  form.querySelector(`#${field.id}-error`).textContent = valid ? "" : field.dataset.error;
  return valid;
};

const reportErrors = () => {
  const count = form.querySelectorAll('[aria-invalid="true"]').length;
  const fields = count === 1 ? "highlighted field" : `${count} highlighted fields`;
  status.textContent = count ? `Complete the ${fields} to send your request.` : "";
};

const composeRequest = () =>
  [...form.elements]
    .filter((field) => field.name)
    .map((field) => {
      const label = field.labels[0].textContent;
      const value = field.value.trim() || "Not provided";
      return field.type === "textarea" ? `\n${label}:\n${value}` : `${label}: ${value}`;
    })
    .join("\n");

const composeMailto = () => {
  const { name, org } = form.elements;
  const sender = [name, org].map((field) => field.value.trim()).filter(Boolean).join(", ");
  const subject = encodeURIComponent(`Quote request from ${sender}`);
  const body = encodeURIComponent(composeRequest().replace(/\n/g, "\r\n"));
  return `${mailLink.href}?subject=${subject}&body=${body}`;
};

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const invalid = [...form.querySelectorAll("[required]")].filter((field) => !validate(field));
  fallback.hidden = invalid.length > 0;
  requestText.hidden = true;
  if (invalid.length) {
    reportErrors();
    invalid[0].focus();
    return;
  }

  const mailto = composeMailto();
  const fits = mailto.length <= MAX_MAILTO_LENGTH;
  status.textContent = fits
    ? "One more step: press Send in your email app."
    : "Your request is too long to open in an email automatically.";
  fallback.scrollIntoView({ block: "nearest" });
  if (fits) window.location.href = mailto;
});

form.addEventListener("input", ({ target }) => {
  if (target.getAttribute("aria-invalid") === "true" && validate(target)) reportErrors();
});

fallback.querySelector("button").addEventListener("click", async () => {
  requestText.value = composeRequest();
  try {
    await navigator.clipboard.writeText(requestText.value);
    status.textContent = `Copied. Paste it into an email to ${mailLink.textContent}.`;
  } catch {
    requestText.hidden = false;
    requestText.select();
    status.textContent = "Your browser blocked the copy. Copy the selected text below.";
  }
});

form.querySelector('[type="submit"]').disabled = false;
