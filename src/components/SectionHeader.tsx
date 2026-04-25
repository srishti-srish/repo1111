import { cn } from '../lib/utils';

interface Props {
  title: string;
  subtitle?: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export default function SectionHeader({ title, subtitle, description, align = 'center', light = false }: Props) {
  return (
    <div className={cn(
      'max-w-4xl mb-16',
      align === 'center' ? 'mx-auto text-center' : 'text-left',
      light ? 'text-white' : 'text-brand-primary'
    )}>
      {subtitle && (
        <span className={cn(
          "inline-block text-[11px] font-bold uppercase tracking-[0.3em] mb-6",
          light ? "text-brand-accent" : "text-brand-accent"
        )}>
          {subtitle}
        </span>
      )}
      <h2 className={cn(
        "text-5xl md:text-7xl font-light tracking-tighter mb-8 leading-[0.9]",
      )}>
        {title}
      </h2>
      {description && (
        <p className={cn(
          "text-lg opacity-60 leading-relaxed font-light font-sans max-w-xl",
          align === 'center' ? 'mx-auto' : ''
        )}>
          {description}
        </p>
      )}
    </div>
  );
}
