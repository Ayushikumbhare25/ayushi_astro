const localHosts = ["localhost", "127.0.0.1", "::1"];

export const API_URL = localHosts.includes(window.location.hostname)
  ? "http://localhost:5247"
  : "https://ambiguity-maggot-epiphany.ngrok-free.dev";

// export const API_URL = process.env.REACT_APP_API_URL;