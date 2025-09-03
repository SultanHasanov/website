// InstagramEmbed.jsx
import { useEffect, useRef } from "react";

const InstagramEmbed = ({ html, compact = false }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const initInstagram = () => {
      if (window.instgrm) {
        window.instgrm.Embeds.process();
      }
    };

    // Если скрипт уже загружен
    if (window.instgrm) {
      initInstagram();
    } else {
      // Добавляем скрипт если его нет
      const script = document.createElement("script");
      script.src = "//www.instagram.com/embed.js";
      script.async = true;
      document.body.appendChild(script);

      script.onload = initInstagram;
    }

    // Применяем стили для компактного вида
    if (compact && containerRef.current) {
      const applyCompactStyles = () => {
        const iframe = containerRef.current.querySelector("iframe");
        if (iframe) {
          // Устанавливаем фиксированную высоту
          iframe.style.height = "400px";
          iframe.style.maxHeight = "400px";
          iframe.style.borderTop = "none";
           iframe.style.border = "none";
        }

        const blockquote =
          containerRef.current.querySelector(".instagram-media");
        if (blockquote) {
          blockquote.style.minWidth = "300px";
          blockquote.style.width = "100%";
          blockquote.style.maxWidth = "500px";
          blockquote.style.height = "400px";
          blockquote.style.overflow = "hidden";
          blockquote.style.borderRadius = "0.5rem";
          iframe.style.borderTop = "none";
           iframe.style.border = "none";
        }
      };

      // Применяем стили с задержкой, чтобы Instagram embed успел загрузиться
      setTimeout(applyCompactStyles, 1000);
      setTimeout(applyCompactStyles, 3000); // Повторный вызов для надежности
    }

    // Очистка
    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
    };
  }, [html, compact]);

  const containerStyle = compact
    ? {
        height: "400px",
        overflow: "hidden",
        display: "flex",
        justifyContent: "center",
      }
    : {
        
        width: "100%",
        display: "flex",
        justifyContent: "center",
      };
  return (
    <div
      ref={containerRef}
      style={containerStyle}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

export default InstagramEmbed;
