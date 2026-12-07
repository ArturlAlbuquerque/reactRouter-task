import React from 'react';
import styles from './Produto.module.css';
import { useParams } from 'react-router';
import Head from './Head';

const Produto = () => {
  const [produto, setProduto] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);
  const { id } = useParams();

  React.useEffect(() => {
    async function fetchProduto(url) {
      try {
        setLoading(true);
        const response = await fetch(url);
        const json = await response.json();
        setProduto(json);
      } catch (erro) {
        setError('Erro ao buscar produto.');
      } finally {
        setLoading(false);
      }
    }
    fetchProduto(`https://ranekapi.origamid.dev/json/api/produto/${id}`);
  }, [id]);

  if (loading) return <div className='loading'></div>;
  if (error) return <div>{error}</div>;
  if (!produto) return <div>Produto não encontrado.</div>;

  return (
    <section className={`${styles.produto} animeLeft`}>
      <Head title={produto.nome} description={`Ranek | ${produto.descricao}`} />
      <div>
        {produto.fotos.map((foto) => (
          <div className={styles.imagemContainer} key={foto.src}>
            <img src={foto.src} alt={foto.titulo} />
          </div>
        ))}
      </div>
      <div>
        <h1>{produto.nome}</h1>
        <span className={styles.preco}>R$ {produto.preco}</span>
        <p className={styles.descricao}>{produto.descricao}</p>
      </div>
    </section>
  );
};

export default Produto;
