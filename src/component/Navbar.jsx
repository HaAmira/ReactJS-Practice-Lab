import React from 'react'
import CodePrepHub from "../assets/CodePrepHub.png";
import {Link, useNavigate} from 'react-router-dom';
import { GraduationCap } from 'lucide-react';

const Navbar = ({title}) => {

    const navigate = useNavigate();

  return (
    // <div className="text-3xl font-bold text-slate-800 mb-12 p-6 bg-gray-400">
    //     <div className='absolute top-0 cursor-pointer' onClick={()=> navigate('/')}>
    //         <img src={CodePrepHub} alt="Error" className='w-30 h-20'/>
    //     </div>
    //     <header className=''>
    //         {title}
    //     </header>
    // </div>
    <header>
        <nav className="flex items-center justify-between bg-[#080e1c] px-5 py-4 border-b border-slate-700">

          <Link to="/" className="flex items-center gap-3">
            <div className="bg-blue-900/50 p-2.5 rounded-xl">
              <GraduationCap
                size={32}
                className="text-blue-400"
              />
            </div>

            {/* <h1 className="text-xl sm:text-2xl font-bold"> */}
            <h1 className="text-xl hidden sm:block font-bold">
              CodePrep<span className="text-blue-500">Hub</span>
            </h1>
          </Link>

          <div className="flex items-center gap-3 sm:gap-5">
            <Link to="/" className="text-slate-300 hover:text-blue-400">
              Home
            </Link>

            <Link to="problems" className="text-slate-300 hover:text-blue-400">
              Problems
            </Link>

            {/* <a
              href="#problems"
              className="hidden sm:block bg-blue-600 hover:bg-blue-700 px-4 py-3 rounded-xl font-semibold transition"
            >
              Start Practice
            </a> */}
          </div>
        </nav>

        {/* {title && (
            <div className="text-center py-6">
              <h2 className="text-3xl font-bold text-blue-400">
                {title}
              </h2>
            </div>
        )} */}
    </header>
  )
}

export default Navbar