'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AddJobPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    company: '',
    position: '',
    status: 'Applied',
    notes: ''
  });

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await fetch('/api/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        router.refresh();
        router.push('/'); 
      } else {
        alert("Gagal menyimpan data."); 
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          
          <div className="glass-panel p-4 rounded-4 shadow-sm">
            <div className="mb-4 text-center">
              <h3 className="fw-bold" style={{ color: 'var(--color-beaver)' }}>Catat Lamaran Baru</h3>
              <p className="text-muted small">Isi detail lamaranmu di bawah ini</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label small text-muted fw-bold">NAMA PERUSAHAAN</label>
                <input
                  type="text"
                  name="company"
                  className="form-control glass-card" 
                  required
                  placeholder="Contoh: Tokopedia"
                  value={formData.company}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label small text-muted fw-bold">POSISI DILAMAR</label>
                <input
                  type="text"
                  name="position"
                  className="form-control glass-card"
                  required
                  placeholder="Contoh: Frontend Developer"
                  value={formData.position}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label small text-muted fw-bold">STATUS SAAT INI</label>
                <select
                  name="status"
                  className="form-select glass-card"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Applied">Baru Melamar (Applied)</option>
                  <option value="Interview HR">Interview HR</option>
                  <option value="User Interview">User Interview</option>
                  <option value="Offer">Diterima (Offer)</option>
                  <option value="Rejected">Ditolak (Rejected)</option>
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label small text-muted fw-bold">CATATAN TAMBAHAN</label>
                <textarea
                  name="notes"
                  className="form-control glass-card"
                  rows={3}
                  placeholder="Gaji, link loker, info kontak..."
                  value={formData.notes}
                  onChange={handleChange}
                ></textarea>
              </div>

              <div className="d-flex justify-content-between mt-5 pt-3 border-top border-light">
                <Link href="/" className="btn btn-link text-decoration-none text-muted">
                  Batal
                </Link>
                <button 
                  type="submit" 
                  className="btn btn-custom-primary rounded-pill px-4" 
                  disabled={isLoading}
                >
                  {isLoading ? 'Menyimpan...' : 'Simpan Data'}
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}   