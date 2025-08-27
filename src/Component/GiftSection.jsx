import React from "react";
import { motion } from "framer-motion";

const GiftSection = ({ giftRevealed, setGiftRevealed, herName, yourName }) => {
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
      className="text-center mb-20"
    >
      {!giftRevealed ? (
        <motion.button
          variants={fadeInUp}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setGiftRevealed(true)}
          className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-lg md:text-xl py-4 px-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
        >
          🎁 Claim Your Ultimate Birthday Gift 🎁
        </motion.button>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 100 }}
          className="bg-white/90 backdrop-blur-sm p-8 md:p-10 rounded-3xl shadow-xl max-w-2xl mx-auto"
        >
          <motion.h3
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-2xl md:text-3xl font-bold text-gray-800 mb-4"
          >
            Your gift is...
          </motion.h3>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-lg md:text-xl text-gray-700 mb-2"
          >
            ...that you have excellent taste in friends (and hopefully more than
            friends).
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-lg md:text-xl text-gray-700 mb-6"
          >
            But also, a real gift. And cake. I have cake.
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="text-lg font-medium text-pink-600"
          >
            So, when you're done being adored by this website, text me so we can
            go get it.
            <br />
            <br />
            Happy Birthday, {herName}.
            <br />- {yourName}
          </motion.p>
        </motion.div>
      )}
    </motion.section>
  );
};

export default GiftSection;
