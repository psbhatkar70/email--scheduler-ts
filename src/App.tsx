import './App.css'
import AuthCallback from './pages/AuthCallback'
import CreateCampaign from './pages/CreateCampaign'
import Home from './pages/Home'
import Signup from './pages/Signup'
import { Routes ,Route} from 'react-router'
function App() {

  return (
    <>
    
        <Routes>
          <Route path='/signinOauth' element={<Signup />}/>
          <Route path='/' element={<Home />}/>
          <Route path="/auth/callback" element={<AuthCallback />} />
          <Route path="/createCampaign" element={<CreateCampaign />} />
        </Routes>
    
    </>
  )
}

export default App
