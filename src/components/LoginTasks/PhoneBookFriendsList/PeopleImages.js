import React from 'react';
import styled from 'styled-components';
import { getColor } from '../../../styled/variables';

const Wrapper = styled.div`
  display: flex;
  filter: blur(0.6px);
`;

const Friend = styled.img`
  height: 32px;
  width: 32px;
  border: 1px solid ${({ theme }) => getColor(theme).divider};
  border-radius: 50%;
  &:not(:first-of-type) {
    margin-left: -15px;
  }
`;

const FRIENDS = [
  'cb5e0f0a4ae4b5784fff0b9dd4437ad2_1',
  '40a1437a0e2329fb589850781159ebce_1',
  '79ddf34d8e7c284b824e59bf086f3e05_1',
  'eca9adc558de846af750c74c7a56de73_1',
  '976a2a1d743068d2a81aef676628cd94_1',
];

const PeopleImages = props => (
  <Wrapper {...props}>
    {FRIENDS.map((f, i) => (
      <Friend
        key={f}
        src={`https://media.curofy.com/${f}.jpg`}
        alt={`Contact List ${i + 1}`}
      />
    ))}
  </Wrapper>
);

export default PeopleImages;
