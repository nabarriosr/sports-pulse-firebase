import express from 'express';
import { initializeApp, cert, getApps } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

if (!getApps().length) {
  initializeApp(
    process.env.FIREBASE_SERVICE_ACCOUNT
      ? { credential: cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)) }
      : { projectId: 'sports-pulse-demo' },
  );
}

const db = getFirestore();
if (process.env.FIRESTORE_EMULATOR_HOST === undefined) {
  process.env.FIRESTORE_EMULATOR_HOST = 'localhost:8080';
}

const app = express();
app.use(express.json());

app.post('/sessions/:id/laps', async (req, res) => {
  const ref = db.collection('sessions').doc(req.params.id).collection('laps').doc();
  const lap = {
    athlete: req.body.athlete,
    ms: Number(req.body.ms),
    recorded_at: new Date().toISOString(),
  };
  await ref.set(lap);
  res.status(201).json({ id: ref.id, ...lap });
});

app.get('/sessions/:id/laps', async (req, res) => {
  const snap = await db.collection('sessions').doc(req.params.id).collection('laps').orderBy('ms').get();
  res.json(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
});

app.listen(4201, () => console.log('sports-pulse :4201'));
