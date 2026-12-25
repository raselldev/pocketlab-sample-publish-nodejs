import { greeting } from "./greeting.js";

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/api/hello") {
      return Response.json({ message: greeting(url.searchParams.get("name")) });
    }
    return Response.json({ error: "Not found" }, { status: 404 });
  },
};
