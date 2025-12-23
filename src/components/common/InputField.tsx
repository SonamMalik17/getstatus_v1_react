import type { FC, ComponentType } from 'react';
import type { InputFieldProps } from '@/types/components';

const SHADOWS = {
  inputFocus: "focus:shadow-[0_0_0_4px_rgba(59,130,246,0.1)]",
};

interface ExtendedInputFieldProps extends InputFieldProps {
  icon?: ComponentType<{ size?: number }>;
  label?: string;
}

const InputField: FC<ExtendedInputFieldProps> = ({
  label,
  icon: Icon,
  type = "text",
  placeholder,
  value,
  onChange,
  onBlur,
  error,
  disabled = false,
  className = '',
  id,
  name,
  autoComplete,
  inputMode,
  pattern,
  maxLength,
  ...rest
}) => {
  return (
    <div className={`mb-3 ${className}`}>
      {label && (
        <label
          htmlFor={id ?? name}
          className="block text-xs font-bold uppercase tracking-wider mb-1.5 text-slate-500"
        >
          {label}
        </label>
      )}
      <div className="relative group">
        {Icon && (
          <div className={`absolute top-1/2 -translate-y-1/2 transition-colors duration-300 text-slate-400 group-focus-within:text-blue-600 ${Icon ? 'input-icon' : ''}`}>
            <Icon size={20} />
          </div>
        )}
        <input
          id={id ?? name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          disabled={disabled}
          autoComplete={autoComplete}
          inputMode={inputMode}
          pattern={pattern}
          maxLength={maxLength}
          className={`
            w-full px-4 py-3 rounded-xl outline-none transition-all duration-300 border
            ${Icon ? 'input-with-icon' : ''}
            ${error ? 'border-red-500 bg-red-50' : 'bg-slate-50 border-slate-200'}
            text-slate-900 placeholder-slate-400
            focus:bg-white focus:border-blue-500 ${SHADOWS.inputFocus}
            disabled:opacity-50 disabled:cursor-not-allowed
          `}
          {...rest}
        />
      </div>
      {error && (
        <div className="mt-1 text-sm text-red-500">
          {error}
        </div>
      )}
    </div>
  );
};

export default InputField;
