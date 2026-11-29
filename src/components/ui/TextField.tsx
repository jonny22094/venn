import { clsx } from 'clsx'
import { useId, type ComponentProps } from 'react'

interface TextFieldProps extends ComponentProps<'input'> {
  label: string
  error?: string
}

export const TextField = ({
  id: providedId,
  label,
  error,
  className,
  ...inputProps
}: TextFieldProps) => {
  const generatedId = useId()
  const id = providedId ?? generatedId
  const errorId = `${id}-error`

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={clsx(
          'h-12 w-full rounded-lg border border-neutral-300 px-3',
          'focus-visible:outline-2 focus-visible:outline-offset-2',
          'focus-visible:outline-black',
          'aria-invalid:border-red-600',
          className,
        )}
        {...inputProps}
      />
      {error && (
        <p id={errorId} className="text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}
