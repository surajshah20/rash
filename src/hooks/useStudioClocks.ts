import { useEffect, useState } from 'react';

function formatCityTime(date: Date, timeZone: string): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(date);
  } catch {
    return '';
  }
}

export interface StudioClocks {
  ktmTime: string;
  blrTime: string;
  isoTimestamp: string;
}

/**
 * Shared live clock hook for Kathmandu (NPT) and Bengaluru (IST).
 * Syncs to the start of each minute so Hero and Team clocks always flip together.
 */
export function useStudioClocks(): StudioClocks {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    let intervalId: number | undefined;
    const msUntilNextMinute = 60000 - (Date.now() % 60000);
    const timeoutId = window.setTimeout(() => {
      setNow(new Date());
      intervalId = window.setInterval(() => {
        setNow(new Date());
      }, 60000);
    }, msUntilNextMinute);

    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, []);

  return {
    ktmTime: formatCityTime(now, 'Asia/Kathmandu'),
    blrTime: formatCityTime(now, 'Asia/Kolkata'),
    isoTimestamp: now.toISOString(),
  };
}
