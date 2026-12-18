import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface ConsultationPayload {
  fullName: string;
  phone: string;
  email?: string;
  service: string;
  location: string;
  preferredDate: string;
  preferredTime: string;
  comfortPreference: string;
  notes?: string;
}

interface ConsultationRecord extends ConsultationPayload {
  reference: string;
  status: 'pending_concierge_verification';
  timezone: 'Asia/Manila';
  submittedAt: string;
}

const VALID_LOCATIONS = new Set([
  'One Bonifacio High Street',
  'Ayala Triangle Tower Two',
]);

const consultations = new Map<string, ConsultationRecord>();

function generateReferenceCode(): string {
  let code = '';
  for (let i = 0; i < 8; i++) {
    const num = Math.floor(1000 + Math.random() * 9000);
    const candidate = `VAL-${num}`;
    if (!consultations.has(candidate)) {
      code = candidate;
      break;
    }
  }
  return code || `VAL-${String(Date.now()).slice(-4)}`;
}

function getManilaTodayISO(): string {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Manila',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  return formatter.format(new Date());
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

async function persistConsultation(record: ConsultationRecord): Promise<void> {
  consultations.set(record.reference, record);

  try {
    const dataDir = path.resolve(__dirname, '.data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    const logPath = path.join(dataDir, 'consultations.json');
    let existing: ConsultationRecord[] = [];
    if (fs.existsSync(logPath)) {
      const raw = fs.readFileSync(logPath, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed;
      }
    }
    existing.push(record);
    fs.writeFileSync(logPath, JSON.stringify(existing, null, 2), 'utf-8');
  } catch {
    // Non-fatal in read-only filesystems; record remains in active memory store
  }

  const webhookUrl = process.env.BOOKING_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(record),
        signal: AbortSignal.timeout(4000),
      });
    } catch {
      // Do not fail patient confirmation if optional CRM webhook times out
    }
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', true);
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, timezone: 'Asia/Manila' });
  });

  app.post('/api/consultations', async (req: Request, res: Response) => {
    try {
      const body = (req.body ?? {}) as Record<string, unknown>;
      const fullName = sanitizeText(body.fullName, 120);
      const phone = sanitizeText(body.phone, 40);
      const email = sanitizeText(body.email, 160);
      const service = sanitizeText(body.service, 160);
      const location = sanitizeText(body.location, 120);
      const preferredDate = sanitizeText(body.preferredDate, 20);
      const preferredTime = sanitizeText(body.preferredTime, 80);
      const comfortPreference = sanitizeText(body.comfortPreference, 120);
      const notes = sanitizeText(body.notes, 1000);

      if (fullName.length < 2) {
        res.status(400).json({ ok: false, error: 'Please provide your full name (at least 2 characters).' });
        return;
      }

      const phoneDigits = phone.replace(/\D/g, '');
      if (phoneDigits.length < 10 || phoneDigits.length > 15) {
        res.status(400).json({ ok: false, error: 'Please enter a valid mobile number (e.g. 0917 842 5300).' });
        return;
      }

      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        res.status(400).json({ ok: false, error: 'Please enter a valid email address or leave the field blank.' });
        return;
      }

      if (!service) {
        res.status(400).json({ ok: false, error: 'Please select a treatment focus for your consultation.' });
        return;
      }

      if (!VALID_LOCATIONS.has(location)) {
        res.status(400).json({ ok: false, error: 'Please choose either our BGC or Makati suite.' });
        return;
      }

      if (!/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) {
        res.status(400).json({ ok: false, error: 'Please choose a valid consultation date.' });
        return;
      }

      if (preferredDate < getManilaTodayISO()) {
        res.status(400).json({ ok: false, error: 'Please select an upcoming date from tomorrow onward.' });
        return;
      }

      const reference = generateReferenceCode();
      const record: ConsultationRecord = {
        reference,
        fullName,
        phone,
        email,
        service,
        location,
        preferredDate,
        preferredTime: preferredTime || 'Morning (9:00 AM – 12:00 PM)',
        comfortPreference: comfortPreference || 'Standard Comfort',
        notes,
        status: 'pending_concierge_verification',
        timezone: 'Asia/Manila',
        submittedAt: new Date().toISOString(),
      };

      await persistConsultation(record);

      res.status(201).json({
        ok: true,
        reference,
        status: record.status,
        estimatedResponseWindow: 'Within 2 business hours',
        consultation: record,
      });
    } catch {
      res.status(500).json({
        ok: false,
        error: 'Unable to reach our scheduling desk right now. Please try again or message our WhatsApp concierge.',
      });
    }
  });

  app.get('/api/consultations/:ref', (req: Request, res: Response) => {
    const ref = sanitizeText(req.params.ref, 24).toUpperCase();
    const record = consultations.get(ref);
    if (!record) {
      res.status(404).json({ ok: false, error: 'Consultation reference not found.' });
      return;
    }
    res.json({
      ok: true,
      reference: record.reference,
      status: record.status,
      service: record.service,
      location: record.location,
      preferredDate: record.preferredDate,
      preferredTime: record.preferredTime,
    });
  });

  const isProduction = process.env.NODE_ENV === 'production';
  if (!isProduction) {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'mpa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { extensions: ['html'] }));
    app.use((req: Request, res: Response, next) => {
      if (req.method !== 'GET' || req.path.startsWith('/api/')) {
        next();
        return;
      }
      const cleanPath = req.path.replace(/^\/+|\/+$/g, '');
      const candidate = cleanPath
        ? path.join(distDir, cleanPath, 'index.html')
        : path.join(distDir, 'index.html');
      if (fs.existsSync(candidate)) {
        res.sendFile(candidate);
        return;
      }
      res.status(404).sendFile(path.join(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Valence Dental Atelier listening on http://localhost:${port}`);
  });
}

startServer();
