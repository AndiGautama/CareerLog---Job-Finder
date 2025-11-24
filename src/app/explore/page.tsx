import Link from "next/link";

interface JobAPI {
  slug: string;
  company_name: string;
  title: string;
  description: string;
  remote: boolean;
  url: string;
  tags: string[];
  location: string;
  created_at: number;
}

interface ApiResponse {
  data: JobAPI[];
}

async function getRemoteJobs() {
  const res = await fetch('https://www.arbeitnow.com/api/job-board-api?limit=15', {
    cache: 'no-store'
  });

  if (!res.ok) {
    return [];
  }

  const data: ApiResponse = await res.json();
  return data.data;
}

export default async function ExplorePage() {
  const jobs = await getRemoteJobs();

  return (
    <div className="container py-4">
      
      <div className="glass-panel p-4 rounded-4 mb-4 text-center">
        <h2 className="fw-bold" style={{ color: 'var(--color-beaver)' }}>Lowongan Kerja Global</h2>
        <p className="text-muted">
          Data diambil secara <em>real-time</em> dari <strong>Arbeitnow API</strong>.
        </p>
      </div>

      <div className="row">
        {jobs.map((job) => (
          <div key={job.slug} className="col-md-6 col-lg-4 mb-4">
            
            <div className="card glass-card h-100 border-0 p-3 d-flex flex-column">
              <div className="card-body p-2 d-flex flex-column">
                
                <div className="d-flex justify-content-between align-items-start mb-2">
                   <h5 className="fw-bold mb-0 text-truncate" style={{ color: 'var(--color-beaver)', maxWidth: '75%' }}>
                     {job.company_name}
                   </h5>
                   {job.remote && (
                     <span className="badge rounded-pill bg-success" style={{ fontSize: '0.6rem' }}>Remote</span>
                   )}
                </div>
                
                <h6 className="fw-bold mb-2" style={{ color: '#555' }}>{job.title}</h6>
                
                <div className="mb-3">
                  <small className="d-block text-muted mb-1">📍 {job.location}</small>
                  <div className="d-flex flex-wrap gap-1">
                    {job.tags.slice(0, 2).map(tag => (
                      <span key={tag} className="badge bg-light text-secondary border border-secondary fw-normal">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-auto pt-3 border-top border-light">
                  <a 
                    href={job.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn btn-custom-secondary w-100 rounded-pill btn-sm"
                  >
                    Lamar Sekarang ↗
                  </a>
                </div>

              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}