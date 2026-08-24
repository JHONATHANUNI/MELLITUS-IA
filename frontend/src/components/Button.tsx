type Variant = 'primary' | 'secondary' | 'outline' | 'ghost'

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
}

export function Button({ variant = 'primary', className = '', disabled, ...rest }: Props) {
  const cls = `btn ${variant} ${className}`.trim()
  return (
    <button className={cls} aria-disabled={disabled ? 'true' : 'false'} disabled={disabled} {...rest} />
  )
}
