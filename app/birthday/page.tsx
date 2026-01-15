"use client";

import { useEffect, useState } from "react";

export default function BirthdayPage() {
  const [showContent, setShowContent] = useState(false);
  const [draggedPhoto, setDraggedPhoto] = useState<number | null>(null);
  const [selectedPhotos, setSelectedPhotos] = useState<number[]>([]);
  const [showCrackers, setShowCrackers] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [backgroundEmojis, setBackgroundEmojis] = useState<Array<{
    emoji: string;
    left: number;
    top: number;
    delay: number;
    duration: number;
  }>>([]);
  const [crackersData, setCrackersData] = useState<{
    confetti: Array<{ left: number; delay: number; duration: number; color: string }>;
    crackers: Array<{ left: number; top: number; delay: number }>;
    sparkles: Array<{ left: number; top: number; delay: number; duration: number; size: number }>;
  }>({ confetti: [], crackers: [], sparkles: [] });
  const [photoPositions, setPhotoPositions] = useState([
    { x: 50, y: 50 },     // Temporary - will be updated
    { x: 50, y: 150 },
    { x: 50, y: 250 },
    { x: 50, y: 350 },
    { x: 50, y: 450 },
    { x: 50, y: 550 }
  ]);

  useEffect(() => {
    // Mark as client-side to prevent hydration issues
    setIsClient(true);

    // Show crackers effect immediately
    setShowCrackers(true);

    // Generate background emojis on client side only - More variety with brother emojis
    const emojis = ['✨', '💖', '🎂', '🎈', '🎁', '🌟', '🎊', '🎀', '💫', '🎵', '👬', '🤝', '💙', '🫂', '👫'];
    const generatedEmojis = Array.from({ length: 25 }, (_, i) => ({
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 15,
      duration: 10 + Math.random() * 8
    }));
    setBackgroundEmojis(generatedEmojis);

    // Generate crackers data on client side only
    const colors = ['bg-yellow-400', 'bg-pink-400', 'bg-blue-400', 'bg-green-400', 'bg-purple-400', 'bg-red-400', 'bg-orange-400'];
    setCrackersData({
      confetti: Array.from({ length: 100 }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 2,
        duration: 2 + Math.random() * 3,
        color: colors[Math.floor(Math.random() * colors.length)]
      })),
      crackers: Array.from({ length: 8 }, (_, i) => ({
        left: 10 + (i * 12),
        top: 20 + Math.random() * 60,
        delay: i * 0.3
      })),
      sparkles: Array.from({ length: 50 }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 3,
        duration: 0.5 + Math.random() * 1,
        size: 12 + Math.random() * 20
      }))
    });

    // Show content after crackers animation starts
    setTimeout(() => {
      setShowContent(true);
    }, 500);

    // Hide crackers after animation completes
    setTimeout(() => {
      setShowCrackers(false);
    }, 4000);

    // Initialize with first 6 random photos
    setSelectedPhotos(getRandomPhotos());

    // Set initial positions that don't overlap the center text
    const updatePositions = () => {
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;

      setPhotoPositions([
        { x: 50, y: 50 },                                    // Top left
        { x: Math.max(viewportWidth - 300, 800), y: 80 },    // Top right
        { x: 80, y: Math.max(viewportHeight - 350, 600) },   // Bottom left
        { x: Math.max(viewportWidth - 280, 820), y: Math.max(viewportHeight - 320, 620) }, // Bottom right
        { x: 30, y: Math.max(300, viewportHeight * 0.3) },   // Left middle
        { x: Math.max(viewportWidth - 320, 800), y: Math.max(400, viewportHeight * 0.4) } // Right middle
      ]);
    };

    // Set positions after a small delay to ensure window is available
    setTimeout(updatePositions, 100);

    // Change photos every 3 seconds
    const interval = setInterval(() => {
      setSelectedPhotos(getRandomPhotos());
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Photos from public folder
  const allPhotos = [
    "/an (1).jpg",
    "/an (2).jpg",
    "/an (3).jpg",
    "/an (4).jpg",
    "/an (5).jpg",
    "/an (6).jpg",
    "/an (7).jpg",
    "/an (8).jpg",
    "/an (9).jpg",
    "/an (10).jpg",
    "/an (11).jpg",
    "/an (12).jpg",
    "/an (13).jpg",
    "/an (14).jpg",
  ];

  // Function to get 6 random unique photos
  const getRandomPhotos = () => {
    const shuffled = [...Array(allPhotos.length)].map((_, i) => i).sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 6);
  };

  // Get current photos to display
  const photos = selectedPhotos.map(index => allPhotos[index]);

  const handleMouseDown = (index: number, e: React.MouseEvent<HTMLDivElement>) => {
    setDraggedPhoto(index);
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetX = e.clientX - rect.left;
    const offsetY = e.clientY - rect.top;

    const handleMouseMove = (e: globalThis.MouseEvent) => {
      // Use absolute positioning relative to viewport
      const newX = e.clientX - offsetX;
      const newY = e.clientY - offsetY;

      // Allow dragging anywhere without bounds
      setPhotoPositions(prev =>
        prev.map((pos, i) =>
          i === index ? { x: newX, y: newY } : pos
        )
      );
    };

    const handleMouseUp = () => {
      setDraggedPhoto(null);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  return (
    <div className="min-h-screen bg-white notebook-lines relative">
      {/* Background Emojis with low opacity - Festive but subtle */}
      {isClient && (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-8">
          {backgroundEmojis.map((item, i) => (
            <div
              key={`bg-emoji-${i}`}
              className="absolute text-base animate-pulse"
              style={{
                left: `${item.left}%`,
                top: `${item.top}%`,
                animationDelay: `${item.delay}s`,
                animationDuration: `${item.duration}s`
              }}
            >
              {item.emoji}
            </div>
          ))}
        </div>
      )}

      {/* Crackers/Confetti Effect */}
      {isClient && showCrackers && crackersData.confetti.length > 0 && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          {/* Confetti particles */}
          {crackersData.confetti.map((item, i) => (
            <div
              key={i}
              className="absolute animate-confetti"
              style={{
                left: `${item.left}%`,
                top: `-10px`,
                animationDelay: `${item.delay}s`,
                animationDuration: `${item.duration}s`
              }}
            >
              <div className={`w-3 h-3 ${item.color} rounded-full shadow-lg`}></div>
            </div>
          ))}

          {/* Crackers bursts */}
          {crackersData.crackers.map((item, i) => (
            <div
              key={`cracker-${i}`}
              className="absolute text-6xl animate-cracker"
              style={{
                left: `${item.left}%`,
                top: `${item.top}%`,
                animationDelay: `${item.delay}s`
              }}
            >
              🎉
            </div>
          ))}

          {/* Sparkles */}
          {crackersData.sparkles.map((item, i) => (
            <div
              key={`sparkle-${i}`}
              className="absolute text-yellow-300 animate-pulse"
              style={{
                left: `${item.left}%`,
                top: `${item.top}%`,
                animationDelay: `${item.delay}s`,
                animationDuration: `${item.duration}s`,
                fontSize: `${item.size}px`
              }}
            >
              ✨
            </div>
          ))}
        </div>
      )}

      {/* Margin line */}
      <div className="absolute left-16 top-0 bottom-0 w-0.5 bg-gray-300"></div>

      <div className="notebook-container container mx-auto px-8 py-12 relative z-10 min-h-screen">

        {/* Date in corner */}
        <div className="absolute top-8 right-8">
          <p className="text-sm text-gray-600 font-handwriting">
            January 21, 2026
          </p>
        </div>

        {/* Main Content - Centered */}
        <div className={`space-y-8 transition-all duration-1000 text-center ${
          showContent ? 'opacity-100' : 'opacity-0'
        }`}>

          {/* Title */}
          <div className="space-y-4 pt-8">
            <h1 className="text-4xl md:text-5xl font-title text-blue-800 font-bold">
              Happy Birthday! 🎂
            </h1>

            <div>
              <h2 className="text-3xl md:text-4xl font-signature text-pink-600 font-semibold">
                Dear Ancika
              </h2>
              <p className="text-lg font-handwriting text-gray-600 italic">
                (Ice Bear)
              </p>
            </div>
          </div>

          {/* Message */}
          <div className="space-y-3 max-w-3xl mx-auto">
            <p className="text-xl md:text-2xl font-handwriting text-gray-800 leading-7">
              Happy Birthday to someone who means more to me than I ever expected 💛
            </p>
            <p className="text-xl md:text-2xl font-handwriting text-gray-800 leading-7 ml-4 transform rotate-0.5">
              Somewhere between all the laughs, late talks, and random moments,
            </p>
            <p className="text-xl md:text-2xl font-handwriting text-gray-800 leading-7 ml-8 transform -rotate-0.5">
              you quietly became my favorite person and my best friend.
            </p>
            <p className="text-xl md:text-2xl font-handwriting text-gray-800 leading-7 ml-2 transform rotate-0.3">
              You make things lighter just by being around, and I genuinely admire
            </p>
            <p className="text-xl md:text-2xl font-handwriting text-gray-800 leading-7 ml-6 transform -rotate-0.3">
              the kind of heart you have — kind, strong, and effortlessly special.
            </p>
            <p className="text-xl md:text-2xl font-handwriting text-gray-800 leading-7 ml-4 transform rotate-0.4">
              I'm really grateful for you, for the comfort, the chaos,
            </p>
            <p className="text-xl md:text-2xl font-handwriting text-gray-800 leading-7 ml-10 transform -rotate-0.4">
              and the calm you bring into my life.
            </p>
            <p className="text-xl md:text-2xl font-handwriting text-gray-800 leading-7 ml-3 transform rotate-0.2">
              I don't know what the future holds, but I do know
            </p>
            <p className="text-xl md:text-2xl font-handwriting text-gray-800 leading-7 ml-7 transform -rotate-0.2">
              I'm glad you're in my present.
            </p>
            <p className="text-xl md:text-2xl font-handwriting text-gray-800 leading-7 ml-5 transform rotate-0.3">
              I hope today reminds you how loved, appreciated,
            </p>
            <p className="text-xl md:text-2xl font-handwriting text-gray-800 leading-7 ml-9 transform -rotate-0.3">
              and incredible you truly are.
            </p>
            <p className="text-xl md:text-2xl font-handwriting text-gray-800 leading-7 ml-2 transform rotate-0.5 font-semibold">
              Have the happiest birthday. You deserve it more than you know ✨
            </p>
          </div>

          {/* Instruction */}
          <div className="mt-8">
            <p className="text-sm font-handwriting text-gray-500">
              (Drag the photos around to arrange them!) 📸
            </p>
          </div>
        </div>

        {/* Draggable Photos */}
        <div className="fixed inset-0 pointer-events-none">
          {photos.map((photo, index) => (
            <div
              key={index}
              className={`fixed cursor-move transition-all duration-500 pointer-events-auto ${
                draggedPhoto === index ? 'z-50 scale-105' : 'z-20'
              } ${showContent ? 'opacity-90' : 'opacity-0'}`}
              style={{
                left: `${photoPositions[index].x}px`,
                top: `${photoPositions[index].y}px`,
                transform: `rotate(${[-8, 12, -5, 8, -3, 6][index]}deg)`,
                animationDelay: `${index * 0.2}s`,
              }}
              onMouseDown={(e) => handleMouseDown(index, e)}
            >
              {/* Tape effect */}
              <div className="absolute -top-3 -left-3 w-12 h-8 bg-yellow-200 opacity-80 transform rotate-45 shadow-sm z-10"></div>
              <div className="absolute -top-3 -right-3 w-12 h-8 bg-yellow-200 opacity-80 transform -rotate-45 shadow-sm z-10"></div>

              {/* Photo */}
              <div className="relative group photo-container">
                <img
                  src={photo}
                  alt={`Memory ${index + 1}`}
                  className="w-56 h-64 md:w-64 md:h-72 object-cover shadow-xl border-4 border-white hover:shadow-2xl transition-shadow duration-300 flex-shrink-0"
                  draggable={false}
                  onError={(e) => {
                    e.currentTarget.src = `data:image/svg+xml;base64,${btoa(`
                      <svg width="200" height="240" xmlns="http://www.w3.org/2000/svg">
                        <rect width="100%" height="100%" fill="#f9f9f9" stroke="#ddd" stroke-width="2"/>
                        <text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="#999" font-family="Arial" font-size="14">
                          Photo ${index + 1}
                        </text>
                      </svg>
                    `)}`;
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Doodles */}
        <div className="absolute right-8 top-40 z-30">
          <div className="text-2xl opacity-60">
            <span className="font-handwriting text-pink-400">♡</span>
          </div>
        </div>

        <div className="absolute right-16 bottom-32 z-30">
          <div className="text-xl opacity-60">
            <span className="font-handwriting text-blue-400">★</span>
          </div>
        </div>

        <div className="absolute left-32 bottom-20 z-30">
          <div className="text-lg opacity-60">
            <span className="font-handwriting text-green-400">♪</span>
          </div>
        </div>

        {/* Signature - Centered */}
        <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 z-30 text-center">
          <p className="text-lg font-signature text-gray-700">
            Have the most amazing day ever!
          </p>
        </div>
      </div>

      <style jsx>{`
        .notebook-lines {
          background-image:
            linear-gradient(to bottom, transparent 31px, #e0e7ff 32px, #e0e7ff 33px, transparent 34px);
          background-size: 100% 32px;
          background-repeat: repeat-y;
        }

        .font-handwriting {
          font-family: 'Caveat', 'Kalam', 'Patrick Hand', 'Indie Flower', 'Dancing Script', cursive, sans-serif;
        }

        .font-title {
          font-family: 'Pacifico', 'Lobster', 'Great Vibes', cursive, sans-serif;
        }

        .font-signature {
          font-family: 'Dancing Script', 'Great Vibes', 'Allura', cursive, sans-serif;
        }

        .cursor-move:hover {
          cursor: grab;
        }

        .cursor-move:active {
          cursor: grabbing;
        }

        /* Ensure photos maintain their size and don't distort */
        .photo-container {
          width: 224px !important;
          height: 256px !important;
          min-width: 224px !important;
          min-height: 256px !important;
          max-width: 224px !important;
          max-height: 256px !important;
        }

        @media (min-width: 768px) {
          .photo-container {
            width: 256px !important;
            height: 288px !important;
            min-width: 256px !important;
            min-height: 288px !important;
            max-width: 256px !important;
            max-height: 288px !important;
          }
        }

        /* Crackers/Confetti animations */
        @keyframes confetti-fall {
          0% {
            transform: translateY(-100vh) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }

        @keyframes cracker-burst {
          0% {
            transform: scale(0) rotate(0deg);
            opacity: 1;
          }
          50% {
            transform: scale(1.5) rotate(180deg);
            opacity: 1;
          }
          100% {
            transform: scale(0.5) rotate(360deg);
            opacity: 0;
          }
        }

        .animate-confetti {
          animation: confetti-fall 3s linear forwards;
        }

        .animate-cracker {
          animation: cracker-burst 1s ease-out forwards;
        }

        /* Floating animation for background emojis */
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          25% {
            transform: translateY(-20px) rotate(90deg);
          }
          50% {
            transform: translateY(-10px) rotate(180deg);
          }
          75% {
            transform: translateY(-30px) rotate(270deg);
          }
        }

        .animate-float {
          animation: float 10s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
