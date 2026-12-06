interface Props {
  title: string;
  subtitle: string;
}

export default function SectionHeading({ title, subtitle }: Props) {
  return (
    <div className="reveal mb-12 text-center sm:mb-16">
      <p
        aria-hidden="true"
        className="mx-auto mb-3 h-px w-16 bg-gradient-to-r from-transparent via-fuchsia-400 to-transparent"
      />
      <h2 className="text-glow text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-violet-300/85 sm:text-base">
        {subtitle}
      </p>
    </div>
  );
}
