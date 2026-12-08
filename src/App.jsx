import { Header } from './components/Header';
import { Marquee } from './components/Marquee';
import { SectionRow } from './components/SectionRow';
import { portfolioData } from './data/portfolio';

function App() {
  return (
    <div className="page">
      <div className="wrap">
        <Header profile={portfolioData.profile} />
        <main className="main">
          <SectionRow title="Technologies">
            <Marquee
              items={portfolioData.technologies}
              ariaLabel="Technologies"
              size="lg"
              speed="slow"
            />
          </SectionRow>
        </main>
      </div>
    </div>
  );
}

export default App;
