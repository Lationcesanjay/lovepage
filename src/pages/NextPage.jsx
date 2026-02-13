import { useEffect, useState } from "react";

function UltraValentine() {
  const [text, setText] = useState("");
  const [showButtons, setShowButtons] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const fullText = "Will You Be Mine Forever, My Queen? 👑💍";
  const [quoteIndex, setQuoteIndex] = useState(0);


  useEffect(() => {
  const interval = setInterval(() => {
    setQuoteIndex((prev) => (prev + 1) % loveQuotes.length);
  }, 3000); // every 3 sec change
  return () => clearInterval(interval);
}, []);


  // Typewriter
  useEffect(() => {
    let i = 0;
    const typing = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) {
        clearInterval(typing);
        setShowButtons(true);
      }
    }, 80);
    return () => clearInterval(typing);
  }, []);

  // Music
  useEffect(() => {
    const audio = new Audio("/love.mp3");
    audio.loop = true;
    audio.play().catch(() => {});
  }, []);

  const moveNoButton = () => {
  const button = document.getElementById("noBtn");

  const maxX = window.innerWidth - button.offsetWidth;
  const maxY = window.innerHeight - button.offsetHeight;

  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);

  button.style.position = "fixed";
  button.style.left = randomX + "px";
  button.style.top = randomY + "px";
};


const loveQuotes = [
  "You are my today and all of my tomorrows 💞",
  "In your arms, I found my forever ❤️",
  "Every heartbeat of mine whispers your name 💓",
  "You are the queen of my heart 👑",
  "With you, love feels effortless and magical ✨",
  "I choose you. Over and over. Without pause. 💖",
  "You are my sunshine on the darkest days ☀️",
];

  return (
    <div className="relative min-h-screen flex items-center justify-center 
    bg-gradient-to-r from-pink-500 via-red-500 to-purple-600 
    overflow-hidden text-center">

      {/* Emoji Rain */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
  {[...Array(60)].map((_, i) => {
    const emojis = ["❤️", "🌹", "💖", "💘", "✨"];
    const randomEmoji =
      emojis[Math.floor(Math.random() * emojis.length)];
    return (
      <span
        key={i}
        className="absolute text-3xl animate-fall"
        style={{
  left: Math.random() * 100 + "vw",
  fontSize: 20 + Math.random() * 30 + "px",
  animationDuration: 3 + Math.random() * 5 + "s",
  animationDelay: Math.random() * 5 + "s",
}}
      >
        {randomEmoji}
      </span>
    );
  })}
</div>


      <div className="relative z-10 bg-white/20 backdrop-blur-xl 
      p-10 rounded-3xl shadow-2xl border border-white/30">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
  {[...Array(60)].map((_, i) => {
    const emojis = ["❤️", "🌹", "💖", "💘", "✨"];
    const randomEmoji =
      emojis[Math.floor(Math.random() * emojis.length)];
    return (
      <span
        key={i}
        className="absolute text-3xl animate-fall"
        style={{
  left: Math.random() * 100 + "vw",
  fontSize: 20 + Math.random() * 30 + "px",
  animationDuration: 3 + Math.random() * 5 + "s",
  animationDelay: Math.random() * 5 + "s",
}}
      >
        {randomEmoji}
      </span>
    );
  })}
</div>

        {/* 3D Heart */}
        <div className="heart mx-auto mb-6 w-2 h-2"></div>

        <h1 className="text-4xl font-bold text-white mb-4">
          💖 Happy Valentine's Day 💖
        </h1>
        <p className="mt-6 text-xl md:text-2xl text-white 
animate-pulse font-semibold min-h-[40px]">
  {loveQuotes[quoteIndex]}
</p>


        <p className="text-2xl text-white min-h-[60px]">
          {text}
        </p>

        {showButtons && !accepted && (
          <div className="mt-2 flex justify-center gap-6 relative">
            <button
              onClick={() => setAccepted(true)}
              className="px-8 py-3 bg-white text-pink-600 
              font-bold rounded-full text-xl 
              hover:scale-110 transition duration-300"
            >
              YES 💍
            </button>

            <button
  id="noBtn"
  onMouseEnter={moveNoButton}
  className="px-8 py-3 bg-black text-white 
  font-bold rounded-full text-xl 
  transition duration-75"
>
  NO 😏
</button>

          </div>
        )}

        {/* Accepted Animation */}
        {accepted && (
          <div className="mt-6 animate-bounce text-4xl text-white">
            💍 I LOVE YOU MY QUEEN 💍
            <div className="text-6xl mt-4 animate-spin">💖</div>
            <img
              src="https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExODhlc2t3a3VocTZ0MXc5Mno1ZW45NTkxNzdkdTZ1dmJ2eTVlem1ibCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/KmxmoHUGPDjfQXqGgv/giphy.gif"
              alt="celebration"
              className="mx-auto mt-3 w-30 rounded-2xl shadow-xl"
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default UltraValentine;
