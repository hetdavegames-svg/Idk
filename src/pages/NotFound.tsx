import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
export default function NotFound() {
  const [n, setN] = useState(5);
  const navigate = useNavigate();
  useEffect(() => {
    const t = window.setInterval(() => setN((v) => v - 1), 1000);
    return () => window.clearInterval(t);
  }, []);
  useEffect(() => { if (n <= 0) navigate('/'); }, [n, navigate]);
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="text-6xl font-extrabold text-forest">404</p>
      <h1 className="mt-3 text-2xl font-bold text-forest">Page not found!</h1>
      <p className="mt-2 max-w-sm text-sm text-forest/70">The page you are looking for does not exist. You will find Chips, Katri and Chakri on the home page.</p>
      <p className="mt-4 text-sm font-semibold text-forest">Redirecting home in {n}...</p>
      <Link to="/" className="mt-5 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white">Go to Home</Link>
    </main>
  );
}
