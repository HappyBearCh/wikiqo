import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site used to mirror Wikipedia under /wiki/. Each of those pages has an
  // exact equivalent on Wikipedia, so old links go there. Redirects are
  // resolved by the router before any page and cost no function invocation.
  //
  // The other removed pages (/wikiqorgi, /search) have no equivalent and are
  // deliberately left to 404. Sending them to the home page made Google treat
  // them as soft 404s, which keeps dead URLs in its reports for longer.
  async redirects() {
    return [
      // :slug+ rather than :slug, for titles with a slash such as AC/DC.
      {
        source: "/wiki/:slug+",
        destination: "https://en.wikipedia.org/wiki/:slug+",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
