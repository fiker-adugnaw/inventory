import React, { useState } from 'react';
import MainLayout from '../components/layout/MainLayout';
import ForumHome from '../components/forum/ForumHome';
import PostDetail from '../components/forum/PostDetail';
import CreatePost from '../components/forum/CreatePost';
import forumService from '../services/forumService';
import { toast } from 'react-toastify';

const ForumPage = () => {
    const [view, setView] = useState('list'); // 'list', 'detail', 'create'
    const [selectedPostId, setSelectedPostId] = useState(null);
    const [loading, setLoading] = useState(false);

    const handlePostClick = (id) => {
        setSelectedPostId(id);
        setView('detail');
    };

    const handleCreatePost = async (postData) => {
        setLoading(true);
        try {
            await forumService.createPost(postData);
            toast.success('Post created successfully!');
            setView('list');
        } catch (error) {
            console.error('Error creating post:', error);
            toast.error(error.response?.data?.message || 'Failed to create post');
        } finally {
            setLoading(false);
        }
    };

    return (
        <MainLayout>
            <div className="page-header">
                <h2 className="page-title">Community <span>Forum</span></h2>
                <div style={{ display: 'flex', gap: 12 }}>
                    {view !== 'list' && (
                        <button className="btn btn-outline" onClick={() => setView('list')}>Back to List</button>
                    )}
                    {view !== 'create' && (
                        <button className="btn btn-primary" onClick={() => setView('create')} style={{ boxShadow: '0 0 15px var(--neon-cyan-glow)' }}>Create New Post</button>
                    )}
                </div>
            </div>

            <div className="forum-container">
                {view === 'list' && <ForumHome onPostClick={handlePostClick} />}
                
                {view === 'detail' && (
                    <PostDetail 
                        postId={selectedPostId} 
                        onBack={() => setView('list')} 
                    />
                )}

                {view === 'create' && (
                    <div style={{ maxWidth: 800, margin: '0 auto' }}>
                        <CreatePost 
                            onSubmit={handleCreatePost}
                            loading={loading}
                            onCancel={() => setView('list')}
                        />
                    </div>
                )}
            </div>
        </MainLayout>
    );
};

export default ForumPage;
