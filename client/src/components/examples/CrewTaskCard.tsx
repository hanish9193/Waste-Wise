import CrewTaskCard from '../CrewTaskCard';

export default function CrewTaskCardExample() {
  return (
    <div className="space-y-4 p-8 max-w-2xl">
      <CrewTaskCard
        id="T-001"
        location="Gandhi Street, Tambaram"
        priority={85}
        distance="2.4 km"
        eta="8 min"
        hazards={['medical', 'blocking']}
        imageUrl="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=200&h=200&fit=crop"
      />
      <CrewTaskCard
        id="T-002"
        location="Anna Nagar Main Road"
        priority={65}
        distance="5.1 km"
        eta="15 min"
        hazards={['pests']}
        imageUrl="https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?w=200&h=200&fit=crop"
      />
    </div>
  );
}
