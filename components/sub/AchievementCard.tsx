import ContentCard, { MediaPanel } from "@/components/ui/ContentCard";

interface Props {
  src: string;
  title: string;
  description: string;
  typeA?: "image" | "video";
  link?: string;
  imageAlt?: string;
}

const AchievementCard = ({
  src,
  title,
  description,
  typeA = "image",
  link,
  imageAlt,
}: Props) => (
  <ContentCard
    title={title}
    href={link}
    ariaLabel={`View ${title} achievement details`}
    media={
      <MediaPanel
        src={src}
        typeA={typeA}
        alt={imageAlt ?? `${title} achievement`}
        title={title}
      />
    }
  >
    <div className="flex flex-1 flex-col p-5">
      <h3 className="text-base font-semibold leading-snug text-white">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-gray-300">
        {description}
      </p>
    </div>
  </ContentCard>
);

export default AchievementCard;
