import React, { useState, type ChangeEvent } from 'react'
import DateTimePicker from 'react-datetime-picker';
import 'react-datetime-picker/dist/DateTimePicker.css';
import 'react-calendar/dist/Calendar.css';
import 'react-clock/dist/Clock.css';
import Papa from 'papaparse';
import {  useNavigate } from 'react-router';
import { supabase } from '../supabaseclient';
import api from '../axios/api';

type ValuePiece = Date | null;
type User={
    name :string;
    email :string;
}
type Value = ValuePiece | [ValuePiece, ValuePiece];
function CreateCampaign() {
    const [title, setTitle] = useState('');
    const [body, setBody] = useState('');
    const [subject, setSubject] = useState('');
    const [date, setDate] = useState<Value>(new Date());
    const [csvfile, setCSVFile]=useState<User[]>([]);
    const navigate= useNavigate();
    const [error , setError]=useState();

        const handleChangeTitle = (e: ChangeEvent<HTMLInputElement>) => {
          setTitle(e.target.value);
        }
        const handleChangeSubject = (e: ChangeEvent<HTMLInputElement>) => {
          setSubject(e.target.value);
        }
        const handleChangeBody = (e: ChangeEvent<HTMLTextAreaElement>) => {
          setBody(e.target.value);
        }
        const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            const file = e.target.files?.[0];
            if (!file) return;

            Papa.parse<User>(file, {
              header: true,
              skipEmptyLines: true,
              complete: (results) => {
                setCSVFile(results.data);
              },
            });
        };
        
    
    async function handleSubmit(){
       try {
         const { data:logindata } = await supabase.auth.getSession();

        let scheduled_at;
        if (date instanceof Date) {
            scheduled_at = date.toISOString();
        }
        const emails=csvfile.map(item => item.email);
        const res = await api.post("/campaign/create",{title, scheduled_at , emails , body , subject });
        alert(res.data.message);
        navigate('/');
       } catch (error:any) {
        alert(error.message);
        navigate('/')
       }
    }
    const labelStyle = {
  display: "block",
  marginBottom: "6px",
  fontSize: "13px",
  fontWeight: "500",
  color: "#374151",
};

const inputStyle = {
  width: "100%",
  padding: "10px 12px",
  fontSize: "14px",
  borderRadius: "8px",
  border: "1px solid #d1d5db",
  outline: "none",
};

  return (
  <>
    <div
      style={{
        height: "100vh",
        backgroundColor: "#f4f6f9",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Inter, Segoe UI, Roboto, sans-serif",
      }}
    >
      {/* Card */}
      <div
        style={{
          width: "100%",
          maxWidth: "900px",
          backgroundColor: "#ffffff",
          borderRadius: "14px",
          boxShadow: "0 12px 40px rgba(0,0,0,0.08)",
          border: "1px solid #e5e7eb",
          padding: "32px",
        }}
      >
        {/* Title */}
        <h2
          style={{
            marginTop: 0,
            marginBottom: "24px",
            fontSize: "22px",
            fontWeight: "600",
            color: "#111827",
          }}
        >
          Create Campaign
        </h2>

        {/* Form */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
          }}
        >
          {/* Campaign Name */}
          <div style={{ maxWidth: "480px" }}>
            <label htmlFor="title-input" style={labelStyle}>
              Campaign Name
            </label>
            <input
              type="text"
              id="title-input"
              value={title}
              onChange={handleChangeTitle}
              style={inputStyle}
            />
          </div>

          {/* Subject */}
          <div style={{ maxWidth: "640px" }}>
            <label htmlFor="subject-input" style={labelStyle}>
              Email Subject
            </label>
            <input
              type="text"
              id="subject-input"
              value={subject}
              onChange={handleChangeSubject}
              style={inputStyle}
            />
          </div>

          {/* Body (INPUT, visually large) */}
          <div>
            <label htmlFor="body-input">Enter your email body: </label>
      <textarea
        id="body-input"
        value={body}
        onChange={handleChangeBody}
        style={{
          width: "100%",
          height: "200px",
          padding: "10px",
          fontSize: "16px",
          resize: "vertical",
          boxSizing: "border-box",
        }}
      />
          </div>

          {/* Date Picker */}
          <div>
            <label style={labelStyle}>Schedule</label>
            <div
              style={{
                display: "inline-block",
                border: "1px solid #d1d5db",
                borderRadius: "8px",
                padding: "6px 10px",
                backgroundColor: "#ffffff",
              }}
            >
              <DateTimePicker onChange={setDate} value={date} />
            </div>
          </div>

          {/* File Upload */}
          <div>
            <label style={labelStyle}>Recipients File</label>
            <input
              type="file"
              onChange={handleFileChange}
              style={{ fontSize: "14px" }}
            />
          </div>

          {/* Submit */}
          <div style={{ marginTop: "16px" }}>
            <button
              onClick={handleSubmit}
              style={{
                padding: "12px 26px",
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
              Submit Campaign
            </button>
          </div>
        </div>
      </div>
    </div>
  </>
)

}

export default CreateCampaign