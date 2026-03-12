'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Play, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 grid-bg opacity-40" />

      {/* Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[var(--accent-primary)] rounded-full blur-[200px] opacity-10 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[var(--accent-secondary)] rounded-full blur-[150px] opacity-5" />

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[var(--accent-primary)] rounded-full"
            initial={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
              opacity: 0,
            }}
            animate={{
              y: [null, -100],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-20">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-default)] mb-8"
          >
            <Sparkles className="w-4 h-4 text-[var(--accent-primary)]" />
            <span className="text-sm text-[var(--text-secondary)]">
              Plataforma de Cobrança Inteligente
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95] mb-8"
          >
            <span className="text-[var(--text-primary)]">Recupere crédito</span>
            <br />
            <span className="gradient-text glow-text">em escala com IA</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg md:text-xl text-[var(--text-secondary)] max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Orquestração automatizada que decide o melhor canal, momento e abordagem
            para cada devedor. Do primeiro contato à execução judicial.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <a href="#contato" className="btn-primary flex items-center gap-2 text-lg">
              Agendar Demonstração
              <ArrowRight className="w-5 h-5" />
            </a>
            <button className="btn-secondary flex items-center gap-2 text-lg">
              <Play className="w-5 h-5" />
              Ver Como Funciona
            </button>
          </motion.div>

          {/* Stats Preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-20 grid grid-cols-3 gap-8 max-w-2xl mx-auto"
          >
            {[
              { value: '3x', label: 'Mais Recuperação' },
              { value: '70%', label: 'Menos Custo Operacional' },
              { value: '24/7', label: 'Operação Automatizada' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="metric-value text-[var(--accent-primary)] mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-[var(--text-muted)]">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Hero Visual - Command Center Preview */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-20 relative"
        >
          <div className="relative rounded-2xl overflow-hidden border border-[var(--border-default)] bg-[var(--bg-surface)]">
            {/* Glow Effect */}
            <div className="absolute -inset-px bg-gradient-to-b from-[var(--accent-primary)]/20 to-transparent rounded-2xl pointer-events-none" />

            {/* Mock Dashboard */}
            <div className="p-6 md:p-8">
              {/* Top Bar */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[var(--error)]" />
                  <div className="w-3 h-3 rounded-full bg-[var(--warning)]" />
                  <div className="w-3 h-3 rounded-full bg-[var(--success)]" />
                </div>
                <div className="text-xs text-[var(--text-muted)] font-mono">
                  sinfonia.dashboard
                </div>
              </div>

              {/* Dashboard Content */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Metric Cards */}
                {[
                  { label: 'Carteiras Ativas', value: '847', change: '+12%' },
                  { label: 'Taxa de Recuperação', value: '34.7%', change: '+8.2%' },
                  { label: 'Valor Recuperado', value: 'R$ 2.4M', change: '+23%' },
                ].map((card, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + i * 0.1 }}
                    className="bg-[var(--bg-elevated)] rounded-xl p-4 border border-[var(--border-subtle)]"
                  >
                    <div className="text-xs text-[var(--text-muted)] mb-2">{card.label}</div>
                    <div className="flex items-end justify-between">
                      <span className="text-2xl font-bold font-mono text-[var(--text-primary)]">
                        {card.value}
                      </span>
                      <span className="text-xs text-[var(--success)]">{card.change}</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Activity Graph Placeholder */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.1 }}
                className="mt-4 h-32 bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-subtle)] flex items-end justify-around p-4 gap-2"
              >
                {[40, 65, 45, 80, 55, 70, 90, 60, 75, 85, 50, 95].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ delay: 1.2 + i * 0.05, duration: 0.5 }}
                    className="flex-1 bg-gradient-to-t from-[var(--accent-primary)] to-[var(--accent-hover)] rounded-t opacity-70"
                  />
                ))}
              </motion.div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute -bottom-4 -left-4 w-24 h-24 border border-[var(--accent-primary)]/30 rounded-xl -z-10" />
          <div className="absolute -top-4 -right-4 w-32 h-32 border border-[var(--accent-primary)]/20 rounded-xl -z-10" />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-[var(--border-default)] flex items-start justify-center p-2"
        >
          <div className="w-1 h-2 bg-[var(--accent-primary)] rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
