
export default function SectionFrame({
  tone = 'ivory',
  id,
  className = '',
  children
}) {
  const toneClass =
    tone === 'linen'
      ? 'section-frame--linen'
      : tone === 'plain'
        ? 'section-frame--plain'
        : '';

  const classes = [
    'section-frame',
    toneClass,
    className
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section id={id} className={classes}>
      {children}
    </section>
  );
}
