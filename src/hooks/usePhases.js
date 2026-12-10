import { useEffect, useState } from "react";

/**
 * Steps through phases 0..n-1 on a loop, waiting durations[i] ms in phase i.
 * Pauses while `running` is false (off screen or reduced motion).
 * Keep `durations` a module-level constant so its identity is stable.
 */
export const usePhases = (durations, running) => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (!running) return undefined;
    const timer = setTimeout(
      () => setPhase((current) => (current + 1) % durations.length),
      durations[phase]
    );
    return () => clearTimeout(timer);
  }, [phase, running, durations]);

  return phase;
};

export default usePhases;
