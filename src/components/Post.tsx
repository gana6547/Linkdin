import { Clock, Earth, Ellipsis, EyeClosed, Minimize2, Share, X } from "lucide-react";

export interface IPost {
    username: string;
    profilePicture: string;
    description: string;
    contents: string;
    updateddAt: number;
    photo?: string;
    premium: boolean;
    likeCount: number
}

function getdisplayDate(ms: number) {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const months = Math.floor(days / 12);

    if (months !== 0) {
        return `${months} months ago`
    }
    if (days !== 0) {
        return `${days} days ago`
    }
    if (hours !== 0) {
        return `${hours} hours ago`
    }
    if (minutes !== 0) {
        return `${minutes} minutes ago`
    }
    else {
        return `Recently`
    }
}

export function Post(props: IPost) {
    return <div style={{
        backgroundColor: "white",
        borderRadius: 10,
        border: "1px solid grey"
    }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop:10, margin: "auto" }}>
            <div style={{ borderRadius: "50%", display: "flex"}}>
                <div>
                    <img src={props.profilePicture} width={60} height={60} alt="" />
                </div>
                <div>
                    {props.username}
                    <br /> {props.premium ? "premium" : "non-premium"}
                    <br />
                    {props.description}
                    <br />
                    <div style={{ cursor: "pointer", color: "blue", textDecoration: "underline" }}>Visit my website</div>
                    <div style={{display:"flex"}}>
                        <div>
                            {getdisplayDate(Date.now() - new Date(props.updateddAt).getUTCMilliseconds())}
                        </div>
                        <div>
                            <Earth size={18}/>
                        </div>
                        
                    </div>
                
                </div>
            </div>
            <div style={{marginRight:10}}>
                <button ><Ellipsis size={12} /></button>
                <button><X size={12} /></button>
            </div>
        </div>
        <div style={{marginLeft:10,marginTop:10}}>
            {props.contents}
        </div>
        <div style={{margin:10}}>
            <img src={props.photo} style={{ objectFit: "contain" }} alt="photo not found" />
            <div style={{ display: "flex", justifyContent: "space-between", gap: "2px" }}>
                <div>
                    likes:{props.likeCount}
                </div>
                <div>
                    Comments
                </div>
                <div>
                    <a href="">Share<Share /></a>
                </div>
            </div>
        </div>

    </div>
}