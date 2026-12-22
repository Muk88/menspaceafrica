/**
 * Men Space Africa – tiny CMS API.
 *
 * - No database: everything lives in two JSON files inside ./server/data
 * - One admin password (ADMIN_PASSWORD env var) -> short-lived JWT
 * - Image uploads are stored in ./server/data/uploads
 * - In production it also serves the built React site from ./dist
 */
import express, { type NextFunction, type Request, type Response } from 'express'
import cors from 'cors'
import multer from 'multer'
import jwt from 'jsonwebtoken'
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const DATA_DIR = path.join(__dirname, 'data')
const UPLOAD_DIR = path.join(DATA_DIR, 'uploads')
const CONTENT_FILE = path.join(DATA_DIR, 'content.json')
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json')
const SECRET_FILE = path.join(DATA_DIR, '.secret')
const DEFAULT_CONTENT = path.join(ROOT, 'src', 'content', 'default.json')

fs.mkdirSync(UPLOAD_DIR, { recursive: true })
if (!fs.existsSync(CONTENT_FILE)) fs.copyFileSync(DEFAULT_CONTENT, CONTENT_FILE)
if (!fs.existsSync(MESSAGES_FILE)) fs.writeFileSync(MESSAGES_FILE, '[]')
if (!fs.existsSync(SECRET_FILE)) fs.writeFileSync(SECRET_FILE, crypto.randomBytes(32).toString('hex'))

const SECRET = process.env.JWT_SECRET || fs.readFileSync(SECRET_FILE, 'utf8')
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'menspace2026'
const PORT = Number(process.env.PORT || 4000)

if (!process.env.ADMIN_PASSWORD) {
  console.warn('\n[cms] ADMIN_PASSWORD not set – using the default "menspace2026". Set it before going live!\n')
}

const readJson = <T,>(file: string): T => JSON.parse(fs.readFileSync(file, 'utf8'))
const writeJson = (file: string, data: unknown) => {
  const tmp = file + '.tmp'
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2))
  fs.renameSync(tmp, file) // atomic – no half-written files
}

const app = express()
app.use(cors())
app.use(express.json({ limit: '2mb' }))
app.use('/uploads', express.static(UPLOAD_DIR, { maxAge: '30d', immutable: true }))

// ---- auth ---------------------------------------------------------------
const attempts = new Map<string, { n: number; t: number }>()
const safeEqual = (a: string, b: string) => {
  const ha = crypto.createHash('sha256').update(a).digest()
  const hb = crypto.createHash('sha256').update(b).digest()
  return crypto.timingSafeEqual(ha, hb)
}

app.post('/api/login', (req, res) => {
  const ip = req.ip || 'x'
  const rec = attempts.get(ip) ?? { n: 0, t: Date.now() }
  if (Date.now() - rec.t > 15 * 60_000) Object.assign(rec, { n: 0, t: Date.now() })
  if (rec.n >= 8) return res.status(429).json({ error: 'Too many attempts. Try again in 15 minutes.' })
  const ok = typeof req.body?.password === 'string' && safeEqual(req.body.password, ADMIN_PASSWORD)
  if (!ok) {
    attempts.set(ip, { ...rec, n: rec.n + 1 })
    return res.status(401).json({ error: 'Wrong password' })
  }
  attempts.delete(ip)
  res.json({ token: jwt.sign({ role: 'admin' }, SECRET, { expiresIn: '12h' }) })
})

const requireAuth = (req: Request, res: Response, next: NextFunction) => {
  const token = (req.headers.authorization || '').replace(/^Bearer /, '')
  try {
    jwt.verify(token, SECRET)
    next()
  } catch {
    res.status(401).json({ error: 'Not signed in' })
  }
}

// ---- content ------------------------------------------------------------
app.get('/api/content', (_req, res) => {
  res.set('Cache-Control', 'no-cache')
  res.json(readJson(CONTENT_FILE))
})

app.put('/api/content', requireAuth, (req, res) => {
  const body = req.body
  if (!body || typeof body !== 'object' || !body.site) return res.status(400).json({ error: 'Invalid content' })
  writeJson(CONTENT_FILE, body)
  res.json({ ok: true })
})

// ---- uploads ------------------------------------------------------------
const upload = multer({
  storage: multer.diskStorage({
    destination: UPLOAD_DIR,
    filename: (_req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase().replace(/[^.a-z0-9]/g, '')
      cb(null, `${Date.now()}-${crypto.randomBytes(4).toString('hex')}${ext}`)
    },
  }),
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => cb(null, /^image\/(jpeg|png|webp|gif|avif)$/.test(file.mimetype)),
})

app.post('/api/upload', requireAuth, upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'Upload a JPG, PNG, WebP or GIF under 8 MB' })
  res.json({ url: `/uploads/${req.file.filename}` })
})

app.get('/api/uploads', requireAuth, (_req, res) => {
  const files = fs
    .readdirSync(UPLOAD_DIR)
    .filter((f) => !f.startsWith('.'))
    .sort()
    .reverse()
    .map((f) => `/uploads/${f}`)
  res.json(files)
})

app.delete('/api/uploads/:name', requireAuth, (req, res) => {
  const file = path.join(UPLOAD_DIR, path.basename(String(req.params.name)))
  if (fs.existsSync(file)) fs.unlinkSync(file)
  res.json({ ok: true })
})

// ---- messages (contact / volunteer / partner forms) --------------------
const sent = new Map<string, number[]>()
app.post('/api/messages', (req, res) => {
  const ip = req.ip || 'x'
  const now = Date.now()
  const recent = (sent.get(ip) ?? []).filter((t) => now - t < 60 * 60_000)
  if (recent.length >= 5) return res.status(429).json({ error: 'Please try again later.' })
  const { name, email, topic, message, website } = req.body ?? {}
  if (website) return res.json({ ok: true }) // honeypot – bots fill this in
  if (![name, email, message].every((v) => typeof v === 'string' && v.trim())) {
    return res.status(400).json({ error: 'Name, email and message are required.' })
  }
  sent.set(ip, [...recent, now])
  const list = readJson<unknown[]>(MESSAGES_FILE)
  list.unshift({
    id: crypto.randomUUID(),
    date: new Date().toISOString(),
    read: false,
    name: String(name).slice(0, 120),
    email: String(email).slice(0, 160),
    topic: String(topic || 'General').slice(0, 60),
    message: String(message).slice(0, 4000),
  })
  writeJson(MESSAGES_FILE, list.slice(0, 500))
  res.json({ ok: true })
})

app.get('/api/messages', requireAuth, (_req, res) => res.json(readJson(MESSAGES_FILE)))
app.patch('/api/messages/:id', requireAuth, (req, res) => {
  const list = readJson<{ id: string; read: boolean }[]>(MESSAGES_FILE)
  const m = list.find((x) => x.id === req.params.id)
  if (m) m.read = !!req.body?.read
  writeJson(MESSAGES_FILE, list)
  res.json({ ok: true })
})
app.delete('/api/messages/:id', requireAuth, (req, res) => {
  writeJson(MESSAGES_FILE, readJson<{ id: string }[]>(MESSAGES_FILE).filter((x) => x.id !== req.params.id))
  res.json({ ok: true })
})

// ---- production: serve the built site -----------------------------------
const DIST = path.join(ROOT, 'dist')
if (fs.existsSync(DIST)) {
  app.use(express.static(DIST, { maxAge: '1h' }))
  app.get(/^\/(?!api|uploads).*/, (_req, res) => res.sendFile(path.join(DIST, 'index.html')))
}

app.listen(PORT, () => console.log(`[cms] API running on http://localhost:${PORT}`))
