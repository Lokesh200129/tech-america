import React from "react";
import Image from "next/image";
import CreationDate from "./Date";

interface PostProps {
  pimg: string;
  pheading: string;
  pcontent: string[];
  section: string;
  articleNumber: number;
  readtime: string;
}

const Post2: React.FC<PostProps> = ({
  pimg,
  pheading,
  articleNumber,
  section,
  readtime,
  pcontent,
}) => {
  return (
    <div className="w-full">
      {/* Image */}
      <div className="relative">
        <Image
          src={pimg}
          alt="Post Image"
          title="Post"
          width={1000}
          height={1000}
          className="rounded-lg h-[250px] mt-20 sm:h-[220px] md:h-[200px] w-full object-cover"
        />

        {/* Content Card */}
        <div className="bg-white relative z-10 -mt-10 mx-auto rounded-lg shadow-lg p-4 sm:p-5 w-[90%] sm:w-[85%] md:w-[95%]">
          {/* Section */}
          <h5 className="text-red-600 font-bold capitalize text-sm mb-2">
            {section}
          </h5>

          {/* Title */}
          <h4 className="text-lg sm:text-xl mt-3 font-bold text-black leading-snug hover:underline line-clamp-2 mb-2">
            {pheading}
          </h4>

          {/* Content */}
          <p className="line-clamp-3 mt-6 text-gray-700">{pcontent}</p>

          {/* Date and Read Time */}
          <div className="text-sm mt-4 text-gray-500">
            <span className="mr-2"> {readtime}</span>{" "}
            <CreationDate articleNumber={articleNumber} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Post2;
