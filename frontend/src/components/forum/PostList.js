import React from 'react';
import ForumHome from './ForumHome';

// PostList is a thin wrapper around ForumHome used when embedding posts in other contexts
const PostList = ({ posts, loading, onViewPost, onLike, title }) => {
    if (loading) return <div style={{ textAlign: 'center', padding: 24, color: 'var(--text-muted)' }}>Loading posts…</div>;
    return (
        <div>
            {title && <h3 style={{ fontWeight: 700, marginBottom: 16 }}>{title}</h3>}
            <ForumHome posts={posts} onViewPost={onViewPost} onLike={onLike} />
        </div>
    );
};

export default PostList;
