import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import "bootstrap/dist/css/bootstrap.min.css"
import RoutingArea from './routes/RoutingArea.jsx'
// const Anuj = ()=>{
//     return <h1>Hello i am under the bridge.....</h1>
// }
createRoot(document.getElementById('root')).render(

    // <App />
    // <Anuj/>
   <RoutingArea/>
)
