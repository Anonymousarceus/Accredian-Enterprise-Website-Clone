import Image from 'next/image';
import { courseSegments } from '../data/mock';

const imageMap = [
  'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80'
];

export default function CourseSegmentation() {
  return (
    <section className="section-wrap py-20">
      <div className="text-center">
        <h2 className="text-4xl font-bold text-textDark md:text-5xl">
          Tailored <span className="text-primary">Course Segmentation</span>
        </h2>
        <p className="mx-auto mt-3 max-w-4xl text-lg text-textGray">
          Explore <span className="text-primary">Custom-fit Courses</span> Designed to Address Every Professional Focus
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {courseSegments.map((segment, index) => (
          <div key={segment.title} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="relative h-48">
              <Image
                src={imageMap[index]}
                alt={segment.title}
                fill
                className="object-cover"
                sizes="(max-width: 1280px) 50vw, 25vw"
              />
            </div>
            <div className="p-5">
              <h3 className="text-2xl font-bold text-primary">{segment.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-textGray">{segment.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
