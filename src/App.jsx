import { Header } from './components/Header';
import { Marquee } from './components/Marquee';
import { ProjectsSection } from './components/ProjectsSection';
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
          <ProjectsSection
            projects={portfolioData.projects}
            moreLink={portfolioData.moreProjectsLink}
          />
        </main>
      </div>
    </div>
  );
}

export default App;
