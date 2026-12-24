import { motion } from 'framer-motion';
import basket from '../assets/basket.svg';

export default function Hero() {
  return (
    <section id="Home" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* Left: text */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block bg-orange-100 text-brand text-sm font-medium px-3 py-1 rounded-full">
            Export Best Quality Products
          </span>
          <h1 className="mt-4 text-4xl md:text-5xl font-bold leading-tight text-gray-900 dark:text-white">
            Tasty Organic Fruits &amp; Veggies <span className="text-brand">In Your City</span>
          </h1>
          <p className="mt-4 text-gray-600 dark:text-gray-300 max-w-md">
            Farm-fresh produce delivered to your door. Hand-picked, organic, and
            always in season.
          </p>
          <motion.a
            href="#Process"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-block mt-6 px-6 py-3 rounded-full text-white font-semibold bg-gradient-to-r from-orange-500 to-orange-400 shadow-lg"
          >
            Shop Now
          </motion.a>
        </motion.div>

        {/* Right: basket image with a floating animation */}
        <div className="flex justify-center">
          <img
            src={basket}
            alt="Basket of fresh fruits and vegetables"
            className="w-72 md:w-96 animate-float select-none"
          />
        </div>
      </div>
    </section>
  );
}
