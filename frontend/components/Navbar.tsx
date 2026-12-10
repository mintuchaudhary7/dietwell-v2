
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { useAppContext } from "@/context/appContext";
import { NAV_ITEMS, NavItem } from "@/config/navConfig";

export default function Navbar() {
  const pathname = usePathname();

  const { user, logout, loading } = useAppContext();

  // Hide navbar on login and signin/get-started pages
  const hiddenRoutes = ["/login", "/get-started"];

  if (hiddenRoutes.includes(pathname)) {
    return null;
  }

  if (loading) return null;

  let navItems: NavItem[] = [...NAV_ITEMS.public];

  if (!user) {
    navItems = [...navItems, ...NAV_ITEMS.guest];
  } else {
    const role = user.role;

    if (NAV_ITEMS[role]) {
      navItems = [...navItems, ...NAV_ITEMS[role]];
    }
  }

  return (
    <div className="fixed top-0 left-0 w-full z-50 flex justify-between items-center py-4 px-10 bg-transparent backdrop-blur-md text-foreground">

      {/* Logo */}
      <Link href="/">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-xl font-bold flex items-center gap-2"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg" />

          <span className="text-xl font-medium bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            DietWell
          </span>
        </motion.div>
      </Link>

      {/* Links */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.1 },
          },
        }}
        className="flex items-center gap-6"
      >
        {navItems.map((item, index) => (
          <motion.div
            key={item.href}
            variants={{
              hidden: { opacity: 0, x: 20 },
              visible: { opacity: 1, x: 0 },
            }}
            transition={{ duration: 0.4 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              href={item.href}
              className="px-4 py-2 hover:text-foreground/70 transition-colors"
            >
              {item.label}
            </Link>
          </motion.div>
        ))}

        {/* Logout Button */}
        {user && (
          <button
            onClick={logout}
            className="px-4 py-2 text-red-500 hover:text-red-600"
          >
            Logout
          </button>
        )}
      </motion.div>
    </div>
  );
}


// "use client";

// import { motion } from "framer-motion";
// import Link from "next/link";

// import { useAppContext } from "@/context/appContext";
// import { NAV_ITEMS, NavItem } from "@/config/navConfig";

// export default function Navbar() {
//   // const { user } = useContext(AppContext);
//   const { user, logout, loading } = useAppContext();
//   console.log(user, "ds");

//   if (loading) return null;

//   let navItems: NavItem[] = [...NAV_ITEMS.public];

//   if (!user) {
//     navItems = [...navItems, ...NAV_ITEMS.guest];
//   } else {
//     const role = user.role;

//     if (NAV_ITEMS[role]) {
//       navItems = [...navItems, ...NAV_ITEMS[role]];
//     }
//   }

//   return (
//     <div className="fixed top-0 left-0 w-full z-50 flex justify-between items-center py-4 px-10 bg-transparent backdrop-blur-md text-foreground">
//       {/* Logo */}
//       <Link href="/">
//         <motion.div
//           initial={{ opacity: 0, x: -20 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.6 }}
//           className="text-xl font-bold flex items-center gap-2"
//         >
//           <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg" />
//           <span className="text-xl font-medium bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
//             DietWell
//           </span>
//         </motion.div>
//       </Link>

//       {/* Links */}
//       <motion.div
//         initial="hidden"
//         animate="visible"
//         variants={{
//           hidden: {},
//           visible: {
//             transition: { staggerChildren: 0.1 },
//           },
//         }}
//         className="flex items-center gap-6"
//       >
//         {navItems.map((item, index) => (
//           <motion.div
//             key={index}
//             variants={{
//               hidden: { opacity: 0, x: 20 },
//               visible: { opacity: 1, x: 0 },
//             }}
//             transition={{ duration: 0.4 }}
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//           >
//             <Link
//               href={item.href}
//               className="px-4 py-2 hover:text-foreground/70 transition-colors"
//             >
//               {item.label}
//             </Link>
//           </motion.div>
//         ))}

//         {/* Logout Button */}
//         {user && (
//           <button
//             onClick={() => {
//               logout();
//             }}
//             className="px-4 py-2 text-red-500 hover:text-red-600"
//           >
//             Logout
//           </button>
//         )}
//       </motion.div>
//     </div>
//   );
// }
