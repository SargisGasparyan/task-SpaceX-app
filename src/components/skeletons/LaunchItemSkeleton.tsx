import Skeleton from "react-loading-skeleton";

function LaunchItemSkeleton() {
  return (
    <li className="bg-white rounded-lg shadow-md p-6 mb-4">
      <div className="flex gap-4">
        {/* Skeleton для патча миссии */}
        <Skeleton
          className="flex-shrink-0"
          width={96}
          height={96}
          borderRadius={8}
        />
        <div className="flex-1">
          {/* Skeleton для названия миссии */}
          <Skeleton height={28} width="60%" className="mb-2" />
          <div className="space-y-2">
            {/* Skeleton для даты */}
            <Skeleton height={16} width="40%" />
            {/* Skeleton для ракеты */}
            <Skeleton height={16} width="35%" />
            {/* Skeleton для статуса */}
            <Skeleton
              height={24}
              width={80}
              borderRadius={999}
              className="mt-2"
            />
          </div>
        </div>
      </div>
    </li>
  );
}

export default LaunchItemSkeleton;
