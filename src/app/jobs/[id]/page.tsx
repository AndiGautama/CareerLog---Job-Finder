import { PrismaClient } from '@prisma/client';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import DeleteButton from '@/components/deletebutton';

const prisma = new PrismaClient();

export default async function JobDetailPage({ params }: { params: Promise<{ id: string }> }) {
  
  const resolvedParams = await params; 
  const jobId = parseInt(resolvedParams.id);

  if (isNaN(jobId)) {
    return notFound();
  }

  const job = await prisma.jobApplication.findUnique({
    where: {
      id: jobId,
    },
  });

  if (!job) {
    return notFound(); 
  }

  const getBadgeColor = (status: string) => {
    if (status.includes('Reject')) return 'bg-danger';
    if (status.includes('Interview')) return 'bg-warning text-dark';
    if (status.includes('Offer')) return 'bg-success';
    return 'bg-primary';
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          
          <div className="card shadow-lg border-0 rounded-3">
            <div className="card-header bg-white p-4 border-bottom-0">
              <div className="d-flex justify-content-between align-items-center">
                <h5 className="text-muted mb-0">Detail Lamaran</h5>
                <Link href="/" className="btn btn-outline-secondary btn-sm">
                  &larr; Kembali
                </Link>
              </div>
            </div>

            <div className="card-body p-5">
              <h1 className="fw-bold mb-0">{job.company}</h1>
              <h3 className="text-primary mb-4">{job.position}</h3>

              <div className="mb-4">
                <span className="text-muted me-2">Status Saat Ini:</span>
                <span className={`badge ${getBadgeColor(job.status)} fs-6 px-3 py-2`}>
                  {job.status}
                </span>
              </div>

              <hr />

              <div className="row mt-4">
                <div className="col-md-6 mb-3">
                  <small className="text-muted d-block uppercase fw-bold">TANGGAL MELAMAR</small>
                  <span className="fs-5">
                    {job.dateApplied.toLocaleDateString('id-ID', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>
                
                <div className="col-md-6 mb-3">
                   <small className="text-muted d-block uppercase fw-bold">DIBUAT PADA</small>
                   <span className="fs-5">
                     {job.createdAt.toLocaleDateString('id-ID')}
                   </span>
                </div>
              </div>

              <div className="mt-4 p-4 bg-light rounded-3">
                <small className="text-muted d-block uppercase fw-bold mb-2">CATATAN TAMBAHAN</small>
                <p className="mb-0" style={{ whiteSpace: 'pre-wrap' }}>
                  {job.notes ? job.notes : "Tidak ada catatan khusus untuk lamaran ini."}
                </p>
              </div>

            </div>
            
            <div className="card-footer bg-white p-4 border-top-0 d-flex justify-content-end gap-2">
            <Link href={`/edit/${jobId}`} className="btn btn-warning text-dark"> Edit Data </Link>
                <DeleteButton id={job.id} />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}