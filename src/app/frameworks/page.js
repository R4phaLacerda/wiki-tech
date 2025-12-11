import Image from "next/image";
import Card from "@/components/Card";
import styles from "./page.module.css";

export const metadata = {
  title: "Frameworks e Meta-frameworks | Wiki Tech",
  description: "Pesquisa sobre frameworks e meta-frameworks modernos do mercado",
};

export default function FrameworksPage() {
  return (
    <div className={styles.page}>
      <h1>⚙️ Frameworks e Meta-frameworks</h1>

      <Card icon="📖" highlight>
        <h3>Definição</h3>
        <p>
          Um <strong>framework</strong> é um conjunto de ferramentas, bibliotecas e convenções que fornecem uma estrutura base para desenvolvimento de aplicações. 
          Um <strong>meta-framework</strong> é uma camada adicional construída sobre um framework, adicionando recursos como roteamento, renderização no servidor e otimizações automáticas.
        </p>
      </Card>

      <h2>Tipos de Frameworks JavaScript</h2>

      <div className={styles.grid}>
        <Card icon="⚛️" title="React" highlight>
          <p><strong>Tipo:</strong> Biblioteca para UI</p>
          <p><strong>Meta-frameworks baseados em React:</strong></p>
          <ul>
            <li>Next.js</li>
            <li>Remix</li>
            <li>Gatsby</li>
            <li>Create React App</li>
          </ul>
          <p><strong>Prós:</strong></p>
          <ul>
            <li>Comunidade enorme</li>
            <li>Componentes reutilizáveis</li>
            <li>Virtual DOM para performance</li>
            <li>Flexibilidade</li>
          </ul>
          <p><strong>Contras:</strong></p>
          <ul>
            <li>Curva de aprendizado</li>
            <li>Muitas escolhas de libraries</li>
            <li>SEO manual sem meta-framework</li>
          </ul>
        </Card>

        <Card icon="🖖" title="Vue.js">
          <p><strong>Tipo:</strong> Framework progressivo</p>
          <p><strong>Meta-frameworks baseados em Vue:</strong></p>
          <ul>
            <li>Nuxt</li>
            <li>Quasar</li>
            <li>Vitepress</li>
          </ul>
          <p><strong>Prós:</strong></p>
          <ul>
            <li>Sintaxe intuitiva</li>
            <li>Documentação excelente</li>
            <li>Menor curva de aprendizado</li>
            <li>Performance otimizada</li>
          </ul>
          <p><strong>Contras:</strong></p>
          <ul>
            <li>Comunidade menor que React</li>
            <li>Menos oportunidades no mercado</li>
          </ul>
        </Card>

        <Card icon="⚡" title="Svelte">
          <p><strong>Tipo:</strong> Framework reativo com compilação</p>
          <p><strong>Meta-frameworks baseados em Svelte:</strong></p>
          <ul>
            <li>SvelteKit</li>
          </ul>
          <p><strong>Prós:</strong></p>
          <ul>
            <li>Código mais limpo e compacto</li>
            <li>Excelente performance</li>
            <li>Sem Virtual DOM</li>
            <li>Bundle size reduzido</li>
          </ul>
          <p><strong>Contras:</strong></p>
          <ul>
            <li>Comunidade pequena</li>
            <li>Poucas vagas no mercado</li>
            <li>Menos bibliotecas de terceiros</li>
          </ul>
        </Card>

        <Card icon="🚀" title="Angular">
          <p><strong>Tipo:</strong> Framework completo</p>
          <p><strong>Características:</strong></p>
          <ul>
            <li>Framework full-featured</li>
            <li>TypeScript obrigatório</li>
            <li>Injeção de dependências</li>
          </ul>
          <p><strong>Prós:</strong></p>
          <ul>
            <li>Muito poderoso e completo</li>
            <li>Segurança nativa</li>
            <li>Ótimo para grandes aplicações</li>
          </ul>
          <p><strong>Contras:</strong></p>
          <ul>
            <li>Curva de aprendizado muito íngreme</li>
            <li>Boilerplate excessivo</li>
            <li>Comunidade decrescente</li>
          </ul>
        </Card>
      </div>

      <h2>Funcionalidades Principais dos Meta-frameworks</h2>

      <Card highlight>
        <ul>
          <li><strong>Roteamento:</strong> Sistema de rotas automático baseado em arquivos</li>
          <li><strong>Renderização no Servidor (SSR):</strong> Renderiza páginas no servidor para melhor SEO e performance</li>
          <li><strong>Geração de Site Estático (SSG):</strong> Pré-gera páginas estáticas em tempo de build</li>
          <li><strong>API Routes:</strong> Cria endpoints de API facilmente</li>
          <li><strong>Otimizações Automáticas:</strong> Code splitting, lazy loading, otimização de imagens</li>
          <li><strong>Middleware:</strong> Lógica de intercepção de requisições</li>
          <li><strong>Deployment Simplificado:</strong> Deploy direto em plataformas como Vercel</li>
        </ul>
      </Card>

      <h2>Uso no Mercado e Oportunidades</h2>

      <Card icon="💼">
        <p>
          <strong>React:</strong> Domina o mercado com Next.js sendo o meta-framework mais popular. Oportunidades: Startups, empresas tech, freelance.
        </p>
      </Card>

      <Card icon="💼">
        <p>
          <strong>Vue:</strong> Crescimento em mercados internacionais, principalmente China. Oportunidades: Empresas que utilizam Nuxt, startups modernas.
        </p>
      </Card>

      <Card icon="💼">
        <p>
          <strong>Angular:</strong> Muito utilizado em grandes corporações e financeiras. Oportunidades: Bancos, seguradoras, empresas legacy.
        </p>
      </Card>

      <h2>O que Será Utilizado em Sala de Aula</h2>

      <Card icon="📚" highlight>
        <h3>Next.js 15 com React 19</h3>
        <p>
          Será o framework principal pois combina:
        </p>
        <ul>
          <li>React como biblioteca de UI</li>
          <li>Meta-framework Next.js para estrutura</li>
          <li>App Router para roteamento moderno</li>
          <li>Renderização no servidor (SSR/SSG)</li>
          <li>API Routes para backend</li>
          <li>Deploy fácil em Vercel</li>
          <li>Comunidade ativa e documentação excelente</li>
        </ul>
      </Card>

      <div className={styles.imageContainer}>
        <Image
          src="/tech-stack.svg"
          alt="Stack de tecnologias com React, Next.js e Node.js"
          width={400}
          height={300}
          priority
        />
      </div>
    </div>
  );
}
