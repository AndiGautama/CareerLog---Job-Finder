'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';

export default function EditJobPage() {
  const router = useRouter();
  const params = useParams(); 
  const [isLoading, setIsLoading] = useState(true);
  
  const [formData, setFormData] = useState({
    company: '',
    position: '',
    status: 'Applied',
    notes: ''
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`/api/jobs/${params.id}`);
        const data = await res.json();
        
        setFormData({
          company: data.company,
          position: data.position,
          status: data.status,
          notes: data.notes || ''
        });
      } catch (error) {
        alert("Gagal mengambil data");
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [params.id]);

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    
    try {
      const res = await fetch(`/api/jobs/${params.id}`, {
        method: 'PATCH', 
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert("Data berhasil diupdate!");
        router.push('/'); 
        router.refresh();
      } else {
        alert("Gagal update data.");
      }
    } catch (error) {
      console.error(error);
    }
  };

  if (isLoading) return <div className="text-center mt-5">Loading data...</div>;

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-header bg-warning text-dark">
              <h4 className="mb-0">Edit Lamaran</h4>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Nama Perusahaan</label>
                  <input
                    type="text"
                    name="company"
                    className="form-control"
                    required
                    value={formData.company}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Posisi Dilamar</label>
                  <input
                    type="text"
                    name="position"
                    className="form-control"
                    required
                    value={formData.position}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Status Saat Ini</label>
                  <select
                    name="status"
                    className="form-select"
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
                  <label className="form-label">Catatan Tambahan</label>
                  <textarea
                    name="notes"
                    className="form-control"
                    rows={3}
                    value={formData.notes}
                    onChange={handleChange}
                  ></textarea>
                </div>

                <div className="d-flex justify-content-between mt-4">
                  <Link href="/" className="btn btn-secondary">Batal</Link>
                  <button type="submit" className="btn btn-warning">Update Data</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}