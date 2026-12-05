export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    console.log(JSON.stringify({
      ip: request.headers.get("cf-connecting-ip"),
      country: request.cf?.country,
      method: request.method,
      path: url.pathname,
      ua: request.headers.get("user-agent"),
    }));
    return env.ASSETS.fetch(request);
  },
};