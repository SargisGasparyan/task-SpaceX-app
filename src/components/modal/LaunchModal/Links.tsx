interface LaunchModalLinksProps {
  links: {
    webcast?: string | null;
    article?: string | null;
    wikipedia?: string | null;
  };
}

function LaunchModalLinks({ links }: LaunchModalLinksProps) {
  const hasLinks = links.webcast || links.article || links.wikipedia;

  if (!hasLinks) {
    return null;
  }

  const linkItems = [
    { href: links.webcast, label: "Webcast" },
    { href: links.article, label: "Article" },
    { href: links.wikipedia, label: "Wikipedia" },
  ].filter((item) => item.href);

  return (
    <div>
      <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
        Links
      </span>
      <div className="mt-2 flex flex-wrap gap-2">
        {linkItems.map((item) => (
          <a
            key={item.label}
            href={item.href || undefined}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 bg-blue-100 text-blue-800 rounded-md text-sm hover:bg-blue-200 transition-colors"
          >
            {item.label}
          </a>
        ))}
      </div>
    </div>
  );
}

export default LaunchModalLinks;
