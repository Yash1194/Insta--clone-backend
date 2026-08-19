import { useContext } from "react";
import { PostContext } from "../context/post.context";
import { getFeedPosts } from "../services/post.api";

export const usePost = () => {
    const context = useContext(PostContext);

    const {
        loading,
        setLoading,
        post,
        setPosts,
        feed,
        setFeed
    } = context;

    const handleGetFeed = async () => {
        try {
            setLoading(true);

            console.log("GETTING FEED...");

            const data = await getFeedPosts();

            console.log("FEED DATA:", data);
            console.log("POST ARRAY:", data.post);

            setFeed(data.post);
        } catch (error) {
            console.error("FEED ERROR:", error);
        } finally {
            setLoading(false);
        }
    };

    return {
        loading,
        setLoading,
        post,
        setPosts,
        feed,
        setFeed,
        handleGetFeed
    };
};