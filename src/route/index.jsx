import { createBrowserRouter } from 'react-router-dom'
import App from '../App.jsx'
import Collections from '../problemCollections/Collections.jsx'
import Counter from '../problem_dev/Counter.jsx'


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
                path: 'counter',
                element: <Counter/>
            },
        ]
    }
])

export default route