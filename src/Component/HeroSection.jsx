import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import birthdayImg from "../assets/birthday.webp";
// import birthdayImg2 from "../assets/birthday2.webp";
import birthdayImg3 from "../assets/birthday3.webp";
import birthdayImg4 from "../assets/birthday4.webp";
import { image, img } from "framer-motion/client";
import { div } from "framer-motion/m";
// src / assets / birthday2.jpg;

const HeroSection = () => {
  const [currentText, setCurrentText] = useState("");
  const [showCurrentText, setShowCurrentText] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [showSubtext, setShowSubtext] = useState(false);
  const [showImages, setShowImages] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const images = [
    {
      id: 1,
      url: birthdayImg,
    },
    {
      id: 2,
      //   url: birthdayImg2,
    },
    {
      id: 3,
      url: birthdayImg3,
    },
    {
      id: 4,
      url: birthdayImg4,
    },
  ];

  const herName = "Madam ji";

  const words = [
    "Ahem...",
    "*Clears Throat*",
    "*Adjusts Tie*",
    "Is this thing on?",
    `Happy Birthday, ${herName}!`,
  ];

  // Typewriter effect
  useEffect(() => {
    if (currentWordIndex < words.length) {
      const currentWord = words[currentWordIndex];

      if (currentIndex < currentWord.length) {
        const timeout = setTimeout(() => {
          setCurrentText((prevText) => prevText + currentWord[currentIndex]);
          setCurrentIndex((prevIndex) => prevIndex + 1);
        }, 80);

        return () => clearTimeout(timeout);
      } else {
        // If we've finished a word, wait a bit then move to next word
        const timeout = setTimeout(() => {
          setCurrentWordIndex((prev) => prev + 1);
          setCurrentIndex(0);
          setCurrentText("");

          // If this was the last word, show the final elements
          if (currentWordIndex === words.length - 1) {
            setTimeout(() => {
              setShowSubtext(true);
              setShowImages(true);

              setShowConfetti(true);
              setShowCurrentText(true);
            }, 800);
          }
        }, 1000);

        return () => clearTimeout(timeout);
      }
    }
  }, [currentIndex, currentWordIndex, words, herName]);

  // Confetti component
  const Confetti = () => {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full"
            style={{
              background: [
                "#FF6B6B",
                "#4ECDC4",
                "#FFE66D",
                "#9b5de5",
                "#f15bb5",
              ][i % 5],
              left: `${Math.random() * 100}%`,
              top: "-10%",
            }}
            initial={{ y: 0, rotate: 0, opacity: 1 }}
            animate={{
              y: window.innerHeight,
              rotate: Math.random() * 360,
              opacity: 0,
            }}
            transition={{
              duration: 1.5 + Math.random() * 2,
              delay: Math.random() * 0.5,
              ease: "easeOut",
            }}
          />
        ))}
      </div>
    );
  };

  return (
    <>
      {/* <div className="text-center">
        {showSubtext && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="text-lg md:text-xl text-gray-700 mb-8  space-y-4"
          >
            <h1 className="text-4xl hidden sm:block  mx-auto md:text-5xl lg:text-6xl font-bold bg-clip-text  text-white mb-4 min-h-[4rem] md:min-h-[5rem] lg:min-h-[6rem]">
              Happy Birthday !
            </h1>
          </motion.div>
        )}
      </div> */}
      <section className="min-h-screen flex flex-col lg:flex-row items-center justify-center relative overflow-hidden bg-gradient-to-br from-teal-50 to-cyan-100 px-4 py-8 lg:py-0">
        {showConfetti && <Confetti />}
        {/* Image Collage - Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="w-full lg:w-1/2 flex items-center justify-center mb-8 lg:mb-0 hidden sm:block"
        >
          <div className="relative w-80 h-80 md:w-[90vh] md:h-98">
            {/* Main Image */}
            {showImages && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="absolute top-0 left-1/2 transform -translate-x-1/2 w-48 h-48 md:w-64 md:h-70 rounded-2xl overflow-hidden shadow-2xl z-20 border-4 border-white"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-teal-400/20 to-cyan-400/20 z-10"></div>
                {/* Replace with actual image */}
                <div className="w-full h-full bg-gradient-to-br from-teal-100 to-cyan-200 flex items-center justify-center text-white text-4xl">
                  <img
                    src={birthdayImg}
                    alt=""
                    className="object-cover w-full h-full"
                  />
                </div>
              </motion.div>
            )}

            {/*  Top Right Image */}
            {showImages && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0, x: 20, y: -20 }}
                animate={{ scale: 1, opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.6, delay: 1.0 }}
                className="absolute -top-20 right-6 w-32 h-32 md:w-64 md:h-70 rounded-xl overflow-hidden shadow-xl z-10 border-4 border-white"
              >
                <div className="absolute inset-0  z-10"></div>
                {/* Replace with actual image */}
                <div className="w-full h-full bg-gradient-to-br from-pink-100 to-rose-200 flex items-center justify-center text-white text-2xl">
                  <img
                    src={birthdayImg3}
                    alt={``}
                    className="object-cover w-full h-full"
                  />
                </div>
              </motion.div>
            )}

            {/* Bottom Left Image */}
            {showImages && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0, x: -20, y: 20 }}
                animate={{ scale: 1, opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="absolute -bottom-5 left-8 w-32 h-32 md:w-64 md:h-70 rounded-xl overflow-hidden shadow-xl z-10 border-4 border-white"
              >
                <div className="absolute inset-0  z-10"></div>
                <div className="w-full h-full  flex items-center justify-center text-white text-2xl">
                  <img
                    src={birthdayImg4}
                    alt=""
                    className="object-cover w-full h-full"
                  />
                </div>
              </motion.div>
            )}

            {/* Decorative elements */}
            <motion.div
              className="absolute -top-4 -left-4 w-24 h-24 rounded-full bg-teal-300/40 blur-xl"
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
            />
            <motion.div
              className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-cyan-300/40 blur-xl"
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: 2,
              }}
            />
          </div>
        </motion.div>

        {/* Mobile View */}
        {showImages && (
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="w-full flex items-center justify-center mb-8 lg:hidden"
          >
            <div className="relative w-64 h-64">
              {" "}
              {/* Removed larger screen sizes */}
              {/* Main Image */}
              {showImages && (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  className="absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-40 rounded-2xl overflow-hidden shadow-2xl z-20 border-4 border-white"
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-teal-400/20 to-cyan-400/20 z-10"></div>
                  <div className="w-full h-full bg-gradient-to-br from-teal-100 to-cyan-200 flex items-center justify-center">
                    <img
                      src={birthdayImg}
                      alt="Birthday celebration"
                      className="object-cover w-full h-full"
                    />
                  </div>
                </motion.div>
              )}
              {/* Top Right Image */}
              {showImages && (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0, x: 20, y: -20 }}
                  animate={{ scale: 1, opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.0 }}
                  className="absolute top-2 -right-11 w-28 h-28 rounded-xl overflow-hidden shadow-xl z-10 border-4 border-white"
                >
                  <div className="absolute inset-0 z-10"></div>
                  <div className="w-full h-full bg-gradient-to-br from-pink-100 to-rose-200 flex items-center justify-center">
                    <img
                      src={birthdayImg3}
                      alt="Birthday celebration"
                      className="object-cover w-full h-full"
                    />
                  </div>
                </motion.div>
              )}
              {/* Bottom Left Image */}
              {showImages && (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0, x: -20, y: 20 }}
                  animate={{ scale: 1, opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.2 }}
                  className="absolute bottom-2 left-0 w-28 h-28 rounded-xl overflow-hidden shadow-xl z-10 border-4 border-white"
                >
                  <div className="absolute inset-0 z-10"></div>
                  <div className="w-full h-full flex items-center justify-center">
                    <img
                      src={birthdayImg4}
                      alt="Birthday celebration"
                      className="object-cover w-full h-full"
                    />
                  </div>
                </motion.div>
              )}
              {/* Decorative elements */}
              <motion.div
                className="absolute -top-4 -left-4 w-16 h-16 rounded-full bg-teal-300/40 blur-xl"
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                }}
              />
              <motion.div
                className="absolute -bottom-4 -right-4 w-16 h-16 rounded-full bg-cyan-300/40 blur-xl"
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  delay: 2,
                }}
              />
            </div>
          </motion.div>
        )}

        {/* Text Content - Right Side */}
        <div className="w-full text-justify lg:w-1/2 flex flex-col items-center lg:items-start justify-center  lg:text-left z-20">
          {/* Main text with typewriter effect */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className=""
          >
            {showCurrentText ? (
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-600 mb-4 py-5">
                <span className="inline-block w-1 h-8 md:h-10 lg:h-12 bg-cyan-500 ml-1 animate-pulse"></span>
                {"   "}
                Happy Birthday Madam ji!
              </h1>
            ) : (
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-600 mb-4 py-5">
                <span className="inline-block w-1 h-8 md:h-10 lg:h-12 bg-cyan-500 ml-1 animate-pulse"></span>
                {"   "}
                {currentText}
              </h1>
            )}
          </motion.div>

          {/* Subtext */}
          {showSubtext && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="text-lg md:text-xl text-gray-700 mb-8 max-w-md space-y-4"
            >
              <p>
                Hey {herName}, ready for your personalized birthday experience?
              </p>

              <p className="text-teal-600 font-medium">
                I've created something special just for you—because someone as
                amazing as you deserves more than just a regular birthday card.
              </p>

              <p>
                Prepare for compliments, inside jokes, and maybe a little gentle
                teasing (all with love, of course!). Your mission, should you
                choose to accept it, is to scroll down and enjoy your day.
              </p>
            </motion.div>
          )}

          {/* Animated scroll down indicator - only show on mobile */}
          {showSubtext && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 1 }}
              className="lg:hidden mt-4"
            >
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-cyan-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 14l-7 7m0 0l-7-7m7 7V3"
                  />
                </svg>
              </motion.div>
            </motion.div>
          )}
        </div>

        {/* Background decorative elements */}
        <div className="absolute top-10 left-10 w-20 h-20 rounded-full bg-teal-300/30 blur-xl"></div>
        <div className="absolute bottom-20 right-16 w-24 h-24 rounded-full bg-cyan-300/30 blur-xl"></div>
        <div className="absolute top-1/3 right-1/4 w-16 h-16 rounded-full bg-amber-300/30 blur-xl"></div>
      </section>
    </>
  );
};

export default HeroSection;
