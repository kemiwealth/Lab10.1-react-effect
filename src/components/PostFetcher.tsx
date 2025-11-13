

import { useEffect, useState } from "react";

interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}


function PostFetcher() {
    const[post, setPost] = useState<Post | null>(null);
    const[loading, setLoading] = useState(false);
    const[error, setError] = useState("")
    const[postId, setPostId] = useState(1)

    useEffect(() => {
        console.log(`fetching data...`)
        fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
        .then((response) => {
            if (!response.ok) {
                throw new Error("Error fetching post");
            }
            return response.json();
        })
        .then(data => setPost(data));
        setLoading(false);
        setError("")

    }, [])
    return (
        <div>
            <h1>Post Fecter</h1>
            {loading && <h1>loading...</h1>}

            {error && <h1>{error}</h1>}

            <h3>{post && post.title}</h3>
            <p>{post && post.body}</p>

            <div>
                
                <button onClick={()=> setPostId(postId - 1)} disabled={postId === 1}>Previous</button>
                <button onClick={()=> setPostId(postId + 1)}>Next</button>
            </div>
        </div>
    )
}

export default PostFetcher;