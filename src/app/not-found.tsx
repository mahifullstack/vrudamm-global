import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main>
        <section className="section" style={{ paddingTop: 150, textAlign: 'center' }}>
          <div className="container" style={{ maxWidth: 600 }}>
            <span className="eyebrow" style={{ justifyContent: 'center' }}>404</span>
            <h1>Page Not Found</h1>
            <p style={{ margin: '14px 0 28px' }}>
              The page you are looking for may have moved or does not exist.
            </p>
            <Link href="/" className="btn btn-primary">
              Return to Home
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

