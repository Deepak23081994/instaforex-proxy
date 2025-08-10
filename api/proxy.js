import fetch from 'node-fetch';

export default async function handler(req, res) {
  try {
    const baseUrl = "https://trade.instaforex.com/";
    const response = await fetch(baseUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/115 Safari/537.36"
      }
    });

    let html = await response.text();

    // <header> tag remove karo
    html = html.replace(/<header[\s\S]*?<\/header>/i, '');

    // Relative URLs ko absolute me convert karo
    html = html.replace(/(href|src)=["'](.*?)["']/gi, (match, attr, url) => {
      if (/^https?:\/\//i.test(url)) return match; // already full URL
      if (url.startsWith('/')) {
        return `${attr}="${baseUrl}${url.substring(1)}"`;
      }
      return `${attr}="${baseUrl}${url}"`;
    });

    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.send(html);

  } catch (err) {
    res.status(500).send("Error loading page: " + err.message);
  }
}
