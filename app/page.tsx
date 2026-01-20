"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [mounted, setMounted] = useState(false);
  const [isExpired, setIsExpired] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);

    const calculateCountdown = () => {
      const now = new Date();
      const target = new Date(2026, 0, 20, 24, 0, 0); // January 21, 2026 at 11:59 PM

      const difference = target.getTime() - now.getTime();

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor(
          (difference / (1000 * 60 * 60)) % 24
        );
        const minutes = Math.floor((difference / (1000 * 60)) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        setTime({ days, hours, minutes, seconds });
        setIsExpired(false);
      } else {
        setTime({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        setIsExpired(true);
        // Show confirmation dialog instead of auto-redirect
        setTimeout(() => {
          setShowConfirmation(true);
        }, 1000);
      }
    };

    calculateCountdown();
    const interval = setInterval(calculateCountdown, 1000);

    return () => clearInterval(interval);
  }, [router]);

  const handleYes = () => {
    router.push('/birthday');
  };

  const handleNo = () => {
    setShowConfirmation(false);
    setIsExpired(false);
    // Reset to show countdown again or show a different message
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-white notebook-lines flex items-center justify-center">
        <div className="text-gray-600 text-xl font-serif">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white notebook-lines relative flex items-center justify-center">
      {/* Red margin line */}
      <div className="absolute left-16 top-0 bottom-0 w-0.5 bg-red-300"></div>

      {/* Date in corner */}
      <div className="absolute top-8 right-8">
        <p className="text-sm text-gray-600 font-serif italic">
          January 21, 2026
        </p>
      </div>

      {/* Main Content - Centered in viewport */}
      <div className="container mx-auto px-8 py-12 relative z-10 flex flex-col items-center justify-center min-h-screen">

        {/* Title - Centered */}
        <div className="space-y-6 text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif text-blue-800 font-bold">
            🎂 Birthday Countdown 🎂
          </h1>

          <p className="text-lg font-cursive text-gray-700">
            Something magical is happening soon! ✨
          </p>
        </div>

        {/* Countdown Display - Centered */}
        {showConfirmation ? (
          <div className="space-y-8 text-center flex flex-col items-center justify-center max-w-lg mx-auto">
            <div className="space-y-6">
              <h2 className="text-3xl font-serif text-pink-600 font-bold">
                🎉 It's Time! 🎉
              </h2>
              <p className="text-xl font-cursive text-gray-700 leading-relaxed">
                Do you really wanna see what's waiting for you? 👀
              </p>
              <p className="text-lg font-cursive text-gray-600">
                (No going back once you click yes!) ✨
              </p>
            </div>

            <div className="flex gap-6 mt-8">
              <button
                onClick={handleYes}
                className="bg-pink-500 hover:bg-pink-600 text-white font-serif text-lg px-8 py-3 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                Yes! Show me! 🎂
              </button>
              <button
                onClick={handleNo}
                className="bg-gray-400 hover:bg-gray-500 text-white font-serif text-lg px-8 py-3 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                Not yet... 😅
              </button>
            </div>
          </div>
        ) : isExpired ? (
          <div className="space-y-8 text-center flex flex-col items-center justify-center">
            <h2 className="text-3xl font-serif text-pink-600 font-bold">
              🎉 Time's Up! 🎉
            </h2>
            <p className="text-xl font-cursive text-gray-700">
              Getting ready for something special...
            </p>
          </div>
        ) : (
          <div className="space-y-12 flex flex-col items-center justify-center">
            {/* Countdown boxes - Centered */}
            <div className="flex justify-center items-center w-full">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
                {[
                  { value: time.days, label: "Days", emoji: "🎂" },
                  { value: time.hours, label: "Hours", emoji: "🎈" },
                  { value: time.minutes, label: "Minutes", emoji: "🎁" },
                  { value: time.seconds, label: "Seconds", emoji: "✨" }
                ].map((item, index) => (
                  <div key={item.label} className="relative">
                    {/* Hand-drawn style box */}
                    <div className="relative bg-white/80 border-2 border-gray-400 rounded-lg p-6 shadow-md">

                      {/* Emoji decoration */}
                      <div className="absolute -top-1 -right-1 text-lg opacity-60">
                        {item.emoji}
                      </div>

                      {/* Number */}
                      <div className="text-4xl md:text-5xl font-serif text-gray-800 text-center mb-2 font-bold">
                        {String(item.value).padStart(2, "0")}
                      </div>

                      {/* Label */}
                      <p className="text-sm font-sans text-gray-600 text-center uppercase tracking-wide font-medium">
                        {item.label}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Handwritten message - Centered */}
            <div className="space-y-4 text-center flex flex-col items-center justify-center max-w-2xl mx-auto">

              <p className="text-base font-cursive text-gray-600">
                Get ready for something special... 🌟
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Doodles */}
      <div className="absolute right-12 top-32">
        <span className="text-2xl font-cursive text-pink-400 opacity-60">♡</span>
      </div>

      <div className="absolute left-32 bottom-20">
        <span className="text-xl font-cursive text-blue-400 opacity-60">★</span>
      </div>

      <style jsx>{`
        .notebook-lines {
          background-image:
            linear-gradient(to bottom, transparent 31px, #e0e7ff 32px, #e0e7ff 33px, transparent 34px);
          background-size: 100% 32px;
          background-repeat: repeat-y;
        }

        .font-cursive {
          font-family: 'Dancing Script', 'Brush Script MT', cursive;
        }
      `}</style>
    </div>
  );
}
