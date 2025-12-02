import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styled from 'styled-components';
import QuizBanner from '../icons/QuizBanner';
import { getQuizChallenges } from '../../actions/quiz';
import { getColor, mediaSizes, airBnbColor } from '../../styled/variables';
import { Mixpanel } from '../../mixpanel';

const CardWrapper = styled.div`
  width: 100%;
  background-color: ${({ theme }) => getColor(theme).background.paper};
  padding: 16px 8px 8px 16px;
  margin-bottom: 24px;
`;

const UpperWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
`;

const LeftSide = styled.div`
  flex: 1;
`;

const QuizCount = styled.p`
  color: ${({ theme }) => getColor(theme).text.secondary};
  font-size: 16px;
  margin-bottom: 8px;
  font-weight: 600;
  margin-bottom: 16px;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    font-size: 18px;
  }
`;

const QuizName = styled.h1`
  margin: 0;
  color: ${airBnbColor};
  font-size: 48px;
  font-weight: 600;
  line-height: 1.2;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    font-size: 36px;
    line-height: 1;
  }
`;

const Categories = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
`;

const QuizCategory = styled.button`
  color: ${({ theme }) => getColor(theme).base};
  background-color: ${({ theme }) => getColor(theme).background.paper};
  border: 1px solid rgba(0, 155, 134, 0.2);
  border-radius: 5px;
  margin-right: 12px;
  margin-bottom: 12px;
  padding: 2px 12px;
  font-size: 14px;
  line-height: 1.8;
  letter-spacing: 0.6px;
  outline: 0;
  &[data-selected='true'] {
    background-color: rgba(0, 155, 134, 0.1);
    color: rgba(0, 155, 134, 0.9);
    font-weight: 600;
  }
  &[data-selected='false']:hover {
    background-color: rgb(242, 242, 242);
    transition: background-color 0.4s ease;
  }
`;

const RightSide = styled.div`
  width: 40%;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
`;

const QuizBannerIcon = styled(QuizBanner)`
  width: 80%;
  height: auto;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    width: 100%;
  }
`;

const QuizUpperCard = () => {
  const { quizCategories, quizListMeta = {}, challenges } = useSelector(
    store => store.quizReducer
  );
  const [selectedCategoryId, setSelectedCategoryId] = useState(
    quizCategories.find(x => x.is_selected).id
  );
  const dispatch = useDispatch();

  useEffect(() => {
    const selectedIdInStore = quizCategories.find(x => x.is_selected).id;
    if (selectedCategoryId === selectedIdInStore && challenges.length > 0) {
      return;
    }
    dispatch(getQuizChallenges(selectedCategoryId));
    Mixpanel.track('WebQuiz', {
      action: 'main_page_shown',
      category: quizCategories.find(x => x.id === selectedCategoryId).name,
    });
  }, [selectedCategoryId]);

  useEffect(() => {
    const selectedId = quizCategories.find(x => x.is_selected).id;
    if (selectedCategoryId !== selectedId) {
      setSelectedCategoryId(selectedId);
    }
  }, [quizCategories.find(x => x.is_selected).id]);

  function handleCategorySelect(selectedId) {
    setSelectedCategoryId(selectedId);
  }

  if (Object.keys(quizListMeta).length === 0) {
    return null;
  }

  return (
    <CardWrapper>
      <UpperWrapper>
        <LeftSide>
          <QuizCount>
            {quizListMeta.meta && quizListMeta.meta.total_count} quiz
            {quizListMeta.meta && quizListMeta.meta.total_count > 1 ? 'es' : ''}
          </QuizCount>
          <QuizName>Medical Quiz</QuizName>
        </LeftSide>
        <RightSide>
          <QuizBannerIcon />
        </RightSide>
      </UpperWrapper>
      <Categories>
        {quizCategories.map(cat => (
          <QuizCategory
            key={cat.id}
            data-selected={cat.is_selected}
            onClick={() => handleCategorySelect(cat.id)}
          >
            {cat.name}
          </QuizCategory>
        ))}
      </Categories>
    </CardWrapper>
  );
};

export default QuizUpperCard;
