import Link from "next/link";

export const metadata = {
  title: "404 — halaman tidak ada",
  robots: { index: false, follow: false },
};

/**
 * 404 global. Berdiri di luar segmen [locale] (Next tidak mengizinkan
 * not-found menerima params), jadi teksnya dua bahasa sekaligus.
 */
export default function NotFound() {
  return (
    <main id="main" className="nf">
      <p className="nf__code mono-label">404</p>
      <h1 className="nf__h">Halaman ini tidak ada.</h1>
      <p className="nf__sub">This page does not exist.</p>
      <p className="nf__body">
        Alamat yang Anda minta tidak terdaftar di situs ini. Semua isi ada di
        beranda, indeks karya, dan kolofon. / The address you asked for is not
        part of this site.
      </p>
      <nav className="nf__links" aria-label="Tujuan">
        <Link href="/id">Beranda</Link>
        <Link href="/id/work">Karya</Link>
        <Link href="/id/colophon">Kolofon</Link>
      </nav>
    </main>
  );
}
