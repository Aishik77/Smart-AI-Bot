import { prevUser } from "./USERcontext";
const Api_url="https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=AIzaSyDR6MI2a2o8ZCKQYEKXrrsQVEAZc8KzvLo"


export async function generateResponse(){

       let RequestOption={
       method:"POST",  //used to give res=quest and get response
       Headers:{'Content-Type' : 'application/json'},
       body:JSON.stringify({
        "contents": [{
    "parts":[
      {"text": prevUser.prompt},
      prevUser.data?[{
        "inline_data": {
          "mime_type":prevUser.mime_type,
          "data": prevUser.data
        }
      }]:[]
      
    ]
  }]
       })
    }

    try {
        let response=await fetch(Api_url,RequestOption)
           let data=await response.json();//CONVERT TO JAVASCRIPT OBJECT
           let apiResponse=data.candidates[0].content.parts[0].text.replace(/\*\*(.*?)\*\*/g,"$1").trim() ; //to get the response follow this path in console and text will be there
         //replace if this sign came means remove them
           //trim -removes extra spaces or newlines at the start or end of the string.
           
           
            return apiResponse;
        }
        catch{

        }
    }
