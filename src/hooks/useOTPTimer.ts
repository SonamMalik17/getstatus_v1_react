import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { decrementCounter, setCounter } from '../store/slices/loginSlice';
import { setCounter as setStorageCounter } from '../services/storage/localStorage';
import type { RootState } from '@/types/redux';

/**
 * Return type for useOTPTimer hook
 */
interface UseOTPTimerReturn {
  counter: number;
  formattedCounter: string;
  resetTimer: (seconds?: number) => void;
  stopTimer: () => void;
}

/**
 * Custom hook for OTP countdown timer (180 seconds)
 * Persists to localStorage and updates Redux state
 */
export const useOTPTimer = (): UseOTPTimerReturn => {
  const dispatch = useDispatch();
  const counter = useSelector((state: RootState) => state.login.counter);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (counter > 0) {
      intervalRef.current = setInterval(() => {
        dispatch(decrementCounter());
        const newCounter = counter - 1;
        setStorageCounter(newCounter);
      }, 1000);
    } else {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
      }
    };
  }, [counter, dispatch]);

  // Format counter as MM:SS
  const formatCounter = (): string => {
    if (counter > 0) {
      const m = Math.floor(counter % 3600 / 60);
      const s = Math.floor(counter % 3600 % 60);
      return `0${m}:${s > 9 ? s : '0' + s}`;
    } else {
      return `00:00`;
    }
  };

  const resetTimer = (seconds: number = 180): void => {
    dispatch(setCounter(seconds));
    setStorageCounter(seconds);
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const stopTimer = (): void => {
    dispatch(setCounter(0));
    setStorageCounter(0);
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  return {
    counter,
    formattedCounter: formatCounter(),
    resetTimer,
    stopTimer,
  };
};

export default useOTPTimer;
