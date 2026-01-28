import Logo from '../Logo'
import OpcoesHeader from '../OpcoesHeader';
import IconesHeader from '../IconesHeader'
import perfil from '../../imagens/perfil.svg'
import sacola from '../../imagens/sacola.svg'
import styled from 'styled-components'

const textoOpcoes = ['CATEGORIAS', 'MINHA ESTANTE', 'FAVORITOS']
const icones = [perfil, sacola]

const HeaderContainer = styled.header`
    display: flex;
    background-color: #FFF;
    justify-content: space-around;
`

export default function Header(){
    return (
        <HeaderContainer >
            <Logo />
            <OpcoesHeader textoOpcoes = {textoOpcoes}/>
            <IconesHeader icones = {icones}/>
        </HeaderContainer>
    )
}