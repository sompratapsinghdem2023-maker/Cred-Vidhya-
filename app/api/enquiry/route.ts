import {NextRequest,NextResponse} from 'next/server';
const hits=new Map<string,number[]>();
export async function POST(req:NextRequest){
 const origin=req.headers.get('origin'); if(origin && origin!==req.nextUrl.origin)return NextResponse.json({error:'Invalid request origin.'},{status:403});
 const ip=req.headers.get('x-forwarded-for')?.split(',')[0]?.trim()||'unknown';const now=Date.now();const recent=(hits.get(ip)||[]).filter(t=>now-t<600000);if(recent.length>=5)return NextResponse.json({error:'Too many attempts. Please try again later.'},{status:429});hits.set(ip,[...recent,now]);
 let body:Record<string,unknown>;try{body=await req.json()}catch{return NextResponse.json({error:'Invalid request.'},{status:400})}
 const field=(key:string)=>typeof body[key]==='string'?(body[key] as string).trim():'';const name=field('name'),company=field('company'),role=field('role'),email=field('email'),phone=field('phone'),message=field('message');
 if(field('website'))return NextResponse.json({error:'Unable to submit.'},{status:400});
 if(!name||name.length>100||!company||company.length>150||!['Employer','Lending Partner','Education Partner','Other'].includes(role)||(!email&&!phone)||(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))||(phone&&!/^[+\d\s()-]{7,20}$/.test(phone))||message.length>2000||body.privacy!==true)return NextResponse.json({error:'Please check the form and provide a valid email or phone number.'},{status:400});
 const {RESEND_API_KEY,LEAD_RECIPIENT_EMAIL,LEAD_FROM_EMAIL}=process.env;if(!RESEND_API_KEY||!LEAD_RECIPIENT_EMAIL||!LEAD_FROM_EMAIL)return NextResponse.json({error:'Enquiries are not configured yet. Please try again later.'},{status:503});
 try{const result=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${RESEND_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({from:LEAD_FROM_EMAIL,to:[LEAD_RECIPIENT_EMAIL],subject:'Cred-Vidhya partnership enquiry',text:`Name: ${name}\nCompany: ${company}\nRole: ${role}\nEmail: ${email}\nPhone: ${phone}\nMessage: ${message}`})});if(!result.ok)throw new Error('delivery');return NextResponse.json({ok:true})}catch{return NextResponse.json({error:'We could not send your enquiry. Please try again.'},{status:502})}
}
