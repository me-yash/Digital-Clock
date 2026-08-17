import { useState, useEffect } from "react";
const Clock = () => {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  function realTime() {
    let hours = time.getHours();
    const minute = time.getMinutes();
    const seconds = time.getSeconds();
    let dayNight = hours >= 12 ? "PM" : "AM";

    hours = hours % 12 || 12;

    return `${padZero(hours)}:${padZero(minute)}:${padZero(seconds)} ${dayNight}`;
  }
  function padZero(number) {
    return (number < 10 ? "0" : "") + number;
  }
  const toggleFullScreen = () => {
    document.documentElement.requestFullscreen();
  };

  return (
    <div className="w-screen h-screen flex flex-col items-center justify-center">
        <h1 className="font-bold text-2xl">Note: To Exit Full Screen Please Press ESC</h1>
      <div className="clock flex flex-col items-center">
        <span>{realTime()}</span>
        <button
          onClick={toggleFullScreen}
          className="px-4 py-2 text-black font-semibold bg-white rounded-lg w-50"
        >
          ⛶ Full Screen
        </button>
      </div>
    </div>
  );
};

export default Clock;
