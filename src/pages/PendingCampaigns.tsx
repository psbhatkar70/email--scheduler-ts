import React, { useEffect, useState } from 'react'
import api from '../axios/api'
import { Link, useNavigate } from 'react-router';


type campaign={
  id:string;
  title:string;
  scheduled_at:Date;
  body: string;
  subject: string;
}
function PendingCampaigns() {
  const [data,setData]=useState<campaign[]>([]);
  const [loading,setLoading]=useState(true);


  useEffect(()=>{

    const getall = async ()=>{
      try {
        const response = await api.get('/campaign/allcampaigns');
        const data =response.data.data;
        const transformed : campaign[] =data.map( (e:any)=> ({
          id:e.id,
          title: e.title,
          scheduled_at:e.scheduled_at,
          subject: e.subject,
          body: e.body
        }));

        setData(transformed);
        setLoading(false);
      } catch (error) {
        console.log(error);
      }
    }

    getall();
  },[])

  if(loading) {
    return(
      <>
      loading...
      </>
    )
  }
   return (
    <>
    <div>
      {data?.map((campaign)=>(
        <Link
        key={campaign.id}
        to={`/campaign/${campaign.id}`}
        state={{itemdata:[campaign.title,campaign.scheduled_at, campaign.subject, campaign.body]}}
        >
          <div>
            <p>{campaign.title}</p>
          </div>
          <div>
            <p>{campaign.scheduled_at.toLocaleString()}</p>
          </div>

        </Link>
      ))}
      
    </div>
    </>
  )
}

export default PendingCampaigns