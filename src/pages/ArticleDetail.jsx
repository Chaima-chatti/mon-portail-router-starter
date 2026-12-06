import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

export default function ArticleDetail() {
  // 1. Lit le segment :id dans l'URL (/articles/2 -> "2")
  const { id } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [synthese, setSynthese] = useState(null);
  const [loadingAI, setLoadingAI] = useState(false);

  // 2. Requete GET ciblee
  useEffect(() => {
    async function fetchOne() {
      try {
        const res = await api.get(`/articles/${id}`);
        setArticle(res.data);
      } finally {
        setLoading(false);
      }
    }
    fetchOne();
  }, [id]);

  const handleResumer = async () => {
    try {
      setLoadingAI(true);
      const res = await api.post('/ai/summarize', { titre: article.titre, contenu: article.contenu });
      setSynthese(res.data); // { points: [string, string, string], tempsLecture: number }
    } finally {
      setLoadingAI(false);
    }
  };

  if (loading) return <p>Chargement...</p>;
  if (!article) return <p>Article introuvable.</p>;

  return (
    <article style={{ background: 'white', padding: '28px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
      <span className="badge">{article.categorie}</span>
      <h1 style={{ fontSize: '1.8rem', margin: '12px 0 8px' }}>{article.titre}</h1>
      <p style={{ color: '#64748b', marginBottom: '20px' }}>Par <strong>{article.auteur}</strong> &bull; ID #{article.id}</p>
      <p style={{ lineHeight: 1.7, color: '#1e293b' }}>{article.contenu}</p>
      
      <div style={{ marginTop: '24px', paddingTop: '14px', borderTop: '1px solid #e2e8f0' }}>
        <button type="button" onClick={handleResumer} disabled={loadingAI} style={{ backgroundColor: '#059669', color: 'white', padding: '10px 16px', borderRadius: '6px', border: 'none', cursor: 'pointer', fontWeight: '600', marginBottom: '12px' }}>
          {loadingAI ? 'Analyse en cours...' : 'Resumer en 3 points cles'}
        </button>
        
        {synthese && (
          <div style={{ backgroundColor: '#f0fdf4', padding: '16px', borderRadius: '8px', border: '1px solid #bbf7d0' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 'bold', marginBottom: '8px' }}>Synthese Express (Gemini)</h3>
            <p style={{ fontSize: '0.85rem', color: '#059669', marginBottom: '10px' }}>Temps de lecture : {synthese.tempsLecture} min</p>
            <ul style={{ paddingLeft: '20px' }}>
              {synthese.points.map((pt, i) => <li key={i} style={{ marginBottom: '6px' }}>{pt}</li>)}
            </ul>
          </div>
        )}
      </div>
      
      <div style={{ marginTop: '24px', paddingTop: '14px', borderTop: '1px solid #e2e8f0' }}>
        <Link to="/articles" style={{ color: '#2563eb', fontWeight: '600', textDecoration: 'none' }}>&larr; Retour a la liste</Link>
      </div>
    </article>
  );
}
