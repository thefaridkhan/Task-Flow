import { httpAxios } from "../helper/httpHelper";

export async function signUp(data){
   const result=await  httpAxios.post("/api/user",data).then(Response=>(Response.data ))
   return result;
}

export async function login(loginData){
   const result= await httpAxios
      .post("/api/login",loginData)
      .then((response)=>response.data)
   return result;
}


