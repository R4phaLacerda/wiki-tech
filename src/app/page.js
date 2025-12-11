import Link from "next/link";
import Image from "next/image";
import Card from "@/components/Card";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <h1 className={styles.title}>📚 Mini Wiki Tech</h1>
        <p className={styles.subtitle}>
          Uma compilação de pesquisa técnica sobre Frameworks, Bibliotecas de Estilos e Next.js 15
        </p>
        <div className={styles.groupInfo}>
          <p>
            <strong>Disciplina:</strong> Desenvolvimento Web com React e Next.js
          </p>
          <p>
            <strong>Objetivo:</strong> Explorar as tecnologias modernas do mercado e suas aplicações
          </p>
        </div>
      </section>

      <section className={styles.topicsSection}>
        <h2>📖 Tópicos de Pesquisa</h2>
        <div className={styles.topicsGrid}>
          <Card icon="⚙️" title="Frameworks & Meta-frameworks" highlight>
            <p>
              Explore as definições, tipos, exemplos, prós e contras dos principais frameworks e meta-frameworks do mercado.
            </p>
            <Link href="/frameworks" className={styles.cardLink}>
              → Saiba mais
            </Link>
          </Card>

          <Card icon="🎨" title="Bibliotecas de Estilos">
            <p>
              Conheça as principais bibliotecas de estilos, seus diferenciais e como as empresas as utilizam.
            </p>
            <Link href="/bibliotecas-estilos" className={styles.cardLink}>
              → Saiba mais
            </Link>
          </Card>

          <Card icon="⚡" title="Next.js 15">
            <p>
              Descubra os pontos fortes, novidades e oportunidades do Next.js 15, a versão mais recente do framework.
            </p>
            <Link href="/nextjs-15" className={styles.cardLink}>
              → Saiba mais
            </Link>
          </Card>

          <Card icon="🗂️" title="Arquivos Especiais do App Router">
            <p>
              Entenda os arquivos especiais do App Router como error.js, loading.js, layout.js e page.js.
            </p>
            <Link href="/arquivos-especiais" className={styles.cardLink}>
              → Saiba mais
            </Link>
          </Card>
        </div>
      </section>

      <section className={styles.aboutSection}>
        <h2>Sobre Esta Wiki</h2>
        <Card highlight>
          <p>
            Esta Mini Wiki foi desenvolvida como parte da atividade prática de aprendizado sobre Next.js 15 e o App Router. 
            Cada seção contém pesquisa técnica detalhada, exemplos práticos e informações sobre o uso dessas tecnologias no mercado.
          </p>
          <p>
            Navegue pelos tópicos usando o menu no topo da página para explorar cada área de estudo.
          </p>
        </Card>
      </section>
    </div>
  );
}
