import { Plus } from "lucide-react";
import { SearchBox } from "./Searchbox";

interface ProfileI{
    profileImage:string;
    bannerImage:string;
    name:string;
    description:string;
    location :string;
}

export function ProfileCard ({profileImage,bannerImage,name,description,location}:ProfileI){
    return <div style={{ display:"flex", flexDirection:"column",position:"relative", border:"2px solid black", borderRadius:"10",margin:"4px", justifyContent:"center", alignItems:"center"}}>
                    <div style={{flex:1}}>
                        <img src={bannerImage} alt="" />    
                    </div>
                    <div style={{border:"2px solid black ",position:"absolute",top:"80px", left:"20px", borderRadius:"50%", height:"120px", width:"120px", overflow:"hidden"}}>
                                    <img style={{ objectFit:"cover", width:"100%", height:"100%"}} src={profileImage} alt=""></img>
                    </div>
                    <div style={{ marginTop:"80px"}}>
                        <span>{name}</span>
                        <br />
                        <span>{description}</span>
                        <br />
                        <span>{location}</span>
                        <div style={{display:"flex", justifyContent:"center", alignItems:"center"}}>
                            <SearchBox placeholder="Search here" icon={<Plus/>}/>
                        </div>
                    </div>
                </div>
}