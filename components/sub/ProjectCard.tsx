import ContentCard, { Chip, MediaPanel } from "@/components/ui/ContentCard";
import { linkForTag } from "@/constants/profile";

interface Props {
  src: string;
  title: string;
  description: string;
  typeA?: "image" | "video";
  tags?: string[];
  link: string;
  linkLabel?: string;
  repo?: string;
  repoLabel?: string;
  secondaryLink?: string;
  secondaryLinkLabel?: string;
  purpose?: string;
  impact?: string;
  users?: string;
  className?: string;
}

const ProjectCard = ({
  src,
  title,
  description,
  typeA = "image",
  tags = [],
  link,
  linkLabel,
  repo,
  repoLabel,
  secondaryLink,
  secondaryLinkLabel,
  purpose,
  impact,
  users,
  className,
}: Props) => {
  const primaryHref = link && link !== "#" ? link : repo;
  const hasActions = Boolean(
    (link && link !== "#") || repo || secondaryLink
  );

  return (
    <ContentCard
      title={title}
      className={className}
      media={
        <MediaPanel
          src={src}
          typeA={typeA}
          title={title}
          alt={
            typeA === "video"
              ? `${title} game preview by Tawhid Bin Omar`
              : `Screenshot of ${title} project by Tawhid Bin Omar`
          }
        />
      }
    >
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base font-semibold leading-snug text-white">
          {primaryHref ? (
            <a
              href={primaryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-purple-300"
            >
              {title}
            </a>
          ) : (
            title
          )}
        </h3>

        {tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {tags.map((tag, index) => (
              <Chip key={index} accent href={linkForTag(tag)}>
                {tag}
              </Chip>
            ))}
          </div>
        )}

        <p className="mt-3 text-sm leading-relaxed text-gray-300">
          {description}
        </p>

        {(purpose || users || impact) && (
          <div className="mt-auto space-y-1.5 border-t border-white/5 pt-4 text-xs leading-relaxed">
            {purpose && (
              <p className="text-purple-300">
                <span className="font-semibold">Why:</span> {purpose}
              </p>
            )}
            {users && (
              <p className="text-cyan-300">
                <span className="font-semibold">For:</span> {users}
              </p>
            )}
            {impact && (
              <p className="text-green-300">
                <span className="font-semibold">Impact:</span> {impact}
              </p>
            )}
          </div>
        )}

        {hasActions && (
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-white/5 pt-4 text-xs font-semibold">
            {link && link !== "#" && (
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-300 transition-colors hover:text-purple-200"
              >
                {linkLabel ?? "Open project"}
              </a>
            )}
            {repo && (
              <a
                href={repo}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-300 transition-colors hover:text-cyan-200"
              >
                {repoLabel ?? "Source on GitHub"}
              </a>
            )}
            {secondaryLink && (
              <a
                href={secondaryLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-300 transition-colors hover:text-cyan-200"
              >
                {secondaryLinkLabel ?? "Open link"}
              </a>
            )}
          </div>
        )}
      </div>
    </ContentCard>
  );
};

export default ProjectCard;
