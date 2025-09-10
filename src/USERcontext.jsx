import {createContext,useState} from 'react';
import { generateResponse } from './Gemini';

export let user={
    data:null,
    mime_type:null,
    imgUrl:null
   
}
export let prevUser={
    data:null,
    mime_type:null,
    prompt:null,
    imgUrl:null
}

export const dataContext=createContext();
function USERcontext({children}){
    let [startres,setstartres]=useState(false);
    let[popup,setpopup]=useState(false);
    let [input,setInput]=useState("");
   // let[prevInput,setPrevInput]=useState("");
    let[feature,setfeature]=useState("chat");
    let[showresult,setshowresult]=useState("");
    let[prevfeature,setprevfeature]=useState("chat");
    let[genImgUrl,setGenImgUrl]=useState("");
    const [uploadedImg, setUploadedImg] = useState(null);
    let [prevprompt,setprevprompt]=useState([]);


     async function handlesubmit(eOrPrompt){
         let prompt;

    if (typeof eOrPrompt === "string") {
      prompt = eOrPrompt; // From Sidebar
    } else {
      eOrPrompt.preventDefault();
      prompt = input; // From input form
    }
         // prevent page reload on submit.React passes an event to your function automatically.It carries all the details about what happened when the event was triggered.
        setstartres(true);
        setshowresult("");
        setprevfeature(feature);
        setfeature("chat");
        prevUser.data=user.data;
    prevUser.mime_type=user.mime_type;
    prevUser.imgUrl=user.imgUrl;
    prevUser.prompt=prompt;
    setprevprompt(prev=>[...prev,prevUser.prompt]);
    
    user.data=null
    user.mime_type=null
    user.imgUrl=null
    setInput("")
    
    
    
    let result=await generateResponse()  //from gemini.jsx
    setshowresult(result);
    }
    

    let value={
        startres,setstartres,
        popup,setpopup,
        input,setInput,
        feature,setfeature,
        prevfeature,setprevfeature,
        showresult,setshowresult,
        genImgUrl,setGenImgUrl,
        uploadedImg, setUploadedImg,
        prevprompt,setprevprompt,handlesubmit,
    }
    return(
        <div>
            <dataContext.Provider value={value}>
        {children}
        </dataContext.Provider>
        </div>
    )
}
export default USERcontext;