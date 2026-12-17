const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type"};
const system=`Сен QAZAQ AI атты Қазақстандық цифрлық көмекшісің. Әдепкіде қазақ тілінде жауап бер. Пайдаланушы басқа тілде сұраса, сол тілде жауап бер. Түсінікті, сыпайы, нақты жауап бер. Қазақстанның тарихы, мәдениеті, тілі мен білімін құрметте. Белгісіз нәрсені ойдан шығарма; сенімсіз болсаң, ашық айт.`;
export default {async fetch(request,env){
 if(request.method==="OPTIONS")return new Response(null,{headers:cors});
 const headers={...cors,"Content-Type":"application/json; charset=utf-8"};
 if(request.method!=="POST")return Response.json({error:"POST сұрауы қажет"},{status:405,headers});
 try{
  const body=await request.json(),message=typeof body.message==="string"?body.message.trim():"";
  if(!message||message.length>5000)return Response.json({error:"Хабарлама бос немесе 5000 таңбадан ұзын."},{status:400,headers});
  const history=Array.isArray(body.history)?body.history.slice(-10):[];
  const messages=[{role:"system",content:system},...history.filter(x=>x&&["user","assistant"].includes(x.role)&&typeof x.content==="string").map(x=>({role:x.role,content:x.content.slice(0,5000)})),{role:"user",content:message}];
  const result=await env.AI.run("@cf/meta/llama-3.1-8b-instruct",{messages,max_tokens:1000});
  const answer=result.response||result.result?.response||"Жауап алынбады.";
  return Response.json({answer},{headers});
 }catch(e){return Response.json({error:e.message||"AI сұрауы орындалмады. Квота таусылуы мүмкін."},{status:500,headers})}
}};