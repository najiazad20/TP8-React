import React from 'react';


import './App.css';
import ArticleList from './FetchData';
import UserList from './AxiosData';

function App() {
  return (
    <div className="App-container">
      <header>
        <h1 className="main-title">TP — Récupération de données</h1>
      </header>

      <main className="data-grid">
       
        <section className="section-card">
          <h2>📚 Articles (Fetch)</h2>
          <ArticleList />
        </section>

        <section className="section-card">
          <h2>👥 Utilisateurs (Axios)</h2>
          <UserList />
        </section>
      </main>

      <footer style={{ marginTop: '40px', color: '#9d174d', fontSize: '0.8rem' }}>
        Projet de Najia Zad — 2026
      </footer>
    </div>
  );
}

export default App;