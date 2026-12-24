import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname, search, hash } = useLocation();

  useLayoutEffect(() => {
    // ব্রাউজারের পুরানো স্ক্রল পজিশন মনে রাখার ফিচার বন্ধ করা
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    // কোনো নির্দিষ্ট #section লিংক না থাকলে পেজকে একদম উপরে নিয়ে যাওয়া
    if (!hash) {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;

      // অ্যাসিঙ্ক্রোনাস রেন্ডারিং বা মোবাইল অ্যাপের জন্য দ্বিতীয়বার নিশ্চিত করা
      const timer = setTimeout(() => {
        window.scrollTo(0, 0);
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      }, 50);

      return () => clearTimeout(timer);
    }
  }, [pathname, search, hash]);

  return null;
}
