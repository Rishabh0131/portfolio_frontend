import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { BlogModalComponent } from '../../components/blog-modal/blog-modal.component';

@Component({
  selector: 'app-blogs',
  imports: [CommonModule, MatIconModule, BlogModalComponent],
  templateUrl: './blogs.component.html',
  styleUrl: './blogs.component.scss'
})
export class BlogsComponent {

  blogs = [
    {
      cardTitle: `FastAPI's Rising Popularity`,
      title: 'Why FastAPI is Becoming the Go-To Framework for Modern Python Web Development',
      summary: `FastAPI delivers blazing-fast performance and built-in docs, perfect for modern, scalable APIs.`,
      content: {
        "introduction": "In the fast-paced world of web development, speed, efficiency, and scalability are crucial. While Django and Flask have long dominated the Python web framework space, a new contender has emerged with impressive performance and developer experience: FastAPI. Built on Starlette and Pydantic, FastAPI offers modern features out-of-the-box and is rapidly gaining traction in the tech community.",
        "main_content": [
          "FastAPI is built on ASGI (Asynchronous Server Gateway Interface) and utilizes Python's async/await syntax to handle concurrent requests efficiently. Benchmarks show it's one of the fastest Python frameworks available, often rivaling Node.js and Go in API performance.",
          "With FastAPI, OpenAPI and Swagger documentation are generated automatically. Developers get a live, interactive API interface without writing a single line of extra code. This is a huge win for rapid prototyping and collaboration with frontend teams or API consumers.",
          "FastAPI takes full advantage of Python's type hints. This results in better editor support (like auto-completion and linting), reduced bugs, and enhanced readability. It also allows FastAPI to validate request data automatically using Pydantic.",
          "Using Pydantic models, FastAPI handles complex data validation and serialization with ease. You can enforce strict data types, default values, nested schemas, and even custom validations — all while keeping your code clean and declarative.",
          "FastAPI is designed with microservices and scalability in mind. Whether you're building a simple REST API or a large-scale distributed system, FastAPI can handle it gracefully with the help of dependency injection and modular structure.",
          "Thanks to its performance and simplicity, FastAPI has become a favorite among machine learning engineers. It's commonly used to serve ML models and build AI-powered APIs with minimal setup and high efficiency."
        ],
        "conclusion": "FastAPI is not just a trend — it's a thoughtfully designed framework that's reshaping how Python developers build APIs. If you're starting a new project or looking to modernize your existing tech stack, FastAPI is definitely worth considering. With strong community support and real-world adoption by companies like Netflix, Microsoft, and Uber, its future looks promising."
      },
      imageUrl: './assets/blog/fast_api.png'
    },
    {
      cardTitle: `Best Python Learning Resources`,
      title: 'Top Python Resources to Kickstart or Level Up Your Journey',
      summary: `New to Python or leveling up? These top resources from books to tutorials will guide your journey.`,
      content: {
        "introduction": "I always wondered how people became so good at what they do—especially in programming. Over time, I learned that consistent learning, curiosity, and patience are key. You don't have to rush; you'll reach your goals when it's time. This blog shares some of the best YouTube channels and learning resources to master Python.",
        "main_content": [
          `YouTube: Corey Schafer, Tech With Tim, Python Engineer, and freeCodeCamp offer everything from basics to advanced topics like machine learning and Flask/Django.`,
          `Books: Excellent picks for self-paced learning - " Automate the Boring Stuff with Python " by Al Sweigart, " Python Crash Course " by Eric Matthes, and " Fluent Python " by Luciano Ramalho.`,
          `Websites: Real Python, W3Schools, and GeeksforGeeks provide comprehensive Python tutorials, guides, and code snippets.`,
          `Interactive Platforms: Use platforms like LeetCode, HackerRank, and Codecademy to practice Python hands-on with real coding problems.`,
          `Communities: Join Python subreddits, Stack Overflow, and Discord servers to ask questions, share knowledge, and stay motivated.`
        ],
        "conclusion": "I hope this blog helped you find the right mentors and Python resources. If you have more suggestions or feedback, feel free to reach out via the contact form. Let's keep learning and growing together!"
      },
      imageUrl: './assets/blog/python.webp'
    },
    {
      cardTitle: "FastAPI vs Django",
      title: "FastAPI vs Django: Choosing the Right Framework for Your Web Application",
      summary: "FastAPI vs Django: Choose the right Python framework based on speed, APIs etc.",
      content: {
        "introduction": "Python offers a rich set of web frameworks, and two of the most prominent are Django and FastAPI. While both are powerful in their own right, they serve different purposes and are best suited to different types of projects.",
        "main_content": [
          "FastAPI is built on Starlette and Pydantic, making it asynchronous and non-blocking out of the box. It can handle thousands of requests per second, making it a top choice for building high-performance APIs. Django, while powerful and mature, is traditionally synchronous.",
          "Django is a 'batteries-included' framework, ideal for full-stack web development with features like ORM, templating, and admin panel. FastAPI is API-first, making it better suited for backend APIs serving frontends like Angular or React.",
          "FastAPI offers automatic interactive documentation with Swagger and ReDoc. Its use of type hints results in cleaner code and better developer tooling. Django, though more structured, has a steeper learning curve but is extremely well-documented.",
          "Django has a massive ecosystem and community due to its maturity. It's production-tested by companies like Instagram. FastAPI is newer but quickly gaining traction, especially in microservices and modern async environments.",
          "Django comes with a powerful built-in ORM. FastAPI doesn't bundle an ORM but integrates well with SQLAlchemy, Tortoise ORM, and others, offering flexibility for custom setups."
        ],
        "conclusion": "Both FastAPI and Django are excellent frameworks. Choose Django for full-stack apps that need built-in tools and admin panels. Choose FastAPI when performance and scalable APIs are a priority, especially for modern web and microservices architectures."
      },
      imageUrl: "./assets/blog/django_vs_fastapi.jpg"
    }
    ,
    {
      cardTitle: "Software Engineer vs DevOps Engineer",
      title: "Understanding the Key Differences Between Software Engineers and DevOps Engineers",
      summary: "Software and DevOps both play vital roles but focus on different stages of the development lifecycle.",
      content: {
        "introduction": "In today's tech-driven world, the roles of Software Engineers and DevOps Engineers often overlap, but they serve different purposes in the software development lifecycle.",
        "main_content": [
          "🧑‍💻 Role Focus : Software Engineers primarily focus on designing, coding, and testing applications. DevOps Engineers streamline the deployment process, automate infrastructure, and ensure system reliability.",
          "🛠 Tools and Technologies : Software Engineers use languages like Python, Java, or JavaScript, and frameworks like Django or React. DevOps Engineers work with CI/CD tools (Jenkins, GitHub Actions), containerization (Docker), orchestration (Kubernetes), and cloud platforms (AWS, GCP).",
          "⚙️ Workflow and Collaboration : Software Engineers collaborate with designers and product managers to build features. DevOps Engineers work closely with both developers and system admins to enable faster and safer deployments.",
          "🚀 Key Deliverables : A Software Engineer delivers high-quality application code. A DevOps Engineer delivers robust pipelines, infrastructure-as-code, and monitoring setups.",
          "📈 Career Path : Software Engineers can grow into roles like Technical Lead or Software Architect. DevOps Engineers often advance into roles like Site Reliability Engineer (SRE) or DevOps Architect."
        ],
        "conclusion": "Software Engineers and DevOps Engineers complement each other. While Software Engineers build applications, DevOps Engineers ensure those applications are delivered reliably and at scale. In modern agile teams, both roles are essential for success."
      },
      imageUrl: "./assets/blog/devops_engineer_vs_software_engineer.png"
    }
    ,

    // Add more blog objects
  ];

  selectedBlog: any = null;
  showModal = false;

  openModal(blog: any) {
    console.log('Opening modal for blog:', blog);
    this.selectedBlog = blog;
    this.showModal = true;
    document.body.classList.add('modal-open');
  }

  closeModal() {
    this.selectedBlog = null;
    this.showModal = false;
    document.body.classList.remove('modal-open');
  }
}
