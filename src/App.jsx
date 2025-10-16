// import React from 'react'
// import "./App.css"
// import Card from './components/Card'
// const App = () => {
//   return (
//     <div>
//       {/* <h1 style={{ background: "red" }}>mai hu Appp</h1> */}
//       <h1 className='main'>mai hu Appp</h1>
//       <h2 className='bgred'>kdjfjdslf gksdjfk sdjfjdl;kfj</h2>
//       <Card/>
//     </div>
//   );
// }

// export default App

// import React, { Fragment } from 'react'
// import BasicCard from './Basic Card/BasicCard'

// const App = () => {
//   return (
//     // <>
//     //   <BasicCard/>
//     // </>
//     <div>
//       <h1>jkdfhdfdfjkl</h1>
//       <h1>jkdfhdfdfjkl</h1>
//       <h1>jkdfhdfdfjkl</h1>
//       <h1>jkdfhdfdfjkl</h1>
//     </div>
//   );
// }

// export default App

// // Basic Card
// import React from 'react'
// import BasicCard from './Basic Card/BasicCard'

// const App = () => {
//   return (
//     <>
//     <BasicCard/>
//     </>
//   )
// }

// export default App

// Counter App
// import React from 'react'
// import CounterApp from './Counter/CounterApp'
// import Hooks from './Counter/CounterByAnkit'
// const App = () => {
//   return (
//     <>
//       <CounterApp/>
//       {/* <Hooks/> */}
//     </>
//   )
// }

// export default App

// import React from 'react'
// import FlipKart from './FlipKart/FlipKart'

// const App = () => {
//   return (
//     <>
//   <FlipKart/>
//     </>
//   )
// }

// export default App

// Note Task App
// import React from 'react'
// import NoteApp from './NoteTaskApp/NoteApp'

// const App = () => {
//   return (
//     <>
//       <NoteApp/>
//     </>
//   )
// }

// export default App 

// useContaxt
// import React from 'react'
// import GrandChild from './DataDeneWala/GrandChild'
// import GrandParent from './DataDeneWala/GrandParent'

// const App = () => {
//   return (
//     <div>
//       <GrandParent/>
//     </div>
//   )
// }

// export default App

// Counter App By Reducer 
// import React from 'react'
// import Counter from './CounterByReducer/Counter'
// import AllProvider from './CounterByReducer/AllProvider'

// const App = () => {
//   return (
//     <div>
//       <AllProvider>
//         <Counter/>
//       </AllProvider>
//     </div>
//   )
// }

// export default App

// Note App By Reducer
import React from 'react'
import NoteApp from './NoteAppBYReducer/NoteApp'
import Navbar from './routes/Navbar'
import { Outlet } from 'react-router-dom'

const App = () => {
  return (
    <div className='container'>
      <Navbar/>
      <Outlet/>
    </div>
  )
}

export default App