import React, { useState, useEffect } from 'react';

export default function Header({
  t,
  lang,
  setLang,
  theme,
  setTheme,
  searchQuery,
  setSearchQuery,
  cartCount,
  favCount,
  onOpenCart,
  onOpenFav,
  onSelectCategory,
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [collectionDropdownOpen, setCollectionDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavAnchor = (sectionId) => {
    setMobileMenuOpen(false);
    setCollectionDropdownOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCategoryPick = (catKey) => {
    setMobileMenuOpen(false);
    setCollectionDropdownOpen(false);
    if (onSelectCategory) {
      onSelectCategory(catKey);
    }
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const LANGUAGES = [
    { code: 'uz', label: 'UZ' },
    { code: 'ru', label: 'RU' },
    { code: 'en', label: 'EN' },
  ];

  const COLLECTION_ITEMS = [
    { key: 'all', label: t.catAll },
    { key: 'rings', label: t.catRings },
    { key: 'necklaces', label: t.catNecklaces },
    { key: 'earrings', label: t.catEarrings },
    { key: 'bracelets', label: t.catBracelets },
    { key: 'sets', label: t.catSets },
    { key: 'watches', label: t.catWatches },
  ];

  return (
    <header className={`site-header ${isScrolled ? 'scrolled' : ''}`}>
      {/* TOP ANNOUNCEMENT STRIP */}
      <div className="announcement-bar">
        <span>{t.announcement}</span>
      </div>

      {/* MAIN NAVIGATION BAR */}
      <div className="header-main">
        {/* BRAND LOGO */}
        <button
          type="button"
          className="brand-logo-btn"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setMobileMenuOpen(false);
          }}
        >
          <span className="brand-emblem">◆</span>
          <span className="brand-logo-text">{t.brandName}</span>
        </button>

        {/* PRIMARY NAVIGATION LINKS */}
        <nav className={`header-nav ${mobileMenuOpen ? 'mobile-open' : ''}`}>
          <div
            style={{ position: 'relative' }}
            onMouseEnter={() => setCollectionDropdownOpen(true)}
            onMouseLeave={() => setCollectionDropdownOpen(false)}
          >
            <button
              type="button"
              className="nav-link-btn"
              onClick={() => handleNavAnchor('catalog')}
            >
              {t.navCatalog} ▾
            </button>

            {collectionDropdownOpen && (
              <div
                style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  minWidth: '210px',
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--bg-gold)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '8px 0',
                  boxShadow: 'var(--shadow-elevated)',
                  zIndex: 950,
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {COLLECTION_ITEMS.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => handleCategoryPick(item.key)}
                    style={{
                      padding: '9px 16px',
                      textAlign: 'left',
                      fontSize: '0.86rem',
                      fontWeight: 500,
                      color: 'var(--text-primary)',
                      transition: 'background-color 0.2s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--bg-secondary)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            className="nav-link-btn"
            onClick={() => handleNavAnchor('collections')}
          >
            {t.navCollections}
          </button>

          <button
            type="button"
            className="nav-link-btn"
            onClick={() => handleNavAnchor('bespoke')}
          >
            {t.navBespoke}
          </button>

          <button
            type="button"
            className="nav-link-btn"
            onClick={() => handleNavAnchor('craft')}
          >
            {t.navCraft}
          </button>

          <button
            type="button"
            className="nav-link-btn"
            onClick={() => handleNavAnchor('reviews')}
          >
            {t.navReviews}
          </button>

          {/* MOBILE-ONLY SEARCH INPUT */}
          {mobileMenuOpen && (
            <div style={{ width: '100%', marginTop: '6px' }}>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                style={{
                  width: '100%',
                  padding: '9px 12px',
                  backgroundColor: 'var(--bg-secondary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.86rem',
                }}
              />
            </div>
          )}
        </nav>

        {/* UTILITIES: SEARCH, LANGUAGE, THEME, WISHLIST, CART */}
        <div className="header-utilities">
          <div className="header-search-box">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                const catEl = document.getElementById('catalog');
                if (catEl && window.scrollY < 320 && e.target.value.trim().length === 1) {
                  catEl.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchPlaceholder}
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                style={{
                  position: 'absolute',
                  right: '8px',
                  fontSize: '0.8rem',
                  color: 'var(--text-muted)',
                }}
                aria-label="Clear search"
              >
                ✕
              </button>
            ) : (
              <span className="search-icon-mark">⌕</span>
            )}
          </div>

          {/* LANGUAGE SWITCHER */}
          <div className="lang-switcher" role="group" aria-label="Language switcher">
            {LANGUAGES.map((item) => (
              <button
                key={item.code}
                type="button"
                className={`lang-btn ${lang === item.code ? 'active' : ''}`}
                onClick={() => setLang(item.code)}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* THEME TOGGLE */}
          <button
            type="button"
            className="icon-action-btn"
            onClick={toggleTheme}
            title={theme === 'light' ? 'Dark Mode' : 'Light Mode'}
            aria-label="Toggle color theme"
          >
            {theme === 'light' ? '☾' : '☀'}
          </button>

          {/* FAVORITES BUTTON */}
          <button
            type="button"
            className="icon-action-btn"
            onClick={onOpenFav}
            title={t.favTitle}
            aria-label={t.favTitle}
          >
            <span>♡</span>
            {favCount > 0 && <span className="count-pill">{favCount}</span>}
          </button>

          {/* SHOPPING CART BUTTON */}
          <button
            type="button"
            className="icon-action-btn"
            onClick={onOpenCart}
            title={t.cartTitle}
            aria-label={t.cartTitle}
          >
            <span>🛍</span>
            {cartCount > 0 && <span className="count-pill">{cartCount}</span>}
          </button>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </header>
  );
}