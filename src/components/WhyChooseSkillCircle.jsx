import React from "react";
import whyChooseData from "./whyChooseData";
import "animate.css";

const WhyChooseSkillCircle = () => {
  return (
    <section className="py-20 bg-base-100">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="text-center mb-16 animate__animated animate__fadeInDown">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why Choose <span className="text-primary">Skill Circle?</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Discover a smarter way to learn, teach, and connect — without money,
            without barriers, just pure skill exchange.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {whyChooseData.map((item, index) => (
            <div
              key={item.id}
              className="card bg-base-200 shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-2 animate__animated animate__fadeInUp"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="card-body items-center text-center">
                
                {/* Icon */}
                <div className="text-5xl mb-4">
                  {item.icon}
                </div>

                {/* Title */}
                <h3 className="card-title text-xl font-semibold mb-2">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-gray-500">
                  {item.description}
                </p>

              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 animate__animated animate__fadeInUp">
          <h3 className="text-2xl font-semibold mb-4">
            Ready to start your skill journey?
          </h3>
          <button className="btn btn-primary btn-wide shadow-lg hover:scale-105 transition duration-300">
            Join Skill Circle Today
          </button>
        </div>

      </div>
    </section>
  );
};

export default WhyChooseSkillCircle;
