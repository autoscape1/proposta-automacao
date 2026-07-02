import React from 'react';
import { motion } from 'motion/react';
import { 
  CheckCircle2, XCircle, Zap, Sparkles, Database, FileSearch, 
  Table, Tags, Server, Activity, Hand, ShieldCheck, 
  Repeat, TrendingUp, BrainCircuit
} from 'lucide-react';

const FadeIn = ({ children, delay = 0, className = '' }: any) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.6, ease: "easeInOut", delay }}
  >
    {children}
  </motion.div>
);

const Card = ({ children, className = '', highlight = false }: any) => (
  <div className={`bg-brand-surface rounded-card shadow-card p-6 md:p-8 transition-transform hover:-translate-y-1 duration-300 ease-in-out ${highlight ? 'ring-4 ring-brand-primary' : ''} ${className}`}>
    {children}
  </div>
);

const scopeItems = [
  { icon: <Database className="w-6 h-6 text-brand-primary" />, text: "Coletar automaticamente os dados das Ordens de Serviço na origem definida pelo cliente." },
  { icon: <FileSearch className="w-6 h-6 text-brand-primary" />, text: "Extrair as informações necessárias." },
  { icon: <Table className="w-6 h-6 text-brand-primary" />, text: "Registrar automaticamente os dados em uma planilha." },
  { icon: <Tags className="w-6 h-6 text-brand-primary" />, text: "Classificar cada Ordem de Serviço conforme as regras definidas." },
  { icon: <Server className="w-6 h-6 text-brand-primary" />, text: "Executar o processo de forma automática em servidor dedicado." },
  { icon: <Activity className="w-6 h-6 text-brand-primary" />, text: "Monitorar o funcionamento da automação para garantir sua continuidade." }
];

const plan1Includes = [
  "Desenvolvimento da automação;",
  "Configuração do ambiente;",
  "Implantação da solução em ambiente de produção;",
  "Coleta automática das Ordens de Serviço;",
  "Registro automático em planilha;",
  "Classificação das OS com base em regras previamente definidas;",
  "Monitoramento da automação;",
  "Correções de falhas relacionadas ao funcionamento da automação;",
  "Pequenas atualizações para manter a compatibilidade da solução."
];

const plan2Includes = [
  "Todos os recursos da Automação Padrão, além de:",
  "Classificação inteligente das Ordens de Serviço utilizando Inteligência Artificial;",
  "Interpretação de informações quando não houver regras fixas suficientes;",
  "Possibilidade de análises adicionais utilizando IA, conforme o escopo definido;",
  "Evolução das classificações sem necessidade de alterar regras rígidas da automação."
];

const implementationIncludes = [
  "Levantamento dos requisitos;",
  "Desenvolvimento da automação;",
  "Configuração do ambiente;",
  "Testes de funcionamento;",
  "Publicação em ambiente de produção;",
  "Validação junto ao cliente."
];

const monthlyIncludes = [
  "Infraestrutura e manutenção contínua (servidor fornecido e mantido por nós);",
  "Monitoramento do funcionamento;",
  "Correção de eventuais falhas da automação;",
  "Atualizações técnicas necessárias para manter o serviço funcionando;",
  "Suporte relacionado à automação."
];

const notIncluded = [
  "Desenvolvimento de novas funcionalidades não previstas inicialmente;",
  "Alterações significativas nas regras de negócio;",
  "Mudanças estruturais no sistema de origem dos dados;",
  "Integrações adicionais não previstas no escopo inicial."
];

const benefits = [
  { icon: <Hand className="w-8 h-8 text-brand-primary" />, text: "Redução do trabalho manual" },
  { icon: <Zap className="w-8 h-8 text-brand-primary" />, text: "Maior agilidade no processamento das Ordens de Serviço" },
  { icon: <ShieldCheck className="w-8 h-8 text-brand-primary" />, text: "Menor risco de erros operacionais" },
  { icon: <Table className="w-8 h-8 text-brand-primary" />, text: "Informações centralizadas em planilha" },
  { icon: <Repeat className="w-8 h-8 text-brand-primary" />, text: "Processo automatizado executado continuamente" },
  { icon: <TrendingUp className="w-8 h-8 text-brand-primary" />, text: "Facilidade para futuras evoluções da solução" }
];

export default function App() {
  return (
    <div className="min-h-screen pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* HERO & OBJECTIVE */}
        <FadeIn className="pt-24 pb-16 text-center max-w-4xl mx-auto">
          <span className="text-brand-primary font-bold tracking-wider uppercase text-sm mb-4 block">Proposta Comercial</span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-brand-navy-deep mb-8 leading-tight">
            Automação de Coleta e Processamento de <span className="text-brand-primary">Ordens de Serviço</span>
          </h1>
          <p className="text-lg md:text-xl text-brand-navy-mid font-medium leading-relaxed">
            Desenvolver uma automação capaz de realizar a coleta automática de informações das Ordens de Serviço (OS), processar os dados e registrá-los em uma planilha, eliminando processos manuais e reduzindo o tempo gasto na organização dessas informações.
          </p>
        </FadeIn>

        {/* ESCOPO */}
        <FadeIn delay={0.2} className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Escopo do Projeto</h2>
            <p className="text-brand-navy-mid">A automação será responsável por:</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {scopeItems.map((item, idx) => (
              <Card key={idx} className="flex flex-col items-center text-center gap-4">
                <div className="bg-brand-bg p-4 rounded-full">
                  {item.icon}
                </div>
                <p className="font-medium text-brand-navy-deep">{item.text}</p>
              </Card>
            ))}
          </div>
        </FadeIn>

        {/* BENEFÍCIOS */}
        <FadeIn className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Benefícios da Solução</h2>
            <p className="text-brand-navy-mid">O que sua operação ganha com essa automação.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((item, idx) => (
              <Card key={idx} className="flex items-center gap-4 group">
                <div className="bg-brand-bg p-3 rounded-xl group-hover:bg-brand-primary/10 transition-colors">
                  {item.icon}
                </div>
                <p className="font-bold text-brand-navy-deep">{item.text}</p>
              </Card>
            ))}
          </div>
        </FadeIn>

        {/* PLANOS */}
        <FadeIn className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Opções de Investimento</h2>
            <p className="text-brand-navy-mid">Escolha o modelo que melhor atende às suas necessidades.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Opção 1 */}
            <Card className="flex flex-col relative border-t-8 border-brand-navy-deep">
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-2">
                  <Zap className="w-8 h-8 text-brand-navy-deep" />
                  <h3 className="text-2xl font-bold">Automação Padrão</h3>
                </div>
                <p className="text-brand-primary font-bold uppercase tracking-wider text-sm">Opção 1</p>
              </div>
              
              <div className="space-y-4 mb-8 flex-grow">
                <div className="flex justify-between items-center border-b border-gray-100 pb-4">
                  <span className="text-brand-navy-mid">Valor da Implementação</span>
                  <span className="font-bold text-xl">R$ 800,00</span>
                </div>
                <div className="flex justify-between items-center border-b border-gray-100 pb-4">
                  <span className="text-brand-navy-mid">Mensalidade</span>
                  <span className="font-bold text-xl text-brand-primary">R$ 300,00<span className="text-sm text-brand-navy-mid font-normal">/mês</span></span>
                </div>
              </div>

              <div className="mb-8">
                <h4 className="font-bold mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  Incluso neste plano:
                </h4>
                <ul className="space-y-3">
                  {plan1Includes.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm font-medium text-brand-navy-mid">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-primary mt-1.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>

            {/* Opção 2 */}
            <Card highlight className="flex flex-col relative border-t-8 border-brand-primary">
              <div className="absolute top-0 right-8 transform -translate-y-1/2 bg-brand-accent text-brand-navy-deep font-bold px-4 py-1 rounded-pill text-sm shadow-sm flex items-center gap-1">
                <Sparkles className="w-4 h-4" /> Recomendado
              </div>
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-2">
                  <BrainCircuit className="w-8 h-8 text-brand-primary" />
                  <h3 className="text-2xl font-bold">Automação Inteligente</h3>
                </div>
                <p className="text-brand-primary font-bold uppercase tracking-wider text-sm">Opção 2 (com IA)</p>
              </div>
              
              <div className="space-y-4 mb-8 flex-grow">
                <div className="flex justify-between items-center border-b border-gray-100 pb-4">
                  <span className="text-brand-navy-mid">Valor da Implementação</span>
                  <span className="font-bold text-xl">R$ 1000,00</span>
                </div>
                <div className="flex justify-between items-center border-b border-gray-100 pb-4">
                  <span className="text-brand-navy-mid">Mensalidade</span>
                  <span className="font-bold text-xl text-brand-primary">R$ 400,00<span className="text-sm text-brand-navy-mid font-normal">/mês</span></span>
                </div>
              </div>

              <div className="mb-8">
                <h4 className="font-bold mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  Incluso neste plano:
                </h4>
                <ul className="space-y-3">
                  {plan2Includes.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm font-medium text-brand-navy-mid">
                      {idx === 0 ? <Sparkles className="w-4 h-4 text-brand-accent flex-shrink-0 mt-0.5" /> : <div className="w-1.5 h-1.5 rounded-full bg-brand-primary mt-1.5 flex-shrink-0" />}
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          </div>
        </FadeIn>

        {/* DETALHES INCLUSOS */}
        <FadeIn className="mb-24">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-brand-surface p-8 rounded-card shadow-card">
                <h3 className="font-bold text-lg mb-6 flex items-center gap-2 border-b border-gray-100 pb-4">
                  <CheckCircle2 className="text-brand-primary" /> Incluso na Implementação
                </h3>
                <ul className="space-y-4">
                  {implementationIncludes.map((item, idx) => (
                    <li key={idx} className="text-sm font-medium text-brand-navy-mid flex items-start gap-2">
                      <span className="text-brand-primary font-bold">›</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-brand-surface p-8 rounded-card shadow-card">
                <h3 className="font-bold text-lg mb-6 flex items-center gap-2 border-b border-gray-100 pb-4">
                  <CheckCircle2 className="text-brand-primary" /> Incluso na Mensalidade
                </h3>
                <ul className="space-y-4">
                  {monthlyIncludes.map((item, idx) => (
                    <li key={idx} className="text-sm font-medium text-brand-navy-mid flex items-start gap-2">
                      <span className="text-brand-primary font-bold">›</span> {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-brand-surface p-8 rounded-card shadow-card opacity-90">
                <h3 className="font-bold text-lg mb-6 flex items-center gap-2 border-b border-gray-100 pb-4 text-brand-navy-mid">
                  <XCircle className="text-gray-400" /> O que não está incluso
                </h3>
                <ul className="space-y-4 mb-6">
                  {notIncluded.map((item, idx) => (
                    <li key={idx} className="text-sm font-medium text-gray-500 flex items-start gap-2">
                      <span className="text-gray-300 font-bold">›</span> {item}
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-gray-400 italic">Esses serviços poderão ser orçados separadamente, caso sejam solicitados.</p>
              </div>
           </div>
        </FadeIn>

        {/* FORMA DE CONTRATAÇÃO */}
        <FadeIn>
          <div className="bg-brand-navy-deep text-white p-10 md:p-16 rounded-card shadow-card relative overflow-hidden">
            {/* Elemento de fundo geométrico sólido */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-navy-mid rounded-bl-[100px] -mr-10 -mt-10 z-0"></div>
            
            <div className="relative z-10 text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Forma de Contratação</h2>
              <p className="text-brand-bg opacity-90">O projeto será dividido em duas etapas fundamentais.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto relative z-10">
              <div className="bg-brand-surface text-brand-navy-deep p-8 rounded-[24px]">
                <div className="w-12 h-12 bg-brand-primary text-white rounded-pill flex items-center justify-center font-black text-xl mb-6 shadow-sm">1</div>
                <h3 className="text-xl font-bold mb-3">Implementação</h3>
                <p className="text-brand-navy-mid text-sm font-medium">Pagamento único referente ao desenvolvimento e implantação da solução.</p>
              </div>
              <div className="bg-brand-surface text-brand-navy-deep p-8 rounded-[24px]">
                <div className="w-12 h-12 bg-brand-primary text-white rounded-pill flex items-center justify-center font-black text-xl mb-6 shadow-sm">2</div>
                <h3 className="text-xl font-bold mb-3">Serviço Recorrente</h3>
                <p className="text-brand-navy-mid text-sm font-medium">Pagamento mensal referente à infraestrutura do servidor, monitoramento, manutenção e suporte contínuo da automação.</p>
              </div>
            </div>
          </div>
        </FadeIn>

      </div>
    </div>
  );
}
