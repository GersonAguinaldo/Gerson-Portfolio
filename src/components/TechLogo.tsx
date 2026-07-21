type TechLogoProps = {
  tech: string;
};

const logoByTech: Record<string, string> = {
  Angular: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg',
  Electron: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/electron/electron-original.svg',
  MongoDB: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
  'Node.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  React: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  'Tailwind CSS': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
  TypeScript: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
};

export default function TechLogo({ tech }: TechLogoProps) {
  const logo = logoByTech[tech];

  if (logo) {
    return (
      <img
        src={logo}
        alt={tech}
        title={tech}
        className="h-8 w-8 object-contain"
        loading="lazy"
      />
    );
  }

  return (
    <span
      title={tech}
      className="flex h-8 min-w-8 items-center justify-center rounded-xl bg-slate-900 px-2 text-[10px] font-black text-white"
    >
      API
    </span>
  );
}
