import React from 'react';

export default function Footer() {
  return (
    <footer className="glass-panel mt-auto pt-5 pb-4">
      <div className="container">
        <div className="row g-4 justify-content-between">
          
          <div className="col-lg-4 col-md-6">
            <h5 className="fw-bold mb-3" style={{ color: 'var(--color-beaver)' }}>
              CareerLog 💼
            </h5>
            <p className="small text-muted mb-4" style={{ lineHeight: '1.6' }}>
              Platform manajemen karir personal untuk mencatat, melacak, dan mengelola lamaran kerjamu agar lebih terorganisir menuju pekerjaan impian.
            </p>
            <p className="small text-muted fw-bold">
              Jakarta, Indonesia 🇮🇩
            </p>
          </div>

          <div className="col-lg-3 col-md-6">
            <h6 className="fw-bold mb-3 text-uppercase" style={{ color: 'var(--color-cadet-gray)', letterSpacing: '1px' }}>
              Pusat Bantuan
            </h6>
            <ul className="list-unstyled small text-muted d-flex flex-column gap-3">
              
              <li className="d-flex align-items-start gap-2">
                <img 
                  src="/images/gmail.png" 
                  alt="Email Icon" 
                  style={{ width: '24px', height: '24px', objectFit: 'contain' }} 
                />
                <div>
                  <span className="d-block fw-bold text-dark">Email Support</span>
                  <a href="mailto:andigautama010@gmail.com" className="text-decoration-none text-muted">andigautama010@gmail.com</a>
                </div>
              </li>

              <li className="d-flex align-items-start gap-2">
                <img 
                  src="/images/whatsapp.png" 
                  alt="WA Icon" 
                  style={{ width: '24px', height: '24px', objectFit: 'contain' }} 
                />
                <div>
                  <span className="d-block fw-bold text-dark">WhatsApp CS</span>
                  <a href="https://wa.me/6281527005005" target="_blank" rel="noreferrer" className="text-decoration-none text-muted">
                    +62 815-2700-5005
                  </a>
                </div>
              </li>

              <li className="d-flex align-items-start gap-2">
                <img 
                  src="/images/line.png" 
                  alt="Line Icon" 
                  style={{ width: '24px', height: '24px', objectFit: 'contain' }} 
                />
                <div>
                  <span className="d-block fw-bold text-dark">Official Line</span>
                  <a href="https://line.me/andi._.gt" target="_blank" rel="noreferrer" className="text-decoration-none text-muted">
                   @andi._.gt
                  </a>
                </div>
              </li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-12">
            <h6 className="fw-bold mb-3 text-uppercase" style={{ color: 'var(--color-cadet-gray)', letterSpacing: '1px' }}>
              Ikuti Kami
            </h6>
            <p className="small text-muted mb-3">
              Dapatkan tips karir dan update fitur terbaru melalui sosial media kami.
            </p>
            <div className="d-flex gap-3">
              
              <a href="https://www.instagram.com/andi._.gautama?igsh=MW5mZHJhMHVvdGF0cA==" target="_blank" rel="noreferrer" className="btn btn-light rounded-circle shadow-sm d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                <img src="/images/instagram.png" alt="IG" style={{ width: '20px', height: '20px' }} />
              </a>

              <a href="https://www.linkedin.com/in/andi-gautama-b76ba1263/" target="_blank" rel="noreferrer" className="btn btn-light rounded-circle shadow-sm d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                <img src="/images/linkedin.png" alt="LinkedIn" style={{ width: '20px', height: '20px' }} />
              </a>

              <a href="https://facebook.com/careerlog" target="_blank" rel="noreferrer" className="btn btn-light rounded-circle shadow-sm d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                <img src="/images/facebook.png" alt="Facebook" style={{ width: '20px', height: '20px' }} />
              </a>

            </div>
          </div>

        </div>

        <hr className="my-4" style={{ borderColor: 'rgba(255,255,255,0.5)' }} />

        <div className="row align-items-center">
          <div className="col-md-6 text-center text-md-start">
            <small className="text-muted">
              &copy; {new Date().getFullYear()} <strong style={{ color: 'var(--color-beaver)' }}>CareerLog</strong>. All rights reserved.
            </small>
          </div>
          <div className="col-md-6 text-center text-md-end mt-2 mt-md-0">
            <ul className="list-inline mb-0 small">
              <li className="list-inline-item"><a href="#" className="text-muted text-decoration-none">Privacy Policy</a></li>
              <li className="list-inline-item">|</li>
              <li className="list-inline-item"><a href="#" className="text-muted text-decoration-none">Terms of Service</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}