import React, {useState} from 'react'
import Navbar from '../component/Navbar';
import Title from '../component/Title';

function Counter() {
    const [count,setCount] = useState(0);

  return (
    <>
        {/* <Navbar title={"Counter App"}/> */}
        <Title title={"Counter App"}/>
        <div>
            <p>{count}</p>
            <div>
                <button 
                onClick={()=> count==0?0:setCount(count-1)}
                className='p-2 m-2 border-2 border-white bg-amber-300'
                >
                    ➖
                </button>
                <button 
                onClick={()=> setCount(count+1)}
                className='p-2 m-2 border-2 border-white bg-amber-300'
                >
                    ➕
                </button>
            </div>
        </div>
    </>
  )
}

export default Counter