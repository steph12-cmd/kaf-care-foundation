import PageBanner from "@/components/PageBanner";
import VolunteerForm from "@/components/VolunteerForm";

export const metadata = { title: "Volunteer | KAF Care Foundation" };

export default function VolunteerPage() {
  return (
    <>
      <PageBanner
        title="Become a volunteer"
        subtitle="Join our 29 community volunteers and help us care and grow."
      />

      <section className="container-page grid gap-12 py-16 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold text-brand-900">Why volunteer with KAF?</h2>
          <ul className="mt-5 space-y-3 text-gray-600">
            <li>● Work directly with children, youth and women in your community</li>
            <li>● Learn through training, seminars and workshops</li>
            <li>● Be part of a team that has served communities for over twenty years</li>
          </ul>
        </div>
        <VolunteerForm />
      </section>
    </>
  );
}
