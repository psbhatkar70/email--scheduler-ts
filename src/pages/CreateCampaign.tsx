import React, { useState, type ChangeEvent } from 'react'
import DateTimePicker from 'react-datetime-picker';
import 'react-datetime-picker/dist/DateTimePicker.css';
import 'react-calendar/dist/Calendar.css';
import 'react-clock/dist/Clock.css';
import Papa from 'papaparse';
import { data } from 'react-router';
import { it } from 'node:test';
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
    const [filename,setFilename]=useState("");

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
        const { data:logindata } = await supabase.auth.getSession();

        const user_id = logindata.session?.user.id;
        console.log(user_id);
        let scheduled_at;
        if (date instanceof Date) {
            scheduled_at = date.toISOString();
        }
        const emails=csvfile.map(item => item.email);
        const res = await api.post("/campaign/create",{user_id ,title, scheduled_at , emails , body , subject });
        alert(res.data.message);
    }
  return (
    <>
    <div>Create Campaign</div>

    <div>
      <label htmlFor="title-input">Enter your name: </label>
      <input
        type="text"
        id="title-input"
        value={title} // 3: Bind the value
        onChange={handleChangeTitle} // 4 & 5: Attach the handler
      />
       <label htmlFor="subject-input">Enter your email subject: </label>
      <input
        type="text"
        id="subject-input"
        value={subject} // 3: Bind the value
        onChange={handleChangeSubject} // 4 & 5: Attach the handler
      />
      <label htmlFor="body-input">Enter your email body: </label>
      <input
        type="text"
        id="body-input"
        value={body} // 3: Bind the value
        onChange={handleChangeBody} // 4 & 5: Attach the handler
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