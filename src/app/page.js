import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import portfolioData from "@/data/portfolio.json";

export default function HomePage() {
  let recentPosts = getAllPosts().slice(0, 3);
  let featuredProjects = portfolioData.filter((p) => p.featured);

  return (
    <div className="max-w-4xl mx-auto px-6 py-16 flex flex-col gap-24">
      {/* Hero */}
      <section className="flex flex-col gap-6">
        <h1 className="text-5xl font-bold text-gray-900 dark:text-white">
          はじめまして、あなたの名前です。
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl leading-relaxed">
          ウェブ開発を学びながらインターネット上でものを作っている開発者です。
          JavaScript、React、そして日々の学びについて書いています。
        </p>
        <div className="flex gap-4">
          <Link
            href="/portfolio"
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-md transition-colors"
          >
            作品を見る
          </Link>
          <Link
            href="/blog"
            className="border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 font-medium py-3 px-6 rounded-md transition-colors"
          >
            ブログを読む
          </Link>
        </div>
      </section>

      {/* About */}
      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">自己紹介</h2>
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
          6週間前に未経験からウェブ開発の学習を始めました。
          現在は稼働中のウェブサイト、ブログ、そしていくつかのプロジェクトを持ち、
          それぞれを端から端まで説明できるようになりました。チームで学び続けながら成長できる機会を探しています。
        </p>
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
          コーディング以外では【趣味を入力してください】を楽しんでいます。【あなたの都市】在住です。
        </p>
      </section>

      {/* Featured Projects */}
      <section className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">プロジェクト</h2>
          <Link
            href="/portfolio"
            className="text-blue-600 dark:text-blue-400 hover:underline text-sm"
          >
            すべて見る →
          </Link>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {featuredProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/portfolio/${project.slug}`}
              className="block border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:border-blue-400 dark:hover:border-blue-500 transition-colors"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="font-semibold text-gray-900 dark:text-white">{project.title}</h3>
                <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded shrink-0">
                  {project.category}
                </span>
              </div>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{project.description}</p>
              <div className="flex flex-wrap gap-1 mt-3">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950 px-2 py-0.5 rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Recent Posts */}
      <section className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">最近の投稿</h2>
          <Link
            href="/blog"
            className="text-blue-600 dark:text-blue-400 hover:underline text-sm"
          >
            すべて見る →
          </Link>
        </div>
        <ul className="flex flex-col gap-4">
          {recentPosts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex flex-col gap-1 border border-gray-200 dark:border-gray-700 rounded-lg p-5 hover:border-blue-400 dark:hover:border-blue-500 transition-colors"
              >
                <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                  {post.title}
                </h3>
                <time className="text-xs text-gray-500 dark:text-gray-400">
                  {new Date(post.date).toLocaleDateString("ja-JP", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
                <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">{post.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
