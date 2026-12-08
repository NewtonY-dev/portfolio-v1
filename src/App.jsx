import { EntryItem } from './components/EntryItem';
import { Footer } from './components/Footer';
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
          <SectionRow title="Experience">
            <div className="entries">
              {portfolioData.experience.map((entry) => (
                <EntryItem key={entry.id} entry={entry} />
              ))}
            </div>
          </SectionRow>
          <SectionRow title="Education">
            <div className="entries">
              {portfolioData.education.map((entry) => (
                <EntryItem key={entry.id} entry={entry} />
              ))}
            </div>
          </SectionRow>
        </main>
        <Footer
          footer={portfolioData.footer}
          socialLinks={portfolioData.profile.socialLinks}
          ownerName={portfolioData.profile.name}
        />
      </div>
    </div>
  );
}

export default App;
