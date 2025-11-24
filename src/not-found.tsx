import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
      <div className="text-center">
        <h1 className="display-1 fw-bold text-primary">404</h1>
        <p className="fs-3"> <span className="text-danger">Opps!</span> Halaman tidak ditemukan.</p>
        <p className="lead">
            Data lamaran yang kamu cari mungkin sudah dihapus atau link-nya salah.
        </p>
        <Link href="/" className="btn btn-primary btn-lg mt-3">
            Balik ke Home
        </Link>
      </div>
    </div>
  );
}