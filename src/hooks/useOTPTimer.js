import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { decrementCounter, setCounter } from '../store/slices/loginSlice';
import { setCounter as setStorageCounter } from '../services/storage/localStorage';

/**
 * Custom hook for OTP countdown timer (180 seconds)
 * Persists to localStorage and updates Redux state
 */
export const useOTPTimer = () => {
  const dispatch = useDispatch();
  const counter = useSelector((state) => state.login.counter);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (counter > 0) {
      intervalRef.current = setInterval(() => {
        dispatch(decrementCounter());
        const newCounter = counter - 1;
        setStorageCounter(newCounter);
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [counter, dispatch]);

  // Format counter as MM:SS
  const formatCounter = () => {
    if (counter > 0) {
      const m = Math.floor(counter % 3600 / 60);
      const s = Math.floor(counter % 3600 % 60);
      return `0${m}:${s > 9 ? s : '0' + s}`;
    } else {
      return `00:00`;
    }
  };

  const resetTimer = (seconds = 180) => {
    dispatch(setCounter(seconds));
    setStorageCounter(seconds);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const stopTimer = () => {
    dispatch(setCounter(0));
    setStorageCounter(0);
    if (intervalRef.current) {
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

