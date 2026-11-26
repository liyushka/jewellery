import React, { useState } from 'react';

const METAL_BADGE_MAP = {
  yellowGold: {
    uz: 'Sariq oltin 750',
    ru: 'Жёлтое золото 750',
    en: '18K Yellow Gold',
  },
  whiteGold: {
    uz: 'Oq oltin 750',
    ru: 'Белое золото 750',
    en: '18K White Gold',
  },
  roseGold: {
    uz: 'Pushti oltin 585',
    ru: 'Розовое золото 585',
    en: '14K Rose Gold',
  },
  platinum: {
    uz: 'Platina 950',
    ru: 'Платина 950',
    en: 'Platinum 950',
  },
};

const STONE_BADGE_MAP = {
  diamond: {
    uz: 'Briliant',
    ru: 'Бриллиант',
    en: 'Diamond',
  },
  emerald: {
    uz: 'Zumrad',
    ru: 'Изумруд',
    en: 'Emerald',
  },
  sapphire: {
    uz: 'Safir',
    ru: 'Сапфир',
    en: 'Sapphire',
  },
  ruby: {
    uz: 'Yoqut',
    ru: 'Рубин',
    en: 'Ruby',
  },
  pearl: {
    uz: 'Marvarid',
    ru: 'Жемчуг',
    en: 'Pearl',
  },
};

export default function ProductCard({
  product,
  lang,
  t,
  index,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
  onQuickView,
}) {
  const [selectedSize, setSelectedSize] = useState(
    product.sizes && product.sizes.length > 0 ? product.sizes[0] : 'Standard'
  );
  const [justAdded, setJustAdded] = useState(false);

  const getBadgeLabel = (badgeType) => {
    if (badgeType === 'new') return t.newBadge;
    if (badgeType === 'bestseller') return t.bestsellerBadge;
    if (badgeType === 'limited') return t.limitedBadge;
    return null;
  };

  const badgeText = getBadgeLabel(product.badge);
  const metalLabel = METAL_BADGE_MAP[product.metal]
    ? METAL_BADGE_MAP[product.metal][lang]
    : product.metal;
  const stoneLabel = STONE_BADGE_MAP[product.stone]
    ? STONE_BADGE_MAP[product.stone][lang]
    : product.stone;

  const discountPercent =
    product.oldPrice && product.oldPrice > product.price
      ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
      : null;

  const handleCardAddClick = () => {
    onAddToCart(product, selectedSize);
    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
    }, 950);
  };

  return (
    <article
      className="product-card"
      style={{ animationDelay: `${Math.min(index * 0.06, 0.48)}s` }}
    >
      {/* MEDIA & BADGES */}
      <div className="product-media-box">
        {badgeText && (
          <span className={`product-badge badge-${product.badge}`}>
            {badgeText}
          </span>
        )}

        {discountPercent && (
          <span
            className="product-badge badge-limited"
            style={{ top: badgeText ? '42px' : '12px' }}
          >
            -{discountPercent}%
          </span>
        )}

        <button
          type="button"
          className={`product-fav-btn ${isFavorite ? 'is-fav' : ''}`}
          onClick={onToggleFavorite}
          title={isFavorite ? t.removeFromFav : t.addToFav}
          aria-label={isFavorite ? t.removeFromFav : t.addToFav}
        >
          {isFavorite ? '♥' : '♡'}
        </button>

        <img
          src={product.image}
          alt={product.title[lang]}
          className="product-photo"
          loading="lazy"
          onClick={onQuickView}
          style={{ cursor: 'pointer' }}
        />

        <div className="product-quick-overlay">
          <button
            type="button"
            className="quick-view-trigger"
            onClick={onQuickView}
          >
            ◈ {t.quickView}
          </button>
        </div>
      </div>

      {/* PRODUCT DETAILS */}
      <div className="product-body">
        <div className="product-tags-row">
          <span className="spec-chip">{metalLabel}</span>
          <span className="carat-chip">
            {stoneLabel} • {product.carat}
          </span>
        </div>

        <h3 className="product-title" onClick={onQuickView}>
          {product.title[lang]}
        </h3>

        <p className="product-excerpt">{product.description[lang]}</p>

        {/* INLINE SIZE SELECTOR WHEN MULTIPLE SIZES EXIST */}
        {product.sizes && product.sizes.length > 1 && (
          <div
            className="size-pills"
            style={{ marginBottom: '12px', gap: '5px' }}
            aria-label={t.modalSelectSize}
          >
            {product.sizes.slice(0, 4).map((sz) => (
              <button
                key={sz}
                type="button"
                className={`size-pill ${selectedSize === sz ? 'active' : ''}`}
                style={{ padding: '4px 9px', fontSize: '0.75rem' }}
                onClick={() => setSelectedSize(sz)}
              >
                {sz}
              </button>
            ))}
          </div>
        )}

        {/* PRICE & ADD TO CART ACTION */}
        <div className="product-footer-row">
          <div className="price-stack">
            <span className="current-price">
              ${product.price.toLocaleString()}
            </span>
            {product.oldPrice && (
              <span className="old-price">
                ${product.oldPrice.toLocaleString()}
              </span>
            )}
          </div>

          <button
            type="button"
            className={`btn-card-add ${justAdded ? 'added-pulse' : ''}`}
            onClick={handleCardAddClick}
          >
            {justAdded ? `✓ ${t.addedToCart}` : `+ ${t.addToCart}`}
          </button>
        </div>
      </div>
    </article>
  );
}