import React, { useState, useEffect } from 'react';
import { Star, Filter, TrendingUp, CheckCircle, XCircle, Eye, Calendar, MapPin } from 'lucide-react';

// Mock Hostaway API data
const MOCK_REVIEWS = [
  {
    id: 7453,
    type: "host-to-guest",
    status: "published",
    rating: null,
    publicReview: "Shane and family are wonderful! Would definitely host again :)",
    reviewCategory: [
      { category: "cleanliness", rating: 10 },
      { category: "communication", rating: 10 },
      { category: "respect_house_rules", rating: 10 }
    ],
    submittedAt: "2020-08-21 22:45:14",
    guestName: "Shane Finkelstein",
    listingName: "2B N1 A - 29 Shoreditch Heights",
    channel: "Airbnb"
  },
  {
    id: 7454,
    type: "guest-to-host",
    status: "published",
    rating: 9,
    publicReview: "Amazing location in Shoreditch! The apartment was spotless and exactly as described. Host was very responsive.",
    reviewCategory: [
      { category: "cleanliness", rating: 10 },
      { category: "communication", rating: 9 },
      { category: "accuracy", rating: 9 },
      { category: "location", rating: 10 },
      { category: "check_in", rating: 8 },
      { category: "value", rating: 9 }
    ],
    submittedAt: "2024-10-15 14:30:22",
    guestName: "Emma Thompson",
    listingName: "2B N1 A - 29 Shoreditch Heights",
    channel: "Airbnb"
  },
  {
    id: 7455,
    type: "guest-to-host",
    status: "published",
    rating: 8,
    publicReview: "Great stay overall. Modern apartment with all amenities. Only minor issue was some street noise at night.",
    reviewCategory: [
      { category: "cleanliness", rating: 9 },
      { category: "communication", rating: 8 },
      { category: "accuracy", rating: 8 },
      { category: "location", rating: 9 },
      { category: "check_in", rating: 9 },
      { category: "value", rating: 7 }
    ],
    submittedAt: "2024-10-28 09:15:45",
    guestName: "Michael Chen",
    listingName: "Studio SE1 - Waterloo Residence",
    channel: "Booking.com"
  },
  {
    id: 7456,
    type: "guest-to-host",
    status: "published",
    rating: 10,
    publicReview: "Absolutely perfect! The best Airbnb I've stayed at in London. Incredible views, pristine cleanliness, and the host went above and beyond.",
    reviewCategory: [
      { category: "cleanliness", rating: 10 },
      { category: "communication", rating: 10 },
      { category: "accuracy", rating: 10 },
      { category: "location", rating: 10 },
      { category: "check_in", rating: 10 },
      { category: "value", rating: 10 }
    ],
    submittedAt: "2024-11-01 18:42:11",
    guestName: "Sarah Williams",
    listingName: "Penthouse W1 - Mayfair Heights",
    channel: "Airbnb"
  },
  {
    id: 7457,
    type: "guest-to-host",
    status: "published",
    rating: 7,
    publicReview: "Good location near the tube. Apartment was clean but a bit smaller than expected. WiFi was excellent.",
    reviewCategory: [
      { category: "cleanliness", rating: 8 },
      { category: "communication", rating: 7 },
      { category: "accuracy", rating: 6 },
      { category: "location", rating: 9 },
      { category: "check_in", rating: 8 },
      { category: "value", rating: 7 }
    ],
    submittedAt: "2024-11-03 12:20:33",
    guestName: "David Martinez",
    listingName: "Studio SE1 - Waterloo Residence",
    channel: "Airbnb"
  },
  {
    id: 7458,
    type: "guest-to-host",
    status: "published",
    rating: 9,
    publicReview: "Lovely apartment in a fantastic area! Everything was exactly as described. Would definitely stay again.",
    reviewCategory: [
      { category: "cleanliness", rating: 9 },
      { category: "communication", rating: 10 },
      { category: "accuracy", rating: 9 },
      { category: "location", rating: 10 },
      { category: "check_in", rating: 9 },
      { category: "value", rating: 8 }
    ],
    submittedAt: "2024-11-05 16:55:08",
    guestName: "Lisa Anderson",
    listingName: "2B N1 A - 29 Shoreditch Heights",
    channel: "Booking.com"
  }
];

// Normalize review data
const normalizeReview = (review) => {
  const avgRating = review.rating || (
    review.reviewCategory.reduce((sum, cat) => sum + cat.rating, 0) / review.reviewCategory.length
  );
  
  return {
    ...review,
    averageRating: avgRating,
    approved: false,
    date: new Date(review.submittedAt)
  };
};

const FlexReviewsDashboard = () => {
  const [reviews, setReviews] = useState([]);
  const [filteredReviews, setFilteredReviews] = useState([]);
  const [selectedProperty, setSelectedProperty] = useState('all');
  const [selectedChannel, setSelectedChannel] = useState('all');
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('date-desc');
  const [activeView, setActiveView] = useState('dashboard');

  useEffect(() => {
    // Simulate API call
    const normalized = MOCK_REVIEWS.map(normalizeReview);
    setReviews(normalized);
    setFilteredReviews(normalized);
  }, []);

  useEffect(() => {
    let filtered = [...reviews];

    if (selectedProperty !== 'all') {
      filtered = filtered.filter(r => r.listingName === selectedProperty);
    }

    if (selectedChannel !== 'all') {
      filtered = filtered.filter(r => r.channel === selectedChannel);
    }

    if (minRating > 0) {
      filtered = filtered.filter(r => r.averageRating >= minRating);
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'date-desc': return b.date - a.date;
        case 'date-asc': return a.date - b.date;
        case 'rating-desc': return b.averageRating - a.averageRating;
        case 'rating-asc': return a.averageRating - b.averageRating;
        default: return 0;
      }
    });

    setFilteredReviews(filtered);
  }, [reviews, selectedProperty, selectedChannel, minRating, sortBy]);

  const properties = [...new Set(reviews.map(r => r.listingName))];
  const channels = [...new Set(reviews.map(r => r.channel))];

  const toggleApproval = (id) => {
    setReviews(prev => prev.map(r => 
      r.id === id ? { ...r, approved: !r.approved } : r
    ));
  };

  const getPropertyStats = (propertyName) => {
    const propReviews = reviews.filter(r => r.listingName === propertyName);
    const avgRating = propReviews.reduce((sum, r) => sum + r.averageRating, 0) / propReviews.length;
    return {
      count: propReviews.length,
      avgRating: avgRating.toFixed(1),
      approved: propReviews.filter(r => r.approved).length
    };
  };

  const overallStats = {
    totalReviews: reviews.length,
    avgRating: (reviews.reduce((sum, r) => sum + r.averageRating, 0) / reviews.length).toFixed(1),
    approvedCount: reviews.filter(r => r.approved).length,
    properties: properties.length
  };

  if (activeView === 'public') {
    return <PublicReviewPage reviews={reviews.filter(r => r.approved)} onBack={() => setActiveView('dashboard')} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Reviews Dashboard</h1>
              <p className="text-sm text-gray-500 mt-1">Manage and analyze guest reviews</p>
            </div>
            <button
              onClick={() => setActiveView('public')}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Eye className="w-4 h-4" />
              Preview Public Page
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard title="Total Reviews" value={overallStats.totalReviews} icon={<Star className="w-5 h-5" />} />
          <StatCard title="Average Rating" value={overallStats.avgRating} icon={<TrendingUp className="w-5 h-5" />} />
          <StatCard title="Approved" value={overallStats.approvedCount} icon={<CheckCircle className="w-5 h-5" />} color="green" />
          <StatCard title="Properties" value={overallStats.properties} icon={<MapPin className="w-5 h-5" />} />
        </div>

        {/* Property Performance */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Property Performance</h2>
          <div className="space-y-3">
            {properties.map(property => {
              const stats = getPropertyStats(property);
              return (
                <div key={property} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{property}</h3>
                    <p className="text-sm text-gray-500">{stats.count} reviews</p>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        <span className="font-semibold">{stats.avgRating}</span>
                      </div>
                      <p className="text-xs text-gray-500">Avg Rating</p>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-green-600">{stats.approved}</div>
                      <p className="text-xs text-gray-500">Approved</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-gray-400" />
            <h2 className="text-lg font-semibold text-gray-900">Filters & Sorting</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Property</label>
              <select
                value={selectedProperty}
                onChange={(e) => setSelectedProperty(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Properties</option>
                {properties.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Channel</label>
              <select
                value={selectedChannel}
                onChange={(e) => setSelectedChannel(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Channels</option>
                {channels.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Min Rating</label>
              <select
                value={minRating}
                onChange={(e) => setMinRating(Number(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value={0}>Any Rating</option>
                <option value={7}>7+ Stars</option>
                <option value={8}>8+ Stars</option>
                <option value={9}>9+ Stars</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="date-desc">Newest First</option>
                <option value="date-asc">Oldest First</option>
                <option value="rating-desc">Highest Rating</option>
                <option value="rating-asc">Lowest Rating</option>
              </select>
            </div>
          </div>
        </div>

        {/* Reviews List */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              Reviews ({filteredReviews.length})
            </h2>
          </div>
          <div className="divide-y divide-gray-200">
            {filteredReviews.map(review => (
              <ReviewCard key={review.id} review={review} onToggleApproval={toggleApproval} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon, color = 'blue' }) => (
  <div className="bg-white rounded-lg shadow-sm p-6">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
      </div>
      <div className={`p-3 bg-${color}-100 rounded-lg text-${color}-600`}>
        {icon}
      </div>
    </div>
  </div>
);

const ReviewCard = ({ review, onToggleApproval }) => {
  const formatDate = (date) => {
    return new Intl.DateTimeFormat('en-GB', { 
      day: '2-digit', 
      month: 'short', 
      year: 'numeric' 
    }).format(date);
  };

  return (
    <div className="p-6 hover:bg-gray-50 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="font-semibold text-gray-900">{review.guestName}</h3>
            <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
              {review.channel}
            </span>
            {review.approved && (
              <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full flex items-center gap-1">
                <CheckCircle className="w-3 h-3" />
                Approved
              </span>
            )}
          </div>
          <p className="text-sm text-gray-500 mb-1">{review.listingName}</p>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Calendar className="w-4 h-4" />
            {formatDate(review.date)}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="flex items-center gap-1">
              <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              <span className="text-lg font-bold">{review.averageRating.toFixed(1)}</span>
            </div>
          </div>
          <button
            onClick={() => onToggleApproval(review.id)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              review.approved
                ? 'bg-red-100 text-red-700 hover:bg-red-200'
                : 'bg-green-100 text-green-700 hover:bg-green-200'
            }`}
          >
            {review.approved ? 'Unapprove' : 'Approve'}
          </button>
        </div>
      </div>
      <p className="text-gray-700 mb-3">{review.publicReview}</p>
      <div className="flex flex-wrap gap-2">
        {review.reviewCategory.map((cat, idx) => (
          <div key={idx} className="px-3 py-1 bg-gray-100 rounded-full text-xs">
            <span className="font-medium capitalize">{cat.category.replace(/_/g, ' ')}</span>
            <span className="text-gray-500 ml-1">({cat.rating}/10)</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const PublicReviewPage = ({ reviews, onBack }) => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-gray-200 bg-white sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">Flex Living</h1>
            <button
              onClick={onBack}
              className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900"
            >
              ← Back to Dashboard
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="bg-gray-900 text-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="text-5xl font-bold mb-4">2B N1 A - 29 Shoreditch Heights</h1>
          <p className="text-xl text-gray-300">Modern living in the heart of London</p>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Guest Reviews</h2>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
              <span className="text-2xl font-bold">
                {(reviews.reduce((sum, r) => sum + r.averageRating, 0) / reviews.length || 0).toFixed(1)}
              </span>
            </div>
            <span className="text-gray-500">({reviews.length} reviews)</span>
          </div>
        </div>

        {reviews.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p>No approved reviews yet. Approve reviews from the dashboard to display them here.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.map(review => (
              <div key={review.id} className="border border-gray-200 rounded-lg p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-900">{review.guestName}</h3>
                    <p className="text-sm text-gray-500">
                      {new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' }).format(review.date)}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    <span className="font-bold">{review.averageRating.toFixed(1)}</span>
                  </div>
                </div>
                <p className="text-gray-700">{review.publicReview}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FlexReviewsDashboard;