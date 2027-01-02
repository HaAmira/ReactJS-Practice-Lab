import { createBrowserRouter } from 'react-router-dom'
import App from '../App.jsx'
import Collections from '../problemCollections/Collections.jsx'
import Counter from '../problem_dev/Counter.jsx'
import FetchApiData from '../problem_dev/FetchApiData.jsx'
import SearchFilter from '../problem_dev/SearchFilter.jsx'
import PageNotFound from '../component/PageNotFound.jsx'
import ProblemCollections from '../component/ProblemCollections.jsx'
import DebouncedSearch from '../problem_dev/DebouncedSearch.jsx'


const route= createBrowserRouter([
    {
        path: '/',
        element: <App/>,
        children: [
            {
                path: '',
                element: <Collections/>
            },
            {
                path: 'problems',
                element: <ProblemCollections/>
            },
            {
                path: 'counter',
                element: <Counter/>
            },
            {
                path: 'fetchApiData',
                element: <FetchApiData/>
            },
            {
                path: 'searchFilter',
                element: <SearchFilter/>
            },
            {
                path: 'debouncedSearch',
                element: <DebouncedSearch/>
            },
            {
                path: '*',
                element: <PageNotFound/>
            },
        ]
    }
])

export default route