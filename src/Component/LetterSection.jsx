import React from "react";
import { motion } from "framer-motion";

const LetterSection = () => {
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
      className="mb-20 py-12 px-6 bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl max-w-4xl mx-auto  border border-gray-200 "
    >
      <motion.div
        variants={staggerChildren}
        className="space-y-6 text-gray-800"
      >
        <motion.h2
          variants={fadeInUp}
          className="text-2xl md:text-3xl font-semibold text-justify mb-8"
        >
          Celebrating You (In the Most Extra Way Possible)
        </motion.h2>

        <motion.p variants={fadeInUp} className="text-lg">
          <span className="block font-medium mb-2">
            To the one and only Madam ji,
          </span>
          Let's be real, you're a year older now. I know, I know, it's a
          tragedy. Your knees are probably already making weird noises and
          you've started referring to teenagers as "whippersnappers." So you've
          managed to survive another trip around the sun! Congratulations!.!
        </motion.p>

        <motion.p variants={fadeInUp} className="text-lg">
          I made this because a Hallmark card felt... insufficient. Also, they
          don't make cards that say Happy Birthday. Plus, I didn't want to be
          one of those people who just posts a generic Instagram story and calls
          it a day. You deserve more effort than that!.
        </motion.p>

        <motion.p variants={fadeInUp} className="text-lg">
          It's your birthday, which means you are legally obligated to accept
          compliments, so here are a few undeniable truths:
        </motion.p>

        <motion.ul
          variants={fadeInUp}
          className="list-disc list-inside space-y-2 pl-4"
        >
          <li>
            You have the incredible ability to kill a plant just by looking at
            it. It's a talent, really.
          </li>
          <li>
            Your music taste is... eclectic. One minute it's a brilliant indie
            artist, the next it's a song from a cartoon we watched as kids. It
            keeps me on my toes.
          </li>
          <li>
            You laugh at your own jokes before you even finish telling them.
            It's actually the best part of the joke.
          </li>
        </motion.ul>

        <motion.p variants={fadeInUp} className="text-lg">
          But in all seriousness (see, I can do it sometimes), getting to know
          you has been the highlight of my year. You're smarter, funnier, and
          kinder than you even realize. You have this way of making ordinary
          days feel interesting. Also, thanks for putting up with my nonsense. I
          know there's a lot of it.
        </motion.p>

        <motion.p variants={fadeInUp} className="text-lg">
          So today, on your birthday, the world gets a little bit better because
          you've been in it for another trip around the sun. I hope you feel as
          amazing as you are (which is, scientifically, very amazing).
        </motion.p>

        {/* <motion.p variants={fadeInUp} className="text-lg font-medium mt-8">
          Yours,
          <br />
          {yourName}
        </motion.p>
        <motion.p variants={fadeInUp} className="text-sm italic text-gray-600">
          P.S. There's more to this site. Keep scrolling, you impatient person.
        </motion.p> */}
      </motion.div>
    </motion.section>
  );
};

export default LetterSection;
