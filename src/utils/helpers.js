export const FEE = 29
export const money = (n) => '\u20B9' + n.toLocaleString('en-IN')
export const fmtTime = (t) => { const [h, m] = t.split(':'); const H = +h; return `${H % 12 || 12}:${m} ${H < 12 ? 'AM' : 'PM'}` }
export const fmtDate = (iso) => new Date(iso + 'T00:00').toLocaleDateString('en-IN', { dateStyle: 'full' })
const pad = (n) => String(n).padStart(2, '0')
export const getDays = () => Array.from({ length: 7 }, (_, i) => {
  const d = new Date(); d.setDate(d.getDate() + i)
  return { iso: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`, wd: d.toLocaleDateString('en-IN', { weekday: 'short' }), dn: d.getDate(), mo: d.toLocaleDateString('en-IN', { month: 'short' }) }
})
const TIMES = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00']
// Simulated availability: a fixed pattern derived from provider + date + time (no backend).
export const slotsFor = (pid, iso) => TIMES.map((t) => ({ t, ok: [...(pid + iso + t)].reduce((a, c) => a + c.charCodeAt(0), 0) % 4 !== 0 }))
export const makeRef = () => 'SE-' + Date.now().toString(36).toUpperCase().slice(-5) + Math.random().toString(36).slice(2, 5).toUpperCase()
export function validate(f) {
  const e = {}
  if (!f.name.trim()) e.name = 'Full name is required.'
  else if (f.name.trim().length < 2) e.name = 'Enter at least 2 characters.'
  if (!f.email.trim()) e.email = 'Email is required.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Enter a valid email, like name@example.com.'
  if (!f.phone.trim()) e.phone = 'Mobile number is required.'
  else if (!/^(\+91[\s-]?|0)?[6-9]\d{9}$/.test(f.phone.trim())) e.phone = 'Enter a 10-digit Indian mobile number starting with 6-9.'
  return e
}
