import './App.css'
import Greeting from './components/Greeting'
import IntroReact from './components/IntroReact'
import Card from './components/Card'
import BlogLayout from './components/BlogLayout'

function App() {

  const blogPosts = [
    {
      id:1,
      title:'Learning React',
      description:"React is a powerful library for building user interfaces",
      image:"https://picsum.photos/300/300?random=2",
      author:'SomeReactDev'
    },
    {
      id:2,
      title:"JavaScript Fundamentals",
      description:"Understanding the basics of JavaScript programming.",
      image:"https://picsum.photos/300/300?random=1",
      author:'SomeReactDev'
    },
    {
      id:3,
      title: "Component Architecture",
      description: "Build reusable and maintainable components.",
      image:"https://picsum.photos/300/300?random=3",
      author:'SomeReactDev'
    }
  ]
  

  return (
    <div>

      <div className='newApp'>
        <h1>Hello, React</h1>
        <p>This is my first React component</p>
      </div>
      {/* <Greeting />

      <IntroReact/> */}

      

      <BlogLayout siteTitle="Steven's Tech Blog">
        <h2>Latest Posts</h2>
        <div className='posts-flex'>
          {blogPosts.map((post) => (
          <Card 
            key={post.id}
            title={post.title}
            description={post.description}
            image={post.image}
            author={post.author}
            />
        ))}
        </div>
      </BlogLayout>

    </div>
  )
}

export default App
