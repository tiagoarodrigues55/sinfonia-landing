'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { AlertTriangle, TrendingDown, Clock, Users, XCircle } from 'lucide-react';

const problems = [
  {
    icon: Users,
    title: 'Equipes Saturadas',
    description: 'Volume crescente de devedores com equipes que não conseguem acompanhar.',
  },
  {
    icon: TrendingDown,
    title: 'Canais Desconectados',
    description: 'WhatsApp, SMS, Email e ligações operando de forma isolada e sem estratégia.',
  },
  {
    icon: Clock,
    title: 'Decisões Manuais',
    description: 'Operadores decidindo caso a caso, sem inteligência ou padronização.',
  },
  {
    icon: XCircle,
    title: 'Taxa Estagnada',
    description: 'Recuperação travada porque a operação não escala de forma inteligente.',
  },
];

export default function Problem() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="problema" ref={ref} className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg-deep)] via-[var(--bg-primary)] to-[var(--bg-deep)]" />

      {/* Diagonal Lines */}
      <div className="absolute inset-0 opacity-5">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-[var(--accent-secondary)] to-transparent"
            style={{
              top: `${i * 10}%`,
              left: '-10%',
              right: '-10%',
              transform: 'rotate(-5deg)',
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--accent-secondary-muted)] border border-[var(--accent-secondary)]/30 mb-6"
          >
            <AlertTriangle className="w-4 h-4 text-[var(--accent-secondary)]" />
            <span className="text-sm text-[var(--accent-secondary)]">O Problema</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
          >
            <span className="text-[var(--text-primary)]">Cobrança tradicional</span>
            <br />
            <span className="text-[var(--accent-secondary)]">não escala</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto"
          >
            Enquanto o volume de inadimplência cresce, sua operação continua limitada
            por processos manuais e ferramentas desconectadas.
          </motion.p>
        </div>

        {/* Problem Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="group relative"
            >
              <div className="relative bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-2xl p-8 h-full card-hover">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-[var(--accent-secondary-muted)] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <problem.icon className="w-7 h-7 text-[var(--accent-secondary)]" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-3">
                  {problem.title}
                </h3>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  {problem.description}
                </p>

                {/* Decorative Corner */}
                <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden rounded-tr-2xl">
                  <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-[var(--accent-secondary)]/10 to-transparent" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Stat */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-4 px-8 py-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-default)]">
            <div className="text-left">
              <div className="metric-value text-[var(--accent-secondary)]">67%</div>
              <div className="text-sm text-[var(--text-muted)]">das empresas de cobrança</div>
            </div>
            <div className="w-px h-12 bg-[var(--border-default)]" />
            <div className="text-left text-[var(--text-secondary)] max-w-xs">
              ainda usam processos manuais que limitam o crescimento da operação
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
