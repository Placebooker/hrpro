import React from 'react';
import { getJsonData } from './actions';
import EditorClient from './EditorClient';

export default async function AdminPage() {
  const data = await getJsonData();
  
  return <EditorClient initialData={data} />;
}
