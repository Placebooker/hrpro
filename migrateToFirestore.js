const { initializeApp, getApps, cert } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');
const fs = require('fs');

if (!getApps().length) {
  initializeApp({
    credential: cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    }),
  });
}

async function run() {
  console.log('Reading local uk.json...');
  const data = JSON.parse(fs.readFileSync('./src/locales/uk.json', 'utf8'));
  
  console.log('Uploading to Firestore...');
  const db = getFirestore();
  await db.collection('content').doc('uk').set(data);
  
  console.log('Successfully uploaded uk.json to Firestore!');
}

run().catch(error => {
  console.error('Migration failed. Ensure Firebase env variables are set.', error);
});
