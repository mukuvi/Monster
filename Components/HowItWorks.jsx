import React from "react";

export const HowItWorks = () => {
  return (
    <div>
      {/* How It Works */}
      <section id="how" className="max-w-5xl mx-auto py-16 px-4">
        <h3 className="text-3xl font-semibold mb-8 text-center">
          How It Works
        </h3>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "1. Tell Us Your Idea",
              desc: "Submit a description or select a category. Be as creative as you want!",
            },
            {
              title: "2. AI + Artist Designs",
              desc: "We use AI tools to generate visuals and add handmade touches.",
            },
            {
              title: "3. Delivered to You",
              desc: "Printed on your selected item and shipped or delivered locally.",
            },
          ].map((step, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-md text-center"
            >
              <h4 className="text-xl font-semibold mb-2">{step.title}</h4>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
