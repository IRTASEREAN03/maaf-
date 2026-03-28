import { useState, useEffect } from 'react';
import { Heart, Sparkles, Music, Star, Gift } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import './App.css';

interface HeartParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
}

function App() {
  const [hearts, setHearts] = useState<HeartParticle[]>([]);
  const [showSorryModal, setShowSorryModal] = useState(false);
  const [showLoveModal, setShowLoveModal] = useState(false);
  const [forgiven, setForgiven] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  useEffect(() => {
    const generateHearts = () => {
      const newHearts: HeartParticle[] = [];
      const colors = ['#ff6b9d', '#ff8fab', '#ffc2d1', '#ffb3c6', '#fb6f92'];
      for (let i = 0; i < 30; i++) {
        newHearts.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 20 + 10,
          duration: Math.random() * 10 + 8,
          delay: Math.random() * 5,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
      setHearts(newHearts);
    };
    generateHearts();
  }, []);

  const handleForgiveClick = () => {
    setClickCount(prev => prev + 1);
    if (clickCount >= 2) {
      setForgiven(true);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fdf4f0] via-[#fff0f5] to-[#ffe4e1] overflow-hidden relative">
      {/* Floating Hearts Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {hearts.map((heart) => (
          <div
            key={heart.id}
            className="absolute animate-float-heart"
            style={{
              left: `${heart.x}%`,
              top: `${heart.y}%`,
              animationDelay: `${heart.delay}s`,
              animationDuration: `${heart.duration}s`,
            }}
          >
            <Heart
              size={heart.size}
              fill={heart.color}
              color={heart.color}
              className="opacity-40"
            />
          </div>
        ))}
      </div>

      {/* Sparkles */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <Sparkles
            key={i}
            className="absolute animate-twinkle text-yellow-400"
            size={Math.random() * 16 + 8}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 py-8 min-h-screen flex flex-col items-center justify-center">
        
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Star className="text-yellow-400 animate-pulse" fill="#fbbf24" />
            <span className="text-[#8b5a3c] text-lg font-medium tracking-widest">UNTUK DEDEE NICAA</span>
            <Star className="text-yellow-400 animate-pulse" fill="#fbbf24" />
          </div>
        </div>

        {/* Main Teddy Bear Image */}
        <div className="relative mb-8 animate-bounce-soft">
          <div className="absolute -inset-4 bg-gradient-to-r from-pink-300 via-rose-300 to-pink-300 rounded-full blur-xl opacity-50 animate-pulse"></div>
          <img
            src="/teddy-sorry.jpg"
            alt="Teddy Bear Sorry"
            className="relative w-64 h-64 md:w-80 md:h-80 object-cover rounded-3xl shadow-2xl border-4 border-white"
          />
          <div className="absolute -bottom-4 -right-4 bg-white rounded-full p-3 shadow-lg animate-bounce">
            <Heart className="text-red-500" fill="#ef4444" size={32} />
          </div>
        </div>

        {/* Main Title */}
        <h1 className="text-4xl md:text-6xl font-bold text-center mb-4 animate-slide-up">
          <span className="bg-gradient-to-r from-[#8b5a3c] via-[#d4a574] to-[#8b5a3c] bg-clip-text text-transparent">
            Maaf Ya Sayang
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-[#a67c52] text-center mb-8 animate-slide-up delay-200 font-medium">
          Aku Minta Maaf Dedee Nicaa 💕
        </p>

        {/* Girlfriend Photo Card */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-xl mb-8 max-w-md w-full animate-fade-in delay-300 border-2 border-pink-200">
          <div className="flex items-center gap-3 mb-4">
            <Heart className="text-pink-500" fill="#ec4899" size={24} />
            <span className="text-[#8b5a3c] font-semibold">Cintaku, Dedee Nicaa</span>
          </div>
          <div className="relative">
            <img
              src="/girlfriend.jpg"
              alt="My Love"
              className="w-full h-80 object-cover rounded-2xl shadow-lg"
            />
            <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-xl p-3 text-center">
              <p className="text-[#8b5a3c] font-medium">Kamu adalah yang terindah 💖</p>
            </div>
          </div>
        </div>

        {/* Apology Message */}
        <div className="bg-gradient-to-r from-pink-100 to-rose-100 rounded-3xl p-8 shadow-xl mb-8 max-w-lg w-full animate-fade-in delay-400 border-2 border-pink-300">
          <div className="text-center">
            <Music className="mx-auto text-pink-500 mb-4 animate-bounce" size={32} />
            <p className="text-[#6b4423] text-lg leading-relaxed mb-4">
              Dedee Nicaa yang paling cantik dan manis,
            </p>
            <p className="text-[#8b5a3c] leading-relaxed mb-4">
              Aku tahu aku sudah buat kamu sedih dan kecewa. Aku benar-benar menyesal atas semua yang terjadi. 
              Kamu adalah orang paling berharga dalam hidupku, dan aku nggak mau kehilangan kamu.
            </p>
            <p className="text-[#8b5a3c] leading-relaxed mb-4">
              Maafin aku ya sayangku, cintaku, dedeku yang lucu ini. 
              Aku janji akan lebih baik lagi dan selalu bikin kamu bahagia! 🧸💕
            </p>
            <p className="text-[#a67c52] font-semibold">
              I Love You Dedee Nicaa! ❤️
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-8 animate-fade-in delay-500">
          <Button
            onClick={() => setShowSorryModal(true)}
            className="bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 text-white px-8 py-6 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
          >
            <Heart className="mr-2" fill="white" />
            Baca Pesan Cinta
          </Button>
          <Button
            onClick={() => setShowLoveModal(true)}
            className="bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-500 hover:to-orange-500 text-white px-8 py-6 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
          >
            <Gift className="mr-2" />
            Hadiah Spesial
          </Button>
        </div>

        {/* Forgiveness Section */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-xl max-w-md w-full animate-fade-in delay-600 border-2 border-amber-200">
          {!forgiven ? (
            <div className="text-center">
              <p className="text-[#8b5a3c] mb-4 font-medium">
                {clickCount === 0 ? "Kamu maafin aku nggak dedee? 🥺" : 
                 clickCount === 1 ? "Pencet lagi kalau maaf ya sayang! 💕" : 
                 "Pencet sekali lagi untuk memaafkan aku! ❤️"}
              </p>
              <Button
                onClick={handleForgiveClick}
                className="bg-gradient-to-r from-green-400 to-emerald-400 hover:from-green-500 hover:to-emerald-500 text-white px-8 py-4 rounded-full font-semibold shadow-lg transition-all transform hover:scale-105"
              >
                <Heart className="mr-2" fill="white" />
                {clickCount === 0 ? "Maafin Aku" : "Iya, Aku Maafkan"}
              </Button>
            </div>
          ) : (
            <div className="text-center animate-celebrate">
              <div className="flex justify-center mb-4">
                <img
                  src="/teddy-couple.jpg"
                  alt="Teddy Couple"
                  className="w-32 h-32 object-cover rounded-full border-4 border-pink-300"
                />
              </div>
              <p className="text-2xl font-bold text-pink-500 mb-2">
                Terima Kasih Sayang! ❤️
              </p>
              <p className="text-[#8b5a3c]">
                Aku janji akan selalu sayang sama dedee nicaa! 💕
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-12 text-center animate-fade-in delay-700">
          <p className="text-[#a67c52] text-sm">
            Dibuat dengan ❤️ untuk Dedee Nicaa yang tercinta
          </p>
          <div className="flex justify-center gap-2 mt-2">
            {[...Array(5)].map((_, i) => (
              <Heart key={i} size={16} fill="#ff6b9d" color="#ff6b9d" className="animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
            ))}
          </div>
        </div>
      </div>

      {/* Sorry Modal */}
      <Dialog open={showSorryModal} onOpenChange={setShowSorryModal}>
        <DialogContent className="bg-gradient-to-br from-pink-50 to-rose-50 border-2 border-pink-300 max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center text-2xl text-[#8b5a3c]">
              💌 Pesan Untuk Dedee Nicaa
            </DialogTitle>
          </DialogHeader>
          <div className="text-center py-4">
            <img
              src="/teddy-heart.jpg"
              alt="Teddy Heart"
              className="w-40 h-40 object-cover rounded-full mx-auto mb-4 border-4 border-pink-300"
            />
            <p className="text-[#6b4423] leading-relaxed mb-4">
              Dedee nicaa yang paling aku sayangi,
            </p>
            <p className="text-[#8b5a3c] leading-relaxed mb-4">
              Aku minta maaf dari lubuk hatiku yang paling dalam. 
              Kamu adalah cinta pertamaku dan akan selalu menjadi cinta terakhirku. 
              Aku nggak bisa hidup tanpa kamu, dedee.
            </p>
            <p className="text-[#a67c52] font-semibold">
              I Love You More Than Anything! 🧸❤️
            </p>
          </div>
        </DialogContent>
      </Dialog>

      {/* Love Modal */}
      <Dialog open={showLoveModal} onOpenChange={setShowLoveModal}>
        <DialogContent className="bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-300 max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center text-2xl text-[#8b5a3c]">
              🎁 Hadiah Spesial
            </DialogTitle>
          </DialogHeader>
          <div className="text-center py-4">
            <div className="text-6xl mb-4">🧸💝</div>
            <p className="text-[#8b5a3c] leading-relaxed mb-4">
              Aku kasih kamu beruang lucu ini sebagai tanda cintaku yang tak terhingga untuk dedee nicaa.
            </p>
            <p className="text-[#6b4423] font-semibold mb-4">
              &quot;Cintaku padamu lebih besar dari semua beruang di dunia ini!&quot;
            </p>
            <div className="bg-white rounded-2xl p-4 shadow-inner">
              <p className="text-pink-500 font-bold text-xl">
                ❤️ I LOVE YOU DEDEE NICAA ❤️
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default App;
