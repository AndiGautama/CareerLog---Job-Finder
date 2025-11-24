import { PrismaClient } from '@prisma/client';
import JobBoard from '@/components/jobboard'; 
import Link from 'next/link';

const prisma = new PrismaClient();

async function getJobs() {
  const jobs = await prisma.jobApplication.findMany({
    orderBy: { dateApplied: 'desc' }
  });
  return jobs;
}

export default async function Home() {
  const jobs = await getJobs();

  return (
    <div className="container py-4">
      <div className="glass-panel p-5 rounded-4 mb-5 text-center shadow-sm">
        <h1 className="display-4 fw-bold" style={{ color: 'var(--color-beaver)' }}>
          CareerLog 
        </h1>
        <p className="lead mb-4" style={{ color: 'var(--color-cadet-gray)' }}>
           This Website made to help you manage your job applications effectively. Made by Andi Gautama [535240167].
        </p>
        
        <Link 
          href="/add" 
          className="btn btn-custom-primary btn-lg px-4 rounded-pill shadow-sm"
        >
          + Catat Lamaran Baru
        </Link>
      </div>

      <JobBoard jobs={jobs} />

    </div>
  );
}