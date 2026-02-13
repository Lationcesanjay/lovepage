import { useState } from "react";
import { useNavigate } from "react-router-dom";

function HomePage() {
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [showFlowers, setShowFlowers] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name.trim().toLowerCase() === "mamta") {
  const formattedName = name.trim().toUpperCase();
  setSubmitted(`❣️ WELCOME ❣️ MY QUEEN ❣️${formattedName}❣️`);
  setShowModal(false);
  setShowFlowers(true); // <-- triggers falling emojis
} else {
  setSubmitted("");
  setShowModal(true);
  setShowFlowers(false); // <-- hide flowers if name doesn't match
}
    setName("");
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center 
      bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/bg1.jpg')",
      }}
    >
     {showFlowers && (
  <div className="fixed inset-0 pointer-events-none overflow-hidden z-40">
    {[...Array(30)].map((_, i) => {
      const emojis = ["🌸", "🌹", "❤️"];
      const emoji = emojis[Math.floor(Math.random() * emojis.length)];

      return (
        <span
          key={i}
          className="absolute text-2xl animate-fall"
          style={{
            left: Math.random() * 100 + "vw",
            animationDuration: 3 + Math.random() * 3 + "s",
            animationDelay: Math.random() * 5 + "s",
          }}
        >
          {emoji}
        </span>
      );
    })}
  </div>
)}



      {/* Glass Card */}
      <div className="relative w-full max-w-md backdrop-blur-xl 
      bg-white/10 border border-white/30 shadow-2xl 
      rounded-3xl p-6 sm:p-10 text-center text-white">

        <h2 className="text-2xl md:text-3xl font-bold mb-6">
          🥰Enter Your Name🥰
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Type your name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 rounded-xl text-black outline-none 
            focus:ring-2 focus:ring-purple-400 transition"
            required
          />

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-white text-2xl
            text-purple-700 font-bold hover:scale-105 
            active:scale-95 transition duration-300"
          >
            ❤️ Submit ❤️
          </button>
        </form>

        {/* Success Message */}
        {submitted && (
  <>
    <p className="mt-4 text-lg font-bold text-red-300 animate-pulse">
      {submitted}
    </p>

    <button
      onClick={() => navigate("/nextpage")}
      className="     
        text-4xl ml-60"
    >
      🎁
    </button>
  </>
)}

      </div>

      

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center 
        bg-black/50 backdrop-blur-md z-50">

          <div className="bg-white/10 backdrop-blur-xl 
          border border-white/20 rounded-3xl p-8 
          w-[90%] max-w-sm text-center 
          shadow-[0_0_40px_rgba(168,85,247,0.6)] 
          text-white">

            <div className="text-5xl mb-4">☠️</div>

            <h3 className="text-xl font-bold mb-4">
              Stay in your lane — My queen is dangerously powerful.
            </h3>

            <button
              onClick={() => setShowModal(false)}
              className="px-6 py-2 bg-purple-500/80 
              hover:bg-purple-600 text-white 
              rounded-xl transition duration-300"
            >
              Close
            </button>

          </div>
        </div>
      )}

      
    </div>
  );
}

export default HomePage;

 