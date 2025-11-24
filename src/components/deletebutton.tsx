'use client'; 
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function DeleteButton({ id }: { id: number }) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    const confirmDelete = confirm("Yakin mau menghapus data lamaran ini?");
    
    if (confirmDelete) {
      setIsDeleting(true);
      
      await fetch(`/api/jobs/${id}`, {
        method: 'DELETE',
      });

      setIsDeleting(false);
      
      router.refresh();
      router.push('/');
      
    }
  };

  return (
    <button 
      onClick={handleDelete} 
      className="btn btn-sm btn-outline-danger"
      disabled={isDeleting}
    >
      {isDeleting ? 'Hapus...' : 'Delete'}
    </button>
  );
}