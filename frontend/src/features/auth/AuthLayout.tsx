import Icon from '../../assets/logo.svg';
interface AuthLayoutprops {
  title: string;
  description: string;
  aside?: React.ReactNode;
  bottom: React.ReactNode;
  children: React.ReactNode;
}

export default function AuthLayout({
  title,
  description,
  aside,
  children,
  bottom,
}: AuthLayoutprops) {
  return (
    <div className="flex min-h-svh bg-background text-primary">
      <aside className="hidden w-120 shrink-0 flex-col bg-primary px-12 py-14 text-white lg:flex">
        <div className="flex gap-3 items-center">
          <img
            src={Icon}
            alt=""
            className="size-10 rounded-sm border border-border"
          />
          <h2 className="font-bold text-lg">Leituras</h2>
        </div>
        <div className="flex flex-col gap-5 py-3">
          <h1 className="mt-12 max-w-80 text-[32px] leading-tight font-bold tracking-tight">
            {title}
          </h1>
          <p className="mt-6 text-sm leading-relaxed text-accent-soft">
            {description}
          </p>
          {aside}
        </div>
        <div className="mt-auto text-xs text-accent-soft">{bottom}</div>
      </aside>

      <main className="flex flex-1 justify-center px-6 py-14 lg:items-center">
        {children}
      </main>
    </div>
  );
}
