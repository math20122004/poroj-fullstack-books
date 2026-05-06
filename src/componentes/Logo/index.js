import logo from '../../imagens/logo.svg'
import styled from 'styled-components'

const LogoDiv = styled.div`
  display: flex;
  flex-direction: row;
  font-size: 30px;
  gap: 10px;
  margin: auto 0;
`

const LogoImage = styled.img``

export default function Logo(){
    return (
        <LogoDiv>
            <LogoImage src={logo} alt="Logo da alura books" />
            <p><strong>Alura </strong>Books</p>
        </LogoDiv>
    )
}