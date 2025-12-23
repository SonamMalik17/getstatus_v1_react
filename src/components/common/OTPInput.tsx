import type { FC, ChangeEvent, KeyboardEvent, ClipboardEvent } from 'react';
import { useRef, useEffect } from 'react';
import type { OTPInputProps } from '@/types/components';

const SHADOWS = {
  inputFocus: "focus:shadow-[0_0_0_4px_rgba(59,130,246,0.1)]",
};

interface ExtendedOTPInputProps extends OTPInputProps {
  onComplete?: (otp: string) => void;
}

const OTPInput: FC<ExtendedOTPInputProps> = ({
  value,
  onChange,
  onComplete,
  disabled = false,
  error,
}) => {
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    // Focus first input on mount
    const firstInput = inputs.current[0];
    if (firstInput) {
      firstInput.focus();
    }
  }, []);

  const handleChange = (e: ChangeEvent<HTMLInputElement>, i: number): void => {
    const val = e.target.value;
    if (isNaN(Number(val)) || val === ' ') return;

    const newOtp = value.split('');
    newOtp[i] = val.slice(-1); // Take only the last character
    const newData = newOtp.join('');
    onChange(newData);

    // Auto-focus next input
    if (val && i < 5) {
      const nextInput = inputs.current[i + 1];
      if (nextInput) {
        nextInput.focus();
      }
    }

    // Auto-submit when all 6 digits are entered
    if (newData.length === 6 && onComplete) {
      onComplete(newData);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, i: number): void => {
    const currentValue = value[i];
    if (e.key === 'Backspace' && !currentValue && i > 0) {
      const prevInput = inputs.current[i - 1];
      if (prevInput) {
        prevInput.focus();
      }
    }
    if (e.key === 'ArrowLeft' && i > 0) {
      const prevInput = inputs.current[i - 1];
      if (prevInput) {
        prevInput.focus();
      }
    }
    if (e.key === 'ArrowRight' && i < 5) {
      const nextInput = inputs.current[i + 1];
      if (nextInput) {
        nextInput.focus();
      }
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>): void => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6);
    if (/^\d+$/.test(pastedData)) {
      onChange(pastedData);
      // Focus the last input
      const focusIndex = Math.min(pastedData.length - 1, 5);
      const targetInput = inputs.current[focusIndex];
      if (targetInput) {
        targetInput.focus();
      }
      if (pastedData.length === 6 && onComplete) {
        setTimeout(() => onComplete(pastedData), 0);
      }
    }
  };

  return (
    <div className="flex gap-1.5 sm:gap-2 justify-center sm:justify-between mb-8 flex-wrap sm:flex-nowrap">
      {[...Array(6)].map((_, i) => (
        <input
          key={i}
          ref={el => { inputs.current[i] = el; }}
          type="text"
          maxLength={1}
          value={value[i] ?? ''}
          onChange={(e) => handleChange(e, i)}
          onKeyDown={(e) => handleKeyDown(e, i)}
          onPaste={handlePaste}
          disabled={disabled}
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern="\d*"
          className={`
            w-10 h-12 sm:w-12 sm:h-14 text-center text-lg sm:text-xl font-bold outline-none transition-all duration-300
            ${error ? 'border-red-500 bg-red-50' : 'bg-white border-slate-200'}
            text-slate-900 rounded-xl focus:border-blue-500 border ${SHADOWS.inputFocus}
            disabled:opacity-50 disabled:cursor-not-allowed
            flex-shrink-0
          `}
        />
      ))}
    </div>
  );
};

export default OTPInput;
