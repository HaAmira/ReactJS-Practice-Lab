import React, { useState, useEffect } from "react";
import Navbar from "../component/Navbar";
import Title from "../component/Title";

function FetchApiData() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchData() {
            try {
                const res = await fetch(
                    `https://newsdata.io/api/1/latest?apikey=${import.meta.env.VITE_NEWSAPI_KEY}`
                );

                if (!res.ok) {
                    throw new Error(`API request failed: ${res.status}`);
                }

                const json = await res.json();

                if (!Array.isArray(json.results)) {
                    throw new Error("No valid news results received.");
                }

                const filteredData = json.results.filter(
                    (item) => item.title && item.description && item.link
                );

                setData(filteredData);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, []);

    // if (loading) return <p>Loading...</p>;
    // if (error) return <p>Error: {error}</p>;

    return (
        <>
            {/* <Navbar title={"Fetch API Data"}/> */}
            <Title title={"Fetch API Data"}/>

            {loading ? (
                    <p className="my-15">Loading...</p>
                ) : (error? (
                    <p>Error: {error}</p>
                    ) : (
                        <div className="flex flex-wrap justify-center">
                            {data.map((item) => (
                                <div
                                    className="border-2 p-4 m-4 w-xs rounded-md"
                                    key={item.article_id || item.link}
                                >
                                    <h2>{item.title.slice(0, 120)} {item.description.length > 120 && "..."}</h2>
                            
                                    <p className="text-gray-600">
                                        {item.description.slice(0, 120)}
                                        {item.description.length > 120 && "..."}
                                    </p>
                            
                                    <a
                                        href={item.link}
                                        className="text-blue-500 hover:underline"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Read More
                                    </a>
                                </div>
                            ))}
                        </div>
                    )
                )
            }
        </>
    );
}

export default FetchApiData;
