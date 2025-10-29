import { Routes, Route } from 'react-router-dom'

import Home from './Components/Home'
import NotFound from './Components/NotFound'
import TeamMatch from './Components/TeamMatch'

import './App.css'

const App = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/team-matches/:id" element={<TeamMatch />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
)

export default App

// import {Route, Switch} from 'react-router-dom'
// import Home from './components/Home'
// import NotFound from './components/NotFound'
// import TeamMatches from './components/TeamMatches'

// import './App.css'

// const App = () => (
//   <Switch>
//     <Route exact path="/" component={Home} />
//     <Route exact path="/team-matches/:id" component={TeamMatches} />
//     <Route component={NotFound} />
//   </Switch>
// )

// export default App
