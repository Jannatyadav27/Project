import React from "react";
import { FaXTwitter } from "react-icons/fa6";

export default function ReviewCard({name, review, post, pfp, twitterHandle}) {
  return (
    <div className="flex items-center justify-center">
      <div className="w-[400px] p-6 pr-12 space-y-2 bg-white rounded-lg shadow-md border border-gray-200">
        <div className="flex items-start justify-start space-x-4">
          <img
            src={pfp}
            alt="User"
            className="w-14 h-14 rounded-full"
          />
          <p className="text-[22px] font-semibold text-gray-900">
            "{review}"
          </p>
        </div>
        <div className="ml-16 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500">{name}</p>
            <p className="text-xs text-gray-500">{post}</p>
          </div>
          <div>
            <a href={twitterHandle}>
              <FaXTwitter size={30} className="text-gray-950" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
