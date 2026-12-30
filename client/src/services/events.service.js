import { EVENT_CATEGORIES, MOCK_EVENTS } from '../data/events.mock.js';
import { apiRequest } from './api.js';

/**
 * Toggle to `false` once the corresponding Express + MongoDB endpoints are live.
 * All UI pages consume these functions so switching to real APIs stays isolated here.
 */
const USE_MOCK_DATA = true;

const sortByStartDate = (items) =>
  [...items].sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());

const matchesDatePreset = (isoDate, preset) => {
  if (!preset || preset === 'any') {
    return true;
  }

  const eventDate = new Date(isoDate);
  const now = new Date();
  const diffDays = (eventDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);

  if (preset === 'today') {
    return eventDate.toDateString() === now.toDateString();
  }
  if (preset === 'week') {
    return diffDays >= -1 && diffDays <= 7;
  }
  if (preset === 'month') {
    return diffDays >= -1 && diffDays <= 31;
  }
  return true;
};

const filterMockEvents = (filters = {}) => {
  const { q = '', city = '', category = '', date = 'any', featured, college } = filters;
  const query = q.trim().toLowerCase();
  const cityQuery = city.trim().toLowerCase();
  const categoryQuery = category.trim().toLowerCase();

  const filtered = MOCK_EVENTS.filter((event) => {
    if (query) {
      const haystack = `${event.title} ${event.category} ${event.venue} ${event.organizer} ${event.city}`.toLowerCase();
      if (!haystack.includes(query)) {
        return false;
      }
    }

    if (cityQuery && !event.city.toLowerCase().includes(cityQuery)) {
      return false;
    }

    if (categoryQuery && categoryQuery !== 'all' && event.categoryKey !== categoryQuery) {
      return false;
    }

    if (!matchesDatePreset(event.startDate, date)) {
      return false;
    }

    if (featured === true && !event.featured) {
      return false;
    }

    if (college === true && !event.isCollegeEvent) {
      return false;
    }

    return true;
  });

  return sortByStartDate(filtered);
};

export async function getCategories(signal) {
  if (USE_MOCK_DATA) {
    return EVENT_CATEGORIES;
  }

  const response = await apiRequest('/categories', { signal });
  return response?.data ?? [];
}

export async function getEvents(filters = {}, signal) {
  if (USE_MOCK_DATA) {
    return filterMockEvents(filters);
  }

  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '' && value !== 'any') {
      params.set(key, String(value));
    }
  });

  const queryString = params.toString();
  const response = await apiRequest(`/events${queryString ? `?${queryString}` : ''}`, { signal });
  return response?.data ?? [];
}

export async function getEventById(id, signal) {
  if (USE_MOCK_DATA) {
    return MOCK_EVENTS.find((event) => event.id === id) ?? null;
  }

  const response = await apiRequest(`/events/${encodeURIComponent(id)}`, { signal });
  return response?.data ?? null;
}

export async function getLandingPageData(signal) {
  if (USE_MOCK_DATA) {
    const sorted = sortByStartDate(MOCK_EVENTS);
    return {
      categories: EVENT_CATEGORIES,
      featuredEvents: sorted.filter((event) => event.featured).slice(0, 3),
      upcomingEvents: sorted.filter((event) => !event.featured).slice(0, 3),
      collegeEvents: sorted.filter((event) => event.isCollegeEvent).slice(0, 3),
    };
  }

  const [categories, featuredEvents, upcomingEvents, collegeEvents] = await Promise.all([
    getCategories(signal),
    getEvents({ featured: true }, signal),
    getEvents({}, signal),
    getEvents({ college: true }, signal),
  ]);

  return {
    categories,
    featuredEvents: featuredEvents.slice(0, 3),
    upcomingEvents: upcomingEvents.slice(0, 3),
    collegeEvents: collegeEvents.slice(0, 3),
  };
}
