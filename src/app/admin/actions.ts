'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { db } from '../../lib/firebase';
import fs from 'fs/promises';
import path from 'path';

const VALID_USER = 'admin';
const VALID_PASS = 'admin12345';
const COOKIE_NAME = 'admin_session';

export async function login(formData: FormData) {
  const username = formData.get('username');
  const password = formData.get('password');

  if (username === VALID_USER && password === VALID_PASS) {
    const cookieStore = await cookies();
    cookieStore.set(COOKIE_NAME, 'authenticated', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: '/',
    });
    
    redirect('/admin');
  } else {
    return { error: 'Invalid credentials' };
  }
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
  redirect('/admin/login');
}

export async function getJsonData() {
  try {
    const doc = await db.collection('content').doc('uk').get();
    if (!doc.exists) {
      // Fallback to local JSON if Firestore is empty (helps during migration)
      const DATA_FILE_PATH = path.join(process.cwd(), 'src', 'locales', 'uk.json');
      const fileContent = await fs.readFile(DATA_FILE_PATH, 'utf8');
      return JSON.parse(fileContent);
    }
    return doc.data();
  } catch (error) {
    console.error('Failed to read data from Firestore, falling back to local:', error);
    // Fallback if Firebase is not configured yet
    try {
      const DATA_FILE_PATH = path.join(process.cwd(), 'src', 'locales', 'uk.json');
      const fileContent = await fs.readFile(DATA_FILE_PATH, 'utf8');
      return JSON.parse(fileContent);
    } catch (e) {
      throw new Error('Failed to load data');
    }
  }
}

export async function saveJsonData(jsonData: any) {
  const cookieStore = await cookies();
  const session = cookieStore.get(COOKIE_NAME);
  if (!session || session.value !== 'authenticated') {
    throw new Error('Unauthorized');
  }

  try {
    await db.collection('content').doc('uk').set(jsonData);
    return { success: true };
  } catch (error) {
    console.error('Failed to save to Firestore:', error);
    return { success: false, error: 'Failed to save data to Firebase. Make sure it is configured correctly.' };
  }
}

export async function uploadImage(formData: FormData) {
  const cookieStore = await cookies();
  const session = cookieStore.get(COOKIE_NAME);
  if (!session || session.value !== 'authenticated') {
    return { success: false, error: 'Unauthorized' };
  }

  const file = formData.get('file') as File;
  if (!file) {
    return { success: false, error: 'No file provided' };
  }

  const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
  if (!validTypes.includes(file.type)) {
    return { success: false, error: 'Invalid file type. Only JPG, PNG, and WebP are allowed.' };
  }

  if (file.size > 700 * 1024) {
    return { success: false, error: 'File is too large. Max size is 700KB for database storage.' };
  }

  try {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const base64String = buffer.toString('base64');
    
    // Generate a unique ID for the image document
    const id = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
    
    await db.collection('images').doc(id).set({
      data: base64String,
      contentType: file.type,
      createdAt: new Date().toISOString()
    });

    const publicUrl = `/api/images/${id}`;

    return { success: true, url: publicUrl };
  } catch (error: any) {
    console.error('Failed to save image to Firestore:', error);
    return { success: false, error: `Upload failed: ${error.message}` };
  }
}
