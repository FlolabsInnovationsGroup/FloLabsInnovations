import MainLayout from "../../components/MainLayout";
import { getCareerRoles, HUB_INTERNSHIPS_URL } from "../../lib/careers";

export const revalidate = 3600;

export default async function CareersPage() {
  const roles = await getCareerRoles();

  return (
    <MainLayout>
      <div className="bg-black text-white min-h-screen py-32 px-6">
        <div className="container mx-auto max-w-4xl">
          <header className="mb-16">
            <h1 className="text-white text-3xl md:text-5xl font-bold text-center mb-4">
              Careers at FloLabs Innovations Group
            </h1>
            <h2 className="text-xl text-gray-400 mb-4 text-center">
              Remote internships in AI, robotics and entrepreneurship
            </h2>
            <p className="text-lg text-gray-400 leading-relaxed">
              FloLabs Innovations Group builds ventures across AI, robotics,
              healthcare, travel and space. Our interns work on real products
              and campaigns from day one, alongside the team that ships them.
              These are the roles currently open with us.
            </p>
          </header>

          <section aria-labelledby="open-roles">
            <h2 id="open-roles" className="text-2xl font-semibold mb-6">
              Open roles
            </h2>
            <ul className="space-y-6">
              {roles.map((role) => (
                <li
                  key={role.slug}
                  className="border border-gray-800 rounded-lg p-6 flex flex-col md:flex-row md:items-center gap-6">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2">{role.title}</h3>
                    <p className="text-gray-400 leading-relaxed mb-3">
                      {role.summary}
                    </p>
                    <p className="text-sm text-gray-500">
                      {role.location}
                      {role.duration ? ` · ${role.duration}` : ""}
                    </p>
                  </div>
                  <a
                    href={`${HUB_INTERNSHIPS_URL}/${role.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Apply for ${role.title}`}
                    className="shrink-0 self-start md:self-center bg-blue-600 hover:bg-blue-500 transition text-white font-medium px-5 py-2 rounded-md">
                    Apply
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <p className="mt-12 text-lg text-gray-400">
            Looking for something else?{" "}
            <a
              href={HUB_INTERNSHIPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 underline underline-offset-4 transition">
              See all FloLabs internships
            </a>
          </p>
        </div>
      </div>
    </MainLayout>
  );
}
