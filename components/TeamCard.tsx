import type { Member } from "@/data/team";

// Gets the first letters of a name, e.g. "Kolawole Asaju" becomes "KA"
function getInitials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

// One card for a team member: photo, name and role.
export default function TeamCard({ member }: { member: Member }) {
  return (
    <div className="text-center">
      {member.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={member.image}
          alt={member.name}
          className="aspect-square w-full rounded-2xl object-cover object-top shadow-sm"
        />
      ) : (
        // No photo yet: show the initials on a green block
        <div className="flex aspect-square w-full items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-900 text-4xl font-bold text-white">
          {getInitials(member.name)}
        </div>
      )}
      <h3 className="mt-4 font-semibold text-brand-900">{member.name}</h3>
      <p className="text-sm text-gray-500">{member.role}</p>
    </div>
  );
}