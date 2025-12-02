import React from 'react';
import styled from 'styled-components';

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
`;

const SharedSpanStyles = styled.span`
  text-align: center;
  color: black;
`;

const FirstSpan = styled(SharedSpanStyles)`
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 8px;
`;

const SecondSpan = styled(SharedSpanStyles)`
  font-size: 14px;
  opacity: 0.7;
`;

const PhoneBookDescription = () => (
  <Wrapper>
    <FirstSpan>Your friends and colleagues are on Curofy.</FirstSpan>
    <SecondSpan>Follow them to know what they are discussing.</SecondSpan>
  </Wrapper>
);

export default PhoneBookDescription;
