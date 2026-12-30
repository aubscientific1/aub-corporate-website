
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Redirect the old Cloudflare Workers address
    // to the official AUB corporate domain.
    if (
      url.hostname ===
      "aub-corporate-website.aubscientific.workers.dev"
    ) {
      url.protocol = "https:";
      url.hostname = "aubscientific.com";
      url.port = "";

      return Response.redirect(url.toString(), 301);
    }

    // Serve the existing AUB website assets normally.
    return env.ASSETS.fetch(request);
  },
};
