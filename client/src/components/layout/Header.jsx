import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Menu, ShoppingBag, Search, Heart, CircleUserRound, X } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useCartStore } from '../../store/useCartStore';
import PromoBanner from '../features/PromoBanner';
import styles from './Header.module.css';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const cartItems = useCartStore((state) => state.cartItems);
  const totalItems = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const navItems = [
    { label: 'Womens', to: '/shop/womens' },
    { label: 'Mens', to: '/shop/mens' },
    { label: 'Sale', to: '/shop/sale' },
  ];

  function handleLogout() {
    logout();
    navigate('/');
  };

  function handleSearch() {
    console.log('Search button');
  };

  return (
    <>
      <PromoBanner />
      <header className={styles.header}>
        <div className={styles.inner}>
          <div className={styles.brandZone}>
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              className={styles.menuToggle}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>

            <NavLink
              to="/"
              onClick={() => setMenuOpen(false)}
              className={styles.logo}
            >
              Kova
            </NavLink>
          </div>

          <nav
            aria-label="Primary navigation"
            className={styles.desktopNav}
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  isActive ? styles.active : styles.navLink
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className={styles.action}>
            <button
              type="button"
              onClick={handleSearch}
              aria-label="Search"
            >
              <Search/>
            </button>

            {user ? (
              <>
                <NavLink to="/profile" aria-label="Profile">
                  <CircleUserRound />
                </NavLink>

                <button type="button" onClick={handleLogout}>
                  Logout
                </button>

                {isAdmin && (
                  <NavLink to="/admin">Admin</NavLink>
                )}
              </>
            ) : (
              <NavLink to="/signin" aria-label="Sign in">
                <CircleUserRound />
              </NavLink>
            )}

            <NavLink to="/wishlist" aria-label="Wishlist">
              <Heart />
            </NavLink>

            <NavLink
              to="/cart"
              className={styles.cart}
              aria-label={`Shopping bag, ${totalItems} items`}
            >
              <ShoppingBag size={20} />
              <span>{totalItems > 0 && totalItems}</span>
            </NavLink>
          </div>
        </div>

        {menuOpen && (
          <nav
            aria-label="Mobile navigation"
            className={styles.mobileNav}
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? `${styles.mobileNavItem} ${styles.active}`
                    : styles.mobileNavItem
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>

      {menuOpen && (
        <div
          className={styles.backdrop}
          onClick={() => setMenuOpen(false)}
        />
      )}
    </>
  );
}

export default Header;
