import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3001;
const DB_PATH = path.join(__dirname, 'db.json');

app.use(cors());
app.use(bodyParser.json());

// Helper to read DB
const readDB = () => {
  const data = fs.readFileSync(DB_PATH, 'utf-8');
  return JSON.parse(data);
};

// Helper to write DB
const writeDB = (data) => {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
};

// GET /api/contacts - Fetch all contacts
app.get('/api/contacts', (req, res) => {
  try {
    const db = readDB();
    res.json(db.contacts);
  } catch(e) {
    res.status(500).json({error: e.message});
  }
});

// GET /api/metrics - Fetch dashboard metrics
app.get('/api/metrics', (req, res) => {
  try {
    const db = readDB();
    res.json({
      metrics: db.metrics,
      totalContacts: db.contacts.length
    });
  } catch(e) {
      res.status(500).json({error: e.message});
  }
});

// POST /api/broadcast - Simulate sending WhatsApp broadcast
app.post('/api/broadcast', async (req, res) => {
  const { template, targetSegment } = req.body;
  
  if (!template) {
    return res.status(400).json({ error: 'Template is required' });
  }

  const db = readDB();
  
  // Filter contacts (Simulated based on targetSegment)
  let targetContacts = db.contacts.filter(c => c.status === 'Opted-In');
  
  if (targetSegment && targetSegment.includes('VIP')) {
    targetContacts = targetContacts.filter(c => c.tags.includes('VIP'));
  }

  const broadcastSize = targetContacts.length;

  if (broadcastSize === 0) {
    return res.status(400).json({ error: 'No Opted-In contacts found for this segment.' });
  }

  console.log(`[META SANDBOX] Triggering '${template}' to ${broadcastSize} contacts...`);

  // Simulate Network Delay (1.5 seconds)
  await new Promise(resolve => setTimeout(resolve, 1500));

  console.log(`[META SANDBOX] Delivery Successful. Dispatch complete.`);

  // Update Metrics
  db.metrics.totalBroadcasts += 1;
  db.metrics.totalSent += broadcastSize;
  writeDB(db);

  res.json({
    success: true,
    message: `Campaign simulated successfully. Sent ${broadcastSize} messages using template '${template}'.`,
    sentCount: broadcastSize
  });
});

app.listen(PORT, () => {
  console.log(`Sandbox API Server running on http://localhost:${PORT}`);
});
