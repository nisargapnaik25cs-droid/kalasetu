import { useState, useEffect } from 'react'
import { apiRequest } from './api'
function Home({ onLogout }) {
  const user = JSON.parse(localStorage.getItem('user') || '{}')
  const [artisanOrders, setArtisanOrders] = useState([])
  const [growthData, setGrowthData] = useState(null)
const [growthError, setGrowthError] = useState('')
  const [adminUsers, setAdminUsers] = useState([])
  const [adminOrders, setAdminOrders] = useState([])
const [adminOrderError, setAdminOrderError] = useState('')
const [adminError, setAdminError] = useState('')
const [adminProducts, setAdminProducts] = useState([])
const [adminProductError, setAdminProductError] = useState('')
const [dashboardStats, setDashboardStats] = useState(null)
const [dashboardStatsError, setDashboardStatsError] = useState('')
const [artisanOrderError, setArtisanOrderError] = useState('')
const [reviewArtisan, setReviewArtisan] = useState('')
const [reviewRating, setReviewRating] = useState(5)
const [reviewComment, setReviewComment] = useState('')
const [artisanReviews, setArtisanReviews] = useState([])
const [reviewError, setReviewError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [products, setProducts] = useState([])
  const [allArtisans, setAllArtisans] = useState([])
  const [culturalItems, setCulturalItems] = useState([])
  const [events, setEvents] = useState([])
  const [eventForm, setEventForm] = useState({
  title: '',
  description: '',
  location: '',
  eventDate: '',
  image: '',
  category: ''
})
const [editingEventId, setEditingEventId] = useState(null)
const [eventError, setEventError] = useState('')
const [culturalError, setCulturalError] = useState('')
  const [artisanSearchTerm, setArtisanSearchTerm] = useState('')
const [artisanLocationFilter, setArtisanLocationFilter] = useState('')
const [artisanListError, setArtisanListError] = useState('')
  const [cartItems, setCartItems] = useState([])
  const [myOrders, setMyOrders] = useState([])
  const [myLearningRequests, setMyLearningRequests] = useState([])
  const [artisanRequests, setArtisanRequests] = useState([])
const [artisanRequestError, setArtisanRequestError] = useState('')
const [artisanCollaborations, setArtisanCollaborations] = useState([])
const [artisanCollaborationError, setArtisanCollaborationError] = useState('')
const [learningError, setLearningError] = useState('')
const [artisanCraftName, setArtisanCraftName] = useState('')
const [learningMessage, setLearningMessage] = useState('')
const [artisanId, setArtisanId] = useState('')
const [learningMode, setLearningMode] = useState('Online')
const [orderError, setOrderError] = useState('')
  const [productError, setProductError] = useState('')
  const [selectedCraft, setSelectedCraft] = useState('All')
  const [selectedCourse, setSelectedCourse] = useState('')
  const [myCollaborations, setMyCollaborations] = useState([])
const [collaborationError, setCollaborationError] = useState('')
const [collaborationTitle, setCollaborationTitle] = useState('')
const [collaborationDescription, setCollaborationDescription] = useState('')
const [collaborationArtisan, setCollaborationArtisan] = useState('')
const [collaborationBudget, setCollaborationBudget] = useState('')
const [artisanProfile, setArtisanProfile] = useState(null)
const [profileLoading, setProfileLoading] = useState(false)
const [profileError, setProfileError] = useState('')
const [craftName, setCraftName] = useState('')
const [artisanLocation, setArtisanLocation] = useState('')
const [experience, setExperience] = useState('')
const [artisanStory, setArtisanStory] = useState('')
const [artisanSkills, setArtisanSkills] = useState('')
const [profileImage, setProfileImage] = useState('')
  useEffect(() => {
  const fetchProducts = async () => {
    try {
      const result = await apiRequest('/products')
      setProducts(result.products || result)
    } catch (error) {
      setProductError(error.message)
    }
  }
  
  fetchProducts()
}, [])
useEffect(() => {
  const fetchAllArtisans = async () => {
    try {
      const result = await apiRequest('/artisans/all')
      console.log('ALL ARTISANS DATA:', result)
     setAllArtisans(
  (result.profiles || []).filter(
    (artisan) => artisan.user && artisan.user._id
  )
)
    } catch (error) {
      setArtisanListError(error.message)
    }
  }

  fetchAllArtisans()
}, [])
useEffect(() => {
  const fetchCulturalItems = async () => {
    try {
      const result = await apiRequest('/cultural')
      setCulturalItems(result)
    } catch (error) {
      setCulturalError(error.message)
    }
  }

  fetchCulturalItems()
}, [])
useEffect(() => {
  const fetchEvents = async () => {
    try {
      const result = await apiRequest('/events')
      setEvents(result.events || [])
    } catch (error) {
      setEventError(error.message)
    }
  }

  fetchEvents()
}, [])
const createEvent = async (e) => {
  e.preventDefault()

  try {
    const token = localStorage.getItem('token')

    const result = await apiRequest(
      '/events',
      'POST',
      eventForm,
      token
    )

    setEvents((previousEvents) => [
      ...(previousEvents || []),
      result.event
    ])

    setEventForm({
      title: '',
      description: '',
      location: '',
      eventDate: '',
      image: '',
      category: ''
    })

    alert('Event created successfully!')
  } catch (error) {
    alert(error.message)
  }
}
const updateEvent = async (e) => {
  e.preventDefault()

  try {
    const token = localStorage.getItem('token')

    const result = await apiRequest(
      `/events/${editingEventId}`,
      'PUT',
      eventForm,
      token
    )

    setEvents((previousEvents) =>
      previousEvents.map((event) =>
        event._id === editingEventId ? result.event : event
      )
    )

    setEditingEventId(null)

    setEventForm({
      title: '',
      description: '',
      location: '',
      eventDate: '',
      image: '',
      category: ''
    })

    alert('Event updated successfully!')
  } catch (error) {
    alert(error.message)
  }
}
useEffect(() => {
  const fetchArtisanOrders = async () => {
    try {
      const token = localStorage.getItem('token')
      const result = await apiRequest('/orders/artisan-orders', 'GET', null, token)
      setArtisanOrders(result.orders || [])
    } catch (error) {
      setArtisanOrderError(error.message)
    }
  }

  if (user.role === 'artisan') {
    fetchArtisanOrders()
  }
}, [])
useEffect(() => {
  if (user.role === 'artisan') {
    apiRequest('/growth', 'GET', null, localStorage.getItem('token'))
      .then(result => {
        setGrowthData(result.growth)
      })
      .catch(error => {
        setGrowthError(error.message)
      })
  }
}, [])
useEffect(() => {
  const fetchAdminUsers = async () => {
    try {
      const token = localStorage.getItem('token')

      const result = await apiRequest(
        '/admin/users',
        'GET',
        null,
        token
      )

      setAdminUsers(result.users || [])
    } catch (error) {
      setAdminError(error.message)
    }
  }

  if (user.role === 'admin') {
    fetchAdminUsers()
  }
}, [])
useEffect(() => {
  const fetchAdminProducts = async () => {
    try {
      const token = localStorage.getItem('token')

      const result = await apiRequest(
        '/admin/products',
        'GET',
        null,
        token
      )

      setAdminProducts(result.products || [])
    } catch (error) {
      setAdminProductError(error.message)
    }
  }

  if (user.role === 'admin') {
    fetchAdminProducts()
  }
}, [])
useEffect(() => {
  const fetchAdminOrders = async () => {
    try {
      const token = localStorage.getItem('token')

      const result = await apiRequest(
        '/admin/orders',
        'GET',
        null,
        token
      )

      setAdminOrders(result.orders || [])
    } catch (error) {
      setAdminOrderError(error.message)
    }
  }

  if (user.role === 'admin') {
    fetchAdminOrders()
  }
}, [])
useEffect(() => {
  const fetchDashboardStats = async () => {
    try {
      const token = localStorage.getItem('token')

      const result = await apiRequest(
        '/admin/dashboard',
        'GET',
        null,
        token
      )

      setDashboardStats(result.stats || result)
    } catch (error) {
      setDashboardStatsError(error.message)
    }
  }

  if (user.role === 'admin') {
    fetchDashboardStats()
  }
}, [])
const updateOrderStatus = async (orderId, status) => {
  try {
    const token = localStorage.getItem('token')

    await apiRequest(
      `/orders/${orderId}/status`,
      'PUT',
      { orderStatus: status },
      token
    )

    setArtisanOrders((previousOrders) =>
      previousOrders.map((order) =>
        order._id === orderId
          ? { ...order, orderStatus: status }
          : order
      )
    )

    alert('Order status updated successfully!')
  } catch (error) {
    alert(error.message)
  }
}
useEffect(() => {
  const fetchMyOrders = async () => {
    try {
      const token = localStorage.getItem('token')

      const result = await apiRequest(
        '/orders/my-orders',
        'GET',
        null,
        token
      )

      setMyOrders(result.orders || result)
    } catch (error) {
      setOrderError(error.message)
    }
  }

  fetchMyOrders()
}, [])
useEffect(() => {
  const fetchMyLearningRequests = async () => {
    try {
      const token = localStorage.getItem('token')

      const result = await apiRequest(
        '/learning/my-requests',
        'GET',
        null,
        token
      )

      setMyLearningRequests(result.requests || result)
    } catch (error) {
      setLearningError(error.message)
    }
  }

  fetchMyLearningRequests()
}, [])
useEffect(() => {
  const fetchArtisanRequests = async () => {
    if (user.role !== 'artisan') return

    try {
      const token = localStorage.getItem('token')

      const result = await apiRequest(
        '/learning/artisan-requests',
        'GET',
        null,
        token
      )

      setArtisanRequests(result.requests || result)
    } catch (error) {
      setArtisanRequestError(error.message)
    }
  }

  fetchArtisanRequests()
}, [user?.role])
useEffect(() => {
  const fetchMyCollaborations = async () => {
    try {
      const token = localStorage.getItem('token')
      const result = await apiRequest(
        '/collaborations/my-collaborations',
        'GET',
        null,
        token
      )
      setMyCollaborations(result.collaborations || result)
    } catch (error) {
      setCollaborationError(error.message)
    }
  }

  if (user.role === 'customer') {
    fetchMyCollaborations()
  }
}, [])
useEffect(() => {
  const fetchArtisanCollaborations = async () => {
    try {
      const token = localStorage.getItem('token')
      const result = await apiRequest(
        '/collaborations/artisan-collaborations',
        'GET',
        null,
        token
      )

      setArtisanCollaborations(result.collaborations || result)
    } catch (error) {
      setArtisanCollaborationError(error.message)
    }
  }

  if (user.role === 'artisan') {
    fetchArtisanCollaborations()
  }
}, [])
useEffect(() => {
  const fetchArtisanReviews = async () => {
    try {
      const artisanId = user.id || user._id

      const result = await apiRequest(
        `/reviews/${artisanId}`
      )

      setArtisanReviews(result.reviews || result)
    } catch (error) {
      setReviewError(error.message)
    }
  }

  if (user.role === 'artisan' && (user.id || user._id)) {
    fetchArtisanReviews()
  }
}, [])
useEffect(() => {
  const fetchArtisanProfile = async () => {
    try {
      setProfileLoading(true)
      const token = localStorage.getItem('token')

      const result = await apiRequest(
        '/artisans/profile',
        'GET',
        null,
        token
      )

      setArtisanProfile(result.profile)
    } catch (error) {
      setProfileError(error.message)
    } finally {
      setProfileLoading(false)
    }
  }

  if (user.role === 'artisan') {
    fetchArtisanProfile()
  }
}, [])
const updateLearningRequest = async (requestId, status) => {
  try {
    const token = localStorage.getItem('token')

    await apiRequest(
      `/learning/${requestId}/status`,
      'PUT',
      { status },
      token
    )

    setArtisanRequests((previousRequests) =>
      previousRequests.map((request) =>
        request._id === requestId
          ? { ...request, status }
          : request
      )
    )

    alert(`Learning request ${status}!`)
  } catch (error) {
    alert(error.message)
  }
}
const updateCollaboration = async (collaborationId, status) => {
  try {
    const token = localStorage.getItem('token')

    await apiRequest(
      `/collaborations/${collaborationId}/status`,
      'PUT',
      { status },
      token
    )

    setArtisanCollaborations((previousCollaborations) =>
      previousCollaborations.map((collaboration) =>
        collaboration._id === collaborationId
          ? { ...collaboration, status }
          : collaboration
      )
    )

    alert(`Collaboration ${status}!`)
  } catch (error) {
    alert(error.message)
  }
}
const submitReview = async (e) => {
  e.preventDefault()

  try {
    const token = localStorage.getItem('token')

    await apiRequest('/reviews', 'POST', {
      artisan: reviewArtisan,
      rating: Number(reviewRating),
      comment: reviewComment
    }, token)

    alert('Review submitted successfully!')

    setReviewArtisan('')
    setReviewRating(5)
    setReviewComment('')
  } catch (error) {
    alert(error.message)
  }
}
const submitArtisanProfile = async (e) => {
  e.preventDefault()
  setProfileLoading(true)
  setProfileError('')

  try {
    const token = localStorage.getItem('token')

    const result = await apiRequest(
      '/artisans/profile',
      'POST',
      {
        craftName: artisanCraftName,
        location: artisanLocation,
        experience: Number(experience),
        story: artisanStory,
        skills: artisanSkills.split(',').map((skill) => skill.trim()),
        profileImage
      },
      token
    )

    setArtisanProfile(result.profile || result)
    alert('Artisan profile saved successfully!')
  } catch (error) {
    setProfileError(error.message)
  } finally {
    setProfileLoading(false)
  }
}
const addToCart = (product) => {
  setCartItems((previousItems) => [...previousItems, product])
  alert(`${product.name} added to cart!`)
}
const handleCheckout = async () => {
  if (cartItems.length === 0) {
    alert('Your cart is empty!')
    return
  }

  const orderItems = cartItems.map((item) => ({
    product: item._id,
    quantity: 1
  }))

  try {
    const token = localStorage.getItem('token')

    const result = await apiRequest(
      '/orders',
      'POST',
      {
        items: orderItems,
        address: 'Bengaluru, Karnataka'
      },
      token
    )

    alert('Order placed successfully!')
    setCartItems([])
  } catch (error) {
    alert(error.message)
  }
}
const showPainting =
  (selectedCraft === 'All' || selectedCraft === 'Traditional Painting') &&
  'Traditional Painting'.toLowerCase().includes(searchTerm.toLowerCase())

const showWood =
  (selectedCraft === 'All' || selectedCraft === 'Wood Carving') &&
  'Wood Carving'.toLowerCase().includes(searchTerm.toLowerCase())

const showHandloom =
  (selectedCraft === 'All' || selectedCraft === 'Handloom Weaving') &&
  'Handloom Weaving'.toLowerCase().includes(searchTerm.toLowerCase())
    // Artisan search and filter
  const filteredArtisans = allArtisans.filter((artisan) => {
    const matchesSearch =
      artisan.craftName?.toLowerCase().includes(artisanSearchTerm.toLowerCase()) ||
      artisan.user?.name?.toLowerCase().includes(artisanSearchTerm.toLowerCase())

    const matchesLocation =
      artisan.location?.toLowerCase().includes(artisanLocationFilter.toLowerCase())

    return matchesSearch && matchesLocation
  })

  return (
    <div className="home-page">
      

      {/* Navigation */}
      <nav className="home-navbar">
        <h1>Kala<span>Setu</span></h1>

        <div>
          <a href="#home">Home</a>
          <a href="#discover">Discover</a>
          <a href="#heritage">Our Heritage</a>
          <a href="#learn">Learn</a>
          <a href="#shop">Shop</a>
          <a href="#my-orders">My Orders</a>
        </div>

        <div>
  <a href="#account">
    <button type="button">My Account</button>
  </a>

  <button type="button" onClick={onLogout}>
    Logout
  </button>
</div>
      </nav>

      {/* Hero Section */}
      
       
<section className="home-hero" id="home">
  <div className="hero-content">
    <p>CELEBRATING THE SOUL OF INDIAN CRAFTS</p>

    <h2>
      Preserving Traditions.
      <br />
      Empowering Artisans.
    </h2>

    <p>
      Every handmade creation carries a story.
      Discover India's beautiful traditional crafts,
      meet the artisans behind them and keep
      our cultural heritage alive.
    </p>

    <button>Explore Our Heritage</button>
  </div>

  <div className="hero-image">
  <img
    src="https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?w=1000"
    alt="Traditional Indian handicrafts"
    onError={(e) => {
      e.currentTarget.alt = "Image could not be loaded"
    }}
  />
</div>
</section>
{user.role === 'customer' && (
  <section className="learning-form-section" id="reviews">
    <h2>Rate and Review an Artisan</h2>

    <form onSubmit={submitReview}>
      <input
        type="text"
        placeholder="Enter Artisan User ID"
        value={reviewArtisan}
        onChange={(e) => setReviewArtisan(e.target.value)}
        required
      />

      <label>Rating (1 to 5 stars)</label>

      <select
        value={reviewRating}
        onChange={(e) => setReviewRating(e.target.value)}
      >
        <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
        <option value="4">⭐⭐⭐⭐ Very Good</option>
        <option value="3">⭐⭐⭐ Good</option>
        <option value="2">⭐⭐ Fair</option>
        <option value="1">⭐ Poor</option>
      </select>

      <textarea
        placeholder="Write your review"
        value={reviewComment}
        onChange={(e) => setReviewComment(e.target.value)}
        required
      />

      <button type="submit">Submit Review</button>
    </form>
  </section>
)}

      {/* Introduction */}
      <section className="heritage-section" id="heritage">
        <p className="section-label">OUR PURPOSE</p>
        <h2>Where Tradition Meets Opportunity</h2>

        <p>
          KalaSetu is a bridge between India's talented artisans
          and the world. We celebrate traditional craftsmanship,
          preserve cultural knowledge and create opportunities
          for artisans to grow.
        </p>
      </section>

      {/* Main Features */}
      <section className="home-features" id="discover">
        <p className="section-label">EXPLORE KALASETU</p>
        <h2>Discover the World of Indian Crafts</h2>

        <div className="feature-grid">

          <div>
            <span>🏺</span>
            <h3>Discover Artisans</h3>
            <p>
              Meet talented craftspeople and explore
              their stories and traditional skills.
            </p>
          </div>

          <div id="learn">
            <span>🧵</span>
            <h3>Learn Traditional Arts</h3>
            <p>
              Learn authentic craft techniques
              directly from experienced artisans.
            </p>
          </div>

          <div id="buy">
            <span>🪔</span>
            <h3>Shop Handmade</h3>
            <p>
              Find unique handmade creations
              and support local artisan businesses.
            </p>
          </div>

          <div>
            <span>🤝</span>
            <h3>Collaborate</h3>
            <p>
              Connect artisans with designers
              and build meaningful partnerships.
            </p>
          </div>

        </div>

        {/* Discover Artisan Profiles */}
        <div className="artisan-discover">
          <h2>Meet Our Talented Artisans</h2>
          <p>Explore the people behind India's beautiful traditions.</p>
          <div className="artisan-filters">
  <input
    type="text"
    placeholder="Search by artisan name or craft..."
    value={artisanSearchTerm}
    onChange={(e) => setArtisanSearchTerm(e.target.value)}
  />

  <input
    type="text"
    placeholder="Filter by location..."
    value={artisanLocationFilter}
    onChange={(e) => setArtisanLocationFilter(e.target.value)}
  />
</div>

          {artisanListError && <p>{artisanListError}</p>}

          <div className="feature-grid">
            {filteredArtisans.map((artisan) => (
              <div key={artisan._id}>
                {artisan.profileImage && (
                  <img
                    src={artisan.profileImage}
                    alt={artisan.craftName}
                    style={{
                      width: '100%',
                      height: '200px',
                      objectFit: 'cover',
                      borderRadius: '10px'
                    }}
                  />
                )}

                <h3>{artisan.craftName}</h3>
                <p>📍 {artisan.location}</p>
                <p>Experience: {artisan.experience} years</p>
                <p>{artisan.story}</p>
                <p>Skills: {artisan.skills?.join(', ')}</p>
                <p>Artisan: {artisan.user?.name || 'KalaSetu Artisan'}</p>
                <button
  onClick={() => {
    alert(
      `Artisan: ${artisan.user?.name || 'KalaSetu Artisan'}\n\n` +
      `Craft: ${artisan.craftName}\n\n` +
      `Location: ${artisan.location}\n\n` +
      `Experience: ${artisan.experience} years\n\n` +
      `Story: ${artisan.story}\n\n` +
      `Skills: ${artisan.skills?.join(', ')}`
    )
  }}
>
  View Full Details
</button>
              </div>
            ))}
          </div>

          {allArtisans.length === 0 && !artisanListError && (
            <p>No artisan profiles available yet.</p>
          )}
        </div>
      </section>

      {/* Cultural Section */}
      <section className="heritage-section">
        <p className="section-label">OUR CULTURAL TREASURES</p>
        <h2>Every Region Has a Story to Tell</h2>

        <p>
          From Karnataka's traditional crafts to the beautiful
          handlooms and art forms of every corner of India,
          KalaSetu brings our diverse heritage together.
        </p>
        <div className="cultural-grid">
  {culturalItems.map((item) => (
    <div className="cultural-card" key={item._id}>
      {item.image && (
        <img
          src={item.image}
          alt={item.craftName}
          style={{
            width: '100%',
            height: '200px',
            objectFit: 'cover',
            borderRadius: '10px'
          }}
        />
      )}

      <h3>{item.title}</h3>
      <p><strong>Craft:</strong> {item.craftName}</p>
      <p><strong>Region:</strong> {item.region}</p>
      <p>{item.description}</p>
      <p><strong>History:</strong> {item.history}</p>
      <p><strong>Techniques:</strong> {item.techniques}</p>
      <button
  onClick={() => {
    alert(
      `${item.title}\n\n` +
      `Craft: ${item.craftName}\n\n` +
      `Region: ${item.region}\n\n` +
      `Description: ${item.description}\n\n` +
      `History: ${item.history}\n\n` +
      `Traditional Techniques: ${item.techniques}`
    )
  }}
>
  Read More
</button>
    </div>
  ))}
</div>

{culturalItems.length === 0 && !culturalError && (
  <p>No cultural information available yet.</p>
)}

{culturalError && <p>{culturalError}</p>}
      </section>
<section className="events-section" id="events">
  {user.role === 'admin' && (
  <div className="admin-event-form">
    <h3>Create a New Event</h3>

  <form onSubmit={editingEventId ? updateEvent : createEvent}> 
      <input
        type="text"
        placeholder="Event Title"
        value={eventForm.title}
        onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
        required
      />

      <textarea
        placeholder="Event Description"
        value={eventForm.description}
        onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })}
        required
      />

      <input
        type="text"
        placeholder="Event Location"
        value={eventForm.location}
        onChange={(e) => setEventForm({ ...eventForm, location: e.target.value })}
        required
      />

      <input
        type="datetime-local"
        value={eventForm.eventDate}
        onChange={(e) => setEventForm({ ...eventForm, eventDate: e.target.value })}
        required
      />

      <input
        type="text"
        placeholder="Event Image URL (optional)"
        value={eventForm.image}
        onChange={(e) => setEventForm({ ...eventForm, image: e.target.value })}
      />

      <input
        type="text"
        placeholder="Event Category"
        value={eventForm.category}
        onChange={(e) => setEventForm({ ...eventForm, category: e.target.value })}
        required
      />

      <button type="submit">
  {editingEventId ? 'Update Event' : 'Publish Event'}
</button>
    </form>
  </div>
)}
  <h2>Upcoming Cultural Events</h2>
  <p>Discover festivals, workshops and celebrations of Indian traditions.</p>

  {eventError && <p>{eventError}</p>}

  <div className="feature-grid">
    {events.map((event) => (
      <div className="event-card" key={event._id}>
        {event.image && (
          <img src={event.image} alt={event.title} />
        )}

        <h3>{event.title}</h3>
        <p>{event.description}</p>
        <p>📍 {event.location}</p>
        <p>📅 {new Date(event.eventDate).toLocaleDateString()}</p>
        <p>Category: {event.category}</p>
        <p>Organiser: {event.organiser?.name || 'KalaSetu Team'}</p>
        {user.role === 'admin' && (
  <button
    type="button"
    onClick={() => {
      setEditingEventId(event._id)

      setEventForm({
        title: event.title || '',
        description: event.description || '',
        location: event.location || '',
        eventDate: event.eventDate
          ? new Date(event.eventDate).toISOString().slice(0, 16)
          : '',
        image: event.image || '',
        category: event.category || ''
      })

      document.querySelector('.admin-event-form')?.scrollIntoView({
  behavior: 'smooth',
  block: 'center'
})
    }}
  >
    Edit Event
  </button>
)}
        {user.role === 'admin' && (
  <button
    onClick={async () => {
      if (!window.confirm('Are you sure you want to delete this event?')) return

      try {
        await apiRequest(`/events/${event._id}`, 'DELETE', null, token)

        setEvents(prev => prev.filter(item => item._id !== event._id))

        alert('Event deleted successfully')
      } catch (error) {
        alert(error.message)
      }
    }}
  >
    Delete Event
  </button>
)}
      </div>
    ))}
  </div>

  {events.length === 0 && !eventError && (
    <p>No upcoming events available yet.</p>
  )}
</section>
{user.role === 'artisan' && (
  <section className="artisan-orders-section" id="artisan-orders">
    <h2>Customer Orders</h2>
    <p>Manage orders placed for your handmade products.</p>

    {artisanOrderError && <p>{artisanOrderError}</p>}

    {artisanOrders.length === 0 && !artisanOrderError && (
      <p>No customer orders yet.</p>
    )}

    {artisanOrders.map((order) => (
      <div className="order-card" key={order._id}>
        <h3>Order ID: {order._id}</h3>
        <p>Total Amount: ₹{order.totalAmount}</p>
        <p>Order Status: {order.orderStatus}</p>
        <div>
  <button onClick={() => updateOrderStatus(order._id, 'Pending')}>
    Pending
  </button>

  <button onClick={() => updateOrderStatus(order._id, 'Shipped')}>
    Shipped
  </button>

  <button onClick={() => updateOrderStatus(order._id, 'Delivered')}>
    Delivered
  </button>
</div>
        <p>Payment Status: {order.paymentStatus}</p>
      </div>
    ))}
  </section>
)}
{user.role === 'admin' && (
  <section className="admin-dashboard" id="admin-dashboard">
    <h2>Admin Dashboard</h2>
    {dashboardStatsError && <p>{dashboardStatsError}</p>}

{dashboardStats && (
  <div className="admin-stats">
    <div>
      <h3>Total Users</h3>
      <p>{dashboardStats.totalUsers}</p>
    </div>

    <div>
      <h3>Total Artisans</h3>
      <p>{dashboardStats.totalArtisans}</p>
    </div>

    <div>
      <h3>Total Customers</h3>
      <p>{dashboardStats.totalCustomers}</p>
    </div>

    <div>
      <h3>Total Products</h3>
      <p>{dashboardStats.totalProducts}</p>
    </div>

    <div>
      <h3>Total Orders</h3>
      <p>{dashboardStats.totalOrders}</p>
    </div>
  </div>
)}
<h3>All Customer Orders</h3>

{adminOrderError && <p>{adminOrderError}</p>}

{adminOrders.length === 0 && !adminOrderError && (
  <p>No customer orders available yet.</p>
)}

<div className="feature-grid">
  {adminOrders.map((order) => (
    <div className="event-card" key={order._id}>
      <h3>Order #{order._id.slice(-6)}</h3>

      <p>Customer: {order.customer?.name || 'Unknown'}</p>
      <p>Email: {order.customer?.email || 'N/A'}</p>
      <p>Total Amount: ₹{order.totalAmount}</p>
      <p>Order Status: {order.orderStatus}</p>
      <p>Payment Status: {order.paymentStatus}</p>
      <p>Address: {order.address}</p>
    </div>
  ))}
</div>
    <p>Manage and monitor KalaSetu users.</p>

    {adminError && <p>{adminError}</p>}

    <h3>Registered Users ({adminUsers.length})</h3>

    {adminUsers.map((adminUser) => (
      <div className="admin-user-card" key={adminUser._id}>
        <h4>{adminUser.name}</h4>
        <p>Email: {adminUser.email}</p>
        <p>Role: {adminUser.role}</p>
        {adminUser.role !== 'admin' && (
  <button
    onClick={async () => {
      if (!window.confirm(`Delete ${adminUser.name}'s account?`)) return

      try {
        const token = localStorage.getItem('token')

        await apiRequest(
          `/admin/users/${adminUser._id}`,
          'DELETE',
          null,
          token
        )

        setAdminUsers((previousUsers) =>
          previousUsers.filter((u) => u._id !== adminUser._id)
        )

        alert('User deleted successfully!')
      } catch (error) {
        alert(error.message)
      }
    }}
  >
    Delete User
  </button>
)}
      </div>
    ))}

    {adminUsers.length === 0 && !adminError && (
      <p>No registered users found.</p>
    )}
    <h3>All Listed Products ({adminProducts.length})</h3>

{adminProductError && <p>{adminProductError}</p>}

<div className="feature-grid">
  {adminProducts.map((product) => (
    <div className="admin-product-card" key={product._id}>
      {product.image && (
        <img src={product.image} alt={product.name} />
      )}

      <h4>{product.name}</h4>
      <p>{product.description}</p>
      <p>Price: ₹{product.price}</p>
      <p>Category: {product.category}</p>
      <p>Stock: {product.stock}</p>
      <button
  onClick={async () => {
    if (!window.confirm(`Delete ${product.name}?`)) return

    try {
      const token = localStorage.getItem('token')

      await apiRequest(
        `/admin/products/${product._id}`,
        'DELETE',
        null,
        token
      )

      setAdminProducts((previousProducts) =>
        previousProducts.filter((p) => p._id !== product._id)
      )

      alert('Product deleted successfully!')
    } catch (error) {
      alert(error.message)
    }
  }}
>
  Delete Product
</button>
    </div>
  ))}
</div>

{adminProducts.length === 0 && !adminProductError && (
  <p>No products listed yet.</p>
)}
  </section>
)}
{/* Traditional Art Forms Gallery */}

<section className="craft-gallery" id="crafts">

  <p className="section-label">INDIA'S LIVING HERITAGE</p>

  <h2>Explore Traditional Art Forms</h2>

  <p className="gallery-description">
    Discover the beautiful crafts, artistic traditions
    and cultural treasures of different regions of India.
  </p>

  <div className="craft-grid">

    <div className="craft-card">
      <img
        src="https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=700"
        alt="Traditional Indian painting"
      />
      <div className="craft-info">
        <h3>Traditional Painting</h3>
        <p>India</p>
      </div>
    </div>

    <div className="craft-card">
      <img
        src="https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?w=700"
        alt="Handmade art and crafts"
      />
      <div className="craft-info">
        <h3>Handmade Crafts</h3>
        <p>Indian Heritage</p>
      </div>
    </div>

    <div className="craft-card">
      <img
        src="https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=700"
        alt="Creative traditional craftsmanship"
      />
      <div className="craft-info">
        <h3>Artisan Creations</h3>
        <p>Indian Traditions</p>
      </div>
    </div>

  </div>

</section>

{/* Featured Artisans */}

<section className="artisan-section" id="artisans">

  <p className="section-label">THE HANDS BEHIND THE ART</p>

  <h2>Meet Our Artisans</h2>

  <p className="artisan-description">
    Every artisan has a unique journey.
    Meet the talented people preserving India's traditions.
  </p>

  <div className="artisan-grid">

    <div className="artisan-card">
      <img
        src="https://maithilii.com/images/artisans/artist14.jpg"
        alt="Artisan portrait"
      />
      <div className="artisan-info">
        <h3>Meera Devi</h3>
        <p>Traditional Painting</p>
        <span>Madhubani, Bihar</span>
        <p>Preserving traditional painting techniques.</p>
      </div>
    </div>

    <div className="artisan-card">
      <img
        src="https://www.arumbavurwoodcarvings.com/site-content/2025/01/image-63-1.jpg"
        alt="Artisan portrait"
      />
      <div className="artisan-info">
        <h3>Ravi Kumar</h3>
        <p>Wood Carving</p>
        <span>Mysuru, Karnataka</span>
        <p>Creating beautiful handmade wooden art.</p>
      </div>
    </div>

    <div className="artisan-card">
      <img
        src="https://www.designgaatha.com/cdn/shop/collections/Gemini_Generated_Image_ebrjzzebrjzzebrj.png?crop=center&height=1200&v=1775048127&width=1200"
        alt="Artisan portrait"
      />
      <div className="artisan-info">
        <h3>Ananya Sharma</h3>
        <p>Handloom Weaving</p>
        <span>Varanasi, Uttar Pradesh</span>
        <p>Celebrating India's traditional handloom heritage.</p>
      </div>
    </div>

  </div>

</section>

{/* Discover Artisans Section */}
<section className="discover-section" id="discover">
  <p className="section-label">EXPLORE INDIAN CRAFTS</p>
  <h2>Discover Our Artisans</h2>
  <p className="discover-description">
    Explore talented artisans and discover the beautiful traditions
    behind their handmade creations.
  </p>

<div className="discover-search">
  <input
    type="text"
    placeholder="Search for a traditional craft..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />

  <select
    value={selectedCraft}
    onChange={(e) => setSelectedCraft(e.target.value)}
  >
    <option value="All">All Crafts</option>
    <option value="Traditional Painting">Traditional Painting</option>
    <option value="Wood Carving">Wood Carving</option>
    <option value="Handloom Weaving">Handloom Weaving</option>
  </select>
</div>

  <div className="discover-grid">
    {showPainting && (
    <div className="discover-card">
      <h3>Traditional Painting</h3>
      <p>Explore beautiful paintings created by skilled Indian artists.</p>
    </div>
    )}
    {showWood && (
    <div className="discover-card">
      <h3>Wood Carving</h3>
      <p>Discover handmade wooden crafts inspired by Indian culture.</p>
    </div>
    )}
    {showHandloom && (
    <div className="discover-card">
      <h3>Handloom Weaving</h3>
      <p>Explore traditional fabrics woven by village artisans.</p>
    </div>
    )}
  </div>
</section>

{/* LEARN TRADITIONAL ARTS */}
<section className="learn-section" id="learn">
  <p className="section-label">LEARN FROM THE MASTERS</p>
  <h2>Learn Traditional Arts</h2>
  <p className="learn-description">
    Learn India's beautiful traditional crafts directly from skilled artisans.
  </p>

  <div className="learn-grid">
    <div className="learn-card">
      <h3>Madhubani Painting</h3>
      <p>Learn traditional painting techniques from experienced artists.</p>
      <span>Mode: Online / Offline</span>
     <button
  type="button"
  onClick={() => setSelectedCourse('Madhubani Painting')}
>
  Request to Learn
</button>
    </div>

    <div className="learn-card">
      <h3>Wood Carving</h3>
      <p>Discover the art of creating beautiful wooden designs.</p>
      <span>Mode: Offline</span>
      <button
  type="button"
  onClick={() => setSelectedCourse('Wood Carving')}
>
  Request to Learn
</button>
    </div>

    <div className="learn-card">
      <h3>Handloom Weaving</h3>
      <p>Understand traditional weaving and create your own designs.</p>
      <span>Mode: Online / Offline</span>
      <button
  type="button"
  onClick={() => setSelectedCourse('Handloom Weaving')}
>
  Request to Learn
</button>
    </div>
  </div>

{selectedCourse && (
  <div className="learning-form">
    <h2>Request to Learn</h2>
    <h3>{selectedCourse}</h3>

    
<form onSubmit={async (e) => {
  e.preventDefault()

  try {
    const token = localStorage.getItem('token')

    const result = await apiRequest('/learning', 'POST', {
  artisan: artisanId,
  craftName: selectedCourse,
  message: learningMessage,
  learningMode
}, token)

console.log('Learning request response:', result)

    alert('Learning request submitted successfully!')
    setSelectedCourse('')
    setArtisanId('')
    setLearningMessage('')
    setLearningMode('Online')
  } catch (error) {
    alert(error.message)
  }
}}>
  <label>Select Artisan</label>
  <select
    value={artisanId}
    onChange={(e) => setArtisanId(e.target.value)}
    required
  >
    <option value="">Choose an artisan</option>
    {allArtisans.map((artisan) => (
  <option
    key={artisan.user?._id}
    value={artisan.user?._id}
  >
    {artisan.user?.name} - {artisan.craftName}
  </option>
))}
  </select>

  <label>Learning Mode</label>
  <select
    value={learningMode}
    onChange={(e) => setLearningMode(e.target.value)}
    required
  >
    <option value="Online">Online</option>
    <option value="Offline">Offline</option>
  </select>

  <textarea
    placeholder="Why do you want to learn this craft?"
    value={learningMessage}
    onChange={(e) => setLearningMessage(e.target.value)}
    required
  />

  <button type="submit">Submit Request</button>

  <button
    type="button"
    onClick={() => setSelectedCourse('')}
  >
    Cancel
  </button>
</form>
  </div>
)}

</section>

{/* SHOP HANDMADE SECTION */}
<section className="shop-section" id="shop">
  <p className="section-label">MADE WITH LOVE AND TRADITION</p>
  <h2>Shop Handmade Creations</h2>
  <div className="cart-summary">
  <h3>🛒 My Cart</h3>
  <p>Total Items: {cartItems.length}</p>
  <p>
    Total Amount: ₹
    {cartItems.reduce((total, item) => total + Number(item.price), 0)}
  </p>
</div>
{cartItems.map((item, index) => (
  <div key={`${item._id}-${index}`} className="cart-item">
    <p>{item.name} — ₹{item.price}</p>

    <button
      type="button"
      onClick={() => {
        setCartItems((previousItems) =>
          previousItems.filter((_, i) => i !== index)
        )
      }}
      
    >
      Remove
    </button>
  </div>
))}
<button
  type="button"
  onClick={handleCheckout}
  disabled={cartItems.length === 0}
>
  Proceed to Checkout
</button>
  <p className="shop-description">
    Bring home beautiful handmade creations crafted by India's talented artisans.
  </p>

<div className="shop-grid">
  {productError && <p>{productError}</p>}

  {products.length === 0 && !productError && (
    <p>No products available yet.</p>
  )}

  {products.map((product) => (
    <div className="product-card" key={product._id}>
      <img
        src={product.image || 'https://placehold.co/600x400?text=Handmade+Craft'}
        alt={product.name}
      />

      <div className="product-info">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <h4>₹{product.price}</h4>
        <button
  type="button"
  onClick={() => addToCart(product)}
>
  Add to Cart
</button>
      </div>
    </div>
  ))}
</div>
</section>
<section className="orders-section" id="my-orders">
  <p className="section-label">YOUR KALASETU PURCHASES</p>
  <h2>My Orders</h2>

  {orderError && <p>{orderError}</p>}

  {myOrders.length === 0 && !orderError && (
    <p>You haven't placed any orders yet.</p>
  )}

  <div className="orders-grid">
    {myOrders.map((order) => (
      <div className="order-card" key={order._id}>
        <h3>Order #{order._id.slice(-6)}</h3>
        <p>Amount: ₹{order.totalAmount}</p>
        <p>Order Status: {order.orderStatus}</p>
        <p>Payment Status: {order.paymentStatus}</p>

        <h4>Items:</h4>
        {order.items.map((item, index) => (
          <p key={index}>
            {item.product?.name || 'Product'} — Quantity: {item.quantity}
          </p>
        ))}
      </div>
    ))}
  </div>
</section>

<section className="collaborate-section" id="collaborate">
  <h2>Collaborate with Artisans</h2>
  <p>
    Have a creative idea? Connect with traditional artisans
    and bring your vision to life.
  </p>

  <div className="collaborate-card">
    <h3>Send a Collaboration Proposal</h3>

    <form onSubmit={(e) => {
      e.preventDefault()
      alert('Your collaboration proposal has been submitted!')
      e.target.reset()
    }}>
      <label>Your Name</label>
      <input
        type="text"
        placeholder="Enter your name"
        required
      />

      <label>Email Address</label>
      <input
        type="email"
        placeholder="Enter your email"
        required
      />

      <label>Type of Collaboration</label>
      <select required defaultValue="">
        <option value="" disabled>Select collaboration type</option>
        <option>Custom Craft Design</option>
        <option>Business Partnership</option>
        <option>Art Exhibition</option>
        <option>Other</option>
      </select>

      <label>Proposed Budget (₹)</label>
      <input
        type="number"
        placeholder="Enter your budget"
        min="1"
        required
      />

      <label>Describe Your Idea</label>
      <textarea
        placeholder="Tell us about your collaboration idea..."
        rows="4"
        required
      />

      <button type="submit">Send Proposal</button>
    </form>
  </div>
</section>

<section className="account-section" id="account">
  <h2>My Account</h2>
  <p>Welcome to your KalaSetu account!</p>
<div className="account-options">
  
<div className="account-option">
  <h3>My Learning Requests</h3>

  {learningError && <p>{learningError}</p>}

  {myLearningRequests.length === 0 && !learningError && (
    <p>No learning requests yet.</p>
  )}

  {myLearningRequests.map((request) => (
    <div key={request._id}>
      <p>Craft: {request.craftName}</p>
      <p>Status: {request.status}</p>
      <p>Message: {request.message || 'No message'}</p>
    </div>
  ))}
</div>

   <div className="account-option">
  <h3>My Collaborations</h3>

  {collaborationError && <p>{collaborationError}</p>}

  {myCollaborations.length === 0 && !collaborationError && (
    <p>No collaborations yet.</p>
  )}

  {myCollaborations.map((collaboration) => (
    <div key={collaboration._id}>
      <p>Title: {collaboration.title}</p>
      <p>Description: {collaboration.description}</p>
      <p>Status: {collaboration.status}</p>
      <p>Budget: ₹{collaboration.budget || 'Not specified'}</p>
    </div>
  ))}
</div>
    <div className="account-option">
      <h3>My Profile</h3>
      <p>Name: {user.name || 'Not available'}</p>
      <p>Email: {user.email || 'Not available'}</p>
    </div>
  </div>
</section>
{user.role === 'customer' && (
  <section className="learning-form-section" id="collaboration-request">
    <h2>Propose a Collaboration</h2>

    <form onSubmit={async (e) => {
      e.preventDefault()

      try {
        const token = localStorage.getItem('token')

        await apiRequest('/collaborations', 'POST', {
          artisan: collaborationArtisan,
          title: collaborationTitle,
          description: collaborationDescription,
          budget: Number(collaborationBudget)
        }, token)

        alert('Collaboration proposal sent successfully!')

        setCollaborationTitle('')
        setCollaborationDescription('')
        setCollaborationArtisan('')
        setCollaborationBudget('')
      } catch (error) {
        alert(error.message)
      }
    }}>
      <input
        type="text"
        placeholder="Enter collaboration title"
        value={collaborationTitle}
        onChange={(e) => setCollaborationTitle(e.target.value)}
        required
      />

      <textarea
        placeholder="Describe your collaboration idea"
        value={collaborationDescription}
        onChange={(e) => setCollaborationDescription(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Enter Artisan User ID"
        value={collaborationArtisan}
        onChange={(e) => setCollaborationArtisan(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Enter your budget (₹)"
        value={collaborationBudget}
        onChange={(e) => setCollaborationBudget(e.target.value)}
      />

      <button type="submit">Send Collaboration Proposal</button>
    </form>
  </section>
)}
{user.role === 'artisan' && (
  <section className="learning-form-section" id="artisan-profile">
    <h2>Create Your Artisan Profile</h2>

    {profileError && <p>{profileError}</p>}

    <form onSubmit={submitArtisanProfile}>
      <input
        type="text"
        placeholder="Your craft specialization"
        value={artisanCraftName}
onChange={(e) => setArtisanCraftName(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Your location"
        value={artisanLocation}
        onChange={(e) => setArtisanLocation(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Years of experience"
        value={experience}
        onChange={(e) => setExperience(e.target.value)}
        required
      />

      <textarea
        placeholder="Tell your artisan story"
        value={artisanStory}
        onChange={(e) => setArtisanStory(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Your skills (separate with commas)"
        value={artisanSkills}
        onChange={(e) => setArtisanSkills(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Profile image URL (optional)"
        value={profileImage}
        onChange={(e) => setProfileImage(e.target.value)}
      />

      <button type="submit" disabled={profileLoading}>
        {profileLoading ? 'Saving...' : 'Save Artisan Profile'}
      </button>
    </form>
  </section>
)}
{user.role === 'artisan' && (
  <section className="account-section">
    <h2>My Artisan Profile</h2>

    {profileLoading && <p>Loading profile...</p>}

    {profileError && <p>{profileError}</p>}

    {artisanProfile && (
      <div className="account-option">
        <h3>{artisanProfile.craftName}</h3>
        <p>Location: {artisanProfile.location}</p>
        <p>Experience: {artisanProfile.experience} years</p>
        <p>Story: {artisanProfile.story}</p>
        <p>Skills: {artisanProfile.skills?.join(', ')}</p>
      </div>
    )}
  </section>
)}
<section className="dashboard-section" id="artisan-dashboard">
  <h2>Artisan Dashboard</h2>
  <p>Manage your craft business and track your growth.</p>
<div className="artisan-learning-requests">
  <h3>Incoming Learning Requests</h3>

  {artisanRequestError && <p>{artisanRequestError}</p>}

  {artisanRequests.length === 0 && !artisanRequestError && (
    <p>No incoming learning requests yet.</p>
  )}

  {artisanRequests.map((request) => (
  <div className="order-card" key={request._id}>
    <h4>{request.craftName}</h4>

    <p>Message: {request.message || 'No message'}</p>

    <p>Status: {request.status}</p>

    {request.status === 'Pending' && (
      <>
        <button
          type="button"
          onClick={() => updateLearningRequest(request._id, 'Accepted')}
        >
          Accept
        </button>

        <button
          type="button"
          onClick={() => updateLearningRequest(request._id, 'Rejected')}
        >
          Reject
        </button>
      </>
    )}
  </div>
))}
<div className="artisan-learning-requests">
  <h3>Incoming Collaboration Proposals</h3>

  {artisanCollaborationError && <p>{artisanCollaborationError}</p>}

  {artisanCollaborations.length === 0 && !artisanCollaborationError && (
    <p>No collaboration proposals yet.</p>
  )}

  {artisanCollaborations.map((collaboration) => (
    <div className="order-card" key={collaboration._id}>
      <h4>{collaboration.title}</h4>
      <p>Description: {collaboration.description}</p>
      <p>Budget: ₹{collaboration.budget || 'Not specified'}</p>
      <p>Status: {collaboration.status}</p>
      {collaboration.status === 'Pending' && (
  <>
    <button
      type="button"
      onClick={() => updateCollaboration(collaboration._id, 'Accepted')}
    >
      Accept
    </button>

    <button
      type="button"
      onClick={() => updateCollaboration(collaboration._id, 'Rejected')}
    >
      Reject
    </button>
  </>
)}
    </div>
  ))}
  <div className="artisan-learning-requests">
  <h3>Customer Reviews and Ratings</h3>

  {reviewError && <p>{reviewError}</p>}

  {artisanReviews.length === 0 && !reviewError && (
    <p>No customer reviews yet.</p>
  )}

  {artisanReviews.map((review) => (
    <div className="order-card" key={review._id}>
      <h4>Rating: {'⭐'.repeat(review.rating)}</h4>
      <p>{review.comment || 'No comment provided'}</p>
    </div>
  ))}
</div>
</div>
</div>
  <div className="dashboard-grid">
    <div className="dashboard-card">
      <h3>My Products</h3>
      <p>Manage your handmade products.</p>
      <span>View Products →</span>
    </div>

    <div className="dashboard-card">
      <h3>Customer Orders</h3>
      <p>Track and manage customer orders.</p>
      <span>View Orders →</span>
    </div>

    <div className="dashboard-card">
      <h3>Learning Requests</h3>
      <p>Manage requests from students.</p>
      <span>View Requests →</span>
    </div>

    <div className="dashboard-card">
      <h3>Collaborations</h3>
      <p>Review collaboration proposals.</p>
      <span>View Proposals →</span>
    </div>

    <div className="dashboard-card">
      <h3>Earnings Overview</h3>
      <p>Keep track of your business earnings.</p>
      <span>View Earnings →</span>
    </div>

    <div className="dashboard-card">
  <h3>Growth Analytics</h3>
  <p>Track your artisan business performance.</p>

  {growthError && <p>{growthError}</p>}

  {growthData ? (
    <>
      <p>Growth Score: <strong>{growthData.growthScore ?? 0}</strong></p>
      <p>Profile Completeness: {growthData.profileCompleteness ?? 0}%</p>
      <p>Profile Views: {growthData.profileViews ?? 0}</p>
      <p>Conversion Rate: {growthData.conversionRate ?? 0}%</p>
      <p>Response Time: {growthData.responseTime ?? 0}</p>
      <p>Portfolio Freshness: {growthData.portfolioFreshness ?? 0}</p>

      <h4>Growth Tips</h4>
      {growthData.tips?.length > 0 ? (
        <ul>
          {growthData.tips.map((tip, index) => (
            <li key={index}>{tip}</li>
          ))}
        </ul>
      ) : (
        <p>No growth tips available yet.</p>
      )}
    </>
  ) : (
    !growthError && <p>Loading growth analytics...</p>
  )}
    </div>
  </div>
</section>

      {/* Footer */}
      <footer className="home-footer">
        <h2>KalaSetu</h2>
        <p>Connecting hands, preserving heritage.</p>
        <p>Made with love for Indian artisans.</p>
      </footer>

    </div>
  )
}

export default Home

