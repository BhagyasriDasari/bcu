import React from "react";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r min-h-screen flex flex-col justify-between">
      <div>
        {/* Logo */}
        <div className="p-6 text-indigo-600 font-bold text-2xl">Project M.</div>

        {/* Menu */}
        <nav className="px-4">
          <ul className="space-y-4 text-gray-700">
            <li className="font-semibold">🏠 Home</li>
            <li>💬 Messages</li>
            <li>📋 Tasks</li>
            <li>👥 Members</li>
            <li>⚙️ Settings</li>
          </ul>
        </nav>

        {/* My Projects */}
        <div className="mt-8 px-4">
          <h3 className="text-gray-500 text-sm font-bold mb-3">MY PROJECTS</h3>
          <ul className="space-y-3 text-gray-700">
             <li className="flex items-center gap-3 bg-purple-50 text-purple-700 px-3 py-2 rounded-md font-semibold">• Mobile App</li>
            <li className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-orange-500"></span>
              <span>Website Redesign</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-purple-500"></span>
              <span>Design System</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-blue-500"></span>
              <span>Wireframes</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Thoughts Card */}
     
      <div className="bg-gray-50 p-4 rounded-xl text-center">
        <div className="w-10 h-10 mx-auto rounded-full bg-yellow-200 mb-2"></div>
        <div className="font-semibold">Thoughts Time</div>
        <p className="text-xs text-gray-400 mt-1">We don't have any notice for you, till then you can share your thoughts with your peers.</p>
        <button className="mt-3 bg-yellow-400 px-3 py-1 rounded-lg text-sm font-medium">Write a message</button>
      </div>
    </aside>
  );
}
