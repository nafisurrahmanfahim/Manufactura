import { motion } from "framer-motion";

const About = () => (
  <div className="bg-white dark:bg-gray-900 text-black dark:text-white min-h-screen flex items-center justify-center">
    <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10">
      <motion.img
        src="src/assets/p1.jpg"
        className="rounded-xl w-full object-cover"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: .6 }}
      />

      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: .6 }}
      >
        <h2 className="text-2xl font-bold mb-3">About Us</h2>
        <p className="text-gray-600 leading-relaxed">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit deserunt natus placeat ratione nostrum? Voluptate natus, nesciunt libero illo impedit blanditiis eveniet asperiores, iusto sequi corporis quas deleniti animi architecto nobis reprehenderit dolore expedita doloribus velit corrupti? Deleniti ea voluptatem quasi! Itaque provident, unde enim rerum id doloribus voluptas. Quia deserunt, sunt maxime dolor, corrupti consequuntur veniam qui aspernatur aperiam consectetur vero cumque fuga ea non odio cum veritatis quos.
        </p>
      </motion.div>
    </section>
  </div>
);

export default About;
