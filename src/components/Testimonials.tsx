import { testimonials, type Testimonial } from "@/lib/content";

// Real quotes only, each with recorded permission. Renders nothing while there are none.
export function Testimonials({ page }: { page: Testimonial["page"] }) {
  const list = testimonials.filter((t) => t.page === page && t.permission);
  if (list.length === 0) return null;
  return (
    <section className="pad tint" aria-labelledby={`q-${page}`}>
      <div className="w">
        <h2 id={`q-${page}`}>What people say</h2>
        <div className="quotes">
          {list.map((t) => (
            <figure key={t.name + t.org}>
              <blockquote><p>{t.quote}</p></blockquote>
              <figcaption><b>{t.name}</b>, {t.role}, {t.org}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
