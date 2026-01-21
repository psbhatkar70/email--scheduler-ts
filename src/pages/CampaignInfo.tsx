import React, { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router'
import api from '../axios/api';


type emailList={
    id: string;
    email: string;
    status: string;
}
function CampaignInfo() {
    const location = useLocation();
    const itemData = location.state?.itemdata;
    const date=itemData[1].toLocaleString();
    const subject = itemData[2];
    const body = itemData[3];
    console.log(itemData);
    const {campaign_id }=useParams();
    const [emails,setEmails]=useState<emailList[]>([]);
    const [loading,setLoading]=useState(true);
    

    useEffect(()=>{
        const  fetchcall = async()=>{

            try {
                const res=await api.post('/campaign/jobs/campaign',{ campaign_id });
                const data= res.data.data;
                console.log(data);
                const transformed: emailList[] = data.map((el : any)=>({
                    id: el.id,
                    email: el.recipient_email,
                    status: el.status
                }))
                setEmails(transformed);
                console.log(emails);
                setLoading(false);
            } catch (error) {
                console.log(error);
            }
        }
       if (campaign_id) {
            fetchcall();
        }
    },[campaign_id])
    if(loading) {
    return(
      <>
      loading...
      </>
    )
  }
  return (
  <>
  <h1>{itemData[0]}</h1>
  <p><strong>Subject : </strong>{subject}</p>
  <p><strong>Body : </strong>{body}</p>
 
  <h3>Scheduled at : {date}</h3>

    <div>
        {emails.map((email)=>(
            <div key={email.id}>
                <div>
                    <h5>{email.email}</h5>
                    <h6>{email.status}</h6>
                </div>
            </div>
        ))}
    </div>
  </>
  )
}

export default CampaignInfo