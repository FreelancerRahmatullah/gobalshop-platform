import { useEffect } from 'react';

export default function useSeo({ title, description, keywords, canonicalPath = '/' }) {
  useEffect(() => {
    // ১. পেজ টাইটেল আপডেট
    if (title) {
      document.title = `${title} | GobalShop.com`;
    }

    // ২. Meta Description আপডেট
    if (description) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', description);

      let ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute('content', description);
    }

    // ৩. Meta Keywords আপডেট
    if (keywords) {
      let metaKeys = document.querySelector('meta[name="keywords"]');
      if (metaKeys) metaKeys.setAttribute('content', keywords);
    }

    // ৪. Canonical URL ও OG Title আপডেট
    const fullUrl = `https://gobalshop.com${canonicalPath}`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', fullUrl);

    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle && title) ogTitle.setAttribute('content', `${title} | GobalShop.com`);
  }, [title, description, keywords, canonicalPath]);
}
