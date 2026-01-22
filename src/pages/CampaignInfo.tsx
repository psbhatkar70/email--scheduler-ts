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
    <div
      style={{
        maxWidth: "1000px",
        margin: "0 auto",
        padding: "32px",
        fontFamily: "Inter, Arial, sans-serif",
        color: "#111827",
        boxSizing: "border-box",
      }}
    >
      {/* Campaign Header */}
      <div
        style={{
          marginBottom: "28px",
          paddingBottom: "16px",
          borderBottom: "1px solid #e5e7eb",
        }}
      >
        <h1
          style={{
            fontSize: "26px",
            fontWeight: 600,
            marginBottom: "10px",
          }}
        >
          {itemData[0]}
        </h1>

        <p
          style={{
            fontSize: "14px",
            color: "#6b7280",
            margin: 0,
          }}
        >
          Scheduled at: <strong style={{ color: "#111827" }}>{date}</strong>
        </p>
      </div>

      {/* Campaign Content */}
      <div
        style={{
          backgroundColor: "#f9fafb",
          border: "1px solid #e5e7eb",
          borderRadius: "8px",
          padding: "20px",
          marginBottom: "32px",
        }}
      >
        <p
          style={{
            fontSize: "14px",
            marginBottom: "12px",
          }}
        >
          <strong>Subject:</strong> {subject}
        </p>

        <p
          style={{
            fontSize: "14px",
            lineHeight: "1.6",
            whiteSpace: "pre-wrap",
          }}
        >
          <strong>Body:</strong>
          <br />
          {body}
        </p>
      </div>

      {/* Email Status List */}
      <div>
        <h3
          style={{
            fontSize: "18px",
            fontWeight: 600,
            marginBottom: "16px",
          }}
        >
          Recipients
        </h3>

        <div
          style={{
            border: "1px solid #e5e7eb",
            borderRadius: "8px",
            overflow: "hidden",
          }}
        >
          {emails.map((email) => (
            <div
              key={email.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "12px 16px",
                borderBottom: "1px solid #e5e7eb",
                backgroundColor: "#ffffff",
              }}
            >
              {/* Email Address */}
              <div
                style={{
                  fontSize: "14px",
                  color: "#111827",
                }}
              >
                {email.email}
              </div>

              {/* Status */}
              <div
                style={{
                  fontSize: "13px",
                  fontWeight: 500,
                  color:
                    email.status === "SENT"
                      ? "#065f46"
                      : email.status === "FAILED"
                      ? "#991b1b"
                      : "#374151",
                }}
              >
                {email.status}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </>
);

}

export default CampaignInfo