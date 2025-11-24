'use client';

import { useState } from 'react';
import { JobApplication } from '@prisma/client';
import { useRouter } from 'next/navigation';

interface JobModalProps {
  job: JobApplication | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function JobModal({ job, isOpen, onClose }: JobModalProps) {
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false); 
  const [formData, setFormData] = useState<any>(job || {});

  if (!isOpen || !job) return null;

  const handleDelete = async () => {
    await fetch(`/api/jobs/${job.id}`, { method: 'DELETE' });
    router.refresh();
    setIsConfirmingDelete(false); 
    onClose(); 
  };

  const handleSave = async () => {
    await fetch(`/api/jobs/${job.id}`, {
      method: 'PATCH',
      body: JSON.stringify(formData),
    });
    setIsEditing(false);
    router.refresh();
    onClose();
  };

  return (
    <div className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center" 
         style={{ zIndex: 1050, background: 'rgba(0,0,0,0.3)', backdropFilter: 'blur(4px)' }}>
      
      <div className="glass-panel p-4 rounded-4 shadow-lg" style={{ width: '90%', maxWidth: '500px', animation: 'fadeIn 0.3s' }}>
        
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3 style={{ color: 'var(--color-beaver)' }}>
            {isConfirmingDelete ? 'Hapus Data?' : (isEditing ? 'Edit Lamaran' : 'Detail Lamaran')}
          </h3>
          <button onClick={() => { 
            onClose(); 
            setIsEditing(false); 
            setIsConfirmingDelete(false); 
          }} className="btn-close"></button>
        </div>
        
        {isConfirmingDelete ? (
          <div className="text-center py-4">
            <h5 className="mb-3 text-secondary">Apakah kamu yakin ingin menghapus lamaran di <strong>{job.company}</strong>?</h5>
            <p className="small text-muted mb-4">Data yang dihapus tidak bisa dikembalikan.</p>
            <div className="d-flex justify-content-center gap-2">
              <button 
                onClick={() => setIsConfirmingDelete(false)} 
                className="btn btn-secondary rounded-pill px-4"
              >
                Batal
              </button>
              <button 
                onClick={handleDelete} 
                className="btn btn-danger rounded-pill px-4"
              >
                Ya, Hapus
              </button>
            </div>
          </div>
        ) : isEditing ? (
          
          <div>
            <div className="mb-2">
              <label className="small text-muted">Perusahaan</label>
              <input className="form-control glass-card" value={formData.company} 
                onChange={(e) => setFormData({...formData, company: e.target.value})} />
            </div>
            <div className="mb-2">
              <label className="small text-muted">Posisi</label>
              <input className="form-control glass-card" value={formData.position} 
                 onChange={(e) => setFormData({...formData, position: e.target.value})} />
            </div>
            <div className="mb-2">
              <label className="small text-muted">Status</label>
              <select className="form-select glass-card" value={formData.status} 
                 onChange={(e) => setFormData({...formData, status: e.target.value})}>
                 <option value="Applied">Applied</option>
                 <option value="Interview HR">Interview HR</option>
                 <option value="User Interview">User Interview</option>
                 <option value="Offer">Offer</option>
                 <option value="Rejected">Rejected</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="small text-muted">Catatan</label>
              <textarea className="form-control glass-card" rows={3} value={formData.notes} 
                 onChange={(e) => setFormData({...formData, notes: e.target.value})} />
            </div>
            <div className="d-flex gap-2 justify-content-end">
              <button onClick={() => setIsEditing(false)} className="btn btn-sm btn-secondary rounded-pill">Batal</button>
              <button onClick={handleSave} className="btn btn-custom-primary rounded-pill px-4">Simpan</button>
            </div>
          </div>

        ) : (
          
          <div>
            <h2 className="fw-bold" style={{color: '#444'}}>{job.company}</h2>
            <h5 className="text-muted mb-3">{job.position}</h5>
            <span className="badge mb-3 px-3 py-2 rounded-pill" style={{ backgroundColor: 'var(--color-cadet-gray)' }}>{job.status}</span>
            
            <div className="p-3 rounded-3 mb-3" style={{ background: 'rgba(255,255,255,0.4)', border: '1px solid rgba(255,255,255,0.6)' }}>
              <small className="text-uppercase fw-bold" style={{ color: 'var(--color-rose-quartz)', letterSpacing: '1px' }}>Catatan</small>
              <p className="mb-0 mt-1" style={{color: '#555'}}>{job.notes || "-"}</p>
            </div>

            <div className="d-flex gap-2 justify-content-end mt-4 pt-3 border-top border-light">
              <button 
                onClick={() => setIsConfirmingDelete(true)} 
                className="btn btn-outline-danger btn-sm rounded-pill px-3"
              >
                Delete
              </button>
              <button 
                onClick={() => { setFormData(job); setIsEditing(true); }} 
                className="btn btn-custom-primary rounded-pill px-4"
              >
                Edit Data
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}