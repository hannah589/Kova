//useLocation: get/displays the invalid URL the user tried to access
import { Link, useLocation } from 'react-router-dom';
import styles from './NotFound.module.css'
import Button from '../components/common/Button';

function NotFound() {
  const location = useLocation();

  return (
    <div className={styles.errorPage}>
      <h2>404 | Page Not Found</h2>
      <p>
        The page <code>{location.pathname}</code> could not be found.
      </p>
      <Link to="/shop" className={styles.a}><Button>Continue shopping</Button></Link>
    </div>
  )
}

export default NotFound
