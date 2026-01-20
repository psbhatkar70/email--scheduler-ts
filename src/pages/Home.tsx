import React, { useEffect } from 'react'
import { supabase } from '../supabaseclient';
import { useNavigate } from 'react-router';

function Home() {
    const navigate = useNavigate();
    function navigateTo(){
        navigate('/createCampaign');
    }
    // useEffect(()=>{
    //     const abortController = new AbortController();
    //     const signal = abortController.signal;
    //     const getToken = async ()=>{
        
    //     try {
        
    //     const { data:logindata } = await supabase.auth.getSession();

    //     const accessToken = logindata.session?.access_token;
    //     console.log(accessToken);
    //     console.log(logindata);
    //     const userId=logindata.session?.user.id
    //     console.log(userId);

    //     const reqbody={
    //             user_id: userId, 
    //             title: "My Campaign second",
    //             scheduled_at: "2026-01-20T15:22:00Z",
    //             emails: ["giya@test.com", "biyu@test.com", "ayu@test.com", "pravin@test.com"]
    //     }
    //     const response = await fetch("http://127.0.0.1:3000/campaign/create",{
    //         method :"POST",
    //         headers:{
    //             'Content-type': 'application/json'
    //         },
    //         body: JSON.stringify(reqbody)

    //     })
    //     if (!response.ok) {
    //         throw new Error(`HTTP error! status: ${response.status}`);
    //         }
    //     const reply = await response.json();
    //     console.log(reply);
    //     } catch (error) {
    //         console.error('Error creating user:', error)
    //     }
    //     }

        

    //     getToken();
    //     return () => {
    //     abortController.abort();
    //     };
    // },[])
  return (
    <>
    <div>Home</div>
    <button
    onClick={navigateTo}
    >NAvigate to create campaign</button>
    </>
  )
}

export default Home