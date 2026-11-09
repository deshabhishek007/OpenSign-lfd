import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { getRuntimeConfig } from "../constant/runtimeConfig";
const Footer = () => {
  const appName = "Legal Data Forensic Sign";
  const { t } = useTranslation();
  const [showButton, setShowButton] = useState(false);

  const handleScroll = () => {
    const scrollContainer = document.getElementById("renderList");
    const scrollTop = scrollContainer
      ? scrollContainer.scrollTop
      : window.scrollY;
    if (scrollTop >= 50) {
      setShowButton(true);
    } else {
      setShowButton(false);
    }
  };

  const scrollToTop = () => {
    const scrollContainer = document.getElementById("renderList");
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches
      ? "auto"
      : "smooth";
    if (scrollContainer) {
      scrollContainer.scrollTo({ top: 0, behavior });
    } else {
      window.scrollTo({ top: 0, behavior });
    }
    setShowButton(false);
  };

  useEffect(() => {
    const scrollContainer = document.getElementById("renderList");
    const scrollTarget = scrollContainer || window;
    scrollTarget.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      scrollTarget.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <footer className="op-footer op-footer-center py-3 bg-base-300 text-base-content text-center text-[13px]">
        <aside>
          <p>
            {t("all-right")} &copy; {new Date().getFullYear()} &nbsp;
            <span>{appName}</span>
          </p>
        </aside>
      </footer>
      <button
        type="button"
        aria-label={t("scroll-to-top")}
        className={`${
          showButton ? "block" : "hidden"
        } fixed bottom-4 right-4 min-h-[44px] min-w-[44px] px-3 p-2 text-xl op-bg-secondary text-white rounded`}
        onClick={scrollToTop}
      >
        <i className="fa-solid fa-angle-up"></i>
      </button>
    </>
  );
};

export default Footer;
