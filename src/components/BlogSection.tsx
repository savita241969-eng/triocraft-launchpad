import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight, Tag } from "lucide-react";

const BlogSection = () => {
  const blogPosts = [
    {
      title: "The Future of Digital Marketing in 2025",
      excerpt: "Discover the emerging trends and technologies that will shape digital marketing strategies in the coming year.",
      category: "Digital Trends",
      date: "Dec 15, 2024",
      readTime: "5 min read"
    },
    {
      title: "ROI-Driven Social Media Strategies",
      excerpt: "Learn how to create social media campaigns that deliver measurable business results and maximize your investment.",
      category: "Social Media",
      date: "Dec 10, 2024",
      readTime: "7 min read"
    },
    {
      title: "SEO Optimization for Local Businesses",
      excerpt: "A comprehensive guide to dominating local search results and attracting more customers in your area.",
      category: "SEO",
      date: "Dec 5, 2024",
      readTime: "6 min read"
    }
  ];

  return (
    <section id="blog" className="py-20 bg-luxury-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-luxury-gold mb-6 font-poppins">
            Insights & Trends
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Stay ahead of the curve with our latest insights, tips, and industry trends in digital marketing.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {blogPosts.map((post, index) => (
            <article
              key={index}
              className="group bg-luxury-black border-2 border-luxury-gold/30 rounded-2xl overflow-hidden hover:border-luxury-gold/60 transition-smooth cursor-pointer"
            >
              {/* Featured Image Area */}
              <div className="aspect-video bg-gradient-to-br from-luxury-gold/20 to-luxury-gold/5 relative">
                <div className="absolute inset-0 bg-luxury-black/40 group-hover:bg-luxury-black/20 transition-smooth"></div>
                <div className="absolute bottom-4 left-4">
                  <span className="inline-flex items-center bg-luxury-gold/20 text-luxury-gold px-3 py-1 rounded-full text-xs font-semibold">
                    <Tag size={12} className="mr-1" />
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center text-white/60 text-sm mb-4">
                  <Calendar size={14} className="mr-2" />
                  <span>{post.date}</span>
                  <span className="mx-2">•</span>
                  <span>{post.readTime}</span>
                </div>

                <h3 className="text-xl font-bold text-luxury-gold mb-3 font-poppins group-hover:text-luxury-gold-light transition-smooth">
                  {post.title}
                </h3>

                <p className="text-white/70 leading-relaxed mb-4">
                  {post.excerpt}
                </p>

                <div className="flex items-center text-luxury-gold group-hover:text-luxury-gold-light transition-smooth">
                  <span className="font-medium">Read More</span>
                  <ArrowRight 
                    size={16} 
                    className="ml-2 group-hover:translate-x-1 transition-smooth" 
                  />
                </div>
              </div>

              {/* Glow effect on hover */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-smooth pointer-events-none shadow-glow"></div>
            </article>
          ))}
        </div>

        <div className="text-center">
          <Button variant="hero" size="xl">
            Read More Articles
          </Button>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;