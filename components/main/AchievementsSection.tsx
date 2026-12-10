import Achievements from "@/components/main/Achievements";
import CertificateCarousel from "@/components/sub/CertificateCarousel";
import SectionHeading from "@/components/ui/SectionHeading";

interface Props {
  showHeading?: boolean;
}

const AchievementsSection = ({ showHeading = true }: Props) => (
  <section
    className="py-16 sm:py-20"
    aria-labelledby={showHeading ? "achievements-heading" : undefined}
  >
    {showHeading && (
      <SectionHeading
        id="achievements-heading"
        title="Achievements"
        description="Competition results, research milestones, selected honours, and the full certificate archive."
        className="mb-10"
      />
    )}

    <Achievements />

    <div
      id="certificates"
      className="mt-14 scroll-mt-36"
      aria-labelledby="certificates-heading"
    >
      <SectionHeading
        as="h3"
        id="certificates-heading"
        title="Certificates"
        description="A full archive of competition, research, and course certifications."
        className="mb-6"
      />
      <CertificateCarousel />
    </div>
  </section>
);

export default AchievementsSection;
