import data from '../rawData/data.json'

function Collections() {
  return (
    <>
        <h1 className="text-2xl font-bold mt-12 p-4 mb-8 border-2">Problems Collections</h1>
        <div className="flex flex-wrap justify-center">
            {data.map((item) => (
                <div className="border-2 p-4 m-4 w-xs rounded-md" key={item.id}>
                    <h2 className='text-4xl'>{item.title}</h2>
                    <p className="text-gray-600">{item.description}</p>
                    <a href={item.route} className="text-blue-500 hover:underline">
                        View Problem...
                    </a>
                </div>
            ))}
        </div>
    </>
  )
}

export default Collections