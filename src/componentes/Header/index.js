import Logo from '../Logo'
import OpcoesHeader from '../OpcoesHeader';
import IconesHeader from '../IconesHeader'
import perfil from '../../imagens/perfil.svg'
import sacola from '../../imagens/sacola.svg'
import styled from 'styled-components'
import { Link } from 'react-router-dom';


const icones = [perfil, sacola]

const HeaderContainer = styled.header`
    display: flex;
    background-color: #FFF;
    justify-content: space-around;
`

export default function Header(){
    return (
        <HeaderContainer >
            <Link to='/'>
                <Logo />
            </Link>
            <OpcoesHeader/>
            <IconesHeader icones = {icones}/>
        </HeaderContainer>
    )
}