import Header from '../components/Header';
import { Hero, About, Skills, Projects, Experience, CurrentlyExploring, Contact, Footer } from '../components/Sections';

export default function Page() {
  return (
    <>
      <Header />
      <main className="pt-20 bg-surface min-h-screen">
        <Hero /><About /><Skills /><Projects /><Experience /><CurrentlyExploring /><Contact />
      </main>
      <Footer />
    </>
  );
}
