import React from "react";
import { motion } from "framer-motion";

const QuizSection = ({ cardData, activeCard, toggleCard, herName }) => {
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

  return (
    <motion.section
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.3 }}
      className="mb-20"
    >
      <motion.h2
        variants={fadeInUp}
        className="text-2xl md:text-3xl font-bold text-center mb-10 text-gray-800"
      >
        The {herName} Annual Review:{" "}
        <span className="text-sm font-normal">(A Non-Comprehensive List)</span>
      </motion.h2>

      <motion.div
        variants={staggerChildren}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto"
      >
        {cardData.map((card) => (
          <motion.div
            key={card.id}
            variants={fadeInUp}
            whileHover={{ y: -5 }}
            className={`bg-white rounded-2xl shadow-lg p-6 cursor-pointer transition-all duration-200 border-2 ${
              activeCard === card.id ? "border-pink-400" : "border-white"
            }`}
            onClick={() => toggleCard(card.id)}
          >
            <div className="flex items-center space-x-3">
              <span className="text-2xl">{card.emoji}</span>
              <h3 className="text-lg font-semibold text-gray-800">
                {card.title}
              </h3>
            </div>
            {activeCard === card.id && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="text-gray-600 mt-4"
              >
                {card.revealText}
              </motion.p>
            )}
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
};

export default QuizSection;
