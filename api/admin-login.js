const { passwordOk, cookieFor, clearCookie } = require('./_lib/auth');
const wait = ms => new Promise(r => setTimeout(r, ms));

module.exports = async (req, res) => {
  if (req.method === 'DELETE') { res.setHeader('Set-Cookie', clearCookie()); return res.status(200).json({ ok: true }); }
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (!process.env.ADMIN_PASSWORD) return res.status(503).json({ error: 'ADMIN_PASSWORD nie jest ustawione w środowisku.' });
  await wait(500); // slows down password guessing
  if (!passwordOk(req.body?.password)) return res.status(401).json({ error: 'Złe hasło' });
  res.setHeader('Set-Cookie', cookieFor());
  return res.status(200).json({ ok: true });
};
