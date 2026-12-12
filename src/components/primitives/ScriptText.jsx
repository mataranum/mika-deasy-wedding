
export default function ScriptText({
  as: Tag = 'h2',
  size = 'md',
  className = '',
  children
}) {
  const classes = [
    'script-text',
    `script-text--${size}`,
    className
  ]
    .filter(Boolean)
    .join(' ');

  return <Tag className={classes}>{children}</Tag>;
}
