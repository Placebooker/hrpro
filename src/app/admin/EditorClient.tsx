'use client';

import React, { useState, useRef } from 'react';
import { logout, saveJsonData, uploadImage } from './actions';
import styles from './admin.module.css';
import Link from 'next/link';
import Image from 'next/image';

export default function EditorClient({ initialData }: { initialData: any }) {
  const [data, setData] = useState(JSON.stringify(initialData, null, 2));
  const [activeTab, setActiveTab] = useState<'json' | 'images'>('json');
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: '' });
  const [isSaving, setIsSaving] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<Record<string, string>>({});

  const handleSave = async (jsonDataToSave?: string) => {
    setIsSaving(true);
    setStatus({ type: null, message: '' });
    
    try {
      const parsedData = JSON.parse(jsonDataToSave || data); // Validates JSON
      const result = await saveJsonData(parsedData);
      
      if (result.success) {
        setStatus({ type: 'success', message: 'Data saved successfully!' });
        setTimeout(() => setStatus({ type: null, message: '' }), 3000);
      } else {
        setStatus({ type: 'error', message: result.error || 'Failed to save' });
      }
    } catch (e) {
      setStatus({ type: 'error', message: 'Invalid JSON format. Please check your syntax.' });
    } finally {
      setIsSaving(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, jsonPath: string[]) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const pathKey = jsonPath.join('.');
    setUploadStatus(prev => ({ ...prev, [pathKey]: 'Uploading...' }));

    const formData = new FormData();
    formData.append('file', file);

    const result = await uploadImage(formData);

    if (result.success && result.url) {
      setUploadStatus(prev => ({ ...prev, [pathKey]: 'Uploaded successfully!' }));
      
      // Update JSON data with the new image URL
      try {
        const parsedData = JSON.parse(data);
        
        // Dynamic nested object assignment based on jsonPath
        let current = parsedData;
        for (let i = 0; i < jsonPath.length - 1; i++) {
          if (!current[jsonPath[i]]) current[jsonPath[i]] = {};
          current = current[jsonPath[i]];
        }
        current[jsonPath[jsonPath.length - 1]] = result.url;
        
        const newDataString = JSON.stringify(parsedData, null, 2);
        setData(newDataString);
        
        // Auto-save the JSON after successful upload
        await handleSave(newDataString);
        
      } catch (err) {
        console.error("Error updating JSON after upload", err);
      }
      
      setTimeout(() => setUploadStatus(prev => ({ ...prev, [pathKey]: '' })), 3000);
    } else {
      setUploadStatus(prev => ({ ...prev, [pathKey]: result.error || 'Upload failed' }));
    }
  };

  // Helper to safely get nested value from JSON string
  const getNestedValue = (path: string[]) => {
    try {
      let current = JSON.parse(data);
      for (const key of path) {
        if (current === undefined || current === null) return null;
        current = current[key];
      }
      return current;
    } catch (e) {
      return null;
    }
  };

  const imageSections = [
    { title: 'Hero Background', path: ['hero', 'image'], description: 'Main banner background image (recommended 1920x1080)' },
    { title: 'About CEO', path: ['about', 'image'], description: 'Photo of the CEO/Founder (recommended square 800x800)' },
    { title: 'Directions Visual', path: ['directions', 'image'], description: 'Visual for recruitment directions section' },
    { title: 'Why Us Visual', path: ['why_us', 'image'], description: 'Visual for why choose us section' },
    { title: 'Team Member 1', path: ['team', 'members', '0', 'image'], description: 'First team member photo (Maksim)' },
    { title: 'Team Member 2', path: ['team', 'members', '1', 'image'], description: 'Second team member photo (Alina)' },
    { title: 'Team Member 3', path: ['team', 'members', '2', 'image'], description: 'Third team member photo (Viktoria)' },
    { title: 'Team Member 4', path: ['team', 'members', '3', 'image'], description: 'Fourth team member photo (Karina)' },
    { title: 'Team Member 5', path: ['team', 'members', '4', 'image'], description: 'Fifth team member photo (Anna)' },
  ];

  return (
    <>
      <header className={styles.dashboardHeader}>
        <h1>HRPRO Admin</h1>
        <div className={styles.headerActions}>
          <Link href="/" target="_blank" className={styles.buttonSecondary} style={{ padding: '8px 15px', textDecoration: 'none', borderRadius: '5px' }}>
            View Site
          </Link>
          <button 
            onClick={() => logout()} 
            className={styles.buttonSecondary} 
            style={{ padding: '8px 15px', width: 'auto' }}
          >
            Logout
          </button>
        </div>
      </header>

      <div className={styles.editorMain}>
        <div className={styles.editorSidebar}>
          <div 
            className={`${styles.sidebarItem} ${activeTab === 'json' ? styles.active : ''}`}
            onClick={() => setActiveTab('json')}
          >
            Тексти (uk.json)
          </div>
          <div 
            className={`${styles.sidebarItem} ${activeTab === 'images' ? styles.active : ''}`}
            onClick={() => setActiveTab('images')}
          >
            Зображення (Images)
          </div>
        </div>
        
        <div className={styles.editorContent}>
          {activeTab === 'json' ? (
            <>
              <h2>Edit Site Content</h2>
              <p style={{ marginBottom: '15px', color: '#666' }}>Make changes carefully. The format must be valid JSON.</p>
              
              <textarea 
                className={styles.jsonEditor}
                value={data}
                onChange={(e) => setData(e.target.value)}
                spellCheck={false}
              />
              
              <div className={styles.saveBar}>
                {status.type === 'error' && <span className={styles.error} style={{ marginBottom: 0 }}>{status.message}</span>}
                {status.type === 'success' && <span className={styles.successMessage}>{status.message}</span>}
                
                <button 
                  className={styles.button} 
                  style={{ width: 'auto', padding: '10px 30px' }}
                  onClick={() => handleSave()}
                  disabled={isSaving}
                >
                  {isSaving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </>
          ) : (
            <>
              <h2>Manage Images</h2>
              <p style={{ marginBottom: '20px', color: '#666' }}>Upload images for different sections of the landing page. Max 5MB (JPG, PNG, WebP). Changes are saved automatically.</p>
              
              <div className={styles.imageUploadList}>
                {imageSections.map((section, idx) => {
                  const currentImage = getNestedValue(section.path);
                  const pathKey = section.path.join('.');
                  
                  return (
                    <div key={idx} className={styles.imageUploadCard}>
                      <div className={styles.imagePreview}>
                        {currentImage ? (
                          <img src={currentImage} alt={section.title} />
                        ) : (
                          <div className={styles.imagePreviewPlaceholder}>No image set<br/>(Using placeholder)</div>
                        )}
                      </div>
                      <div className={styles.imageUploadInfo}>
                        <h3>{section.title}</h3>
                        <p>{section.description}</p>
                        <input 
                          type="file" 
                          accept="image/jpeg, image/png, image/webp"
                          className={styles.fileInput}
                          onChange={(e) => handleImageUpload(e, section.path)}
                        />
                        {uploadStatus[pathKey] && (
                          <div className={styles.uploadStatus} style={{ color: uploadStatus[pathKey].includes('success') ? '#2e7d32' : (uploadStatus[pathKey].includes('failed') || uploadStatus[pathKey].includes('Error') || uploadStatus[pathKey].includes('Invalid') || uploadStatus[pathKey].includes('too large') ? '#d32f2f' : '#fbb03b') }}>
                            {uploadStatus[pathKey]}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
