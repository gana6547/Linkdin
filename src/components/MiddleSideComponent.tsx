import { useEffect, useState } from "react";
import { Post, type IPost } from "./Post";
import axios from "axios";

export function MiddleSideComponent() {
    const [posts, setPosts] = useState<IPost[]>([]);
    const [loading,isLoading]=useState(true);

    useEffect(() => {
        axios.get("https://jsonplaceholder.typicode.com/posts")
        .then(responce => {
            const fullposts=responce.data.map(data => ({
            profilePicture:data.title,
            description:data.title,
            updateddAt:Date.now() - 30000,
            contents:data.title,
            username:data.title,
            premium:true,
            likeCount:20
            }))
        setPosts(fullposts)
        isLoading(false);
        });  

        
    }, [])

function createPost(){
    setPosts([
        {
            contents:document.getElementById("createPost").value,
            username:"Harkirat Singh"
        }
        , 
        ...posts
    ]);
}
    return <div>

        {loading && "...Loadingggg"}

        {!loading  && posts.length===0 && <div>No posts from the backend</div>}

        {!loading  && posts.length !== 0 && posts.map((post) => <Post
            profilePicture={post.profilePicture}
            description={post.description}
            updateddAt={Date.now() - 30000}
            contents={post.contents}
            photo={post.photo}
            username={post.username}
            premium={post.premium}
            likeCount={20}
        />
        )}
    </div>
}