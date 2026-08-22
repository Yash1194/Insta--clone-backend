import { useContext } from "react";
import { PostContext } from "../context/post.context";
import { createPost, getFeedPosts, likePost, unlikePost } from "../services/post.api";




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
            if (!feed) {
                setLoading(true);
            }
            const data = await getFeedPosts();
            setFeed(data.post.reverse());
        } catch (error) {
            console.error("GET FEED ERROR:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreatePost = async(imageFile,caption) =>{
        try {
            setLoading(true);
            const data = await createPost(imageFile,caption);
            setFeed(prevFeed => prevFeed ? [data.post, ...prevFeed] : [data.post]);
        } catch (error) {
            console.error("CREATE POST ERROR:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleLike = async (postId) => {
        try {
            const data = await likePost(postId);

            setFeed(prev =>
                prev ? prev.map(post => {
                    if (post._id === postId) {
                        const newCount = (data && typeof data.likeCount === 'number')
                            ? data.likeCount
                            : (post.likeCount || 0) + 1;
                        return { ...post, isLiked: true, likeCount: newCount };
                    }
                    return post;
                }) : prev
            );
        } catch (error) {
            console.error("LIKE ERROR:", error);
        }
    };

    const handleUnlike = async (postId) => {
        try {
            const data = await unlikePost(postId);

            setFeed(prev =>
                prev ? prev.map(post => {
                    if (post._id === postId) {
                        const newCount = (data && typeof data.likeCount === 'number')
                            ? data.likeCount
                            : Math.max(0, (post.likeCount || 0) - 1);
                        return { ...post, isLiked: false, likeCount: newCount };
                    }
                    return post;
                }) : prev
            );
        } catch (error) {
            console.error("UNLIKE ERROR:", error);
        }
    };
    return {
        loading,
        setLoading,
        post,
        setPosts,
        feed,
        setFeed,
        handleGetFeed,
        handleCreatePost,
        handleLike,
        handleUnlike
    };
};