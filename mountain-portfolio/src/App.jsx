// import Intro from "./components/Intro";
// import Navbar from "./components/Navbar";
// import MountainScene from "./canvas/MountainScene";
// import Projects from "./components/Projects";
// import Contact from "./components/Contact";


// export default function App() {
// return (
// <>
// <Intro />
// <Navbar />
// <MountainScene />
// <Projects />
// <Contact />
// </>
// );
// }

// import Navbar from "./components/Navbar";

// export default function App() {
//   return (
//     <>
//       <Navbar />

//       <div className="h-screen flex items-center justify-center">
//         <h1 className="text-5xl font-bold text-cyan-400">
//           Portfolio Base Ready 🏔️
//         </h1>
//       </div>
//     </>
//   );
// }


import Navbar from "./components/Navbar";
import MountainScene from "./canvas/MountainScene";

export default function App() {
  return (
    <>
      <Navbar />
      <MountainScene />
    </>
  );
}
