import Header from '../components/Header';
import { Hero, About, Skills, Projects, Experience, Contact, Footer } from '../components/Sections';

export default function Page() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <Hero /><About /><Skills /><Projects /><Experience /><Contact />
      </main>
      <Footer />
    </>
  );
}
