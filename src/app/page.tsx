// Home page
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <header>
        <nav>
          <Link href="/mapper">Get Started!</Link>
        </nav>
      </header>
      <main>
        <h1>Megamaps</h1>

        <section>
          <h2>What is?</h2>
          <p>Mindmaps, pretty, 3D, wooooooooooooooooooooo.</p>
        </section>

        <section>
          <h2>How do?</h2>
          <p>Start make, add things, wow.</p>
        </section>
      </main>
      <footer>
        <p>Big footer energy.</p>
      </footer>
    </>
  );
}
