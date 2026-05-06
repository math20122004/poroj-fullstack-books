import { Link } from 'react-router-dom'
import styled from 'styled-components'

const Opcoes = styled.ul`
  display: flex;
  padding: 0;
`

const Opcao = styled.li`
    font-size: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    height: 100%;
    padding: 0 5px;
    cursor: pointer;
    min-width: 120px;
`

const textoOpcoes = ['CATEGORIAS', 'ESTANTE', 'FAVORITOS']

export default function OpcoesHeader() {
    return (
        <Opcoes>
          {textoOpcoes.map((textoOpcao) => {
            return (
              <Link to={`/${textoOpcao.toLowerCase()}`}><Opcao><p>{textoOpcao}</p></Opcao></Link>
            )
          })}
        </Opcoes>
    )
}