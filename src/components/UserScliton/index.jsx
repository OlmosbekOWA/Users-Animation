import React from "react";
import { Card, Skeleton } from "antd";

const UserCardSkeleton = ({ count = 6 }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <Card
          key={index}
          className="w-full max-w-sm mx-auto rounded-xl shadow-md"
        >
          <Skeleton active avatar paragraph={{ rows: 4 }} />
        </Card>
      ))}
    </>
  );
};

export default UserCardSkeleton;
