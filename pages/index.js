import Head from 'next/head';
import Image from 'next/image';

export default function Home() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f5faff', minHeight: '100vh' }}>
      <Head>
        <title>IslandWave - Vancouver Island ISP</title>
      </Head>

      <header style={{ padding: '15px', background: '#0077b6', color: 'white', display: 'flex', alignItems: 'center' }}>
        <Image src="/logo.png" alt="IslandWave Logo" width={50} height={50} />
        <h1 style={{ marginLeft: '15px' }}>IslandWave</h1>
        <nav style={{ marginLeft: 'auto' }}>
          <a href="/" style={{ margin: '0 15px', color: 'white', textDecoration: 'none' }}>Home</a>
          <a href="/live" style={{ margin: '0 15px', color: 'white', textDecoration: 'none' }}>Live Stream</a>
          <a href="/news" style={{ margin: '0 15px', color: 'white', textDecoration: 'none' }}>News</a>
          <a href="/events" style={{ margin: '0 15px', color: 'white', textDecoration: 'none' }}>Events</a>
          <a href="/contact" style={{ margin: '0 15px', color: 'white', textDecoration: 'none' }}>Contact</a>
        </nav>
      </header>

      <main style={{ padding: '20px', textAlign: 'center' }}>
        <h2 style={{ color: '#0077b6' }}>Welcome to IslandWave</h2>
        <p>Your local ISP for Vancouver Island with community news, events, and live streams.</p>
      </main>
    </div>
  );
}
