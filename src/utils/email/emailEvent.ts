import { EventEmitter } from "stream";
import { sendEmail } from "./sendEmail";

type UserEventTypes=
"send-email-activation-code"|
"send-reset-password-email"

export class UserEvents{
    constructor(private readonly emitter:EventEmitter)
    {}

    subscribe=(event:UserEventTypes,
        cb:(payload:any)=>void){
            this.emitter.on(event,cb)
        }

    publish=(event:UserEventTypes,
        payload:any)=>{
        this.emitter.emit(event,payload)
    }
}

const emitter=new EventEmitter()
const emailEmitter= new UserEvents(emitter)

emailEmitter.subscribe('send-email-activation-code',
    asyc({to,subject,html}:{
        to:string,subject:string,html:string
    })=>{
        await sendEmail({to,subject,html})
    }
)