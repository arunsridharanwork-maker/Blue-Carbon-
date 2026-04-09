const API_BASE = "/api";

async function request(path, opts = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    credentials: "same-origin",
    ...opts,
    headers: { "Content-Type": "application/json", ...opts.headers },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
}

// Auth
export const sendOtp = (body) => request("/auth/send-otp", { method: "POST", body: JSON.stringify(body) });
export const verifyOtp = (body) => request("/auth/verify-otp", { method: "POST", body: JSON.stringify(body) });
export const checkAuth = () => request("/auth/me");
export const logout = () => request("/auth/logout", { method: "POST" });

// Data
export const getSummary = () => request("/data/summary");
export const getSectorEmissions = () => request("/data/sector-emissions");
export const getAdoptionTrends = () => request("/data/adoption-trends");
export const getCreditAnalysis = () => request("/data/carbon-credit-analysis");
export const getTopCorporates = () => request("/data/top-corporates");
export const getAllCompanies = () => request("/data/all-companies");
export const getVisitorsCount = () => request("/data/visitors-count");

// Reports
export const getReports = (params = {}) => {
  const qs = new URLSearchParams(params).toString();
  return request(`/reports?${qs}`);
};

// Downloads
export const getDownloadsList = () => request("/downloads/list");
export const getLocalReports = () => request("/downloads/local-reports");
