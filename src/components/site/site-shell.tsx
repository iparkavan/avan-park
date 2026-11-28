interface PageIntroProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <div>
      <p className="mb-5 text-xs uppercase tracking-[0.24em] text-muted-foreground">
        {eyebrow}
      </p>

      <h1 className="text-display whitespace-pre-line text-5xl font-semibold leading-tight md:text-6xl">
        {title}
      </h1>

      <p className="mt-7 max-w-lg text-base leading-7 text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
