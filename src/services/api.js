
export const API_BASE_URL =
  "https://kmr-csc-backend-12.onrender.com/api";

async function getData(endpoint) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`);

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  return response.json();
}

// Services
export function getServices() {
  return getData("/services/");
}

export function getService(id) {
  return getData(`/services/${id}/`);
}

// Notices
export function getNotices() {
  return getData("/notices/");
}

// Blogs
export function getBlogs() {
  return getData("/blogs/");
}

export function getBlog(slug) {
  return getData(`/blogs/${encodeURIComponent(slug)}/`);
}

// Website Information
export function getSiteInformation() {
  return getData("/site-info/");
}

// Blood Donation Places
export function getBloodDonationPlaces() {
  return getData("/blood-donation-places/");
}

// Demo Classes
export function getDemoClasses() {
  return getData("/demo-classes/");
}

// Study & Village Updates
export function getStudyVillageUpdates() {
  return getData("/study-village-updates/");
}

// Advertisements
export function getAdvertisements() {
  return getData("/advertisements/");
}
