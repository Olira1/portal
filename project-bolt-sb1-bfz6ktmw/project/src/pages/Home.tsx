import { Link } from 'react-router-dom';
import { BookOpen, Users, Award, Code } from 'lucide-react';

export const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="bg-blue-600 p-6 rounded-full">
              <BookOpen className="w-16 h-16 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold text-white mb-6">
            Welcome to DevBootcamp Portal
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
            A comprehensive learning platform for aspiring developers. Master HTML, CSS, JavaScript, and build amazing projects.
          </p>
          <div className="flex justify-center space-x-4">
            <Link
              to="/admin"
              className="inline-block px-8 py-4 bg-blue-600 text-white text-lg font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-lg"
            >
              Admin Dashboard
            </Link>
            <Link
              to="/student"
              className="inline-block px-8 py-4 bg-green-600 text-white text-lg font-medium rounded-lg hover:bg-green-700 transition-colors shadow-lg"
            >
              Student Dashboard
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-xl p-8 text-white">
            <div className="bg-blue-600 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
              <Code className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Phase 1: HTML & CSS</h3>
            <p className="text-gray-300">
              Learn the fundamentals of web development with HTML and CSS. Build beautiful, responsive websites from scratch.
            </p>
          </div>

          <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-xl p-8 text-white">
            <div className="bg-green-600 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
              <Code className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Phase 2: JavaScript</h3>
            <p className="text-gray-300">
              Master JavaScript and bring your websites to life. Learn programming concepts, DOM manipulation, and modern JS features.
            </p>
          </div>

          <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-xl p-8 text-white">
            <div className="bg-yellow-600 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
              <Award className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Phase 3: Final Project</h3>
            <p className="text-gray-300">
              Apply everything you've learned to build a complete web application. Showcase your skills and create portfolio-worthy projects.
            </p>
          </div>
        </div>

        <div className="mt-20 bg-white bg-opacity-10 backdrop-blur-lg rounded-xl p-12 text-white text-center">
          <Users className="w-16 h-16 mx-auto mb-6 text-blue-400" />
          <h2 className="text-3xl font-bold mb-4">Structured Learning Experience</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Our bootcamp provides a week-by-week curriculum with video lessons, reading materials, assignments, and quizzes. Track your progress and learn at your own pace.
          </p>
        </div>
      </div>
    </div>
  );
};
