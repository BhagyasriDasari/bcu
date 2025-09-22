import React from "react";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-white shadow">
      {/* Left: Search */}
      <div className="flex-1 px-4">
        <input
          type="text"
          placeholder="Search for anything..."
          className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none"
        />
      </div>

      {/* Right: Actions */}
      <div className="flex items-center space-x-6">
        {/* Invite + avatars */}
        <div className="flex items-center space-x-3">
      
        
          
        </div>

        {/* Calendar + Bell */}
        <button className="p-2 rounded-full hover:bg-gray-100">📅</button>
        <button className="p-2 rounded-full hover:bg-gray-100">🔔</button>

        {/* Profile */}
        <div className="flex items-center space-x-2 border-l pl-4">
          <div className="text-right">
            <div className="font-medium">Palak Jain</div>
            <div className="text-xs text-gray-500">Rajasthan, India</div>
          </div>
         
          <span className="text-gray-500">▼</span>
        </div>
      </div>
    </nav>
  );
}
