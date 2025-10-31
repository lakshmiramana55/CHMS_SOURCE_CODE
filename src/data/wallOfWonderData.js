// Wall of Wonder data structure and mock data
export const wallOfWonderData = {
  posts: [
    {
      id: 1,
      type: 'prayer',
      title: 'Prayer for Healing',
      content: 'Please pray for my grandmother who is recovering from surgery. She needs strength and healing during this difficult time.',
      author: {
        name: 'Sarah Johnson',
        avatar: '👩',
        role: 'Member'
      },
      timestamp: '2024-01-15T10:30:00Z',
      likes: 12,
      comments: 5,
      isLiked: false,
      tags: ['healing', 'family', 'recovery']
    },
    {
      id: 2,
      type: 'testimony',
      title: 'God\'s Provision in Difficult Times',
      content: 'I want to share how God provided for my family when we lost our jobs. Through prayer and faith, we found new opportunities that were even better than before. God is faithful!',
      author: {
        name: 'Michael Chen',
        avatar: '👨',
        role: 'Deacon'
      },
      timestamp: '2024-01-14T15:45:00Z',
      likes: 28,
      comments: 8,
      isLiked: true,
      tags: ['testimony', 'provision', 'faith', 'job']
    },
    {
      id: 3,
      type: 'announcement',
      title: 'Youth Group Meeting This Saturday',
      content: 'Join us this Saturday at 2 PM for our monthly youth group meeting. We\'ll have games, fellowship, and a special guest speaker. Pizza will be provided!',
      author: {
        name: 'Pastor David',
        avatar: '👨‍💼',
        role: 'Pastor'
      },
      timestamp: '2024-01-13T09:00:00Z',
      likes: 15,
      comments: 3,
      isLiked: false,
      tags: ['youth', 'meeting', 'fellowship']
    },
    {
      id: 4,
      type: 'prayer',
      title: 'Prayer for Mission Trip',
      content: 'Our mission team is heading to Guatemala next month. Please pray for safe travels, effective ministry, and that God would use us to bless the community there.',
      author: {
        name: 'Lisa Rodriguez',
        avatar: '👩‍💼',
        role: 'Mission Leader'
      },
      timestamp: '2024-01-12T14:20:00Z',
      likes: 22,
      comments: 7,
      isLiked: true,
      tags: ['mission', 'travel', 'ministry', 'guatemala']
    },
    {
      id: 5,
      type: 'testimony',
      title: 'Baptism Experience',
      content: 'Yesterday I was baptized and it was the most amazing experience! I felt God\'s presence so strongly and I\'m excited to continue growing in my faith journey.',
      author: {
        name: 'Emma Thompson',
        avatar: '👧',
        role: 'New Member'
      },
      timestamp: '2024-01-11T16:30:00Z',
      likes: 35,
      comments: 12,
      isLiked: false,
      tags: ['baptism', 'new believer', 'faith journey']
    },
    {
      id: 6,
      type: 'announcement',
      title: 'Community Food Drive',
      content: 'We\'re organizing a food drive to help families in need this winter. Drop off non-perishable items at the church office or contact us to volunteer.',
      author: {
        name: 'Community Outreach Team',
        avatar: '🤝',
        role: 'Ministry Team'
      },
      timestamp: '2024-01-10T11:15:00Z',
      likes: 18,
      comments: 4,
      isLiked: true,
      tags: ['community', 'food drive', 'volunteer', 'outreach']
    }
  ],
  
  categories: [
    { id: 'all', name: 'All Posts', icon: '📝', color: 'purple' },
    { id: 'prayer', name: 'Prayers', icon: '🙏', color: 'purple' },
    { id: 'testimony', name: 'Testimonies', icon: '✨', color: 'orange' },
    { id: 'announcement', name: 'Announcements', icon: '📢', color: 'pink' }
  ],
  
  stats: {
    totalPosts: 6,
    totalPrayers: 2,
    totalTestimonies: 2,
    totalAnnouncements: 2,
    totalLikes: 130,
    totalComments: 39
  }
};

// Helper functions for data manipulation
export const getPostsByType = (type) => {
  if (type === 'all') return wallOfWonderData.posts;
  return wallOfWonderData.posts.filter(post => post.type === type);
};

export const getPostById = (id) => {
  return wallOfWonderData.posts.find(post => post.id === id);
};

export const formatTimestamp = (timestamp) => {
  const date = new Date(timestamp);
  const now = new Date();
  const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
  
  if (diffInHours < 1) return 'Just now';
  if (diffInHours < 24) return `${diffInHours}h ago`;
  if (diffInHours < 48) return 'Yesterday';
  return date.toLocaleDateString();
};
