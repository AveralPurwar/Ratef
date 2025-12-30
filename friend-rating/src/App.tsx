import React, { useState, useEffect } from 'react';
import { Sparkles, ChevronRight, SkipForward, ArrowLeft } from 'lucide-react';

const friends = [
  'Virat', 'Aayush', 'Krishna', 'Averal', 'Ayush Sharma',
  'Shivansh', 'Deepika', 'Kinjal', 'Aliza', 'Mubasshara'
];

interface Rating {
  rater: string;
  rating: string;
  timestamp: string;
}

export default function App() {
  const [stage, setStage] = useState<'landing' | 'rating' | 'complete'>('landing');
  const [raterName, setRaterName] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentRating, setCurrentRating] = useState('');
  const [wordCount, setWordCount] = useState(0);
  const [hasRated, setHasRated] = useState(false);

  useEffect(() => {
    checkIfRated();
  }, []);

  const checkIfRated = () => {
    const rated = localStorage.getItem('has_rated_2025');
    setHasRated(!!rated);
  };

  const handleStart = () => {
    if (raterName.trim().length > 0) {
      setStage('rating');
    }
  };

  const handleRatingChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    const words = text.trim().split(/\s+/).filter(w => w.length > 0);
    if (words.length <= 5) {
      setCurrentRating(text);
      setWordCount(words.length);
    }
  };

  const saveRating = (friendName: string, rating: string) => {
    if (rating.trim().length === 0) return;

    const key = `ratings_${friendName.toLowerCase().replace(/\s+/g, '_')}`;
    
    const existing = localStorage.getItem(key);
    let ratings: Rating[] = [];
    
    if (existing) {
      try {
        ratings = JSON.parse(existing);
      } catch (e) {
        ratings = [];
      }
    }

    ratings.push({
      rater: raterName,
      rating: rating.trim(),
      timestamp: new Date().toISOString()
    });

    localStorage.setItem(key, JSON.stringify(ratings));
  };

  const handleNext = () => {
    saveRating(friends[currentIndex], currentRating);
    
    if (currentIndex < friends.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setCurrentRating('');
      setWordCount(0);
    } else {
      localStorage.setItem('has_rated_2025', 'true');
      setStage('complete');
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      // Load previous rating if exists
      const prevFriend = friends[currentIndex - 1];
      const key = `ratings_${prevFriend.toLowerCase().replace(/\s+/g, '_')}`;
      const existing = localStorage.getItem(key);
      if (existing) {
        try {
          const ratings: Rating[] = JSON.parse(existing);
          const myRating = ratings.find(r => r.rater === raterName);
          if (myRating) {
            setCurrentRating(myRating.rating);
            const words = myRating.rating.trim().split(/\s+/).filter(w => w.length > 0);
            setWordCount(words.length);
          } else {
            setCurrentRating('');
            setWordCount(0);
          }
        } catch (e) {
          setCurrentRating('');
          setWordCount(0);
        }
      } else {
        setCurrentRating('');
        setWordCount(0);
      }
    }
  };

  const handleSkip = () => {
    if (currentIndex < friends.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setCurrentRating('');
      setWordCount(0);
    } else {
      localStorage.setItem('has_rated_2025', 'true');
      setStage('complete');
    }
  };

  if (hasRated && stage === 'landing') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4 sm:p-6">
        <div className="text-center">
          <div className="text-5xl sm:text-6xl mb-4">🎉</div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4 px-4">Already Rated!</h1>
          <p className="text-lg sm:text-xl text-gray-200 px-4">Wait for 24hrs for wrapped</p>
        </div>
      </div>
    );
  }

  if (stage === 'landing') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4 sm:p-6 overflow-hidden relative">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute text-2xl sm:text-4xl animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                opacity: 0.3
              }}
            >
              {['✨', '🎊', '🎉', '⭐'][Math.floor(Math.random() * 4)]}
            </div>
          ))}
        </div>

        <div className="relative z-10 text-center max-w-md w-full px-4">
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-4 animate-pulse">
            2025
          </h1>
          <h2 className="text-2xl sm:text-3xl font-semibold text-yellow-300 mb-6 sm:mb-8">
            New Year Friends Wrapped
          </h2>
          
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 sm:p-8 shadow-2xl border border-white/20 mb-6">
            <label className="block text-white text-base sm:text-lg mb-3 font-medium">
              Enter Your Name
            </label>
            <input
              type="text"
              value={raterName}
              onChange={(e) => setRaterName(e.target.value)}
              placeholder="Your name..."
              className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 text-base sm:text-lg"
              onKeyPress={(e) => e.key === 'Enter' && handleStart()}
            />
          </div>

          <button
            onClick={handleStart}
            disabled={!raterName.trim()}
            className="group relative w-full py-4 sm:py-5 px-6 sm:px-8 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 rounded-2xl font-bold text-white text-base sm:text-xl shadow-2xl hover:shadow-pink-500/60 transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:translate-y-0 overflow-hidden border-2 border-yellow-300/50"
            style={{
              boxShadow: '0 10px 40px rgba(236, 72, 153, 0.3), 0 0 20px rgba(250, 204, 21, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.3)'
            }}
          >
            <span className="relative z-10 flex items-center justify-center gap-2 sm:gap-3 flex-wrap">
              <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 animate-pulse" />
              <span className="text-center">Rate Your Friends For The Whole Year</span>
              <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 animate-pulse" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />
          </button>
        </div>
      </div>
    );
  }

  if (stage === 'rating') {
    const currentFriend = friends[currentIndex];
    const progress = ((currentIndex + 1) / friends.length) * 100;

    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-4 sm:p-6">
        <div className="max-w-2xl w-full">
          <div className="mb-6 sm:mb-8">
            <div className="flex justify-between text-white mb-2">
              <span className="text-xs sm:text-sm font-medium">Progress</span>
              <span className="text-xs sm:text-sm font-medium">{currentIndex + 1} / {friends.length}</span>
            </div>
            <div className="w-full h-2 sm:h-3 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-yellow-400 to-pink-500 transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 sm:p-8 shadow-2xl border border-white/20">
            <div className="text-center mb-6">
              <div className="text-4xl sm:text-5xl mb-4">✨</div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">
                {currentFriend}
              </h2>
              <p className="text-gray-300 text-base sm:text-lg">Rate in 5 words</p>
            </div>

            <div className="mb-6">
              <textarea
                value={currentRating}
                onChange={handleRatingChange}
                placeholder="Type your rating here..."
                className="w-full px-4 sm:px-6 py-3 sm:py-4 rounded-2xl bg-white/20 border border-white/30 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-400 text-base sm:text-lg resize-none"
                rows={3}
              />
              <div className="text-right mt-2">
                <span className={`text-xs sm:text-sm font-medium ${wordCount > 5 ? 'text-red-400' : 'text-gray-300'}`}>
                  {wordCount} / 5 words
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <button
                onClick={handleBack}
                disabled={currentIndex === 0}
                className="w-full sm:w-auto py-3 px-6 bg-white/10 hover:bg-white/20 rounded-xl font-semibold text-white transition-all duration-200 flex items-center justify-center gap-2 border border-white/30 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ArrowLeft className="w-5 h-5" />
                Back
              </button>
              <button
                onClick={handleSkip}
                className="w-full sm:flex-1 py-3 px-6 bg-white/10 hover:bg-white/20 rounded-xl font-semibold text-white transition-all duration-200 flex items-center justify-center gap-2 border border-white/30"
              >
                <SkipForward className="w-5 h-5" />
                Skip
              </button>
              <button
                onClick={handleNext}
                disabled={wordCount === 0 || wordCount > 5}
                className="w-full sm:flex-1 py-3 px-6 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 rounded-xl font-semibold text-white transition-all duration-200 flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (stage === 'complete') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4 sm:p-6">
        <div className="text-center max-w-lg px-4">
          <div className="text-6xl sm:text-8xl mb-6 animate-bounce">🎊</div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            All Done!
          </h1>
          <p className="text-xl sm:text-2xl text-gray-200 mb-2">
            Thanks for rating your friends, {raterName}!
          </p>
          <div className="mt-8 bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <p className="text-lg sm:text-xl text-yellow-300 font-semibold">
              Wait for 24hrs for wrapped
            </p>
          </div>
        </div>
      </div>
    );
  }

  return null;
}