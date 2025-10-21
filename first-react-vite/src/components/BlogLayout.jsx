import Header from "./Header";
import Footer from "./Footer";

const BlogLayout = ({ children, siteTitle }) => {

    return (
        <div className="blog-layout">
            <Header siteTitle={siteTitle} />
            <main className="main-content">
                {children}
            </main>
            <Footer />
        </div>
    )
}

export default BlogLayout;