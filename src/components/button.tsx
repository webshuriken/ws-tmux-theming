import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const button = cva(
  [
    'border rounded shadow-md transition active:scale-90 hover:shadown-none motion-reduce:transition-none motion-reduce:hover:transform-none',
  ],
  {
    variants: {
      intent: {
        default: [
          'bg-blue-500',
          'text-white',
          'border-black',
          'hover:bg-blue-500/30',
          'hover:text-blue-500',
          'hover:border-blue-500',
          'active:bg-blue-500/30',
          'active:text-blue-500',
          'active:border-clue-500',
        ],
        secondary: [
          'bg-yellow-500',
          'text-black',
          'border-black',
          'hover:bg-yellow-500/30',
          'active:bg-yellow-500/30',
        ],
        ok: [
          'bg-green-500',
          'text-white',
          'border-black',
          'hover:bg-green-500/30',
          'hover:text-green-500',
          'hover:border-green-500',
          'active:bg-green-500/30',
          'active:text-green-500',
          'active:border-green-500',
        ],
        cancel: [
          'bg-white-500',
          'text-red-500',
          'border-red-500',
          'hover:bg-red-500/30',
          'active:bg-red-500/30',
        ],
        create_nav: [
          'bg-none',
          'text-black',
          'border-none',
          'shadown-none',
          'hover:bg-blue-500/30',
          'hover:text-blue-500',
          'active:bg-blue-500/30',
          'active:text-blue-500',
        ],
        main_nav: [
          'bg-none',
          'text-black',
          'border-none',
          'shadown-none',
          'hover:bg-blue-500/30',
          'active:bg-blue-500/30',
        ],
      },
      size: {
        default: ['py-2 px-4'],
        sm: ['py-1 px-2'],
      },
      active: {
        false: null,
        true: null,
      },
    },
    compoundVariants: [
      {
        intent: 'create_nav',
        active: true,
        className: 'text-blue-500',
      },
      {
        intent: 'main_nav',
        active: true,
        className: 'underline',
      },
    ],
    defaultVariants: {
      intent: 'default',
      size: 'default',
    },
  },
);

export interface ButtonProps
  extends
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'disabled'>,
    VariantProps<typeof button> {}

export default function Button({
  intent,
  size,
  active,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(button({ intent, size, active }), className)}
      {...props}
    />
  );
}
