import React from "react";
import "animate.css";
import successStories from "./successStoriesData";

const SuccessStories = () => {
  return (
    <section className="py-16 bg-base-200">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-12 animate__animated animate__fadeInDown">
          <h2 className="text-4xl font-bold mb-4">
            💬 Success Stories
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Real experiences from our SkillSwap community members who exchanged skills and built meaningful connections.
          </p>
        </div>

        {/* Stories Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {successStories.map((story, index) => (
            <div
              key={story.id}
              className="card bg-base-100 shadow-xl hover:shadow-2xl transition duration-300 animate__animated animate__fadeInUp"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="card-body">
                
                {/* User Info */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="avatar">
                    <div className="w-14 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                      <img src={story.avatar} alt={story.name} />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{story.name}</h3>
                    <p className="text-sm text-gray-500">{story.location}</p>
                  </div>
                </div>

                {/* Story Text */}
                <p className="text-gray-600 mb-4">
                  "{story.story}"
                </p>

                {/* Skills Exchange */}
                <div className="text-sm mb-3">
                  <span className="badge badge-primary mr-2">
                    Offered: {story.skillOffered}
                  </span>
                  <span className="badge badge-secondary">
                    Received: {story.skillReceived}
                  </span>
                </div>

                {/* Rating */}
                <div className="rating rating-sm">
                  {[...Array(5)].map((_, i) => (
                    <input
                      key={i}
                      type="radio"
                      className="mask mask-star-2 bg-orange-400"
                      checked={i < story.rating}
                      readOnly
                    />
                  ))}
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default SuccessStories;
