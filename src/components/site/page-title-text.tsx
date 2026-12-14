interface PageTitleTextProps {
  text: string;
  accent: string;
}

export function PageTitleText({ text, accent }: PageTitleTextProps) {
  const accentStart = text.indexOf(accent);

  if (!accent || accentStart < 0) {
    return text;
  }

  const accentEnd = accentStart + accent.length;

  return (
    <>
      {text.slice(0, accentStart)}
      <span className="text-blue-600 dark:text-blue-400">
        {text.slice(accentStart, accentEnd)}
      </span>
      {text.slice(accentEnd)}
    </>
  );
}
