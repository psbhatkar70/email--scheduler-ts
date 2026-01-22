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
    <div
      style={{
        maxWidth: "900px",
        margin: "0 auto",
        padding: "24px",
        boxSizing: "border-box",
      }}
    >
      {data?.map((campaign) => (
        <Link
          key={campaign.id}
          to={`/campaign/${campaign.id}`}
          state={{
            itemdata: [
              campaign.title,
              campaign.scheduled_at,
              campaign.subject,
              campaign.body,
            ],
          }}
          style={{
            textDecoration: "none",
            color: "inherit",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "14px 18px",
              marginBottom: "10px",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
              backgroundColor: "#ffffff",
              transition: "background-color 0.2s ease",
            }}
          >
            {/* Left: Campaign title */}
            <div
              style={{
                fontSize: "15px",
                fontWeight: 500,
                color: "#111827",
                maxWidth: "65%",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {campaign.title}
            </div>

            {/* Right: Scheduled date */}
            <div
              style={{
                fontSize: "13px",
                color: "#6b7280",
                whiteSpace: "nowrap",
              }}
            >
              {campaign.scheduled_at.toLocaleString()}
            </div>
          </div>
        </Link>
      ))}
    </div>
  </>
);

}

export default PendingCampaigns