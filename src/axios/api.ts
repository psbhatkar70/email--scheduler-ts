import axios from "axios";
import { supabase } from "../supabaseclient";


const api=axios.create({
  baseURL: "http://127.0.0.1:3000",
});

api.interceptors.request.use(async function(config){
    const { data:logindata } = await supabase.auth.getSession();

    const token = logindata.session?.access_token;

    if(token){
        config.headers['Authorization']='Bearer '+token;
    }
    return config;
    
},
function(error){
    if (error.response && error.response.status === 401) {
      console.log("Token expired or invalid. Logging out...");
     
      
      window.location.href = '/signinOauth'; 
    }
    return Promise.reject(error);
});

export default api;