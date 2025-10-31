import React, { useState } from 'react';

const Photos = () => {
  const [photos, setPhotos] = useState([
    {
      id: 1,
      url: '/assets/images/photo-1548625149-fc4a29cf7092.jpeg',
      title: 'Family Reunion 2023',
      date: '2023-12-15',
      tags: ['reunion', 'family'],
      members: ['John Smith', 'Jane Smith', 'Mike Johnson']
    },
    {
      id: 2,
      url: '/assets/images/photo-1548625149-fc4a29cf7092.jpeg',
      title: 'Christmas Dinner',
      date: '2023-12-25',
      tags: ['christmas', 'dinner'],
      members: ['John Smith', 'Jane Smith']
    },
    {
      id: 3,
      url: '/assets/images/photo-1548625149-fc4a29cf7092.jpeg',
      title: 'Sarah\'s Birthday',
      date: '2023-11-20',
      tags: ['birthday', 'celebration'],
      members: ['Sarah Johnson', 'Mike Johnson']
    }
  ]);

  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [view, setView] = useState('grid'); // grid, list
  const [filter, setFilter] = useState('all'); // all, recent, tagged
  const [showUpload, setShowUpload] = useState(false);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const filteredPhotos = photos.filter(photo => {
    if (filter === 'recent') {
      const photoDate = new Date(photo.date);
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      return photoDate >= thirtyDaysAgo;
    }
    if (filter === 'tagged') {
      return photo.tags.length > 0;
    }
    return true;
  });

  const handlePhotoClick = (photo) => {
    setSelectedPhoto(photo);
  };

  const handleCloseModal = () => {
    setSelectedPhoto(null);
  };

  return (
    <div className="p-4">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">Family Photos</h2>
            <p className="text-gray-600">Share and organize your family memories</p>
          </div>
          <button
            onClick={() => setShowUpload(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2"
          >
            <span>📷</span>
            <span>Upload Photos</span>
          </button>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex space-x-2">
            <button
              onClick={() => setView('grid')}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors duration-200 ${
                view === 'grid' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Grid
            </button>
            <button
              onClick={() => setView('list')}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors duration-200 ${
                view === 'list' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              List
            </button>
          </div>

          <div className="flex space-x-2">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Photos</option>
              <option value="recent">Recent (30 days)</option>
              <option value="tagged">Tagged</option>
            </select>
          </div>
        </div>
      </div>

      {/* Photo Grid/List */}
      {filteredPhotos.length === 0 ? (
        <div className="bg-gray-50 rounded-lg p-12 text-center">
          <div className="text-6xl mb-4">📷</div>
          <h3 className="text-xl font-medium text-gray-700 mb-2">No Photos Yet</h3>
          <p className="text-gray-500 mb-4">Start building your family photo collection</p>
          <button
            onClick={() => setShowUpload(true)}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            Upload First Photo
          </button>
        </div>
      ) : (
        <div className={`${
          view === 'grid' 
            ? 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4' 
            : 'space-y-4'
        }`}>
          {filteredPhotos.map(photo => (
            <div
              key={photo.id}
              onClick={() => handlePhotoClick(photo)}
              className={`bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden cursor-pointer hover:shadow-md transition-shadow duration-200 ${
                view === 'list' ? 'flex' : ''
              }`}
            >
              <div className={`${view === 'list' ? 'w-32 h-24' : 'aspect-square'} bg-gray-200 flex items-center justify-center`}>
                <img
                  src={photo.url}
                  alt={photo.title}
                  className={`${view === 'list' ? 'w-full h-full' : 'w-full h-full'} object-cover`}
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="hidden w-full h-full items-center justify-center text-4xl text-gray-400">
                  📷
                </div>
              </div>
              <div className={`p-3 ${view === 'list' ? 'flex-1' : ''}`}>
                <h3 className="font-medium text-gray-800 text-sm mb-1 truncate">{photo.title}</h3>
                <p className="text-gray-500 text-xs mb-2">{formatDate(photo.date)}</p>
                {photo.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-2">
                    {photo.tags.slice(0, 2).map(tag => (
                      <span key={tag} className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                    {photo.tags.length > 2 && (
                      <span className="text-gray-400 text-xs">+{photo.tags.length - 2}</span>
                    )}
                  </div>
                )}
                {view === 'list' && (
                  <div className="text-xs text-gray-500">
                    {photo.members.length} family member{photo.members.length !== 1 ? 's' : ''}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Photo Modal */}
      {selectedPhoto && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex">
              <div className="flex-1">
                <img
                  src={selectedPhoto.url}
                  alt={selectedPhoto.title}
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="hidden w-full h-full items-center justify-center text-8xl text-gray-400">
                  📷
                </div>
              </div>
              <div className="w-80 p-6 border-l border-gray-200">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-semibold text-gray-800">{selectedPhoto.title}</h3>
                  <button
                    onClick={handleCloseModal}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-700 mb-2">Date</h4>
                    <p className="text-gray-600">{formatDate(selectedPhoto.date)}</p>
                  </div>
                  
                  {selectedPhoto.tags.length > 0 && (
                    <div>
                      <h4 className="font-medium text-gray-700 mb-2">Tags</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedPhoto.tags.map(tag => (
                          <span key={tag} className="bg-blue-100 text-blue-700 text-sm px-2 py-1 rounded">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <div>
                    <h4 className="font-medium text-gray-700 mb-2">Family Members</h4>
                    <div className="space-y-1">
                      {selectedPhoto.members.map(member => (
                        <div key={member} className="text-sm text-gray-600">• {member}</div>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 flex space-x-2">
                  <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200">
                    Download
                  </button>
                  <button className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400 transition-colors duration-200">
                    Share
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Upload Modal */}
      {showUpload && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold mb-4">Upload Photos</h3>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <div className="text-4xl mb-4">📷</div>
              <p className="text-gray-600 mb-4">Drag and drop photos here or click to browse</p>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200">
                Choose Files
              </button>
            </div>
            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowUpload(false)}
                className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400 transition-colors duration-200"
              >
                Cancel
              </button>
              <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200">
                Upload
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Photos;
