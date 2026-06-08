import { useState } from "react";

const ProgressBar = () => {
  const [second, setSecond] = useState(5);
  const [progress, setProgress] = useState(0);

  const handleStart = () => {
    const timeMs = second * 1000;
    const intervalMs = 50;
    const totalSetps = timeMs / intervalMs;

    const incrementStep = 100 / totalSetps;
    const timerStart = setInterval(() => {
      setProgress((prevProgress) => {
        if (prevProgress >= 100) {
          clearInterval(timerStart);
          return 100;
        }
        return Math.round(Math.min(prevProgress + incrementStep, 100));
      });
    }, intervalMs);
    return () => clearInterval(timerStart);
  };

  const handleReset = () => {
    setSecond(5);
    setProgress(0);
  };

//   const handlePause = () => {};

  return (
    <>
    
 <div className="flex flex-col items-center justify-center min-h-screen w-full gap-6">
  <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
    <div>
      <input
        type="number"
        className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
        onChange={(e) => setSecond(Number(e.target.value))}
        value={second || ''}
        required
        disabled={progress > 0}
        placeholder="Enter seconds"
      />
    </div>
    <button
      className="btn btn-primary"
      type="button"
      onClick={handleStart}
      disabled={progress > 0}
    >
      Start
    </button>
    <button
      className="btn btn-secondary"
      type="button"
      onClick={handleReset}
      disabled={progress > 0 && progress !== 100}
    >
      Reset
    </button>
    {/* <button className="btn btn-primary" type="button" onClick={handlePause}>
      Pause
    </button> */}
  </div>

  <div className="d-flex justify-content-center w-100">
    <div
      className="progress my-2"
      role="progressbar"
      aria-label="Example with label"
      aria-valuenow={progress}
      aria-valuemin={0}
      aria-valuemax={100}
      style={{ width: '400px' }}
    >
      <div 
        className="progress-bar" 
        style={{ width: `${progress}%`, transition: 'width 0.3s ease' }}
      >
        {progress}%
      </div>
    </div>
  </div>
</div>

    </>
  );
};

export default ProgressBar;
