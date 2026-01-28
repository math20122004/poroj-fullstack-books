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

export default function OpcoesHeader({ textoOpcoes }) {
    return (
        <Opcoes>
          {textoOpcoes.map((textoOpcao) => {
            return (
              <Opcao><p>{textoOpcao}</p></Opcao>
            )
          })}
        </Opcoes>
    )
}