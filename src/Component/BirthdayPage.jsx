import { motion } from "framer-motion";
import { useState } from "react";
import HeroSection from "./HeroSection";
import LetterSection from "./LetterSection";
import QuizSection from "./QuizSection";
import GiftSection from "./GiftSection";

// Animation variants to keep code DRY
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

const staggerChildren = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function BirthdayPage({ herName, yourName }) {
  // State for the interactive quiz
  const [activeCard, setActiveCard] = useState(null);
  const [giftRevealed, setGiftRevealed] = useState(false);

  // Data for the interactive cards
  const cardData = [
    {
      id: 1,
      emoji: "🎵",
      title: "The Aux Cord Queen",
      revealText:
        "Your playlists are a chaotic masterpiece. From Beyoncé to sad indie boy music, you have a song for every possible emotion, including 'questioning all my life choices.'",
    },
    {
      id: 2,
      emoji: "☕",
      title: "Caffeine Connoisseur",
      revealText:
        "Your relationship with coffee is one of the most stable and committed I've ever seen. Don't ever change.",
    },
    {
      id: 3,
      emoji: "🤔",
      title: "Professional Overthinker",
      revealText:
        "I've seen you analyze a 3-word text message for 45 minutes. It's impressive. And a little terrifying.",
    },
    {
      id: 4,
      emoji: "😂",
      title: "The Laugh",
      revealText:
        "Your laugh is my favorite sound. Especially the snort you try to hide. Don't try to hide it.",
    },
    {
      id: 5,
      emoji: "🎯",
      title: "Hidden Talent: Finding Lost Things",
      revealText:
        "No one can find a phone charger in a messy room faster than you. It's like a superpower.",
    },
  ];

  const toggleCard = (id) => {
    setActiveCard(activeCard === id ? null : id);
  };

  return (
    <div className="min-h-screen  px-4 font-serif">
      {/* <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-100 px-4 py-8 font-sans"> */}
      {/* Hero Section */}
      <HeroSection />

      {/* Letter Section */}
      <LetterSection herName={herName} yourName={yourName} />

      <motion.p
        variants={fadeInUp}
        className="text-lg italic text-gray-600 border-l-4 border-pink-300 pl-4 max-w-7xl mx-auto h-auto
          my-4 pb-20"
      >
        P.S. I had grand plans to add so much more to this, but time decided to
        be its usual cruel self. Just know that if I had more time, this would
        be even more extra than it already is! I had to wrap it up. Consider
        this version 1.0 - updates pending! Happy birthday anyway! 🎂
      </motion.p>

      {/* Interactive Quiz Section */}
      {/* <QuizSection
        cardData={cardData}
        activeCard={activeCard}
        toggleCard={toggleCard}
        herName={herName}
      /> */}

      {/* Final Gift Section */}
      {/* <GiftSection
        giftRevealed={giftRevealed}
        setGiftRevealed={setGiftRevealed}
        herName={herName}
        yourName={yourName}
      /> */}
    </div>
  );
}
