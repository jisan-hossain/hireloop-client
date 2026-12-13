// ছোট reusable heading: উপরে ছোট label, নিচে বড় title.
export function SectionHeading({
  eyebrow,
  title,
}: {
  eyebrow: string
  title: string
}) {
  return (
    <>
      <div className="flex items-center justify-center gap-2.5">
        <span className="size-1.5 bg-brand" />
        <span className="text-xs tracking-[0.2em] text-muted-foreground uppercase">
          {eyebrow}
        </span>
        <span className="size-1.5 bg-brand" />
      </div>
      <h2 className="mx-auto mt-5 max-w-2xl text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-5xl">
        {title}
      </h2>
    </>
  )
}
