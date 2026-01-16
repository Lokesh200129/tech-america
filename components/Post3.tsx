import React from "react";
import Image from "next/image";
import CreationDate from "./Date";

interface PostProps {
  pimg: string;
  pheading: string;
  pcontent: string[];
  articleNumber: number;
  section: string;
}

const Posts: React.FC<PostProps> = ({
  pimg,
  pheading,
  articleNumber,
  section,
}) => {
  return (
    <div className="flex  space-x-4 py-2 px-2">
      {/* Image on the left */}
      <div className="flex-shrink-0 w-28 h-28 overflow-hidden rounded-md">
        <Image
          src={pimg}
          className="object-cover w-full h-full"
          width={100}
          height={100}
          alt="Post Image"
          title="Post"
        />
      </div>

      {/* Text content on the right */}
      <div className="flex flex-col ">
        <h5 className="text-red-600 font-bold capitalize text-sm mb-2">
          {section}
        </h5>

        <h4 className="text-base line-clamp-2 font-semibold text-black leading-snug">
          {pheading}
        </h4>
        <p className="text-gray-500  mt-2 text-sm ">
          <CreationDate articleNumber={articleNumber} />
        </p>
      </div>
    </div>
  );
};

export default Posts;
