import React from 'react'
import {
  GraduationCap,
  PlusSquare,
  CloudDownload,
  ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";
import data from '../rawData/data.json';

const ProblemCollections = () => {
  return (
    <div className="bg-[#080e1c] text-slate-100 p-3">

        <div className="mx-auto overflow-hidden rounded-2xl">
            <div className="grid grid-cols-2 lg:grid-cols-4 md:grid-cols-2 max-[620px]:grid-cols-1 gap-4">


            {data.map((problem) => {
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
        </div>

    </div>
  )
}

export default ProblemCollections