'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Brain,
  MessageSquare,
  Workflow,
  Scale,
  Zap,
  Target,
  Bot,
  ArrowRight,
} from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: 'NBA Engine',
    subtitle: 'Next Best Action',
    description:
      'Motor de decisão inteligente que calcula automaticamente a próxima melhor ação para cada devedor, considerando score, custo e probabilidade de sucesso.',
    highlights: ['Score dinâmico', 'Alocação de budget', 'Decisão em tempo real'],
    color: 'var(--accent-primary)',
  },
  {
    icon: Bot,
    title: 'Negociação por IA',
    subtitle: 'Agente Autônomo',
    description:
      'Agente de IA que negocia acordos de forma natural e persuasiva, dentro das regras definidas por carteira, 24 horas por dia.',
    highlights: ['Conversação natural', 'Regras customizáveis', 'Objeção handling'],
    color: 'var(--accent-hover)',
  },
  {
    icon: Workflow,
    title: 'Multi-canal Orquestrado',
    subtitle: 'Canais Integrados',
    description:
      'WhatsApp, SMS, Email e Ligações trabalhando de forma coordenada, escalando automaticamente conforme a resposta do devedor.',
    highlights: ['WhatsApp Official', 'Escalação inteligente', 'Custo otimizado'],
    color: 'var(--success)',
  },
  {
    icon: Scale,
    title: 'Automação Judicial',
    subtitle: 'Do Protesto à Execução',
    description:
      'Geração automatizada de petições, protocolo e acompanhamento processual integrado, com gates de aprovação humana.',
    highlights: ['Petições por IA', 'Acompanhamento', 'Aprovação humana'],
    color: 'var(--warning)',
  },
];

export default function Features() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="solucao" ref={ref} className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[var(--bg-primary)]" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-bg opacity-30" />

      {/* Gradient Orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--accent-primary)] rounded-full blur-[300px] opacity-5" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--accent-muted)] border border-[var(--accent-primary)]/30 mb-6"
          >
            <Zap className="w-4 h-4 text-[var(--accent-primary)]" />
            <span className="text-sm text-[var(--accent-primary)]">A Solução</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
          >
            <span className="text-[var(--text-primary)]">Uma plataforma.</span>
            <br />
            <span className="gradient-text">Cobrança completa.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto"
          >
            Do primeiro contato à execução judicial, o Sinfonia orquestra toda sua
            operação de recuperação de crédito com inteligência artificial.
          </motion.p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.15 }}
              className="group relative"
            >
              <div className="relative h-full bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-2xl p-8 overflow-hidden card-hover">
                {/* Gradient Background on Hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(circle at top left, ${feature.color}10 0%, transparent 50%)`,
                  }}
                />

                {/* Header */}
                <div className="relative flex items-start justify-between mb-6">
                  <div>
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                      style={{ background: `${feature.color}20` }}
                    >
                      <feature.icon
                        className="w-7 h-7"
                        style={{ color: feature.color }}
                      />
                    </div>
                    <div className="text-xs font-mono text-[var(--text-muted)] uppercase tracking-wider mb-1">
                      {feature.subtitle}
                    </div>
                    <h3 className="text-2xl font-bold text-[var(--text-primary)]">
                      {feature.title}
                    </h3>
                  </div>

                  <ArrowRight
                    className="w-5 h-5 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] group-hover:translate-x-1 transition-all"
                  />
                </div>

                {/* Description */}
                <p className="relative text-[var(--text-secondary)] leading-relaxed mb-6">
                  {feature.description}
                </p>

                {/* Highlights */}
                <div className="relative flex flex-wrap gap-2">
                  {feature.highlights.map((highlight, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>

                {/* Decorative Line */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{
                    background: `linear-gradient(90deg, ${feature.color}, transparent)`,
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Workflow Visual */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-20"
        >
          <div className="relative bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-2xl p-8 md:p-12 overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 grid-bg opacity-20" />

            {/* Content */}
            <div className="relative">
              <div className="text-center mb-12">
                <Target className="w-8 h-8 text-[var(--accent-primary)] mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
                  Pipeline de Recuperação Inteligente
                </h3>
                <p className="text-[var(--text-secondary)]">
                  Cada etapa otimizada para maximizar a recuperação
                </p>
              </div>

              {/* Pipeline Steps */}
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-2">
                {[
                  { step: '01', label: 'Entrada', color: '#6366f1' },
                  { step: '02', label: 'CPC', color: '#3b82f6' },
                  { step: '03', label: 'Negociação', color: '#0ea5e9' },
                  { step: '04', label: 'Follow-up', color: '#14b8a6' },
                  { step: '05', label: 'Escalação', color: '#f59e0b' },
                  { step: '06', label: 'Judicial', color: '#f97316' },
                  { step: '07', label: 'Recuperado', color: '#10b981' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 md:gap-4">
                    <div className="flex flex-col items-center">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-sm"
                        style={{ background: item.color }}
                      >
                        {item.step}
                      </div>
                      <span className="text-xs text-[var(--text-muted)] mt-2 whitespace-nowrap">
                        {item.label}
                      </span>
                    </div>
                    {i < 6 && (
                      <div className="hidden md:block w-8 h-px bg-[var(--border-default)]" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
