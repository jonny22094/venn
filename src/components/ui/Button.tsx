import { clsx } from 'clsx'
import type { ComponentProps } from 'react'

export const Button = ({ className, ...props }: ComponentProps<'button'>) => (
  <button
    className={clsx(
      'flex h-12 w-full items-center justify-center gap-2 rounded-lg',
      'bg-black font-medium text-white hover:bg-neutral-800',
      'focus-visible:outline-2 focus-visible:outline-offset-2',
      'focus-visible:outline-black',
      'disabled:cursor-not-allowed disabled:opacity-50',
      className,
    )}
    {...props}
  />
)
