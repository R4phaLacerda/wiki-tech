import Image from "next/image";
import Card from "@/components/Card";
import styles from "./page.module.css";

export const metadata = {
  title: "Arquivos Especiais do App Router | Wiki Tech",
  description: "Guia detalhado sobre os arquivos especiais do Next.js App Router",
};

export default function ArquivosEspeciaisPage() {
  return (
    <div className={styles.page}>
      <h1>🗂️ Arquivos Especiais do App Router</h1>

      <Card icon="📖" highlight>
        <h3>O que são Arquivos Especiais?</h3>
        <p>
          O Next.js 15 utiliza convenções de nomeação especiais para criar funcionalidades automáticas. 
          Esses arquivos têm nomes reservados que o Next.js reconhece e processa automaticamente.
        </p>
      </Card>

      <h2>page.js</h2>

      <Card icon="📄" highlight>
        <h3>Função e Uso</h3>
        <p>
          <strong>page.js</strong> define o conteúdo renderizável de uma rota. Cada pasta no App Router 
          precisa de um arquivo page.js para ser uma rota acessível.
        </p>
        <p><strong>Localização:</strong> <code>src/app/route-name/page.js</code></p>
        <p><strong>Exemplo:</strong></p>
        <p>
          A pasta <code>src/app/frameworks/</code> com arquivo <code>page.js</code> 
          cria a rota <code>/frameworks</code>
        </p>
        <p><strong>Características:</strong></p>
        <ul>
          <li>Obrigatório para criar uma rota</li>
          <li>Exporta um componente React padrão</li>
          <li>Pode ser Server Component ou Client Component</li>
          <li>Suporta metadados com export metadata</li>
          <li>Aparece dentro do layout pai</li>
        </ul>
      </Card>

      <h2>layout.js</h2>

      <Card icon="📐">
        <h3>Função e Uso</h3>
        <p>
          <strong>layout.js</strong> define a estrutura compartilhada entre múltiplas rotas. 
          É um componente wrapper que envolve todas as páginas e layouts filhos.
        </p>
        <p><strong>Aplicação Global:</strong></p>
        <ul>
          <li><strong>Root Layout:</strong> <code>src/app/layout.js</code> - Aplicado a TODAS as páginas</li>
          <li>Define HTML, body, meta tags globais</li>
          <li>Navbar, footer, estilos globais aqui</li>
          <li>Ponto de entrada de toda a aplicação</li>
        </ul>
        <p><strong>Aplicação por Rota:</strong></p>
        <ul>
          <li><strong>Nested Layout:</strong> <code>src/app/dashboard/layout.js</code></li>
          <li>Aplica-se apenas às rotas dentro de <code>/dashboard</code></li>
          <li>Pode ter seu próprio navbar, sidebar</li>
          <li>Herda do layout pai</li>
        </ul>
        <p><strong>Características:</strong></p>
        <ul>
          <li>Server Component por padrão</li>
          <li>Recebe children como prop</li>
          <li>Pode ter sua própria metadata</li>
          <li>Layouts são aninhados (nested)</li>
          <li>Não sofrem remount entre páginas</li>
        </ul>
      </Card>

      <h2>error.js vs global-error.js</h2>

      <div className={styles.errorGrid}>
        <Card icon="❌" title="error.js">
          <p><strong>Escopo:</strong> Local - apenas da rota e suas filhas</p>
          <p><strong>Localização:</strong> <code>src/app/route/error.js</code></p>
          <p><strong>Função:</strong> Captura erros da rota e layouts filhos</p>
          <p><strong>Uso:</strong></p>
          <ul>
            <li>Erros em components renderizados</li>
            <li>Erros em data fetching</li>
            <li>Erros em Server Components filhos</li>
          </ul>
          <p><strong>Características:</strong></p>
          <ul>
            <li>Client Component obrigatoriamente</li>
            <li>Recebe parâmetros error e reset</li>
            <li>Reset permite retentar a rota</li>
            <li>Não captura erros do layout pai</li>
          </ul>
          <p><strong>Exemplo:</strong></p>
          <p>
            Se erro ocorre em <code>src/app/frameworks/page.js</code>, 
            o <code>src/app/frameworks/error.js</code> o captura
          </p>
        </Card>

        <Card icon="⚠️" title="global-error.js">
          <p><strong>Escopo:</strong> Global - TODA a aplicação</p>
          <p><strong>Localização:</strong> <code>src/app/global-error.js</code></p>
          <p><strong>Função:</strong> Fallback para erros não tratados</p>
          <p><strong>Uso:</strong></p>
          <ul>
            <li>Erro no root layout</li>
            <li>Erros não capturados por error.js</li>
            <li>Fallback de segurança</li>
          </ul>
          <p><strong>Características:</strong></p>
          <ul>
            <li>Client Component obrigatoriamente</li>
            <li>Define sua própria tag html e body</li>
            <li>Utilizado raramente</li>
            <li>Última linha de defesa</li>
          </ul>
          <p><strong>Exemplo:</strong></p>
          <p>
            Se um erro ocorre no <code>src/app/layout.js</code> 
            e não é capturado, <code>global-error.js</code> trata
          </p>
        </Card>
      </div>

      <h2>loading.js</h2>

      <Card icon="⏳" highlight>
        <h3>Função e Uso</h3>
        <p>
          <strong>loading.js</strong> define uma UI de carregamento que aparece enquanto a página carrega. 
          Utiliza React Suspense automaticamente.
        </p>
        <p><strong>Localização:</strong> <code>src/app/route/loading.js</code></p>
        <p><strong>Características:</strong></p>
        <ul>
          <li>Automaticamente envolve page.js em Suspense</li>
          <li>Mostra enquanto o page está carregando</li>
          <li>Perfeito para esqueletos de carregamento</li>
          <li>Server Component por padrão</li>
          <li>Aplicação: apenas para a rota específica</li>
        </ul>
        <p><strong>Exemplo de Uso:</strong></p>
        <ul>
          <li><code>src/app/frameworks/loading.js</code> mostra enquanto frameworks page carrega</li>
          <li>Pode ser um spinner simples ou skeleton</li>
          <li>Melhora a percepção de performance</li>
        </ul>
      </Card>

      <h2>not-found.js</h2>

      <Card icon="🚫">
        <h3>Função e Uso</h3>
        <p>
          <strong>not-found.js</strong> define a página mostrada quando uma rota não é encontrada (404). 
          Deve chamar notFound() do Next.js para ser acionada.
        </p>
        <p><strong>Localização:</strong> <code>src/app/not-found.js</code> (global) ou dentro de rotas</p>
        <p><strong>Características:</strong></p>
        <ul>
          <li>Mostrada para rotas 404</li>
          <li>Pode ser global ou por rota</li>
          <li>Integra com função notFound() do Next.js</li>
          <li>Retorna HTTP status 404</li>
        </ul>
        <p><strong>Como Disparar:</strong></p>
        <p>
          Use a função <code>notFound()</code> do Next.js em Server Components ou data fetching:
        </p>
        <ul>
          <li>Se um recurso não existe</li>
          <li>Se um ID dinâmico é inválido</li>
          <li>Se uma query database retorna null</li>
        </ul>
      </Card>

      <h2>Resumo Visual - Hierarquia de Arquivos Especiais</h2>

      <Card icon="📊" highlight>
        <p><strong>Estrutura Recomendada:</strong></p>
        <p>
          <code>
            src/app/
            <br />
            ├── layout.js (Root - toda a app)
            <br />
            ├── page.js (Home - /)
            <br />
            ├── error.js (Error root)
            <br />
            ├── global-error.js (Error global)
            <br />
            ├── not-found.js (404 global)
            <br />
            └── frameworks/
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;├── layout.js (Layout específico)
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;├── page.js (Conteúdo - /frameworks)
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;├── loading.js (Loading)
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;└── error.js (Error local)
          </code>
        </p>
      </Card>

      <h2>Ordem de Execução</h2>

      <Card>
        <ol>
          <li><strong>layout.js</strong> é renderizado primeiro</li>
          <li><strong>loading.js</strong> aparece enquanto carrega (se existir)</li>
          <li><strong>page.js</strong> carrega e renderiza</li>
          <li>Se erro: <strong>error.js</strong> captura (se existir)</li>
          <li>Se erro não tratado: <strong>global-error.js</strong> (última linha)</li>
          <li>Se rota não existe: <strong>not-found.js</strong> é mostrado</li>
        </ol>
      </Card>

      <h2>Comparação: Root Layout vs Nested Layout</h2>

      <div className={styles.comparisonGrid}>
        <Card icon="🏠" title="Root Layout.js">
          <p><strong>Arquivo:</strong> src/app/layout.js</p>
          <p><strong>Escopo:</strong> Toda aplicação</p>
          <p><strong>Uso:</strong></p>
          <ul>
            <li>HTML, body tags</li>
            <li>Meta tags globais</li>
            <li>Navbar global</li>
            <li>Footer global</li>
            <li>Estilos globais</li>
            <li>Provedores (Redux, Auth)</li>
          </ul>
        </Card>

        <Card icon="📂" title="Nested Layout.js">
          <p><strong>Arquivo:</strong> src/app/admin/layout.js</p>
          <p><strong>Escopo:</strong> Apenas /admin e filhos</p>
          <p><strong>Uso:</strong></p>
          <ul>
            <li>Sidebar específica</li>
            <li>Menu especial</li>
            <li>Autenticação requerida</li>
            <li>Layout diferente do resto</li>
            <li>Estilos específicos</li>
          </ul>
        </Card>
      </div>

      <div className={styles.imageContainer}>
        <Image
          src="/app-router-diagram.svg"
          alt="Diagrama do App Router e arquivos especiais"
          width={400}
          height={300}
          priority
        />
      </div>
    </div>
  );
}
