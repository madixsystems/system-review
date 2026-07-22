// ============================================================
// ONLY CHANGE THE THREE FORM LINKS IN THIS BOX.
// Copy each complete link from its matching Formspree form and
// paste it between the quotation marks. Do not edit anything else.
// ============================================================

// 1. FREE PLAYBOOK FORM LINK
const PLAYBOOK_ENDPOINT =
  "https://formspree.io/f/mnjezevy";

// 2. CLIENT TESTIMONIAL / REVIEW FORM LINK
const CLIENT_REVIEW_ENDPOINT =
  "https://formspree.io/f/xbdnaowq";

// 3. BUSINESS SYSTEMS REVIEW / AUDIT FORM LINK
const SYSTEMS_REVIEW_ENDPOINT =
  "https://formspree.io/f/mlgqwbyy";

// ============================================================
// STOP EDITING HERE. THE WEBSITE CODE STARTS BELOW.
// ============================================================


// ============================================================
// ELEMENTS
// ============================================================

const leadForm = document.querySelector("#lead-form");
const leadSuccess = document.querySelector("#success");
const leadNote = document.querySelector("#form-note");

const reviewForm = document.querySelector("#review-form");
const reviewSuccess = document.querySelector("#review-success");
const reviewNote = document.querySelector("#review-note");

const systemsReviewForm = document.querySelector(
  "#systems-review-form"
);

const systemsReviewSuccess = document.querySelector(
  "#systems-review-success"
);

const systemsReviewNote = document.querySelector(
  "#systems-review-note"
);

const planField = document.querySelector("#plan-field");
const planLabel = document.querySelector("#selected-plan-label");


// ============================================================
// PLAN BUTTONS
// ============================================================

document.querySelectorAll("[data-plan]").forEach((button) => {
  button.addEventListener("click", () => {
    const selectedPlan = button.dataset.plan || "";

    if (planField) {
      planField.value = selectedPlan;
    }

    if (planLabel) {
      planLabel.textContent = selectedPlan
        ? `Selected interest: ${selectedPlan}`
        : "";
    }

    document
      .querySelector("#playbook")
      ?.scrollIntoView({ behavior: "smooth" });
  });
});


// ============================================================
// SHARED FORM SUBMISSION
// ============================================================

async function submitForm({
  form,
  success,
  note,
  endpoint,
  successMessage
}) {
  if (!form) return;

  const submitButton = form.querySelector(
    'button[type="submit"], input[type="submit"]'
  );

  const originalButtonText =
    submitButton?.textContent ||
    submitButton?.value ||
    "Submit";

  if (
    !endpoint ||
    endpoint.includes("_FORM_ID")
  ) {
    if (note) {
      note.textContent =
        "Online submission is being configured. Please email madixsystems@gmail.com.";

      note.classList.add("error");
    }

    return;
  }

  if (note) {
    note.textContent = "Sending securely…";
    note.classList.remove("error");
  }

  if (submitButton) {
    submitButton.disabled = true;

    if (submitButton.tagName === "INPUT") {
      submitButton.value = "Sending…";
    } else {
      submitButton.textContent = "Sending…";
    }
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      body: new FormData(form),
      headers: {
        Accept: "application/json"
      }
    });

    let responseData = {};

    try {
      responseData = await response.json();
    } catch {
      responseData = {};
    }

    if (!response.ok) {
      const formspreeErrors = Array.isArray(
        responseData.errors
      )
        ? responseData.errors
            .map((error) => error.message)
            .filter(Boolean)
            .join(" ")
        : "";

      throw new Error(
        formspreeErrors ||
        "We could not send your submission."
      );
    }

    form.reset();
    form.hidden = true;

    if (success) {
      success.hidden = false;

      const successText =
        success.querySelector("p") ||
        success.querySelector(
          "[data-success-message]"
        );

      if (successText && successMessage) {
        successText.textContent = successMessage;
      }
    }

    if (note) {
      note.textContent = "";
      note.classList.remove("error");
    }

  } catch (error) {
    console.error(
      "Madix form submission error:",
      error
    );

    if (note) {
      note.textContent =
        `${error.message} Please try again or email madixsystems@gmail.com.`;

      note.classList.add("error");
    }
  } finally {
    if (submitButton) {
      submitButton.disabled = false;

      if (submitButton.tagName === "INPUT") {
        submitButton.value = originalButtonText;
      } else {
        submitButton.textContent =
          originalButtonText;
      }
    }
  }
}


// ============================================================
// FREE PLAYBOOK FORM
// ============================================================

leadForm?.addEventListener(
  "submit",
  async (event) => {
    event.preventDefault();

    await submitForm({
      form: leadForm,
      success: leadSuccess,
      note: leadNote,
      endpoint: PLAYBOOK_ENDPOINT,
      successMessage:
        "Your playbook request was received. Please check your inbox."
    });
  }
);


// ============================================================
// CLIENT TESTIMONIAL / REVIEW FORM
// ============================================================

reviewForm?.addEventListener(
  "submit",
  async (event) => {
    event.preventDefault();

    await submitForm({
      form: reviewForm,
      success: reviewSuccess,
      note: reviewNote,
      endpoint: CLIENT_REVIEW_ENDPOINT,
      successMessage:
        "Thank you. Your review was received and will be verified before publication."
    });
  }
);


// ============================================================
// BUSINESS SYSTEMS REVIEW FORM
// ============================================================

systemsReviewForm?.addEventListener(
  "submit",
  async (event) => {
    event.preventDefault();

    await submitForm({
      form: systemsReviewForm,
      success: systemsReviewSuccess,
      note: systemsReviewNote,
      endpoint: SYSTEMS_REVIEW_ENDPOINT,
      successMessage:
        "Your systems review request was received. Madix Systems will contact you with the next step."
    });
  }
);


// ============================================================
// COPY CLIENT REVIEW LINK
// ============================================================

const copyReviewLink =
  document.querySelector("#copy-review-link");

const copyStatus =
  document.querySelector("#copy-status");

copyReviewLink?.addEventListener(
  "click",
  async () => {
    const reviewUrl =
      `${window.location.origin}${window.location.pathname}#leave-review`;

    try {
      await navigator.clipboard.writeText(
        reviewUrl
      );

      if (copyStatus) {
        copyStatus.textContent =
          "Review link copied. You can send it to a former client.";
      }
    } catch {
      if (copyStatus) {
        copyStatus.textContent =
          `Copy this link: ${reviewUrl}`;
      }
    }
  }
);


// ============================================================
// FAQ ACCORDION
// ============================================================

document
  .querySelectorAll(".faq-list details")
  .forEach((item) => {
    item.addEventListener("toggle", () => {
      const icon =
        item.querySelector("summary span");

      if (icon) {
        icon.textContent =
          item.open ? "−" : "+";
      }
    });
  });


// ============================================================
// PREMIUM POINTER LIGHT
// ============================================================

document.addEventListener(
  "pointermove",
  (event) => {
    document.documentElement.style.setProperty(
      "--pointer-x",
      `${event.clientX}px`
    );

    document.documentElement.style.setProperty(
      "--pointer-y",
      `${event.clientY}px`
    );
  }
);


// ============================================================
// THREE-DIMENSIONAL CARD MOVEMENT
// ============================================================

const tiltTargets =
  document.querySelectorAll(
    ".tool-tile, .result-grid article, .three article, .solution-grid article, .plan, .chapter-grid article, .principle-card, .float-panel, .deliverable-grid article, .credibility-stats article"
  );

if (
  window
    .matchMedia(
      "(hover: hover) and (pointer: fine)"
    )
    .matches
) {
  tiltTargets.forEach((card) => {
    card.classList.add("tilt-card");

    card.addEventListener(
      "pointermove",
      (event) => {
        const bounds =
          card.getBoundingClientRect();

        const x =
          event.clientX - bounds.left;

        const y =
          event.clientY - bounds.top;

        const rotateY =
          ((x / bounds.width) - 0.5) * 7;

        const rotateX =
          ((y / bounds.height) - 0.5) * -7;

        card.style.setProperty(
          "--rx",
          `${rotateX.toFixed(2)}deg`
        );

        card.style.setProperty(
          "--ry",
          `${rotateY.toFixed(2)}deg`
        );

        card.style.setProperty(
          "--card-x",
          `${(x / bounds.width) * 100}%`
        );

        card.style.setProperty(
          "--card-y",
          `${(y / bounds.height) * 100}%`
        );
      }
    );

    card.addEventListener(
      "pointerleave",
      () => {
        card.style.setProperty(
          "--rx",
          "0deg"
        );

        card.style.setProperty(
          "--ry",
          "0deg"
        );
      }
    );
  });
}


// ============================================================
// SCROLL REVEAL ANIMATIONS
// ============================================================

const revealTargets =
  document.querySelectorAll(
    ".heading-row, .result-grid, .three, .steps, .tool-cloud, .chapter-grid, .plan-grid, .review-wall, .faq-list, .credibility-head, .credibility-stats, .proof-rail, .deliverable-grid, .owner-standard, .contact-grid"
  );

revealTargets.forEach((element) =>
  element.classList.add("reveal")
);

if (
  "IntersectionObserver" in window &&
  !window
    .matchMedia(
      "(prefers-reduced-motion: reduce)"
    )
    .matches
) {
  const revealObserver =
    new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          entry.target.classList.add(
            "is-visible"
          );

          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12
      }
    );

  revealTargets.forEach((element) =>
    revealObserver.observe(element)
  );
} else {
  revealTargets.forEach((element) =>
    element.classList.add("is-visible")
  );
}


// ============================================================
// APPROVED TESTIMONIALS
// ============================================================

const testimonialStage =
  document.querySelector(
    "#testimonial-stage"
  );

const testimonials =
  Array.isArray(
    window.MADIX_TESTIMONIALS
  )
    ? window.MADIX_TESTIMONIALS
    : [];

let testimonialIndex = 0;
let testimonialTimer;


function safeText(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}


function renderTestimonial() {
  if (!testimonialStage) return;

  if (!testimonials.length) {
    testimonialStage.innerHTML = `
      <article class="testimonial-empty">
        <span>“</span>

        <h3>
          Real client experiences,
          published with permission.
        </h3>

        <p>
          Every testimonial is reviewed and
          approved before it appears publicly.
        </p>

        <small>
          HONEST FEEDBACK · VERIFIED PERMISSION
        </small>
      </article>
    `;

    return;
  }

  const review =
    testimonials[testimonialIndex];

  const rating = Math.max(
    1,
    Math.min(
      5,
      Number(review.rating) || 5
    )
  );

  testimonialStage.innerHTML = `
    <article class="testimonial-card">
      <span>“</span>

      <div
        class="testimonial-stars"
        aria-label="${rating} out of 5 stars"
      >
        ${"★".repeat(rating)}
        ${"☆".repeat(5 - rating)}
      </div>

      <blockquote class="testimonial-quote">
        ${safeText(review.quote)}
      </blockquote>

      ${
        review.result
          ? `
            <p class="testimonial-result">
              VERIFIED OUTCOME ·
              ${safeText(review.result)}
            </p>
          `
          : ""
      }

      <div class="testimonial-person">
        <b>${safeText(review.name)}</b>

        <small>
          ${safeText(review.role)}
          ${
            review.company
              ? ` · ${safeText(review.company)}`
              : ""
          }
        </small>
      </div>

      ${
        testimonials.length > 1
          ? `
            <div class="testimonial-controls">
              <button
                type="button"
                data-review-direction="previous"
                aria-label="Previous review"
              >
                ←
              </button>

              <button
                type="button"
                data-review-direction="next"
                aria-label="Next review"
              >
                →
              </button>
            </div>
          `
          : ""
      }
    </article>
  `;

  testimonialStage
    .querySelectorAll(
      "[data-review-direction]"
    )
    .forEach((button) => {
      button.addEventListener(
        "click",
        () => {
          testimonialIndex =
            button.dataset.reviewDirection ===
            "next"
              ? (testimonialIndex + 1) %
                testimonials.length
              : (
                  testimonialIndex -
                  1 +
                  testimonials.length
                ) %
                testimonials.length;

          renderTestimonial();
          restartTestimonialTimer();
        }
      );
    });
}


function restartTestimonialTimer() {
  window.clearInterval(
    testimonialTimer
  );

  if (
    testimonials.length < 2 ||
    window
      .matchMedia(
        "(prefers-reduced-motion: reduce)"
      )
      .matches
  ) {
    return;
  }

  testimonialTimer =
    window.setInterval(() => {
      testimonialIndex =
        (testimonialIndex + 1) %
        testimonials.length;

      renderTestimonial();
    }, 7000);
}


renderTestimonial();
restartTestimonialTimer();


// ============================================================
// MADIX FILM AND VOICE NARRATION
// ============================================================

const storyFilm =
  document.querySelector("#madix-film");

const playStory =
  document.querySelector("#play-story");

const filmNote =
  document.querySelector("#film-note");

const storyNarration =
  "Before Madix, I worked hard inside scattered processes: calls, follow-ups, files, client questions, and tools that did not always speak to each other. I learned that more effort is not the answer when the system is unclear. The beauty of a good system is that it protects revenue and the client experience. Every lead knows what happens next. Every team member sees ownership. Every CEO sees the truth. Madix Systems turns messy operations into clear, measurable follow-through. Start with one workflow. Build one honest result. Then scale what works.";


function chooseNarrationVoice() {
  const voices =
    window.speechSynthesis
      ?.getVoices?.() || [];

  return (
    voices.find((voice) =>
      /Samantha|Zira|Ava|Aria|Jenny|female/i.test(
        voice.name
      )
    ) ||
    voices.find((voice) =>
      /^en/i.test(voice.lang)
    ) ||
    voices[0]
  );
}


playStory?.addEventListener(
  "click",
  async () => {
    if (!storyFilm || !filmNote) return;

    storyFilm.currentTime = 0;
    storyFilm.muted = false;
    storyFilm.volume = 0.72;

    try {
      await storyFilm.play();
    } catch {
      filmNote.textContent =
        "Press the play control inside the video to begin.";

      return;
    }

    if (
      "speechSynthesis" in window &&
      "SpeechSynthesisUtterance" in window
    ) {
      window.speechSynthesis.cancel();

      const narration =
        new SpeechSynthesisUtterance(
          storyNarration
        );

      narration.voice =
        chooseNarrationVoice();

      narration.lang = "en-US";
      narration.rate = 1.02;
      narration.pitch = 1.02;
      narration.volume = 0.92;

      window.speechSynthesis.speak(
        narration
      );

      filmNote.textContent =
        "Playing the Madix film with soundtrack and narration.";
    } else {
      filmNote.textContent =
        "Playing the Madix film with its original ambient soundtrack.";
    }
  }
);


storyFilm?.addEventListener(
  "ended",
  () => {
    window.speechSynthesis?.cancel?.();

    if (filmNote) {
      filmNote.textContent =
        "Film complete. Start with one workflow and build what works.";
    }
  }
);


storyFilm?.addEventListener(
  "pause",
  () => {
    if (!storyFilm.ended) {
      window.speechSynthesis?.cancel?.();
    }
  }
);
