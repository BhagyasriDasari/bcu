import React from "react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="hero" className="py-10 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Top row: Mobile App heading + Invite avatars */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold">Mobile App</h1>

          
        <div className="ml-6 flex items-center gap-3">
          <button className="border px-3 py-2 rounded-lg text-sm">Filter</button>
          <button className="border px-3 py-2 rounded-lg text-sm">Today</button>
        </div>
      

          <div className="flex items-center space-x-3">
            <span className="text-indigo-600 font-medium cursor-pointer">
              + Invite
            </span>
            <div className="flex -space-x-2">
              <img
                src="https://i.pravatar.cc/30?img=1"
                alt="user1"
                className="w-8 h-8 rounded-full border-2 border-white"
              />
              <img
                src="https://i.pravatar.cc/30?img=2"
                alt="user2"
                className="w-8 h-8 rounded-full border-2 border-white"
              />
              <img
                src="https://i.pravatar.cc/30?img=3"
                alt="user3"
                className="w-8 h-8 rounded-full border-2 border-white"
              />
              <div className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 border-2 border-white text-xs font-bold">
                +2
              </div>
            </div>
          </div>
        </div>

        {/* Existing Hero content below */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-gray-700 text-lg"
        >
         
        </motion.p>
      </div>
    </section>
  );
}
