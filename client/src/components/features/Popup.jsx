import { useState, useEffect } from "react";
import { X } from "lucide-react";
import Button from "../common/Button";
import styles from './Popup.module.css';

function Popup() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");

  // Handle email subscription
  async function handleSubscribe(e) {
    e.preventDefault();

    // Add subscription API request here
    console.log("Subscribed:", email);
  }

  useEffect(() => {
    // Check if popup has already appeared
    const hasSeenPopup = sessionStorage.getItem('exitPopup');

    if (hasSeenPopup) return;

    // Detect when user is about to leave
    function handleMouseLeave(e) {
      // Only trigger when mouse leaves through the top
      if (e.clientY <= 0) {
        setIsOpen(true);

        // Mark popup as seen
        sessionStorage.setItem('exitPopup', 'true');

        // Remove event listener after triggering
        document.removeEventListener('mouseout', handleMouseLeave);
      }
    }

    document.addEventListener('mouseout', handleMouseLeave);

    return () => {
      document.removeEventListener('mouseout', handleMouseLeave);
    };
  }, []);

  // Don't render if popup isn't open
  if (!isOpen) return null;

  return (
    <div
      className={styles.backdrop}
      onClick={() => setIsOpen(false)}
    >
      <div
        className={styles.popup}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="popup-title"
      >
        <button
          type="button"
          className={styles.closeButton}
          onClick={() => setIsOpen(false)}
          aria-label="Close popup"
        >
          <X />
        </button>

        <div className={styles.imgContainer}>
          <img
            src="https://res.cloudinary.com/i0vtn9ic/image/upload/v1795571725/717613a5-fa7e-49ae-8fd8-e726624c6a9a.jpg"
            alt="Popup promotion"
            className={styles.img}
          />
        </div>

        <div className={styles.textContext}>
          <h2 id="popup-title">10% off your first order</h2>
          <p>Sign up to receive 10% off your first purchase and get early access to new arrivals and exclusive offers.</p>

          <form onSubmit={handleSubscribe}>
            <div className={styles.form}>
              <label htmlFor="email" className="sr-only">
                Email address
              </label>

              <input
                type="email"
                id="email"
                name="email"
                className={styles.input}
                required
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <Button size="md" type="submit">
                Subscribe
              </Button>
            </div>
          </form>

          <p className={styles.disclaimer}>
            By signing up, you consent to receiving marketing emails from Kova.
            We respect your privacy; your information will not be shared.
            *10% off applies to $150 min spend.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Popup;
