import { useEffect, useState } from "react";

function ArticleSidebar() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // FETCH FOOTBALL NEWS
  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/news");

        if (!response.ok) {
          throw new Error("Failed to fetch football news.");
        }

        const data = await response.json();

        // ONLY KEEP ARTICLES WITH IMAGES AND TITLES
        const filteredArticles = data.filter(
          (article) => article.media?.image_url && article.title,
        );

        setArticles(filteredArticles);
      } catch (error) {
        console.error("News fetching error:", error);
        setError("Unable to load football news.");
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  // FORMAT ARTICLE DATE
  const formatDate = (date) => {
    if (!date) return "";

    const parsedDate = new Date(date);

    if (isNaN(parsedDate.getTime())) return "";

    return parsedDate.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
    });
  };

  return (
    <aside className="article-sidebar">
      {/* HEADER */}
      <div className="article-sidebar-header">
        <h3>FOOTBALL NEWS</h3>
        <span className="news-indicator"></span>
      </div>

      {/* LOADING */}
      {loading && <p className="news-message">Loading football news...</p>}

      {/* ERROR */}
      {error && <p className="news-message news-error">{error}</p>}

      {/* EMPTY */}
      {!loading && !error && articles.length === 0 && (
        <p className="news-message">
          No football articles with images available.
        </p>
      )}

      {/* ARTICLE LIST */}
      {!loading && !error && articles.length > 0 && (
        <div className="article-list">
          {articles.map((article) => (
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="article-item"
              key={article.id}
            >
              {/* ARTICLE IMAGE */}
              <div className="article-image-wrapper">
                <img
                  src={article.media.image_url}
                  alt={article.title || "Football News"}
                  className="article-image"
                  loading="lazy"
                />
              </div>

              {/* ARTICLE CONTENT */}
              <div className="article-content">
                <h4 className="article-title">{article.title}</h4>

                {article.meta_description && (
                  <p className="article-description">
                    {article.meta_description}
                  </p>
                )}

                {/* SOURCE AND DATE */}
                <div className="article-meta">
                  <span className="article-source">
                    {article.source?.name || "Football News"}
                  </span>

                  <span className="article-date">
                    {formatDate(article.published_at)}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      )}
    </aside>
  );
}

export default ArticleSidebar;
