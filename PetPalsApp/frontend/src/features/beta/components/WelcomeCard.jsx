import React from "react";

// Short "what is this?" card on the login page. Shown on the first visit;
// closing it is remembered in the browser, and the "What is this?" link under
// the demo button opens it again. On landscape screens it sits under the logo
// (placement "side"), on portrait screens at the top of the login box ("box"),
// so the login form itself never gets pushed out of view.
export const WELCOME_CLOSED_KEY = "petpalsWelcomeClosed";

export const welcomeWasClosed = () => {
  try {
    return localStorage.getItem(WELCOME_CLOSED_KEY) === "true";
  } catch {
    return false;
  }
};

const WelcomeCard = ({ onClose, placement = "box" }) => {
  const titleId = `welcome-card-title-${placement}`;
  const close = () => {
    try {
      localStorage.setItem(WELCOME_CLOSED_KEY, "true");
    } catch {
      // Storage not available, the card just shows again next time
    }
    onClose();
  };

  return (
    <section className={`welcome-card welcome-card--${placement}`} aria-labelledby={titleId}>
      <button type="button" className="welcome-card__close" onClick={close} aria-label="Close">
        ×
      </button>
      <h2 id={titleId} className="welcome-card__title">
        Welcome to PetPals Demo
      </h2>
      <p className="welcome-card__text">
        A small social app for pet owners, made as a student project. Try it with a demo account:
        post a photo, like, comment and follow. Everything you add is deleted when you leave.
      </p>
      <button type="button" className="welcome-card__ok" onClick={close}>
        Got it
      </button>
    </section>
  );
};

export default WelcomeCard;
