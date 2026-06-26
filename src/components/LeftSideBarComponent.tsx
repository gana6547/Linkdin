import { Flag, Group, Save } from "lucide-react";
import { SearchBox } from "./Searchbox";
import { ProfileCard } from "./ProfileCard";
import { Analytics } from "./Analytics";

export function LeftSideBarComponent (){
    return <div style={{border:"2px solid black",display:"flex", flexDirection:"column", height:"100vh"}}>
                <ProfileCard 
                    bannerImage="data:image/jpeg;base64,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"
                    profileImage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyh9ZR7j2Oi5JHGSIe2mt2cgeVlwQb4mXg3kXIaPgEJQ&s=10"
                    name="Ganesh Bobade"
                    description="wcbwekrw  dwkejcwekce"
                    location="pune maharashtra India"
                />
                <div style={{flex:1}}>
                2
                </div>
                <div style={{flex:1}}>
                3
                </div>
                <div style={{flex:2, fontWeight:"bold", fontSize:"17px"}}>
                   <Analytics
                    icon={<Flag/>}
                    text="Saved Items"
                />
                <Analytics
                    icon={<Group/>}
                    text="Groups"
                />
                </div>
    </div>
}