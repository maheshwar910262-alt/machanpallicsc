
export const API_BASE_URL =
  "https://kmr-csc-backend-12.onrender.com/api";

async function getData(endpoint) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`);

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  return response.json();
}

export function getServices() {
  return getData("/services/");
}

export function getService(id) {
  return getData(`/services/${id}/`);
}

export function getNotices() {
  return getData("/notices/");
}

export function getBlogs() {
  return getData("/blogs/");
}

export function getBlog(slug) {
  return getData(`/blogs/${encodeURIComponent(slug)}/`);
}

export function getSiteInformation() {
  return getData("/site-info/");
}

export function getBloodDonationPlaces() {
  return getData("/blood-donation-places/");
}

export function getDemoClasses() {
  return getData("/demo-classes/");
}
