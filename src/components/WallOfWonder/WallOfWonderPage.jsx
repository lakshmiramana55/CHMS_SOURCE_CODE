import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { wallOfWonderData, getPostsByType, formatTimestamp } from '../../data/wallOfWonderData';
import PostCard from './PostCard';
import CategoryFilter from './CategoryFilter';
import WallOfWonderHeader from './WallOfWonderHeader';
import CreatePost from './CreatePost';
import Header from '../Dashboard/Header/Header';
import Sidebar from '../Dashboard/Sidebar/Sidebar';
import { useSidebar } from '../../contexts/SidebarContext';

const WallOfWonderPage = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [posts, setPosts] = useState(wallOfWonderData.posts);
  const { isSidebarOpen, toggleSidebar, closeSidebar } = useSidebar();

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    const filteredPosts = getPostsByType(category);
    setPosts(filteredPosts);
  };

  const handleLike = (postId) => {
    setPosts(prevPosts => 
      prevPosts.map(post => 
        post.id === postId 
          ? { 
              ...post, 
              isLiked: !post.isLiked,
              likes: post.isLiked ? post.likes - 1 : post.likes + 1
            }
          : post
      )
    );
  };

  const handleComment = (postId) => {
    console.log('Comment on post:', postId);
    // You can implement comment functionality here
  };

  const handleShare = (postId) => {
    console.log('Share post:', postId);
    // You can implement share functionality here
  };

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        onLogout={handleLogout} 
        onToggleSidebar={toggleSidebar}
        isSidebarOpen={isSidebarOpen}
        currentTabName="Wall of Wonder"
      />
      <Sidebar 
        isOpen={isSidebarOpen}
        onClose={closeSidebar}
      />
      <div className={`${isSidebarOpen ? 'lg:ml-64' : 'lg:ml-0'} pt-18 min-h-screen transition-all duration-300 `}>
        {/* Wall of Wonder Header */}
        <WallOfWonderHeader stats={wallOfWonderData.stats} />
        
        {/* Category Filters */}
        <div >
          <div className="w-full px-6 pt-3">
            <CategoryFilter 
              categories={wallOfWonderData.categories}
              selectedCategory={selectedCategory}
              onCategoryChange={handleCategoryChange}
            />
          </div>
        </div>

        {/* Create Post Section */}
        <div className="w-full px-6 py-3">
          <CreatePost />
        </div>

        {/* Posts Grid */}
        <div className="w-full px-6 py-3">
          <div className="space-y-2">
            {posts.length > 0 ? (
              posts.map(post => (
                <PostCard
                  key={post.id}
                  post={post}
                  onLike={handleLike}
                  onComment={handleComment}
                  onShare={handleShare}
                  formatTimestamp={formatTimestamp}
                />
              ))
            ) : (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📝</div>
                <h3 className="text-xl font-medium text-gray-900 mb-2">No posts found</h3>
                <p className="text-gray-500">Try selecting a different category or check back later.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WallOfWonderPage;
