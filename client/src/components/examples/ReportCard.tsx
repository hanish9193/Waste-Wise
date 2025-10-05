import ReportCard from '../ReportCard';

export default function ReportCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-8">
      <ReportCard
        id="1"
        imageUrl="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400&h=300&fit=crop"
        location="Gandhi Street, Tambaram"
        priority={85}
        timeAgo="2h ago"
        hazards={['medical', 'blocking']}
        description="Large pile of medical waste near residential area. Urgent attention needed."
        status="pending"
      />
      <ReportCard
        id="2"
        imageUrl="https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?w=400&h=300&fit=crop"
        location="Anna Nagar Main Road"
        priority={65}
        timeAgo="5h ago"
        hazards={['pests']}
        description="Overflowing garbage bins attracting rodents and insects."
        status="assigned"
      />
      <ReportCard
        id="3"
        imageUrl="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400&h=300&fit=crop"
        location="T Nagar Market Area"
        priority={40}
        timeAgo="1d ago"
        hazards={['fire']}
        description="Plastic waste accumulation with potential fire risk."
        status="pending"
      />
    </div>
  );
}
