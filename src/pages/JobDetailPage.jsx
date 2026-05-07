import SectionWrapper from '../components/ui/SectionWrapper';
import JobHeaderSection from '../components/sections/JobHeaderSection';
import JobDescriptionSection from '../components/sections/JobDescriptionSection';
import JobSkillsSection from '../components/sections/JobSkillsSection';
import JobProcessSection from '../components/sections/JobProcessSection';
import JobSidebar from '../components/sections/JobSidebar';

export default function JobDetailPage() {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <SectionWrapper className="pt-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Colonne Contenu (2/3) */}
          <div className="lg:col-span-2 space-y-6">
            <JobHeaderSection />
            <JobDescriptionSection />
            <JobSkillsSection />
            <JobProcessSection />
          </div>
          
          {/* Colonne Sidebar (1/3) */}
          <JobSidebar />
        </div>
      </SectionWrapper>
    </div>
  );
}
