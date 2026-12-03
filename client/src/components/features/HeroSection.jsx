import { NavLink } from 'react-router-dom';
import Button from '../common/Button';
import styles from './HeroSection.module.css';

function HeroSection({ kicker, headline, description, image, alt }) {

  return (
    <section>
        <div className={styles.grid}>
          <div className={styles.leftColumn}>
            <div>
              <p className={styles.kicker}>
                {kicker}
              </p>
              <h1 className={styles.headline}>
                {headline}
              </h1>
              <p className={styles.description}>
                {description}
              </p>
              <Button type="button">
                <NavLink to="/shop">
                  Shop now
                </NavLink>
              </Button>
            </div>
          </div>

          <div className={styles.rightColumn}>
            <div className={styles.imgContainer}>
              <img
                src={image}
                alt={alt}
                className="img"
              />
            </div>
          </div>
        </div>
    </section>
  );
}

export default HeroSection;