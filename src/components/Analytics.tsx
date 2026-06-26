import type React from "react"

interface AnalyticsI{
    icon :React.ReactNode,
    text:string
}

export function Analytics({icon,text}:AnalyticsI){
    return <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:2}}>
            {icon}
           <div style={{fontWeight:"bold",marginLeft:"auto"}}>
             {text}
           </div>
    </div>
}