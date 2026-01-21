import { useNavigate } from 'react-router';

function Home() {
    const navigate = useNavigate();
    function navigateTocreate(){
        navigate('/createCampaign');
    }
    function navigateToCampaignsPending(){
        navigate('/pendingCampaign');
    }
    function navigateToCampaignsCompleted(){
        navigate('/completedCampaign');
    }
    
  return (
    <>
    <div>Home</div>
    <button
    onClick={navigateTocreate}
    >NAvigate to create campaign</button>
    <button
    onClick={navigateToCampaignsPending}
    >NAvigate to see your pending campaigns</button>
    <button
    onClick={navigateToCampaignsCompleted}
    >NAvigate to see your completed campaigns</button>
    
    </>
    
  )
}

export default Home