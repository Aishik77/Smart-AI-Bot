import {useContext} from "react";
import {dataContext,prevUser }from "../USERcontext";


function Chat(){

    let{input,setInput,showresult,setshowresult,feature,setfeature,prevfeature,setprevfeature,genImgUrl,setGenImgUrl}=useContext(dataContext); //so here if you change the input it will also change the input from screen
    return(
        <div className="chat-page">
            <div className="user">
 {prevfeature==="upImg"?<><img src={prevUser.imgUrl} alt="" />
        <span>{prevUser.prompt}</span></>:<span>{prevUser.prompt}</span>}

      </div>
      <div className="ai">

       {prevfeature==="genImg"
       ?
       <>
       {!genImgUrl?<span>Generating Image...</span>:<img src={genImgUrl} alt="" />}
       </>
       :
       !showresult
       ?
       <span>Loading...</span>
       :
       <span>{showresult}</span>}
      </div>
    </div>
  )
}
   
export default Chat;