

export const SearchBox=({placeholder,onClick,icon}:{
    placeholder:string,
    onClick?:()=>void,
    icon:React.ReactNode
})=>{
    return <div style={{display:"flex",justifyContent:"center",alignContent:"center", alignItems:"center", border: "2px solid #ccc",
    borderRadius: "8px"}}>
                {icon}
                <input  style={{padding:6, margin:"8px",border:"none",outline:"none" , color:"white"}}
                placeholder={placeholder}
                onClick={onClick}
                />
            </div>
}