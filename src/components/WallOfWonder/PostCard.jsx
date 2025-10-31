import React, { useState, useRef, useEffect } from 'react';

const PostCard = ({ post, onLike, formatTimestamp, onComment, onShare }) => {
  const [showCommentInput, setShowCommentInput] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState([]);
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [selectedEmoji, setSelectedEmoji] = useState(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showLikeEmojiPicker, setShowLikeEmojiPicker] = useState(false);
  const [hoverTimeout, setHoverTimeout] = useState(null);
  const [likeHoverTimeout, setLikeHoverTimeout] = useState(null);
  const emojiPickerRef = useRef(null);
  const likeEmojiPickerRef = useRef(null);
  const getTypeIcon = (type) => {
    switch (type) {
      case 'prayer': return '🙏';
      case 'testimony': return '✨';
      case 'announcement': return '📢';
      default: return '📝';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'prayer': return 'text-blue-600 bg-blue-100';
      case 'testimony': return 'text-green-600 bg-green-100';
      case 'announcement': return 'text-pink-600 bg-pink-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const handleLike = () => {
    onLike(post.id);
  };

  const handleComment = () => {
    setShowCommentInput(!showCommentInput);
    if (onComment) {
      onComment(post.id);
    }
  };

  const handleShare = () => {
    if (onShare) {
      onShare(post.id);
    } else {
      if (navigator.share) {
        navigator.share({
          title: post.title,
          text: post.content,
          url: window.location.href
        });
      } else {
        navigator.clipboard.writeText(window.location.href);
        alert('Post link copied to clipboard!');
      }
    }
  };

  const handleSubmitComment = () => {
    if (commentText.trim()) {
      const newComment = {
        id: Date.now(),
        text: commentText,
        author: 'You',
        timestamp: new Date(),
        avatar: '👤'
      };
      setComments([...comments, newComment]);
      setCommentText('');
      setShowCommentInput(false);
    }
  };

  const handleCancelComment = () => {
    setCommentText('');
    setShowCommentInput(false);
  };

  const handleReply = (commentId) => {
    setReplyingTo(commentId);
    setReplyText('');
  };

  const handleSubmitReply = () => {
    if (replyText.trim()) {
      const newReply = {
        id: Date.now(),
        text: replyText,
        author: 'You',
        timestamp: new Date(),
        avatar: '👤',
        parentId: replyingTo
      };
      setComments([...comments, newReply]);
      setReplyText('');
      setReplyingTo(null);
    }
  };

  const handleCancelReply = () => {
    setReplyText('');
    setReplyingTo(null);
  };

  const handleEmojiSelect = (emoji) => {
    setSelectedEmoji(emoji);
    setShowEmojiPicker(false);
  };

  const handleRemoveEmoji = () => {
    setSelectedEmoji(null);
  };

  const handleMouseEnter = () => {
    if (hoverTimeout) {
      clearTimeout(hoverTimeout);
      setHoverTimeout(null);
    }
    setShowEmojiPicker(true);
  };

  const handleMouseLeave = () => {
    const timeout = setTimeout(() => {
      setShowEmojiPicker(false);
    }, 150); // Small delay to allow moving to emoji picker
    setHoverTimeout(timeout);
  };

  const handleLikeMouseEnter = () => {
    if (likeHoverTimeout) {
      clearTimeout(likeHoverTimeout);
      setLikeHoverTimeout(null);
    }
    setShowLikeEmojiPicker(true);
  };

  const handleLikeMouseLeave = () => {
    const timeout = setTimeout(() => {
      setShowLikeEmojiPicker(false);
    }, 150); // Small delay to allow moving to emoji picker
    setLikeHoverTimeout(timeout);
  };

  const handleLikeEmojiSelect = (emoji) => {
    setSelectedEmoji(emoji);
    setShowLikeEmojiPicker(false);
  };

  const emojiOptions = ['😊', '❤️', '🙏', '😢', '😮', '👍', '👏', '🎉', '🔥', '💯'];

  // Cleanup timeouts on unmount
  useEffect(() => {
    return () => {
      if (hoverTimeout) {
        clearTimeout(hoverTimeout);
      }
      if (likeHoverTimeout) {
        clearTimeout(likeHoverTimeout);
      }
    };
  }, [hoverTimeout, likeHoverTimeout]);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-lg ">
      {/* Post Header */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="text-2xl hover:scale-110 transition-transform duration-200">{post.author.avatar}</div>
            <div>
              <div className="font-medium text-gray-900">{post.author.name}</div>
              <div className="text-sm text-gray-500">{post.author.role}</div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium hover:scale-105 transition-transform duration-200 ${getTypeColor(post.type)}`}>
              <span className="mr-1">{getTypeIcon(post.type)}</span>
              {post.type.charAt(0).toUpperCase() + post.type.slice(1)}
            </span>
            <span className="text-sm text-gray-500">{formatTimestamp(post.timestamp)}</span>
          </div>
        </div>
        
        <h3 className="text-xl font-semibold text-gray-900 mb-3">{post.title}</h3>
        <p className="text-gray-700 leading-relaxed">{post.content}</p>
      </div>

      {/* Tags */}
      {post.tags && post.tags.length > 0 && (
        <div className="px-6 py-3 border-b border-gray-100">
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag, index) => (
              <span
                key={index}
                className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600 hover:bg-gray-200 hover:scale-105 transition-all duration-200"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Post Actions */}
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <div className="relative" ref={likeEmojiPickerRef}>
              <button
                onClick={handleLike}
                onMouseEnter={handleLikeMouseEnter}
                onMouseLeave={handleLikeMouseLeave}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200 hover:scale-105 ${
                  post.isLiked
                    ? 'text-red-600 bg-red-50 hover:bg-red-100'
                    : 'text-gray-500 hover:text-red-600 hover:bg-red-50'
                }`}
              >
                <span className="text-lg">{post.isLiked ? '❤️' : '🤍'}</span>
                <span className="font-medium">{post.likes}</span>
              </button>
              
              {showLikeEmojiPicker && (
                <div 
                  className="absolute bottom-full left-54 transform -translate-x-1/2 mb-2 bg-white border border-gray-200 rounded-full shadow-lg  z-20 animate-fade-in-up"
                  onMouseEnter={handleLikeMouseEnter}
                  onMouseLeave={handleLikeMouseLeave}
                >
                  <div className="flex items-center space-x-1">
                    {emojiOptions.map((emoji, index) => (
                      <button
                        key={index}
                        onClick={() => handleLikeEmojiSelect(emoji)}
                        onMouseEnter={(e) => e.target.style.transform = 'scale(1.3)'}
                        onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                        className="text-2xl transition-transform duration-200 p-1 rounded-full hover:bg-gray-100"
                        style={{ transform: 'scale(1)' }}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                  {/* Arrow pointing down */}
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-200"></div>
                </div>
              )}
            </div>
            
            <button 
              onClick={handleComment}
              className="flex items-center space-x-2 px-3 py-2 rounded-lg text-gray-500 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 hover:scale-105"
            >
              <span className="text-lg">💬</span>
              <span className="font-medium">{post.comments + comments.length}</span>
            </button>

          </div>
          
          <button 
            onClick={handleShare}
            className="text-gray-400 hover:text-gray-600 transition-all duration-200 hover:scale-110"
          >
            <span className="text-lg">📤</span>
          </button>
        </div>

        {/* Selected Emoji Display */}
        {selectedEmoji && (
          <div className="mt-3 flex items-center space-x-2 animate-fade-in-up">
            <span className="text-2xl">{selectedEmoji}</span>
            <span className="text-sm text-gray-600">Your reaction</span>
            <button
              onClick={handleRemoveEmoji}
              className="text-xs text-gray-400 hover:text-gray-600 hover:underline ml-2"
            >
              Remove
            </button>
          </div>
        )}
      </div>

      {/* Comment Input Section */}
      {showCommentInput && (
        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 animate-fade-in-up">
          <div className="flex items-start space-x-2">
            <div className="text-2xl">👤</div>
            <div className="flex-1 flex items-start space-x-3">
              <textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Write a comment..."
                className="w-64  p-2 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-black"
                rows="1"
                autoFocus
              />
              <div className="flex items-center mt-1 space-x-2">
                <button
                  onClick={handleCancelComment}
                  className="px-4 py-2 text-sm cursor-pointer text-white hover:text-gray-800 bg-blue-300 rounded-lg transition-all duration-200 hover:scale-105"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmitComment}
                  disabled={!commentText.trim()}
                  className="px-4 py-2 text-sm cursor-pointer bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed transition-all duration-200 hover:scale-105"
                >
                  Comment
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Existing Comments */}
      {comments.length > 0 && (
        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50">
          <div className="space-y-3">
            {comments.map((comment) => (
              <div key={comment.id} className="flex items-start space-x-3 animate-fade-in-up">
                <div className="text-xl">{comment.avatar}</div>
                <div className="flex-1">
                  <div className="bg-white rounded-lg p-3 shadow-sm">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium text-gray-900 text-sm">{comment.author}</span>
                        <span className="text-xs text-gray-500">
                          {formatTimestamp(comment.timestamp)}
                        </span>
                      </div>
                      <button
                        onClick={() => handleReply(comment.id)}
                        className="text-xs text-blue-600 hover:text-blue-800 hover:underline cursor-pointer"
                      >
                        Reply
                      </button>
                    </div>
                    <p className="text-black text-sm">{comment.text}</p>
                  </div>
                  
                  {/* Reply Input */}
                  {replyingTo === comment.id && (
                    <div className="mt-3 ml-4">
                      <div className="flex items-start space-x-2">
                        <div className="text-lg">👤</div>
                        <div className="flex-1 flex items-start space-x-3">
                          <textarea
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                            placeholder="Write a reply..."
                            className="w-64 p-2 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-black"
                            rows="1"
                            autoFocus
                          />
                          <div className="flex items-center mt-1 space-x-2">
                            <button
                              onClick={handleCancelReply}
                              className="px-4 py-2 text-sm cursor-pointer text-white hover:text-gray-800 bg-blue-300 rounded-lg transition-all duration-200 hover:scale-105"
                            >
                              Cancel
                            </button>
                            <button
                              onClick={handleSubmitReply}
                              disabled={!replyText.trim()}
                              className="px-4 py-2 text-sm cursor-pointer bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed transition-all duration-200 hover:scale-105"
                            >
                              Reply
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PostCard;
