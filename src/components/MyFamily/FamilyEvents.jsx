import React, { useState } from 'react';

const FamilyEvents = () => {
  const [events, setEvents] = useState([
    {
      id: 1,
      title: "Family Reunion",
      date: "2024-06-15",
      time: "14:00",
      location: "Community Center",
      description: "Annual family gathering with games and food",
      attendees: ["John Smith", "Jane Smith", "Mike Johnson"],
      type: "reunion"
    },
    {
      id: 2,
      title: "Birthday Party - Sarah",
      date: "2024-05-20",
      time: "16:00",
      location: "Home",
      description: "Sarah's 8th birthday celebration",
      attendees: ["Sarah Johnson", "Mike Johnson", "Lisa Johnson"],
      type: "birthday"
    },
    {
      id: 3,
      title: "Wedding Anniversary",
      date: "2024-07-10",
      time: "19:00",
      location: "Restaurant",
      description: "John and Jane's 15th anniversary dinner",
      attendees: ["John Smith", "Jane Smith"],
      type: "anniversary"
    }
  ]);

  const [showAddEvent, setShowAddEvent] = useState(false);
  const [newEvent, setNewEvent] = useState({
    title: '',
    date: '',
    time: '',
    location: '',
    description: '',
    type: 'other'
  });

  const eventTypes = {
    birthday: { icon: '🎂', color: 'bg-pink-100 text-pink-800' },
    anniversary: { icon: '💍', color: 'bg-purple-100 text-purple-800' },
    reunion: { icon: '👨‍👩‍👧‍👦', color: 'bg-blue-100 text-blue-800' },
    holiday: { icon: '🎉', color: 'bg-green-100 text-green-800' },
    other: { icon: '📅', color: 'bg-gray-100 text-gray-800' }
  };

  const handleAddEvent = (e) => {
    e.preventDefault();
    const event = {
      id: Date.now(),
      ...newEvent,
      attendees: []
    };
    setEvents([...events, event]);
    setNewEvent({
      title: '',
      date: '',
      time: '',
      location: '',
      description: '',
      type: 'other'
    });
    setShowAddEvent(false);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const upcomingEvents = events.filter(event => new Date(event.date) >= new Date()).sort((a, b) => new Date(a.date) - new Date(b.date));
  const pastEvents = events.filter(event => new Date(event.date) < new Date()).sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="p-4">
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">Family Events</h2>
          <p className="text-gray-600">Manage and track your family celebrations and gatherings</p>
        </div>
        <button
          onClick={() => setShowAddEvent(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2"
        >
          <span>+</span>
          <span>Add Event</span>
        </button>
      </div>

      {/* Add Event Modal */}
      {showAddEvent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold mb-4">Add New Event</h3>
            <form onSubmit={handleAddEvent} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Event Title</label>
                <input
                  type="text"
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({...newEvent, title: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                  <input
                    type="date"
                    value={newEvent.date}
                    onChange={(e) => setNewEvent({...newEvent, date: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                  <input
                    type="time"
                    value={newEvent.time}
                    onChange={(e) => setNewEvent({...newEvent, time: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                <input
                  type="text"
                  value={newEvent.location}
                  onChange={(e) => setNewEvent({...newEvent, location: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Event Type</label>
                <select
                  value={newEvent.type}
                  onChange={(e) => setNewEvent({...newEvent, type: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="birthday">Birthday</option>
                  <option value="anniversary">Anniversary</option>
                  <option value="reunion">Family Reunion</option>
                  <option value="holiday">Holiday</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={newEvent.description}
                  onChange={(e) => setNewEvent({...newEvent, description: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows="3"
                />
              </div>
              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200"
                >
                  Add Event
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddEvent(false)}
                  className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400 transition-colors duration-200"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Upcoming Events */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Upcoming Events</h3>
        {upcomingEvents.length === 0 ? (
          <div className="bg-gray-50 rounded-lg p-8 text-center">
            <div className="text-4xl mb-2">📅</div>
            <p className="text-gray-500">No upcoming events scheduled</p>
          </div>
        ) : (
          <div className="space-y-4">
            {upcomingEvents.map(event => (
              <div key={event.id} className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow duration-200">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${eventTypes[event.type].color}`}>
                      <span className="text-lg">{eventTypes[event.type].icon}</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">{event.title}</h4>
                      <p className="text-gray-600 text-sm">{formatDate(event.date)} at {event.time}</p>
                      <p className="text-gray-500 text-sm">📍 {event.location}</p>
                      {event.description && (
                        <p className="text-gray-600 text-sm mt-1">{event.description}</p>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${eventTypes[event.type].color}`}>
                      {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Past Events */}
      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Past Events</h3>
        {pastEvents.length === 0 ? (
          <div className="bg-gray-50 rounded-lg p-8 text-center">
            <div className="text-4xl mb-2">📜</div>
            <p className="text-gray-500">No past events recorded</p>
          </div>
        ) : (
          <div className="space-y-4">
            {pastEvents.map(event => (
              <div key={event.id} className="bg-white rounded-lg border border-gray-200 p-4 opacity-75">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${eventTypes[event.type].color}`}>
                      <span className="text-lg">{eventTypes[event.type].icon}</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">{event.title}</h4>
                      <p className="text-gray-600 text-sm">{formatDate(event.date)} at {event.time}</p>
                      <p className="text-gray-500 text-sm">📍 {event.location}</p>
                      {event.description && (
                        <p className="text-gray-600 text-sm mt-1">{event.description}</p>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${eventTypes[event.type].color}`}>
                      {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FamilyEvents;
