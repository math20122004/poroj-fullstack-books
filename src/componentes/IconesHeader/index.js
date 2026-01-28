import styled from 'styled-components'

const Icones = styled.ul`
  display: flex;
  list-style: none;
  flex-direction: row;
  gap: 40px;
  align-items: center;
`

const Icone = styled.li``

export default function IconesHeader({ icones= [] }) {
    return (
        <Icones>
          {icones.map((icone) => (
            <Icone className='icone'><img src={icone} /></Icone>
          ))}
        </Icones>
    )
}