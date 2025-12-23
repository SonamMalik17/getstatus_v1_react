import type { FC } from 'react';
import type { ButtonProps } from '@/types/components';

const SHADOWS = {
  buttonPrimary: "shadow-[0px_0px_1px_rgba(26,32,79,0.32),_0px_1px_2px_rgba(26,32,79,0.32),_0px_4px_8px_rgba(26,32,79,0.08),_0px_16px_32px_rgba(26,32,79,0.08)] hover:shadow-[0px_0px_1px_rgba(26,32,79,0.32),_0px_1px_2px_rgba(26,32,79,0.32),_0px_8px_16px_rgba(26,32,79,0.12),_0px_32px_64px_rgba(26,32,79,0.12)] hover:-translate-y-[1px]",
};

const Button: FC<ButtonProps> = ({
  children,
  onClick,
  variant = 'primary',
  className = '',
  disabled = false,
  type = 'button',
  ...rest
}) => {
  const baseStyles = "w-full py-3.5 px-6 rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-2 active:scale-[0.98]";

  let variantStyles = "";

  if (variant === 'primary') {
    variantStyles = `bg-blue-600 text-white hover:bg-blue-700 ${SHADOWS.buttonPrimary} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`;
  } else if (variant === 'secondary') {
    variantStyles = "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 shadow-sm hover:shadow-md";
  } else if (variant === 'ghost') {
    variantStyles = "bg-transparent text-slate-500 hover:text-blue-600 hover:bg-slate-100";
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variantStyles} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;
