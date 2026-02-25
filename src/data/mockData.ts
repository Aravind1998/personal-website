export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  link: string;
}

export interface BlogPost {
  id: number;
  title: string;
  date: string;
  excerpt: string;
  url: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "E-commerce Platform",
    description: "A full-stack e-commerce solution with React, Node.js, and MongoDB.",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    link: "#"
  },
  {
    id: 2,
    title: "Weather Dashboard",
    description: "Real-time weather data visualization using OpenWeather API.",
    tags: ["React", "TypeScript", "D3.js"],
    link: "#"
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Embracing Reactive Programming",
    date: "2024-03-20",
    excerpt: "Optimizing cloud, database, and web operations with reactive paradigms.",
    url: "https://medium.com/perfiostechblog/embracing-reactive-programming-optimizing-cloud-database-and-web-operations-36e16913ded9"
  },
  {
    id: 2,
    title: "Getting Started with React and TypeScript",
    date: "2024-03-15",
    excerpt: "Learn how to set up a robust React project with TypeScript for better developer experience.",
    url: "#"
  },
  {
    id: 3,
    title: "Mastering CSS Grid",
    date: "2024-02-20",
    excerpt: "A deep dive into CSS Grid layout and how to build complex responsive designs.",
    url: "#"
  }
];
