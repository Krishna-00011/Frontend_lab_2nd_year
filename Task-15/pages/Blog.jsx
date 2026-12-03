import React from "react";

function Blog() {

  const blogs = [

    {
      id: 1,
      icon: "💻",
      category: "TECHNOLOGY",
      title: "The Future of Web Development",
      description: "Explore modern web technologies and discover how developers are building the future."
    },

    {
      id: 2,
      icon: "⚛️",
      category: "REACT",
      title: "Getting Started with React",
      description: "Learn components, JSX, props and hooks to create interactive applications."
    },

    {
      id: 3,
      icon: "🚀",
      category: "PROGRAMMING",
      title: "Why Learning to Code Matters",
      description: "Understand how programming improves problem-solving and creative thinking."
    },

    {
      id: 4,
      icon: "🎨",
      category: "DESIGN",
      title: "Creating Better User Interfaces",
      description: "Learn how colours, typography and layouts improve user experience."
    },

    {
      id: 5,
      icon: "🤖",
      category: "ARTIFICIAL INTELLIGENCE",
      title: "Exploring the World of AI",
      description: "Discover artificial intelligence and its growing impact on technology."
    },

    {
      id: 6,
      icon: "🌐",
      category: "WEB DEVELOPMENT",
      title: "Understanding Modern Websites",
      description: "Explore how modern websites deliver fast and engaging experiences."
    }

  ];

  return (

    <div className="page blog-page">

      {/* Blog Hero */}

      <section className="blog-hero">

        <span className="hero-badge">
          ✦ OUR LATEST ARTICLES
        </span>

        <h1>
          Ideas Worth <span>Sharing.</span>
        </h1>

        <p>
          Explore articles about technology, programming,
          creativity and the digital world.
        </p>

      </section>

      {/* Blog Cards */}

      <section className="blog-section">

        <div className="blog-heading">

          <div>
            <span className="small-heading">
              EXPLORE AND LEARN
            </span>

            <h2>Latest Articles</h2>
          </div>

          <div className="article-count">
            06 ARTICLES
          </div>

        </div>

        <div className="blog-grid">

          {blogs.map((blog) => (

            <div className="blog-card" key={blog.id}>

              <div className="blog-icon">
                {blog.icon}
              </div>

              <span className="blog-category">
                {blog.category}
              </span>

              <h3>{blog.title}</h3>

              <p>{blog.description}</p>

              <div className="read-more">
                Explore Article <span>→</span>
              </div>

            </div>

          ))}

        </div>

      </section>

      {/* Blog Bottom */}

      <section className="blog-bottom">

        <h2>
          Keep Learning. Keep Growing.
        </h2>

        <p>
          Every new idea is an opportunity to create something amazing.
        </p>

      </section>

    </div>

  );

}

export default Blog;