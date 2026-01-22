import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { supabase } from '../supabaseclient';

function Home() {
    const navigate = useNavigate();
    const [profilePic,setProfilepic]=useState();
    const [name,setName]=useState();
    function navigateTocreate(){
        navigate('/createCampaign');
    }
    const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error("Logout failed:", error.message);
      alert("Logout failed. Please try again.");
    } else {
      // Redirect to login or home page after logout
      window.location.href = '/signinOauth'; // adjust as per your route
    }
  };
    function navigateToCampaignsPending(){
        navigate('/pendingCampaign');
    }
    function navigateToCampaignsCompleted(){
        navigate('/completedCampaign');
    }
    useEffect(()=>{
        const session=async ()=>{
        const { data:logindata } = await supabase.auth.getSession();
        const user = logindata?.session?.user;

            
            setName(user?.user_metadata?.full_name ||
  user?.user_metadata?.name);
     setProfilepic(user?.user_metadata?.avatar_url ??
    user?.user_metadata?.picture);
        }
        

        session();
    },[])
    
  return (
  <>
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f4f6f9",
        display: "flex",
        justifyContent: "center",
        padding: "40px",
        fontFamily: "Inter, Segoe UI, Roboto, sans-serif",
      }}
    >
      {/* Main Container */}
      <div
        style={{
          width: "100%",
          maxWidth: "1100px",
          backgroundColor: "#ffffff",
          borderRadius: "14px",
          boxShadow: "0 12px 40px rgba(0,0,0,0.08)",
          border: "1px solid #e5e7eb",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Top Header Bar */}
        <div
          style={{
            padding: "28px 36px",
            borderBottom: "1px solid #e5e7eb",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            backgroundColor: "#fafafa",
            borderTopLeftRadius: "14px",
            borderTopRightRadius: "14px",
          }}
        >
          <div>
            <h3
              style={{
                margin: 0,
                fontSize: "26px",
                fontWeight: "600",
                color: "#111827",
              }}
            >
              Welcome, {name}
            </h3>
            <p
              style={{
                marginTop: "6px",
                fontSize: "14px",
                color: "#6b7280",
              }}
            >
              Campaign Management Dashboard
            </p>
          </div>

          <img
            src={profilePic}
            alt="profile"
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "50%",
              objectFit: "cover",
              border: "1px solid #d1d5db",
              backgroundColor: "#ffffff",
            }}
          />
        </div>

        {/* Content Section */}
        <div
          style={{
            padding: "36px",
            display: "flex",
            flexDirection: "column",
            gap: "28px",
          }}
        >
          {/* Section Title */}
          <div>
            <h4
              style={{
                margin: 0,
                fontSize: "18px",
                fontWeight: "600",
                color: "#1f2937",
              }}
            >
              Campaign Actions
            </h4>
            <p
              style={{
                marginTop: "6px",
                fontSize: "14px",
                color: "#6b7280",
              }}
            >
              Create new campaigns or review existing ones
            </p>
          </div>

          {/* Action Cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "24px",
            }}
          >
            {/* Create Campaign */}
            <div
              style={{
                border: "1px solid #e5e7eb",
                borderRadius: "12px",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                backgroundColor: "#ffffff",
              }}
            >
              <div>
                <h5
                  style={{
                    margin: 0,
                    fontSize: "16px",
                    fontWeight: "600",
                    color: "#111827",
                  }}
                >
                  Create Campaign
                </h5>
                <p
                  style={{
                    marginTop: "8px",
                    fontSize: "14px",
                    color: "#6b7280",
                  }}
                >
                  Launch a new campaign with defined goals and timelines.
                </p>
              </div>

              <button
                onClick={navigateTocreate}
                style={{
                  marginTop: "20px",
                  padding: "12px",
                  backgroundColor: "#2563eb",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: "8px",
                  fontSize: "14px",
                  fontWeight: "500",
                  cursor: "pointer",
                  boxShadow: "0 4px 12px rgba(37,99,235,0.3)",
                }}
              >
                Create Campaign
              </button>
            </div>

            {/* Pending Campaigns */}
            <div
              style={{
                border: "1px solid #e5e7eb",
                borderRadius: "12px",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                backgroundColor: "#f9fafb",
              }}
            >
              <div>
                <h5
                  style={{
                    margin: 0,
                    fontSize: "16px",
                    fontWeight: "600",
                    color: "#111827",
                  }}
                >
                  Previous Campaigns
                </h5>
                <p
                  style={{
                    marginTop: "8px",
                    fontSize: "14px",
                    color: "#6b7280",
                  }}
                >
                  Review campaigns awaiting approval or action.
                </p>
              </div>

              <button
                onClick={navigateToCampaignsPending}
                style={{
                  marginTop: "20px",
                  padding: "12px",
                  backgroundColor: "#059669",
                  color: "#ffffff",
                  border: "1px solid #d1d5db",
                  borderRadius: "8px",
                  fontSize: "14px",
                  fontWeight: "500",
                  cursor: "pointer",
                }}
              >
                View Previous Campaigns
              </button>
            </div>

            {/* Completed Campaigns */}
            {/* <div
              style={{
                border: "1px solid #e5e7eb",
                borderRadius: "12px",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                backgroundColor: "#ffffff",
              }}
            >
              <div>
                <h5
                  style={{
                    margin: 0,
                    fontSize: "16px",
                    fontWeight: "600",
                    color: "#111827",
                  }}
                >
                  Completed Campaigns
                </h5>
                <p
                  style={{
                    marginTop: "8px",
                    fontSize: "14px",
                    color: "#6b7280",
                  }}
                >
                  Access reports and performance analytics.
                </p>
              </div>

              <button
                onClick={navigateToCampaignsCompleted}
                style={{
                  marginTop: "20px",
                  padding: "12px",
                  backgroundColor: "#059669",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: "8px",
                  fontSize: "14px",
                  fontWeight: "500",
                  cursor: "pointer",
                  boxShadow: "0 4px 12px rgba(5,150,105,0.3)",
                }}
              >
                View Completed
              </button>
            </div> */}
          </div>
          <button
      onClick={handleLogout}
      style={{
        padding: "10px 24px",
        backgroundColor: "#ef4444", // red for logout
        color: "#ffffff",
        fontWeight: 500,
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        fontSize: "14px",
        boxShadow: "0 4px 12px rgba(239,68,68,0.3)",
        transition: "background-color 0.2s ease",
      }}
      onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#dc2626")}
      onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#ef4444")}
    >
      Logout
    </button>
        </div>
      </div>
    </div>
  </>
)

}

export default Home