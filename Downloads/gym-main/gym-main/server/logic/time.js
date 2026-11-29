/* Ngày giờ theo múi giờ Việt Nam (UTC+7), định dạng YYYY-MM-DD */
const today = () => new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10);   // giờ Việt Nam (UTC+7)
const addDays = (d, n) => { const x = new Date(d + "T00:00:00Z"); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };

module.exports = { today, addDays };
