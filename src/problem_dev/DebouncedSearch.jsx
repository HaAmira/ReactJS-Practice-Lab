import React,{useState, useEffect} from 'react'
import Title from '../component/Title';

function DebouncedSearch() {
    const [data,setData] = useState([]);
    const [query,setQuery] = useState('');
    const [debouncedQuery,setDebouncedQuery] = useState('');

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

    useEffect(()=>{
        const timer = setTimeout(()=>{
            setDebouncedQuery(query);
        },600);
        return ()=> clearTimeout(timer);
    }, [query])

    useEffect(()=>{
        const searchQuery = debouncedQuery.toLowerCase();
        const filteredData = items.filter((item)=> item.toLowerCase().includes(searchQuery));
        setData(filteredData);
    },[debouncedQuery])

  return (
    <>
        <Title title={"Debouncing Search"} />
        <div>
            <input
                type="text"
                placeholder="search..."
                value={query}
                onChange={(e)=> setQuery(e.target.value)}
                className='border border-gray-300 px-3 py-2 rounded focus:outline-none'
            />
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

export default DebouncedSearch