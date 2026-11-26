import React, { useState } from 'react';

export default function Footer({ t, onSelectCategory, onOpenSizeGuide }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  const scrollToSection = (sectionId) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const CATEGORY_LINKS = [
    { key: 'rings', label: t.catRings },
    { key: 'necklaces', label: t.catNecklaces },
    { key: 'earrings', label: t.catEarrings },
    { key: 'bracelets', label: t.catBracelets },
    { key: 'sets', label: t.catSets },
    { key: 'watches', label: t.catWatches },
  ];

  const PAYMENT_METHODS = ['UZCARD', 'HUMO', 'VISA', 'MASTERCARD', 'GIA CERTIFIED'];

  return (
    <footer className="site-footer">
      <div className="footer-main-grid">
        {/* COLUMN 1: BRAND & FLAGSHIP BOUTIQUE */}
        <div className="footer-col">
          <div className="footer-brand-logo">
            <div className="brand-emblem">◆</div>
            <span>{t.brandName}</span>
          </div>

          <p className="footer-about-text">{t.footerDesc}</p>

          <div className="footer-boutique-box">
            <strong>{t.footerBoutique}</strong>
            <p>{t.footerAddress}</p>
            <p style={{ marginTop: '4px', color: '#c7c0b4' }}>{t.footerHours}</p>
            <p style={{ marginTop: '6px', color: 'var(--bg-gold)', fontWeight: 600 }}>
              +998 (71) 200-75-00
            </p>
          </div>
        </div>

        {/* COLUMN 2: COLLECTIONS */}
        <div className="footer-col">
          <h4>{t.navCollections}</h4>
          <ul className="footer-links-list">
            {CATEGORY_LINKS.map((item) => (
              <li key={item.key}>
                <button
                  type="button"
                  onClick={() => onSelectCategory && onSelectCategory(item.key)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* COLUMN 3: CLIENT CARE & NAVIGATION */}
        <div className="footer-col">
          <h4>{t.footerService}</h4>
          <ul className="footer-links-list">
            <li>
              <button type="button" onClick={() => scrollToSection('bespoke')}>
                {t.navBespoke}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => scrollToSection('craft')}>
                {t.navCraft}
              </button>
            </li>
            <li>
              <button type="button" onClick={onOpenSizeGuide}>
                {t.sizeGuideBtn}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => scrollToSection('craft')}>
                {t.footerDelivery}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => scrollToSection('craft')}>
                {t.footerCare}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => scrollToSection('reviews')}>
                {t.footerReturn}
              </button>
            </li>
          </ul>
        </div>

        {/* COLUMN 4: PRIVATE COLLECTOR'S CLUB */}
        <div className="footer-col">
          <h4>{t.footerNewsTitle}</h4>
          <p className="footer-newsletter-desc">{t.footerNewsDesc}</p>

          {subscribed ? (
            <div className="newsletter-success">◆ {t.footerSubscribed}</div>
          ) : (
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.footerEmailPlaceholder}
                aria-label={t.footerEmailPlaceholder}
              />
              <button type="submit">{t.footerSubscribe}</button>
            </form>
          )}

          <div className="footer-payment-badges">
            {PAYMENT_METHODS.map((badge) => (
              <span key={badge} className="pay-tag">
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* BOTTOM COPYRIGHT BAR */}
      <div className="footer-bottom-bar">
        <span>{t.footerRights}</span>
        <span>750 GOLD • 950 PLATINUM • GIA HALLMARKED</span>
      </div>
    </footer>
  );
}