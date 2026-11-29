/* EXP, huy hiệu và giảm giá */
const MAX_DISCOUNT = 30;

const expOnDay = (cfg, n) => cfg.expBase + cfg.bonus * Math.min(n - 1, cfg.cap);
const badgeFor = (badges, exp) => badges.filter((b) => b.moc <= exp).sort((a, b) => b.moc - a.moc)[0] || null;
const discountOf = (badges, exp) => { const b = badgeFor(badges, exp); return b ? Math.min(MAX_DISCOUNT, b.giam || 0) : 0; };
const discounted = (gia, pct) => Math.round((gia * (100 - pct)) / 100);

module.exports = { MAX_DISCOUNT, expOnDay, badgeFor, discountOf, discounted };
