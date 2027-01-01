import React,{useState, useEffect} from 'react'
import Title from '../component/Title';

function SearchFilter() {

    const items = [
      "Apple",
      "Banana",
      "Orange",
      "Mango",
      "Grapes",
      "Papaya",
      "Pineapple",
      "Pomegranate",
      "Guava"
    ];

    
    const [query,setQuery] = useState('');
    const [data,setData] = useState([])
    
    useEffect(()=>{
        const searchQuery = query.toLowerCase();
        const filteredData = items.filter((item)=> item.toLowerCase().includes(searchQuery));
        console.log(filteredData);
        setData(filteredData);
    },[query])

  return (
    <>
        <Title title={"Search Filter"}/>
        <div className="my-10">
            <div className = "mb-8">
                <input 
                  type="text" 
                  placeholder="Search..."
                  className='border border-gray-300 px-3 py-2 rounded focus:outline-none'
                  value={query}
                  onChange = {(e)=> setQuery(e.target.value)} 
                />
            </div>
            {
                data.length>0?
                data.map((t,i)=>(
                    <p key={i}>{t}</p>
                )):"No results found"
            }
        </div>
    </>
  )
}

export default SearchFilter