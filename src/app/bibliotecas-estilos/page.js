import Image from "next/image";
import Card from "@/components/Card";
import styles from "./page.module.css";

export const metadata = {
  title: "Bibliotecas de Estilos | Wiki Tech",
  description: "Pesquisa sobre bibliotecas CSS modernas e suas aplicações no mercado",
};

export default function BibliotecasEstilosPage() {
  return (
    <div className={styles.page}>
      <h1>🎨 Bibliotecas de Estilos</h1>

      <Card icon="📖" highlight>
        <h3>O que são Bibliotecas de Estilos?</h3>
        <p>
          Bibliotecas de estilos são frameworks CSS que fornecem componentes pré-construídos, utilidades e padrões de design para acelerar o desenvolvimento de interfaces.
        </p>
      </Card>

      <h2>Principais Bibliotecas de Estilos</h2>

      <div className={styles.grid}>
        <Card icon="🎯" title="Tailwind CSS" highlight>
          <p><strong>Tipo:</strong> CSS com abordagem utilitária</p>
          <p><strong>O que é:</strong> Framework que fornece classes utilitárias pré-definidas para criar designs sem escrever CSS customizado.</p>
          <p><strong>Prós:</strong></p>
          <ul>
            <li>Muito rápido no desenvolvimento</li>
            <li>Sem CSS customizado</li>
            <li>Bundle size reduzido</li>
            <li>Componentes consistentes</li>
            <li>Comunidade crescente</li>
          </ul>
          <p><strong>Contras:</strong></p>
          <ul>
            <li>HTML fica verboso</li>
            <li>Curva de aprendizado</li>
            <li>Difícil customização profunda</li>
          </ul>
        </Card>

        <Card icon="🎲" title="Bootstrap">
          <p><strong>Tipo:</strong> CSS Framework tradicional</p>
          <p><strong>O que é:</strong> Framework CSS maduro com componentes pré-construídos e sistema de grid.</p>
          <p><strong>Prós:</strong></p>
          <ul>
            <li>Muito maduro e estável</li>
            <li>Documentação excelente</li>
            <li>Componentes prontos</li>
            <li>Comunidade enorme</li>
          </ul>
          <p><strong>Contras:</strong></p>
          <ul>
            <li>Designs genéricos</li>
            <li>Bundle size maior</li>
            <li>Menos flexível</li>
          </ul>
        </Card>

        <Card icon="✨" title="Material-UI">
          <p><strong>Tipo:</strong> Design System (Material Design)</p>
          <p><strong>O que é:</strong> Implementação do Material Design do Google com componentes React.</p>
          <p><strong>Prós:</strong></p>
          <ul>
            <li>Design profissional pronto</li>
            <li>Componentes ricos</li>
            <li>Excelente para dashboards</li>
            <li>TypeScript nativo</li>
          </ul>
          <p><strong>Contras:</strong></p>
          <ul>
            <li>Bundle size grande</li>
            <li>Customização limitada</li>
            <li>Curva de aprendizado</li>
          </ul>
        </Card>

        <Card icon="🎨" title="Shadcn/ui">
          <p><strong>Tipo:</strong> Componentes copiáveis</p>
          <p><strong>O que é:</strong> Coleção de componentes React reutilizáveis construídos com Tailwind CSS.</p>
          <p><strong>Prós:</strong></p>
          <ul>
            <li>Componentes customizáveis</li>
            <li>Usa Tailwind CSS</li>
            <li>Código transparente</li>
            <li>Muito moderno</li>
          </ul>
          <p><strong>Contras:</strong></p>
          <ul>
            <li>Requer Tailwind CSS</li>
            <li>Comunidade menor</li>
            <li>Documentação em desenvolvimento</li>
          </ul>
        </Card>

        <Card icon="🌈" title="Ant Design">
          <p><strong>Tipo:</strong> Design System empresarial</p>
          <p><strong>O que é:</strong> Sistema de design chinês muito popular para aplicações enterprise.</p>
          <p><strong>Prós:</strong></p>
          <ul>
            <li>Componentes muito ricos</li>
            <li>Excelente para aplicações complexas</li>
            <li>Design elegante</li>
            <li>Comunidade grande na Ásia</li>
          </ul>
          <p><strong>Contras:</strong></p>
          <ul>
            <li>Bundle size muito grande</li>
            <li>Customização difícil</li>
            <li>Comunidade menor no Ocidente</li>
          </ul>
        </Card>

        <Card icon="🎭" title="CSS Modules">
          <p><strong>Tipo:</strong> Scoped CSS nativo</p>
          <p><strong>O que é:</strong> Arquivos CSS com escopo automático para componentes.</p>
          <p><strong>Prós:</strong></p>
          <ul>
            <li>Sem conflitos de nomes</li>
            <li>CSS nativo</li>
            <li>Suportado por Next.js</li>
            <li>Sem dependências</li>
          </ul>
          <p><strong>Contras:</strong></p>
          <ul>
            <li>Sem componentes prontos</li>
            <li>Mais código a escrever</li>
            <li>Sem utilidades pré-definidas</li>
          </ul>
        </Card>
      </div>

      <h2>Empresas e Projetos que Usam</h2>

      <Card icon="🏢">
        <p><strong>Tailwind CSS:</strong> Vercel, GitHub, Shopify, Airbnb, Adobe</p>
      </Card>

      <Card icon="🏢">
        <p><strong>Bootstrap:</strong> Spotify, Airbnb, Twitter, Stack Overflow</p>
      </Card>

      <Card icon="🏢">
        <p><strong>Material-UI:</strong> Google, Uber, Stripe, IBM</p>
      </Card>

      <Card icon="🏢">
        <p><strong>Ant Design:</strong> Alibaba, Tencent, ByteDance, Huawei</p>
      </Card>

      <h2>Qual Você Escolheria e Por Quê?</h2>

      <Card icon="🎯" highlight>
        <h3>Para Uso em Sala de Aula: CSS Modules + Tailwind CSS</h3>
        <p>
          <strong>Razão:</strong> CSS Modules é usado neste projeto porque:
        </p>
        <ul>
          <li>Integração nativa com Next.js</li>
          <li>Escopo automático de estilos</li>
          <li>Sem dependências extras</li>
          <li>Controle total do CSS</li>
          <li>Perfeito para aprender boas práticas</li>
          <li>Prépara para entender Tailwind em projetos reais</li>
        </ul>
        <p style={{ marginTop: "1rem" }}>
          <strong>Na Prática:</strong> Tailwind CSS é recomendado para projetos reais pois:
        </p>
        <ul>
          <li>Muito mais rápido no desenvolvimento</li>
          <li>Consistência visual garantida</li>
          <li>Menor curva de aprendizado</li>
          <li>Comunidade massiva</li>
          <li>Muito utilizado no mercado atual</li>
        </ul>
      </Card>

      <div className={styles.imageContainer}>
        <Image
          src="/design-system.svg"
          alt="Diagrama de sistema de design e componentes"
          width={400}
          height={300}
          priority
        />
      </div>
    </div>
  );
}
