import styled from 'styled-components';
import { whiteColor, airBnbColor } from '../../styled/variables';
import { device } from '../../styled/media';

export const BaseWrapper = styled.div`
  background-color: ${whiteColor};
  padding: 16px 16px 0;
  width: 100%;
  .discussion-user-no-border {
    margin-bottom: 0;
  }
  & + .loader-placeholder {
    margin-top: 16px;
  }
  ${device.mediumViewport} {
    padding: 12px 12px 0;
  }
`;

export const PageHeader = styled.div`
  margin: 16px 0;
  ${device.mediumViewport} {
    padding: 0 12px;
  }
`;

export const PageHeading = styled.h1`
  margin: 16px 0 8px;
  color: ${airBnbColor};
  font-size: 24px;
  font-weight: 700;
  line-height: 30px;
  text-transform: capitalize;
`;
