import type { ReactNode } from "react"

export const DropDownElement =({icon,title,selected}:{
    icon:React.ReactNode,
    title:string
    selected:boolean
})=>{
    return <div className="TopBarElement" style={{display:"flex",justifyContent:"center",alignItems:"center",flexDirection:"column", margin:"0 20px", color : selected ?"black" :"grey", cursor:"pointer", borderBottom: selected?"2px solid black":"" }}>
                {icon}
                <span>
                    {title}
                </span>
                <select>
                    <option value={"profile"}>Profile</option>
                    <option value={"profile"}>Profile</option>
                    <option value={"profile"}>Profile</option>
                </select>
           </div>
}