'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { TrendingUp, DollarSign, Clock, Percent, CheckCircle } from 'lucide-react';

const metrics = [
  {
    icon: TrendingUp,
    value: '3x',
    label: 'Mais Recuperação',
    description: 'Em comparação com operações tradicionais',
  },
  {
    icon: DollarSign,
    value: '70%',
    label: 'Redução de Custo',
    description: 'No custo operacional por Real recuperado',
  },
  {
    icon: Clock,
    value: '85%',
    label: 'Automação',
    description: 'Das interações são totalmente automatizadas',
  },
  {
    icon: Percent,
    value: '24h',
    label: 'Tempo de Resposta',
    description: 'Para contactar 100% da carteira nova',
  },
];

const testimonials = [
  {
    quote:
      'Em 3 meses, dobramos nossa taxa de recuperação sem aumentar a equipe. O NBA mudou completamente nossa operação.',
    author: 'Carlos Mendes',
    role: 'Diretor de Operações',
    company: 'CredRecupera',
  },
  {
    quote:
      'A negociação por IA consegue fechar acordos que nossos operadores não conseguiam. É impressionante.',
    author: 'Ana Silveira',
    role: 'Gerente de Cobrança',
    company: 'Banco Regional',
  },
];

export default function Results() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="resultados" ref={ref} className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg-primary)] via-[var(--bg-deep)] to-[var(--bg-primary)]" />

      {/* Gradient Accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-primary)]/50 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--success)]/10 border border-[var(--success)]/30 mb-6"
          >
            <CheckCircle className="w-4 h-4 text-[var(--success)]" />
            <span className="text-sm text-[var(--success)]">Resultados Comprovados</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
          >
            <span className="text-[var(--text-primary)]">Números que</span>
            <br />
            <span className="text-[var(--success)]">falam por si</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto"
          >
            Nossos clientes estão transformando suas operações de cobrança
            e alcançando resultados extraordinários.
          </motion.p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="group"
            >
              <div className="relative h-full bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-2xl p-6 text-center overflow-hidden card-hover">
                {/* Background Glow */}
                <div className="absolute inset-0 bg-gradient-to-b from-[var(--accent-primary)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                {/* Icon */}
                <div className="relative w-12 h-12 rounded-xl bg-[var(--accent-muted)] flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <metric.icon className="w-6 h-6 text-[var(--accent-primary)]" />
                </div>

                {/* Value */}
                <div className="relative metric-value text-[var(--accent-primary)] mb-2">
                  {metric.value}
                </div>

                {/* Label */}
                <div className="relative text-lg font-semibold text-[var(--text-primary)] mb-2">
                  {metric.label}
                </div>

                {/* Description */}
                <div className="relative text-sm text-[var(--text-muted)]">
                  {metric.description}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-2xl p-8"
            >
              {/* Quote Mark */}
              <div className="absolute top-6 left-6 text-6xl font-serif text-[var(--accent-primary)]/20">
                &ldquo;
              </div>

              {/* Quote */}
              <p className="relative text-lg text-[var(--text-primary)] mb-6 pt-8">
                {testimonial.quote}
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--accent-primary)] to-[var(--accent-hover)] flex items-center justify-center text-[var(--bg-deep)] font-bold">
                  {testimonial.author.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-[var(--text-primary)]">
                    {testimonial.author}
                  </div>
                  <div className="text-sm text-[var(--text-muted)]">
                    {testimonial.role}, {testimonial.company}
                  </div>
                </div>
              </div>

              {/* Decorative Corner */}
              <div className="absolute bottom-0 right-0 w-32 h-32 overflow-hidden rounded-br-2xl">
                <div className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-tl from-[var(--accent-primary)]/5 to-transparent" />
              </div>
            </div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-20 text-center"
        >
          <p className="text-[var(--text-secondary)] mb-6">
            Pronto para transformar sua operação de cobrança?
          </p>
          <a href="#contato" className="btn-primary inline-flex items-center gap-2">
            Começar Agora
            <TrendingUp className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
