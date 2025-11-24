'use client';

import { JobApplication } from '@prisma/client';
import { useState } from 'react';
import JobModal from './jobmodal';

interface JobBoardProps {
  jobs: JobApplication[];
}

export default function JobBoard({ jobs }: JobBoardProps) {
  const [selectedJob, setSelectedJob] = useState<JobApplication | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const activeJobs = jobs.filter((job) => job.status !== 'Deleted by User');

  const handleCardClick = (job: JobApplication) => {
    setSelectedJob(job);
    setIsModalOpen(true);
  };

  return (
    <>
      <div className="row">
        {activeJobs.length === 0 ? (
          <div className="col-12 text-center text-muted py-5">
            <p>Belum ada data lamaran. Yuk mulai catat!</p>
          </div>
        ) : (
          activeJobs.map((job) => (
            <div key={job.id} className="col-md-6 col-lg-4 mb-4">
              
              <div 
                className="card glass-card h-100 border-0 p-3 position-relative" 
                style={{ cursor: 'pointer' }}
                onClick={() => handleCardClick(job)}
              >
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h5 className="fw-bold mb-0 text-truncate" style={{ color: 'var(--color-beaver)', maxWidth: '70%' }}>
                      {job.company}
                    </h5>
                    <span 
                      className="badge rounded-pill fw-normal" 
                      style={{ backgroundColor: 'var(--color-cadet-gray)', fontSize: '0.7rem' }}
                    >
                      {job.status}
                    </span>
                  </div>

                  <h6 className="mb-3 fw-bold" style={{ color: 'var(--color-rose-quartz)' }}>
                    {job.position}
                  </h6>

                  <p className="small text-secondary text-truncate mb-3" style={{ opacity: 0.8 }}>
                    {job.notes ? job.notes : "Klik untuk melihat detail & edit..."}
                  </p>
                  
                  <div className="d-flex align-items-center text-muted small mt-auto pt-2 border-top border-light">
                    <span> {new Date(job.dateApplied).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                  </div>
                </div>
              </div>

            </div>
          ))
        )}
      </div>

      <JobModal 
        job={selectedJob} 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </>
  );
}