/** Dark page head shared by every inner page: one eyebrow, the title at scale, a standfirst. */
export function PageHead({ eyebrow, title, standfirst }: { eyebrow: string; title: string; standfirst?: string }) {
  return (
    <section className="ph" data-tone="night">
      <div className="wrap">
        <p className="eyebrow rise">{eyebrow}</p>
        <h1 className="rise" style={{ ["--d" as string]: "60ms" }}>
          {title}
        </h1>
        {standfirst ? (
          <p className="standfirst rise" style={{ ["--d" as string]: "160ms" }}>
            {standfirst}
          </p>
        ) : null}
      </div>
    </section>
  );
}
