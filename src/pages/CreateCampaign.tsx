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
        const handleChangeBody = (e: ChangeEvent<HTMLInputElement>) => {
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
  return (
    <>
    <div>Create Campaign</div>

    <div>
      <label htmlFor="title-input">Enter your name: </label>
      <input
        type="text"
        id="title-input"
        value={title} 
        onChange={handleChangeTitle} 
      />
       <label htmlFor="subject-input">Enter your email subject: </label>
      <input
        type="text"
        id="subject-input"
        value={subject} 
        onChange={handleChangeSubject}
      />
      <label htmlFor="body-input">Enter your email body: </label>
      <input
        type="text"
        id="body-input"
        value={body}
        onChange={handleChangeBody} 
      />
     
      <div>
      <DateTimePicker onChange={setDate} value={date} />
      </div>
      <input type="file" onChange={handleFileChange}/>



      <button
      onClick={handleSubmit}
      >Submit</button>
    </div>
    </>
  )
}

export default CreateCampaign