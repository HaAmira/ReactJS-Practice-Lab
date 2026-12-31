// import data from '../rawData/data.json'

// function Collections() {
//   return (
//     <>
//         <h1 className="text-2xl font-bold mt-12 p-4 mb-8 border-2">Problems Collections</h1>
//         <div className="flex flex-wrap justify-center">
//             {data.map((item) => (
//                 <div className="border-2 p-4 m-4 w-xs rounded-md" key={item.id}>
//                     <h2 className='text-4xl'>{item.title}</h2>
//                     <p className="text-gray-600">{item.description}</p>
//                     <a href={item.route} className="text-blue-500 hover:underline">
//                         View Problem...
//                     </a>
//                 </div>
//             ))}
//         </div>
//     </>
//   )
// }

// export default Collections



import {
  GraduationCap,
  PlusSquare,
  CloudDownload,
  ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";
import data from '../rawData/data.json';


function Collections() {
  return (
    <div className="bg-[#080e1c] text-slate-100 p-3">

      <div className="mx-auto overflow-hidden rounded-2xl">

        {/* Navbar */}
        <nav className="flex items-center justify-between px-5 py-4 border-b border-slate-700">

          <Link to="/" className="flex items-center gap-3">
            <div className="bg-blue-900/50 p-2.5 rounded-xl">
              <GraduationCap
                size={32}
                className="text-blue-400"
              />
            </div>

            <h1 className="text-xl sm:text-2xl font-bold">
              CodePrep<span className="text-blue-500">Hub</span>
            </h1>
          </Link>

          <div className="flex items-center gap-3 sm:gap-5">
            <Link to="/" className="text-slate-300 hover:text-blue-400">
              Home
            </Link>

            <a href="#problems" className="text-slate-300 hover:text-blue-400">
              Problems
            </a>

            {/* <a
              href="#problems"
              className="hidden sm:block bg-blue-600 hover:bg-blue-700 px-4 py-3 rounded-xl font-semibold transition"
            >
              Start Practice
            </a> */}
          </div>
        </nav>

        {/* Hero Section */}
        <section className="text-center px-5 py-8 sm:py-10">

          <span className="inline-block bg-blue-950/70 text-blue-400 px-3 py-1 rounded-lg text-sm font-medium mb-4">
            Developer practice platform
          </span>

          <h2 className="text-2xl sm:text-3xl font-bold mb-3">
            Solve. Learn. Ace Your Interview.
          </h2>

          <p className="text-slate-400 text-sm sm:text-base mb-5">
            Practice real-world frontend challenges, build projects
            and strengthen your interview skills.
          </p>

          <a
            href="#problems"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-5 py-4 rounded-2xl font-semibold transition"
          >
            Explore Problems <ArrowRight size={19} />
          </a>
        </section>

        {/* Problems Section */}
        <section
          id="problems"
          className="bg-[#111d31] p-4 sm:p-5"
        >

          <div className="flex justify-between items-center mb-5">
            <h2 className="text-xl font-bold">
              Practice Problems
            </h2>

            <Link
              to="/problems"
              className="text-blue-400 hover:text-blue-300"
            >
              View all →
            </Link>
          </div>

          {/* Problem Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 md:grid-cols-2 max-[620px]:grid-cols-1 gap-4">

            {data.map((problem) => {
              const Icon = problem.icon;

              return (
                <Link
                  key={problem.id}
                  to={problem.route}
                  className="group text-left bg-[#18263d] border border-slate-700 hover:border-blue-500 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/10"
                >

                  {/* Icon and Difficulty */}
                  <div className="flex justify-between items-center mb-4">

                    <h3 className="text-lg font-semibold mb-3 group-hover:text-blue-400 transition">
                      {problem.title}
                    </h3>

                    <span
                      className={`text-sm font-semibold px-3 py-1 rounded-full ${
                        problem.difficulty === "Easy"
                          ? "bg-green-500/10 text-green-400"
                          : "bg-orange-500/10 text-orange-400"
                      }`}
                    >
                      {problem.difficulty}
                    </span>

                  </div>

                  {/* Problem Details */}

                  <p className="text-slate-400 text-sm min-h-[42px]">
                    {problem.description}
                  </p>

                  <div className="border-t border-slate-700 mt-5 pt-4 flex justify-between items-center">

                    <span className="text-blue-400 text-sm">
                      View Problem...
                    </span>

                    <ArrowRight
                      size={19}
                      className="text-blue-400 group-hover:translate-x-1 transition"
                    />

                  </div>

                </Link>
              );
            })}

          </div>
        </section>

      </div>
    </div>
  );
}

export default Collections;