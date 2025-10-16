import { BrowserRouter, createBrowserRouter, Route, RouterProvider, Routes } from "react-router-dom";
import App from "../App";
import CounterApp from "../Counter/CounterApp";
import NoteApp from "../NoteTaskApp/NoteApp";
import FlipKart from "../FlipKart/FlipKart";
import BasicCard from "../Basic Card/BasicCard";
import NotFound from "../NoteTaskApp/NotFound";
import Navbar from "./Navbar";

// const RoutingArea = () => {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<App />}>
//           <Route path="/" element={<CounterApp />} />
//           <Route path="/noteapp" element={<NoteApp />} />
//           <Route path="/flipkart" element={<FlipKart />} />
//           <Route path="/card" element={<BasicCard />} />
//         </Route>
//         <Route path="/*" element={<NotFound />} />
//       </Routes>
//     </BrowserRouter>
//   );
// };

// export default RoutingArea;

import React from 'react'

const RoutingArea = () => {
 const ways = createBrowserRouter([
   {
     path: "/",
     element: <App />,
     children: [
       { path: "/", element: <CounterApp /> },
       { path: "/noteapp", element: <NoteApp /> },
       { path: "/flipkart", element: <FlipKart /> },
       { path: "/card", element: <BasicCard /> },
     ],
   },
   { path: "/*", element: <NotFound /> },
 ]);
  return (
        <RouterProvider router={ways}/>
  )
}

export default RoutingArea
