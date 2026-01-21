import './App.css'
import AuthCallback from './pages/AuthCallback'
import CampaignInfo from './pages/CampaignInfo'
import CreateCampaign from './pages/CreateCampaign'
import Home from './pages/Home'
import PendingCampaigns from './pages/PendingCampaigns'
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
          <Route path="/pendingCampaign" element={<PendingCampaigns />} />
          <Route path="/campaign/:campaign_id" element={<CampaignInfo />} />
        </Routes>
    
    </>
  )
}

export default App
