import React, { useState, Fragment } from 'react';
import { useDispatch } from 'react-redux';
import styled, { css } from 'styled-components';
import { getColor, getInvertedTheme } from '../styled/variables';
import { uploadUserImage } from '../actions/authentication';

const WITH_PIC_RECOMMENDATIONS = [
  'cb5e0f0a4ae4b5784fff0b9dd4437ad2_1',
  '40a1437a0e2329fb589850781159ebce_1',
  '79ddf34d8e7c284b824e59bf086f3e05_1',
  'eca9adc558de846af750c74c7a56de73_1',
  '976a2a1d743068d2a81aef676628cd94_1',
];
const WITHOUT_PIC_RECOMMENDATIONS = [
  '6acefb60d95d2450ae6b68eaceec68df_1',
  'a999a72590dfdb06c6d8883d161fc867_1',
];

const Header = styled.h1`
  margin: 0 0 20px;
  font-size: 22px;
  font-weight: 600;
  letter-spacing: 0.31px;
  color: ${({ theme }) => getColor(theme).text.primary};
`;

const ProfileSection = styled.div`
  border-radius: 2px;
  border: solid 1px #ebebeb;
  border-bottom: 0;
  background-color: ${({ theme }) => getColor(theme).background.paper};
  margin-bottom: 20px;
  &:last-of-type {
    margin-bottom: 48px;
  }
`;

const UserPopup = styled.div`
  display: flex;
  padding: 8px;
`;

const UserProfileName = styled.p`
  height: 64px;
  width: 64px;
  line-height: 64px;
  border-radius: 50%;
  margin-right: 12px;
  margin-bottom: 0;
  background: #11c10a;
  color: ${({ theme }) => getColor(theme).background.paper};
  font-weight: 600;
  text-align: center;
  font-size: 24px;
`;

const UserProfileImage = styled.img`
  height: 64px;
  width: 64px;
  border-radius: 50%;
  margin-right: 12px;
`;

const UserInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

const UserName = styled.p`
  font-size: 16px;
  font-weight: 600;
  color: #343f57;
  margin: 0 0 2px;
`;

const SpecialtyCity = styled.p`
  font-size: 12px;
  color: ${({ theme }) => getInvertedTheme(theme).text.secondary};
  margin: 0 0 ${({ isCity }) => (isCity ? '8px' : '2px')};
  line-height: 1;
`;

const AddedBy = styled.p`
  font-size: 11px;
  font-weight: 600;
  color: ${({ theme }) => getColor(theme).base};
  margin: 0 0 6px;
  text-transform: uppercase;
`;

const Recommendations = styled.div`
  display: flex;
`;

const RecommendationImage = styled.img`
  height: 32px;
  width: 32px;
  border: 1px solid ${({ theme }) => getColor(theme).divider};
  border-radius: 50%;
  &:not(:first-of-type) {
    margin-left: -15px;
  }
`;

const RecommendationText = styled.p`
  margin: 0;
  margin-left: 4px;
  color: #343f57;
  font-size: 12px;
  font-weight: 600;
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const SharedFooterInfo = styled.p`
  font-size: 14px;
  padding: 4px 8px;
  margin: 0;
`;

const FooterPic = styled(SharedFooterInfo)`
  color: ${({ theme }) => getColor(theme).background.paper};
  background-color: #7ed321;
`;

const FooterPicless = styled(SharedFooterInfo)`
  color: #9b9b9b;
  background-color: #edeff1;
`;

const sharedButtonStyle = css`
  background-color: ${({ theme }) => getColor(theme).base};
  color: ${({ theme }) => getColor(theme).background.paper};
  border: 0;
  border-radius: 2px;
  font-size: 16px;
  font-weight: 600;
  width: 100%;
  padding: 16px 0;
  text-align: center;
`;

const FooterDisabledButton = styled.button`
  ${sharedButtonStyle};
  i {
    margin-right: 8px;
  }
`;

const FooterEnabledButton = styled.p`
  ${sharedButtonStyle};
  margin: 0;
`;

const EnabledLabel = styled.label`
  margin: 0;
  cursor: pointer;
  width: 100%;
  [type='file'] {
    cursor: inherit;
    display: block;
    filter: alpha(opacity=0);
    opacity: 0;
    position: absolute;
    text-align: right;
  }
`;

const ProfileUploadBody = ({
  onImageUploadStart = () => {},
  onImageUploadSuccess = () => {},
}) => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  function uploadImage(e) {
    const file = e.target.files[0];
    const uploadreader = new FileReader();
    uploadreader.onloadend = event => {
      onImageUploadStart();
      setLoading(true);
      dispatch(
        uploadUserImage(file, event.currentTarget.result, onImageUploadSuccess)
      );
    };
    uploadreader.readAsDataURL(file);
  }

  return (
    <Fragment>
      <Header>Add profile picture to become more relevant</Header>
      <ProfileSection>
        <UserPopup>
          <UserProfileName>P</UserProfileName>
          <UserInfo>
            <UserName>Dr. Pawan Gupta</UserName>
            <SpecialtyCity isCity={false}>Cardiology</SpecialtyCity>
            <SpecialtyCity isCity>New Delhi</SpecialtyCity>
            <AddedBy>Added by 12 | Added 67</AddedBy>
            <Recommendations>
              {WITHOUT_PIC_RECOMMENDATIONS.map(r => (
                <RecommendationImage
                  key={r}
                  src={`https://media.curofy.com/${r}.jpg`}
                  alt="Curofy Task Card upload profile pic"
                />
              ))}
              <RecommendationText>2 Recommendations</RecommendationText>
            </Recommendations>
          </UserInfo>
        </UserPopup>
        <FooterPicless>Profile without photo</FooterPicless>
      </ProfileSection>

      <ProfileSection>
        <UserPopup>
          <UserProfileImage
            src="https://media.curofy.com/3bf573fea4f8fc6e1453145f2a3f2acf_1.jpg"
            alt="Curofy Task Card upload profile"
          />
          <UserInfo>
            <UserName>Dr. Ashutosh Mehta</UserName>
            <SpecialtyCity isCity={false}>Dermatology</SpecialtyCity>
            <SpecialtyCity isCity>New Delhi</SpecialtyCity>
            <AddedBy>Added by 163 | Added 84</AddedBy>
            <Recommendations>
              {WITH_PIC_RECOMMENDATIONS.map(r => (
                <RecommendationImage
                  key={r}
                  src={`https://media.curofy.com/${r}.jpg`}
                  alt="Curofy Task Card upload profile pic"
                />
              ))}
              <RecommendationText>+63 Recommendations</RecommendationText>
            </Recommendations>
          </UserInfo>
        </UserPopup>
        <FooterPic>Profile with photo</FooterPic>
      </ProfileSection>

      {loading ? (
        <FooterDisabledButton disabled>
          <i className="fa fa-refresh fa-spin" />
          Uploading...
        </FooterDisabledButton>
      ) : (
        <EnabledLabel>
          <input type="file" accept="image/*" onChange={uploadImage} />
          <FooterEnabledButton>UPLOAD PHOTO</FooterEnabledButton>
        </EnabledLabel>
      )}
    </Fragment>
  );
};

export default ProfileUploadBody;
