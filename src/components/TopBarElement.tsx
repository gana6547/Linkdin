import type { ReactNode } from "react"
import {Link, useNavigate} from "react-router-dom"

export const TopBarElement= ({title,icon,href,notifcationCount=5,selected}:{
    title:string,
    notifcationCount:number
    icon:React.ReactNode,
    href:string,
    selected:boolean
})=>{
    const navigate=useNavigate();
    return <>
        <div className="TopBarElement" style={{margin:"0 20px", minWidth:"75px",color : selected ? "black" : "gray",cursor:"pointer"}}
        onClick={()=>{
            navigate("/")
        }}
        >
           
            <div style={{display:"flex",justifyContent:"center",flexDirection:"column",alignItems:"center",alignContent:"center"}}>
                  <div>
                    <span style={{position:"relative", right:-38, top:-8, borderRadius:"70%", backgroundColor:"red", width:20}}>
                            {notifcationCount}
                    </span>
                          {icon}
                    <span style={{display:"flex",justifyContent:"center"}}>
                    {title}
                    </span>
                  </div>
            </div>
         </div>
    </>
}

