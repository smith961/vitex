import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import ProposalView from './views/ProposalView'
import WalletView from './views/WalletView'

function App() {
 

  return (
   <Router>
      <Navbar />
      <div className='pt-20 px-4'>
        <Routes>
          <Route path='/' element={<ProposalView />} />
          <Route path='/wallet' element={<WalletView />} />
        </Routes>
      </div>
   </Router>
  )
}

export default App

