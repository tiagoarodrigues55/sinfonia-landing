'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import {
  Send,
  Mail,
  MessageSquare,
  Calendar,
  ArrowRight,
  CheckCircle,
  Loader2,
} from 'lucide-react';

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <section id="contato" ref={ref} className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[var(--bg-deep)]" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-bg opacity-20" />

      {/* Gradient Orbs */}
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-[var(--accent-primary)] rounded-full blur-[250px] opacity-10" />
      <div className="absolute top-0 right-1/4 w-[300px] h-[300px] bg-[var(--accent-secondary)] rounded-full blur-[150px] opacity-5" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--accent-muted)] border border-[var(--accent-primary)]/30 mb-6"
            >
              <Calendar className="w-4 h-4 text-[var(--accent-primary)]" />
              <span className="text-sm text-[var(--accent-primary)]">Agende uma Demo</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              <span className="text-[var(--text-primary)]">Pronto para</span>
              <br />
              <span className="gradient-text">transformar sua cobrança?</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-[var(--text-secondary)] mb-8"
            >
              Agende uma demonstração personalizada e veja como o Sinfonia pode
              revolucionar sua operação de recuperação de crédito.
            </motion.p>

            {/* Benefits */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-4"
            >
              {[
                'Demonstração ao vivo do produto',
                'Análise do seu cenário atual',
                'Proposta personalizada',
                'Sem compromisso',
              ].map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[var(--accent-muted)] flex items-center justify-center">
                    <CheckCircle className="w-3 h-3 text-[var(--accent-primary)]" />
                  </div>
                  <span className="text-[var(--text-secondary)]">{benefit}</span>
                </div>
              ))}
            </motion.div>

            {/* Contact Options */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <a
                href="mailto:contato@sinfonia.com.br"
                className="inline-flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
              >
                <Mail className="w-5 h-5" />
                contato@sinfonia.com.br
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
              >
                <MessageSquare className="w-5 h-5" />
                WhatsApp
              </a>
            </motion.div>
          </div>

          {/* Right Column - Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="relative">
              {/* Animated Border */}
              <div className="animated-border p-8 md:p-10">
                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-16 h-16 rounded-full bg-[var(--success)]/20 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-8 h-8 text-[var(--success)]" />
                    </div>
                    <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
                      Mensagem Enviada!
                    </h3>
                    <p className="text-[var(--text-secondary)]">
                      Entraremos em contato em até 24 horas.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-[var(--text-secondary)] mb-2"
                      >
                        Nome completo
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        className="input-field"
                        placeholder="Seu nome"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-[var(--text-secondary)] mb-2"
                      >
                        Email corporativo
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        className="input-field"
                        placeholder="seu@empresa.com.br"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="company"
                        className="block text-sm font-medium text-[var(--text-secondary)] mb-2"
                      >
                        Empresa
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        required
                        className="input-field"
                        placeholder="Nome da empresa"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-[var(--text-secondary)] mb-2"
                      >
                        Telefone
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        className="input-field"
                        placeholder="(11) 99999-9999"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-[var(--text-secondary)] mb-2"
                      >
                        Mensagem (opcional)
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        className="input-field resize-none"
                        placeholder="Conte um pouco sobre sua operação..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary w-full flex items-center justify-center gap-2 text-lg disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Enviando...
                        </>
                      ) : (
                        <>
                          Solicitar Demonstração
                          <ArrowRight className="w-5 h-5" />
                        </>
                      )}
                    </button>

                    <p className="text-xs text-[var(--text-muted)] text-center">
                      Ao enviar, você concorda com nossa{' '}
                      <a href="#" className="text-[var(--accent-primary)] hover:underline">
                        Política de Privacidade
                      </a>
                    </p>
                  </form>
                )}
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border border-[var(--accent-primary)]/20 rounded-xl -z-10" />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 border border-[var(--accent-primary)]/10 rounded-xl -z-10" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
