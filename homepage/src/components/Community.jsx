import React from "react";
import ReviewCard from "./ReviewCard.jsx";

export default function Community() {

  const reviews = [
    {
      name: "Arjun V.",
      review: "The Moronss helped me quantify my skills with a credibility score, making it easier for recruiters to recognize my true potential.",
      post: "Data Analyst",
      pfp: "https://avatarfiles.alphacoders.com/143/thumb-1920-143662.jpg",
      twitterHandle: "https://twitter.com/",
    },
    {
      name: "Aditi S.",
      review: "The Moronss transformed my job search! The opportunity matchmaking feature helped me land my dream role by connecting me with the perfect employer.",
      post: "Software Engineer",
      pfp: "https://avatarfiles.alphacoders.com/143/thumb-1920-143662.jpg",
      twitterHandle: "https://twitter.com/",
    },
    {
      name: "Rohan M.",
      review: "I never realized how valuable my credibility score was until I saw how recruiters used it to assess my potential. A game-changer for professionals!",
      post: "Data Scientist",
      pfp: "https://avatarfiles.alphacoders.com/143/thumb-1920-143662.jpg",
      twitterHandle: "https://twitter.com/",
    },
    {
      name: "Neha K.",
      review: "The Hustlers Fellowship gave me access to an incredible network of mentors and peers. My career growth has been exponential!",
      post: "Product Manager",
      pfp: "https://avatarfiles.alphacoders.com/143/thumb-1920-143662.jpg",
      twitterHandle: "https://twitter.com/",
    },
    {
      name: "Vikram T.",
      review: "With The Moronss, I finally feel recognized for my skills. The credibility score is a powerful tool that showcases my achievements in a meaningful way.",
      post: "UX Designer",
      pfp: "https://avatarfiles.alphacoders.com/143/thumb-1920-143662.jpg",
      twitterHandle: "https://twitter.com/",
    },
    {
      name: "Sara P.",
      review: "Matching my skills with the right job used to be a hassle. Thanks to The Moronss, I found a role that truly fits my expertise and aspirations!",
      post: "Marketing Specialist",
      pfp: "https://avatarfiles.alphacoders.com/143/thumb-1920-143662.jpg",
      twitterHandle: "https://twitter.com/",
    },
    {
      name: "Rahul J.",
      review: "The community aspect is what sets The Moronss apart. The networking opportunities are endless, and I’ve built lasting professional relationships!",
      post: "Business Analyst",
      pfp: "https://avatarfiles.alphacoders.com/143/thumb-1920-143662.jpg",
      twitterHandle: "https://twitter.com/",
    },
    {
      name: "Meera D.",
      review: "I was skeptical at first, but The Moronss proved its worth. My credibility score opened doors I didn’t even know existed!",
      post: "AI Researcher",
      pfp: "https://avatarfiles.alphacoders.com/143/thumb-1920-143662.jpg",
      twitterHandle: "https://twitter.com/",
    },
    {
      name: "Ankit R.",
      review: "No more applying blindly! The opportunity matchmaking ensures I’m only applying to roles where I’m a strong fit.",
      post: "Full-Stack Developer",
      pfp: "https://avatarfiles.alphacoders.com/143/thumb-1920-143662.jpg",
      twitterHandle: "https://twitter.com/",
    },
    {
      name: "Tanya S.",
      review: "This platform doesn’t just help you find jobs; it helps you grow. The Hustlers Fellowship has been a career-defining experience for me.",
      post: "Entrepreneur",
      pfp: "https://avatarfiles.alphacoders.com/143/thumb-1920-143662.jpg",
      twitterHandle: "https://twitter.com/",
    },
    {
      name: "Karan L.",
      review: "I love how The Moronss prioritizes skill-based hiring. My credibility score helped me stand out in a sea of applicants!",
      post: "Cybersecurity Expert",
      pfp: "https://avatarfiles.alphacoders.com/143/thumb-1920-143662.jpg",
      twitterHandle: "https://twitter.com/",
    }
  ];

  return (
    <section className="bg-[#1B1B1B] text-white pt-80 pb-32 border-b border-gray-200 relative overflow-hidden">
      <div className="flex flex-col space-y-4 items-center justify-center">
        <div>
          <h2 className="font-bold text-7xl w-[500px] text-center">Checkout the Community</h2>
        </div>
        <div>
          <p>
            Restructuring The <span className="underline">YOUTHS</span> Culture
          </p>
        </div>
        <div>
          <button className="bg-white text-black px-4 py-2 rounded border">
            Premium Circle
          </button>
        </div>
      </div>
      <div className="flex flex-col text-center my-8">
        <p className="font-semibold text-3xl">
          See what other are saying about the
        </p>
        <p className="font-semibold text-3xl">premium community</p>
      </div>

      <div className="flex flex-col gap-16 overflow-hidden">
        <div className="flex items-center overflow-x-hidden gap-4 relative -right-96">
          {reviews.map((review, i) => {
            if (i < 4) {
              return (
                <ReviewCard
                  name={review.name}
                  review={review.review}
                  post={review.post}
                  pfp={review.pfp}
                  twitterHandle={review.twitterHandle}
                />
              );
            }
          })}
        </div>

        <div className="flex justify-end overflow-x-hidden gap-4 relative -left-96">
          {reviews.map((review, i) => {
            if (i >= 4 && i < 8) {
              return (
                <ReviewCard
                  name={review.name}
                  review={review.review}
                  post={review.post}
                  pfp={review.pfp}
                  twitterHandle={review.twitterHandle}
                />
              );
            }
          })}
        </div>
      </div>

      <img
        src="/shape-1.png"
        alt="shape-1"
        className="absolute -top-32 -left-96"
      />
      <img
        src="/shape-2.png"
        alt="shape-2"
        className="w-[480px] absolute bottom-40 right-0 z-10"
      />

      <div className="mt-52">
        <div className="bg-[#1B1B1B] pt-16">
          <div className="overflow-hidden whitespace-nowrap">
            <div className="flex items-center justify-between px-3">
              <span className="text-white text-4xl font-light">Brand 6</span>
              <span className="text-white text-4xl font-medium">Brand 5</span>
              <span className="text-white text-4xl italic">Brand 4</span>
              <span className="text-white text-4xl font-bold">
                Our Trusties
              </span>
              <span className="text-white text-4xl italic font-semibold">
                Brand 1
              </span>
              <span className="text-white text-4xl">Brand 2</span>
              <span className="text-white text-4xl">Brand 3</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
