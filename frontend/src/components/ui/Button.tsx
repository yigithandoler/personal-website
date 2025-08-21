import { ButtonHTMLAttributes, FC } from 'react';
import { VariantProps, cva } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const buttonVariants = cva(
  'rounded-md px-4 py-2 font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2',
  {
    variants: {
      variant: {
        primary: 'bg-arcade-purple text-white hover:bg-arcade-dark-blue focus:ring-arcade-light-purple',
        secondary: 'bg-arcade-pink text-white hover:bg-arcade-light-pink focus:ring-arcade-light-purple',
        outline: 'bg-arcade-light-purple text-gray-800 hover:bg-arcade-light-blue focus:ring-arcade-purple',
        ghost: 'bg-arcade-light-blue text-gray-800 hover:bg-arcade-light-purple focus:ring-arcade-pink',
      },
      size: {
        sm: 'text-sm px-3 py-1',
        md: 'text-base px-4 py-2',
        lg: 'text-lg px-6 py-3',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button: FC<ButtonProps> = ({
  className,
  variant,
  size,
  ...props
}) => {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
};

export default Button;
