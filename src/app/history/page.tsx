import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function getHistoryJobs() {
  const jobs = await prisma.jobApplication.findMany({
    where: {
      OR: [
        { isDeleted: true },              
        { status: 'Offer' },              
        { status: 'Rejected' }           
      ]
    },
    orderBy: { dateApplied: 'desc' }
  });
  return jobs;
}

const getStatusBadge = (status: string) => {
  if (status === 'Deleted by User') return 'bg-dark'; 
  if (status === 'Offer') return 'bg-success';        
  if (status === 'Rejected') return 'bg-danger';      
  return 'bg-secondary';
};

export default async function HistoryPage() {
  const jobs = await getHistoryJobs();

  return (
    <div className="container py-4">
      <div className="glass-panel p-4 rounded-4 mb-4 text-center">
        <h2 className="fw-bold mb-0" style={{ color: 'var(--color-beaver)' }}> Riwayat Lamaran</h2>
        <p className="text-muted mb-0">Arsip lamaran yang sudah selesai atau dihapus.</p>
      </div>

      <div className="row">
        {jobs.length === 0 ? (
          <div className="col-12 text-center text-muted py-5">
            <p>Belum ada riwayat lamaran.</p>
          </div>
        ) : (
          jobs.map((job) => (
            <div key={job.id} className="col-md-6 col-lg-4 mb-4">
              <div className="card h-100 border-0 shadow-sm" style={{ background: 'rgba(255,255,255,0.5)' }}>
                <div className="card-body opacity-75"> 
                  
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h5 className="fw-bold mb-0 text-secondary">{job.company}</h5>
                    <span className={`badge rounded-pill ${getStatusBadge(job.status)}`}>
                      {job.status}
                    </span>
                  </div>

                  <h6 className="text-muted mb-3">{job.position}</h6>
                  
                  <p className="small text-muted fst-italic border-top pt-2">
                    {job.notes || "Tidak ada catatan."}
                  </p>

                  <small className="text-muted d-block mt-auto">
                     {new Date(job.dateApplied).toLocaleDateString()}
                  </small>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}