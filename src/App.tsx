import { useState } from "react"
import Anilha from '../src/assets/img/anilha.jpg';
import Barra from '../src/assets/img/barra.jpg';
import Strep from '../src/assets/img/strep.jpg';

function App() {
  const [carrinho, setCarrinho] = useState([])
  function adicionarProduto(nome, preco) {
    setCarrinho([...carrinho, { nome, preco }])
  }
  const total = carrinho.reduce((acc, item) => acc + item.preco, 0)

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Loja do Marcos</h1>

      {/* Imagem dos produtos */}
      <div className="row">

        <div className="col-md-4">
          <div className="card p-3">  
            <h5>Anilha</h5>
            <img src={Anilha} alt="Anilha de 20kg" />
            <br />
            <h6>Potência e resistência para elevar seu treino ao máximo — a anilha de 20kg ideal para quem busca força e evolução de verdade.</h6>
            <p>R$ 349,90</p>
            <button 
              className="btn btn-primary"
              onClick={() => adicionarProduto("Anilha", 349.00)}
            >
              Adicionar
            </button>
          </div>
        </div>




        <div className="col-md-4">
          <div className="card p-3">
            <h5>Barra </h5>
            <img src={Barra} alt="Barra maciça" />
            <br />
            <h6>Robustez e segurança em cada repetição — a barra maciça perfeita para treinos pesados e resultados consistentes.</h6>
            <p>R$ 300,00</p>
            <button 
              className="btn btn-primary"
              onClick={() => adicionarProduto("Barra", 300.00)}>
              Adicionar
            </button>
          </div>
        </div>




        <div className="col-md-4">
          <div className="card p-3">
            <h5>Streap</h5>
            <img src={Strep} alt="Strap" />
            <br />
            <h6>Mais firmeza e desempenho nos seus exercícios — o strap ideal para melhorar sua pegada e levantar mais carga com segurança.</h6>
            <p>R$ 35,90</p>
            <button 
              className="btn btn-primary"
              onClick={() => adicionarProduto("Strap", 35.90)}
            >
              Adicionar
            </button>
          </div>
        </div>
      </div>




      {/* Carrinho de produtos */}
      <div className="mt-5">
        <h2>Carrinho</h2>

        {carrinho.length === 0 ? (
          <p>Seu carrinho está vazio</p>
        ) : (
          <ul className="list-group">
            {carrinho.map((item, index) => (
              <li key={index} className="list-group-item">
                {item.nome} - R$ {item.preco}
              </li>
            ))}
          </ul>
        )}

        <h4 className="mt-3">Total: R$ {total.toFixed(2)}</h4>
      </div>

    </div>
  )
}

import 'bootstrap/dist/css/bootstrap.min.css'; 
export default App

