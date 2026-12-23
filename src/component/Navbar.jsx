import React from 'react'
import CodePrepHub from "../assets/CodePrepHub.png";
import {useNavigate} from 'react-router-dom';

const Navbar = ({title}) => {

    const navigate = useNavigate();

  return (
    <div className="text-3xl font-bold text-slate-800 mb-12 p-6 bg-gray-400">
        <div className='absolute top-0 cursor-pointer' onClick={()=> navigate('/')}>
            <img src={CodePrepHub} alt="Error" className='w-30 h-20'/>
        </div>
        <header className=''>
            {title}
        </header>
    </div>
  )
}

export default Navbar