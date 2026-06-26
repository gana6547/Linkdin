import { Clock, Earth, Ellipsis, EyeClosed, Minimize2, Share, X } from "lucide-react";



export function Skeleton() {
    return <div style={{
        backgroundColor: "white",
        borderRadius: 10,
        border: "1px solid grey"
    }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop:10, margin: "auto" }}>
            <div style={{ borderRadius: "50%", display: "flex"}}>
                <div >
                    <div style={{width:60, borderRadius:"50%", backgroundColor:"grey"}}></div>
                </div>
                <div style={{width:60, height:60, backgroundColor:"grey"}}>
                    
                    <br />
                    <div style={{ cursor: "pointer", color: "blue", textDecoration: "underline" }}>
                        <div style={{width:60, height:60, backgroundColor:"grey"}}>

                        </div>
                    </div>
                    <div style={{display:"flex"}}>
                        <div style={{width:60, height:60, backgroundColor:"grey"}}>
                            
                        </div>
                        <div style={{width:60, height:60, backgroundColor:"grey"}}>
                            
                        </div>
                        
                    </div>
                
                </div>
            </div>
            <div style={{marginRight:10}}>
              <div style={{width:60, height:60, backgroundColor:"grey"}}></div>
            </div>
        </div>
        <div style={{marginLeft:10,marginTop:10}}>
            <div style={{width:60, height:60, backgroundColor:"grey"}}></div>
        </div>
        <div style={{margin:10}}>
            <div style={{width:60, height:60, backgroundColor:"grey"}}></div>
            <div style={{ display: "flex", justifyContent: "space-between", gap: "2px" }}>
                <div style={{width:60, height:60, backgroundColor:"grey"}}>
                   
                </div>
                <div style={{width:60, height:60, backgroundColor:"grey"}}>
                    
                </div>
                <div style={{width:60, height:60, backgroundColor:"grey"}}>
                    
                </div>
            </div>
        </div>

    </div>
}