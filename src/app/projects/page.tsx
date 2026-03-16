"use client";

import { motion } from 'framer-motion';

export default function Projects() {
  const projects = [
    {
      title: "TaskMaster App",
      tags: ["React", "Typescript", "Node.js"],
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCMmpNvczSZfPczg_wQ3ll7tWDbvsjtT3y0eaWGjfkIw3WXe3gNqJNWFdEkz6naN_FDCu7OS9eAuS0_X2swWh-LjMTEW2pYNfCn8weWx0zRg_M14bWDLJA7aqEEIbcSNJ8jze74P4Zn90UkZjwc3tyvf6wjErs-H8UaSttDHoNsKS8CbjK0Hnz8Yj7uLXjxzBfeDhNEXyiwUTUSSQH2ErWmtcnMiSaQdLp8h2WmMpWdTZlyZMp9RWVCoNegoIirNlqx7CVq-NLJTxAU"
    },
    {
      title: "Finance Dashboard",
      tags: ["Next.js", "Tailwind", "Chart.js"],
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAel-H_l39SfoDfoA3gkNsJZUaU6AAvMnIv-z9xO8WZpIUV2JqhXXLlvvQ1Misu47syIhKko-WiLZhfBNoyMP2Q4Ay5VS6np4taQKjYZV0I21fPcF6nscC8H5ln8qIuxNL5Dt4QYmm6Pn3hW7uNwiCKvuuKS3lDp1_QpGeW3DCnKdZK0NxB9KWl4YpjDIDQ0wELblMMXMtWtz-LV2gHQWq63JnRxhO_4MEH7F51x1ZvM2LoFBPqcHjzpD9HaCOUyDQWSGfHE0lJPdKz"
    },
    {
      title: "Social Network UI",
      tags: ["React", "CSS Modules", "Redux"],
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB9yAvwLOnAsw4BT-ca0H6t1MGj93VLRY1h82CGnrwUQO590LUxlyoxqrbNtOETwTem1F-iWAh_2tj38sAGt8AkTESwjIPduj-og0_TGNQfh8aoDgQbeFlpco40lDUaUxApa6L2qIb9oBUzDXCjUrDLtBJag9TeWnS2YEPgb9p97G-UiCU9cBRusupEYkHXTo2VUjc88Gh4O1i_y6PFQm58OPSfs4IKGWE6L2d29ae4GF06t4O7eGqxt2wCRI0mW0vFo8litUDQzVYJ"
    },
    {
      title: "E-commerce Store",
      tags: ["Next.js", "Stripe", "Prisma"],
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAel-H_l39SfoDfoA3gkNsJZUaU6AAvMnIv-z9xO8WZpIUV2JqhXXLlvvQ1Misu47syIhKko-WiLZhfBNoyMP2Q4Ay5VS6np4taQKjYZV0I21fPcF6nscC8H5ln8qIuxNL5Dt4QYmm6Pn3hW7uNwiCKvuuKS3lDp1_QpGeW3DCnKdZK0NxB9KWl4YpjDIDQ0wELblMMXMtWtz-LV2gHQWq63JnRxhO_4MEH7F51x1ZvM2LoFBPqcHjzpD9HaCOUyDQWSGfHE0lJPdKz"
    },
    {
      title: "Travel App UI",
      tags: ["React Native", "Expo", "Firebase"],
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCMmpNvczSZfPczg_wQ3ll7tWDbvsjtT3y0eaWGjfkIw3WXe3gNqJNWFdEkz6naN_FDCu7OS9eAuS0_X2swWh-LjMTEW2pYNfCn8weWx0zRg_M14bWDLJA7aqEEIbcSNJ8jze74P4Zn90UkZjwc3tyvf6wjErs-H8UaSttDHoNsKS8CbjK0Hnz8Yj7uLXjxzBfeDhNEXyiwUTUSSQH2ErWmtcnMiSaQdLp8h2WmMpWdTZlyZMp9RWVCoNegoIirNlqx7CVq-NLJTxAU"
    },
    {
      title: "Weather Dashboard",
      tags: ["React", "API", "Tailwind"],
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCevEnT8UzS9iokhS5IvHVQ5c_gOT0xtIZ-Jvs2nU_QlXj0mW0uzE_UF4R1ycQlM5Zi4_Q8lEPLIk2-quPczgjnz-yAid3Wv0G7Ob80XXQFH9Hj5B1S5OoaNC3b_M2dbybbkEIb4djxGRZpLLLkHk4y4JCnpNNT4lugdcU0gMnA0IUHYqJGcQMuAlRT3V0t_WQ9r6XdUXO5BuSpMLcvghIIFycV0Ag_lFXX0me2VFiLGOQzowA--v01ra-LlrDOWk6crF2NiXKy-sQO"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="grow">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">My Projects</h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl">
            A curated selection of my recent work as a Front-End React Developer, featuring everything from sleek UI components to complex full-stack applications.
          </p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex flex-wrap items-center gap-3 mb-10"
        >
          <button className="px-6 py-2 rounded-full bg-primary text-background-dark font-bold text-sm cursor-pointer hover:opacity-90 transition-opacity">All</button>
          <button className="px-6 py-2 rounded-full bg-primary/10 hover:bg-primary/20 text-slate-800 dark:text-slate-200 font-semibold text-sm transition-colors border border-primary/20 cursor-pointer">React</button>
          <button className="px-6 py-2 rounded-full bg-primary/10 hover:bg-primary/20 text-slate-800 dark:text-slate-200 font-semibold text-sm transition-colors border border-primary/20 cursor-pointer">Full Stack</button>
        </motion.div>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, idx) => (
            <motion.div variants={itemVariants} key={idx} className="group flex flex-col bg-white dark:bg-slate-900/50 rounded-xl overflow-hidden border border-primary/10 hover:border-primary/40 transition-all shadow-sm cursor-pointer hover:-translate-y-1 hover:shadow-xl">
              <div className="relative aspect-video overflow-hidden">
                <div className="absolute inset-0 bg-linear-to-t from-background-dark/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-end p-4">
                  <span className="text-white text-xs font-bold uppercase tracking-widest">View Details</span>
                </div>
                <div 
                  className="w-full h-full bg-center bg-cover transition-transform duration-500 group-hover:scale-105" 
                  aria-label={project.title}
                  style={{ backgroundImage: `url('${project.image}')` }}
                />
              </div>
              <div className="p-6 flex flex-col grow">
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                <div className="flex flex-wrap gap-2 mt-auto pt-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-2 py-1 bg-primary/10 text-primary text-[10px] font-bold rounded uppercase tracking-wider">{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
}
