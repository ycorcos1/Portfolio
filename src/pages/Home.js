// // src/pages/Home.js
// import React, { useEffect } from "react";
// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";
// import profileImg from "../assets/images/etc/YahavCorcos_CoverPhoto.jpg";
// import SkillsBand from "../components/SkillsBand";

// export default function Home() {
//   useEffect(() => window.scrollTo({ top: 0 }), []);

//   return (
//     <section className="relative">
//       <div className="mx-auto max-w-6xl px-4 pt-16 pb-24 md:pt-24 md:pb-28 flex flex-col-reverse md:flex-row items-center gap-8">
//         <div className="flex-1 text-left">
//           <motion.h1
//             initial={{ opacity: 0, y: 24 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.4 }}
//             className="font-display text-5xl md:text-6xl font-bold tracking-tight"
//           >
//             Yahav Corcos
//           </motion.h1>

//           <motion.p
//             initial={{ opacity: 0, y: 16 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.15, duration: 0.4 }}
//             className="mt-4 text-lg text-text/80 max-w-2xl"
//           >
//             Full-Stack Software Developer focused on clean architecture, API
//             design, and cloud-native deployment.
//           </motion.p>

//           <motion.div
//             initial={{ opacity: 0, y: 16 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.25, duration: 0.4 }}
//             className="mt-8 flex flex-col sm:flex-row items-start gap-3"
//           >
//             <Link
//               to="/projects"
//               className="inline-flex items-center rounded-xl2 bg-brand text-bg font-semibold px-5 py-3 hover:brightness-110 focus-visible:outline-none focus-visible:shadow-glow transition"
//             >
//               View Projects
//             </Link>
//             <Link
//               to="/contact"
//               className="inline-flex items-center rounded-xl2 border border-white/15 px-5 py-3 text-text hover:bg-white/5 transition"
//             >
//               Contact Me
//             </Link>
//           </motion.div>
//         </div>

//         <motion.img
//           src={profileImg}
//           alt="Yahav Corcos"
//           initial={{ opacity: 0, scale: 0.9 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.4 }}
//           className="hidden md:block w-64 h-64 rounded-full object-cover border-2 border-white/10 shadow-lg"
//         />
//       </div>

//       <SkillsBand />
//     </section>
//   );
// }

// src/pages/Home.js
import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import profileImg from "../assets/images/etc/YahavCorcos_CoverPhoto.jpg";
import SkillsBand from "../components/SkillsBand";

export default function Home() {
  useEffect(() => window.scrollTo({ top: 0 }), []);

  // ---- Retro easter egg: press & hold avatar for 3s ----
  const holdTimer = useRef(null);

  const startHold = () => {
    clearTimeout(holdTimer.current);
    holdTimer.current = setTimeout(() => {
      document.body.classList.add("theme-retro"); // turn on retro
      try {
        sessionStorage.setItem("yc-theme", "theme-retro");
      } catch {}
    }, 3000); // 3 seconds
  };

  const cancelHold = () => {
    clearTimeout(holdTimer.current);
  };
  // -------------------------------------------------------

  return (
    <section className="relative">
      <div className="mx-auto max-w-6xl px-4 pt-16 pb-24 md:pt-24 md:pb-28 flex flex-col-reverse md:flex-row items-center gap-8">
        <div className="flex-1 text-left">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="font-display text-5xl md:text-6xl font-bold tracking-tight"
            onClick={() => {
              document.body.classList.remove("theme-retro"); // 🔄 back to normal
              try {
                sessionStorage.removeItem("yc-theme");
              } catch {}
            }}
          >
            Yahav Corcos
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.4 }}
            className="mt-4 text-lg text-text/80 max-w-2xl"
          >
            Full-Stack Software Developer focused on clean architecture, API
            design, and cloud-native deployment.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.4 }}
            className="mt-8 flex flex-col sm:flex-row items-start gap-3"
          >
            <Link
              to="/projects"
              className="inline-flex items-center rounded-xl2 bg-brand text-bg font-semibold px-5 py-3 hover:brightness-110 focus-visible:outline-none focus-visible:shadow-glow transition"
            >
              View Projects
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center rounded-xl2 border border-white/15 px-5 py-3 text-text hover:bg-white/5 transition"
            >
              Contact Me
            </Link>
          </motion.div>
        </div>

        <motion.img
          src={profileImg}
          alt="Yahav Corcos"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="hidden md:block w-64 h-64 rounded-full object-cover border-2 border-white/10 shadow-lg select-none cursor-arrow"
          onMouseDown={startHold}
          onMouseUp={cancelHold}
          onMouseLeave={cancelHold}
          onTouchStart={startHold}
          onTouchEnd={cancelHold}
          onTouchCancel={cancelHold}
        />
      </div>
      <SkillsBand />
    </section>
  );
}
