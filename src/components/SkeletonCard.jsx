export default function SkeletonCard() {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 flex flex-col gap-3 animate-pulse">
      <div className="h-5 w-16 bg-gray-800 rounded-full" />
      <div className="h-4 w-3/4 bg-gray-800 rounded-md" />
      <div className="space-y-2">
        <div className="h-3 w-full bg-gray-800 rounded-md" />
        <div className="h-3 w-5/6 bg-gray-800 rounded-md" />
        <div className="h-3 w-4/6 bg-gray-800 rounded-md" />
      </div>
      <div className="flex justify-between pt-2 border-t border-gray-800">
        <div className="h-3 w-20 bg-gray-800 rounded-md" />
        <div className="h-3 w-12 bg-gray-800 rounded-md" />
      </div>
    </div>
  );
}
