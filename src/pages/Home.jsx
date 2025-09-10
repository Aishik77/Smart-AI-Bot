import { RiImageAiLine } from "react-icons/ri";
import { RiImageAddLine } from "react-icons/ri";
import { MdChatBubbleOutline } from "react-icons/md";
import { FiPlus } from "react-icons/fi";
import { FaArrowUpLong } from "react-icons/fa6";
import {useContext} from "react";
import {dataContext,user,prevUser }from "../USERcontext";
import Chat from "./Chat";
import { query } from '../Hugging';



function Home(){
 let{startres,setstartres,
    popup,setpopup,
    input,setInput,
    feature,setfeature,
    showresult,setshowresult,
    prevfeature,setprevfeature,
    genImgUrl,setGenImgUrl,
    uploadedImg, setUploadedImg,
    prevprompt,setprevprompt,
    handlesubmit}=useContext(dataContext);



 async function opentab(e){
    e.preventDefault();
    setpopup(prev=>!prev);
 }

 function handleImage(e){
    
    let file=e.target.files[0];

    let reader=new FileReader()
    reader.onload=(event)=>{
    let base64=event.target.result.split(",")[1];
    user.data=base64;
    user.mime_type=file.type; //// e.g. "image/png"
    user.imgUrl=`data:${user.mime_type};base64,${user.data}`;
//// 5. Reset file input so the same file can be uploaded again
     setUploadedImg(user.imgUrl);//show in popup.Since user is not a state variable, updating it (user.data = base64; user.imgUrl = ...) does not trigger a re-render.React only re-renders when a state or context state changes. That’s why it waits until you type something in the input (because setInput triggers re-render).
   setfeature("upImg"); //  // set after upload
     e.target.value = null;
    
    }
    reader.readAsDataURL(file) //Actually read the file as a Data URL

 }



async function handleGenerateImg() {
setstartres(true);
 setprevfeature(feature);
  setGenImgUrl("");
   prevUser.prompt=input ;
    let result =await query ().then((e)=>{ //if event came in query successfully then let url=URL.createObjectURL(e) //create url of the blob object setGenImgUrl(url) }) setInput("") setfeature("chat")
    let url=URL.createObjectURL(e) //create url of the blob object setGenImgUrl(url) }) setInput("") setfeature("chat") }
setGenImgUrl(url) });
 setInput("") ;
 setfeature("chat");
}



 

    return(


        
        <div className="home">
            
            <nav>
               <div className="logo" onClick={()=>{
                setstartres(false);
                setfeature("chat");
               }}>
                Aishik-Smart AI Bot
                </div> 
            </nav>
             {/*Used for upload image.input type file only accept image.hide it */}
                <input type="file" accept='image/*' hidden  id="inputImg"  onChange={handleImage}/>

             {!startres? (<div className="hero">
              <div class="des">Meet your new smart companion –
                 an AI bot that learns, adapts, and makes life simpler, smarter, and faster.</div>
                <span className="description">
                    What can i help with...
                </span>

                
            

                <div className="cate">
                <div className="upImg" onClick={()=>{
                    document.querySelector("#inputImg").click(); //find the input file and whenever click on upload image click on input file
                }}>
                    <RiImageAddLine/>
                    <span>Upload Image</span>

                </div>
                <div className="genImg" onClick={()=>setfeature("genImg")}>
                  <RiImageAiLine/>
                  <span>Generate Image</span>
                </div>
                <div className="chat" onClick={()=>setfeature("chat")}>
                    <MdChatBubbleOutline/>
                    <span>let's Chat</span>

                </div>
            </div>

             {feature === "upImg" && uploadedImg && (
      <div className="img-preview">
        <img
          src={uploadedImg}
          alt="Uploaded"
          id="im"
        />
        </div>)}

            </div>): (<Chat/>)}
            





           <form className="input-box" onSubmit={(e)=>{
          e.preventDefault();
        if(input){
            if(feature=="genImg"){
                handleGenerateImg()
            }
            else{
                handlesubmit(e)
            }
           }
        }
        }>


{/*making image to show when click on upload image above popup */}
            

          {popup?  <div className="pop-up">
                <div className="select-up" onClick={()=>{
                    setpopup(false);
                  document.querySelector("#inputImg").click(); //find the input file and whenever click on upload image click on input file
                }}>
                  <RiImageAddLine/>
                    <span>Upload Image</span>
                </div>
                <div className="select-gen" onClick={()=>{
                    setpopup(false);
                    setfeature("genImg")}} >
                    <RiImageAiLine/>
                  <span>Generate Image</span>
                </div>
            </div>:null}

            
             <div id="add" onClick={opentab}>  {/*or you can change the button to div sothat automatic submit doesnt occur.because button under form take submit when click enter */}
              {feature ==="genImg"?  <RiImageAiLine  id="genImg"/>: <FiPlus /> }   
                   
             </div>
             
             <input type="text" placeholder="ask something..."  onChange={(e)=>setInput(e.target.value)} value={input} onKeyDown={(e)=>{
                if(e.key=="ENTER"){
                 e.preventDefault();
                }
             }}
            
             />
            {input ?<button id="submit" type="submit">{/* By default, a <button> inside a <form> is treated as type="submit".Added type="submit" → so that clicking the arrow button will trigger your <form onSubmit={...}>.*/}

                <FaArrowUpLong /> {/*if input has one character button will came otherwise not came */}
             </button>:null}
             

           </form>
        </div>
    )
}

export default Home;