import HazardTag from '../HazardTag';

export default function HazardTagExample() {
  return (
    <div className="flex flex-wrap gap-3 p-8">
      <HazardTag type="medical" />
      <HazardTag type="chemical" />
      <HazardTag type="blocking" />
      <HazardTag type="fire" />
      <HazardTag type="pests" />
    </div>
  );
}
