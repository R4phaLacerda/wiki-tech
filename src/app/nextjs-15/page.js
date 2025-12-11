import Image from "next/image";
import Card from "@/components/Card";
import styles from "./page.module.css";

export const metadata = {
  title: "Next.js 15 | Wiki Tech",
  description: "Pesquisa sobre Next.js 15 - pontos fortes, novidades e oportunidades",
};

export default function NextJs15Page() {
  return (
    <div className={styles.page}>
      <h1>⚡ Next.js 15</h1>

      <Card icon="📖" highlight>
        <h3>O que é Next.js?</h3>
        <p>
          Next.js é um meta-framework React que fornece uma arquitetura pronta para construir aplicações web modernas, 
          com renderização no servidor, otimizações automáticas e uma experiência de desenvolvimento superior.
        </p>
      </Card>

      <h2>Pontos Fortes</h2>

      <div className={styles.grid}>
        <Card icon="⚡" title="Performance">
          <ul>
            <li>Otimizações automáticas</li>
            <li>Code splitting automático</li>
            <li>Lazy loading de componentes</li>
            <li>Otimização de imagens</li>
            <li>Caching inteligente</li>
          </ul>
        </Card>

        <Card icon="📱" title="SEO">
          <ul>
            <li>Renderização no servidor</li>
            <li>Metadados automáticos</li>
            <li>Sitemap automático</li>
            <li>Suporte a Open Graph</li>
            <li>Schema markup</li>
          </ul>
        </Card>

        <Card icon="📂" title="Roteamento">
          <ul>
            <li>App Router moderno</li>
            <li>Roteamento baseado em arquivos</li>
            <li>Rotas dinâmicas</li>
            <li>Layouts aninhados</li>
            <li>Rotas paralelas</li>
          </ul>
        </Card>

        <Card icon="🔌" title="API Routes">
          <ul>
            <li>Criar endpoints sem backend separado</li>
            <li>Middleware nativo</li>
            <li>Autenticação integrada</li>
            <li>CORS automático</li>
            <li>Webhooks fáceis</li>
          </ul>
        </Card>

        <Card icon="⚙️" title="DX (Developer Experience)">
          <ul>
            <li>Hot reload rápido</li>
            <li>Erros detalhados</li>
            <li>TypeScript nativo</li>
            <li>CLI poderoso</li>
            <li>Documentação excelente</li>
          </ul>
        </Card>

        <Card icon="🚀" title="Deployment">
          <ul>
            <li>Deploy direto em Vercel</li>
            <li>Suporte multi-plataforma</li>
            <li>Edge Functions</li>
            <li>Serverless native</li>
            <li>Preview deployments</li>
          </ul>
        </Card>
      </div>

      <h2>Novidades no Next.js 15</h2>

      <Card icon="✨" title="React 19 Integração" highlight>
        <ul>
          <li>Suporte completo a React 19</li>
          <li>Server Actions mais estáveis</li>
          <li>useFormStatus hook</li>
          <li>Melhorias em Suspense</li>
          <li>Novo sistema de tipos</li>
        </ul>
      </Card>

      <Card icon="✨" title="App Router Melhorias">
        <ul>
          <li>Rotas paralelas aprimoradas</li>
          <li>Intercepting routes</li>
          <li>Dynamic rendering por padrão</li>
          <li>Caching mais inteligente</li>
          <li>Invalidação granular</li>
        </ul>
      </Card>

      <Card icon="✨" title="Performance">
        <ul>
          <li>Faster builds</li>
          <li>Melhor tree shaking</li>
          <li>Bundle size reduzido</li>
          <li>Hydration mais rápida</li>
          <li>Image optimization melhorada</li>
        </ul>
      </Card>

      <Card icon="✨" title="Funcionalidades Novas">
        <ul>
          <li><strong>Partial Pre-rendering (PPR):</strong> Renderização parcial pré-renderizada</li>
          <li><strong>Self-hosted deployments:</strong> Melhor suporte para não-Vercel</li>
          <li><strong>Streaming:</strong> Melhorias em streaming de conteúdo</li>
          <li><strong>Middleware:</strong> Suporte melhorado para requisições</li>
        </ul>
      </Card>

      <h2>Curiosidades sobre Next.js</h2>

      <Card icon="🎯">
        <p>
          <strong>Criador:</strong> Next.js foi criado por Guillermo Rauch, fundador da Vercel (anteriormente Zeit).
        </p>
      </Card>

      <Card icon="🎯">
        <p>
          <strong>Primeira Versão:</strong> Lançado em 2016, tornou-se o meta-framework mais popular em poucos anos.
        </p>
      </Card>

      <Card icon="🎯">
        <p>
          <strong>Serverless First:</strong> Next.js foi um dos primeiros a adotar serverless como padrão de deployment.
        </p>
      </Card>

      <Card icon="🎯">
        <p>
          <strong>Vercel:</strong> A empresa Vercel foi criada especificamente para manter e melhorar Next.js.
        </p>
      </Card>

      <Card icon="🎯">
        <p>
          <strong>Open Source:</strong> Next.js é completamente open source e tem contribuições de milhares de desenvolvedores.
        </p>
      </Card>

      <h2>Empresas Usuárias</h2>

      <div className={styles.companiesGrid}>
        <Card icon="🏢">
          <p><strong>Vercel</strong> - Criador</p>
        </Card>
        <Card icon="🏢">
          <p><strong>Netflix</strong> - Platform</p>
        </Card>
        <Card icon="🏢">
          <p><strong>GitHub</strong> - Blog</p>
        </Card>
        <Card icon="🏢">
          <p><strong>Stripe</strong> - Dashboard</p>
        </Card>
        <Card icon="🏢">
          <p><strong>Hulu</strong> - Portal</p>
        </Card>
        <Card icon="🏢">
          <p><strong>TikTok</strong> - Web</p>
        </Card>
        <Card icon="🏢">
          <p><strong>Nike</strong> - E-commerce</p>
        </Card>
        <Card icon="🏢">
          <p><strong>Notion</strong> - Web app</p>
        </Card>
      </div>

      <h2>Áreas de Atuação e Oportunidades</h2>

      <Card icon="💼" title="Startups e Tech" highlight>
        <p>
          Next.js é a escolha padrão para startups. Oportunidades: Desenvolvimento full-stack, especialista em Next.js, consultor técnico.
        </p>
      </Card>

      <Card icon="💼" title="E-commerce">
        <p>
          Usado por grandes plataformas de e-commerce. Oportunidades: Desenvolvimento de lojas online, otimização de performance, SEO.
        </p>
      </Card>

      <Card icon="💼" title="SaaS (Software as a Service)">
        <p>
          Perfeito para aplicações SaaS. Oportunidades: Desenvolvimento de dashboards, automação, integrações.
        </p>
      </Card>

      <Card icon="💼" title="Agências Criativas">
        <p>
          Agências usam Next.js para sites corporativos modernos. Oportunidades: Desenvolvimento de landing pages, sites estáticos, blogs.
        </p>
      </Card>

      <Card icon="💼" title="Empresas Legacy">
        <p>
          Migração de aplicações legado para Next.js. Oportunidades: Modernização, refatoração, performance improvement.
        </p>
      </Card>

      <div className={styles.imageContainer}>
        <Image
          src="/nextjs-logo.svg"
          alt="Logo Next.js 15"
          width={400}
          height={200}
          priority
        />
      </div>
    </div>
  );
}
