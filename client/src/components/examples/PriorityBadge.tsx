import PriorityBadge from '../PriorityBadge';

export default function PriorityBadgeExample() {
  return (
    <div className="flex flex-wrap gap-4 p-8">
      <PriorityBadge priority={95} showScore />
      <PriorityBadge priority={65} showScore />
      <PriorityBadge priority={40} showScore />
      <PriorityBadge priority={20} showScore />
    </div>
  );
}
