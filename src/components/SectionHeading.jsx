export default function SectionHeading({ index, title, note, dark = false }) {
  return (
    <div className="flex items-end justify-between gap-6 mb-12 md:mb-14">
      <h2
        className={`font-display text-3xl sm:text-4xl md:text-[2.75rem] leading-tight ${
          dark ? 'text-text-dark' : 'text-text-light'
        }`}
      >
        {title}
      </h2>
      <div className="hidden sm:flex flex-col items-end shrink-0">
        {index && (
          <span className={`font-mono text-xs ${dark ? 'text-text-darkmuted' : 'text-text-muted'}`}>{index}</span>
        )}
        {note && (
          <span className={`font-mono text-xs mt-1 ${dark ? 'text-text-darkmuted' : 'text-text-muted'}`}>
            {note}
          </span>
        )}
      </div>
    </div>
  )
}
