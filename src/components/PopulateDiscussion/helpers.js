import React from 'react';
import { push } from 'connected-react-router';
import Loadable from 'react-loadable';
import ShortNews from '../ShortNews';
import { getSEOUrl, tryFn } from '../../helpers/helperFunctions';
import { routingLinks } from '../../helpers/routing';
import StartDiscussion from '../StartDiscussion';
import AddNotificationCard from '../AddNotificationCard';
import ActionableBanner from '../ActionableBanner';
import CasesCarousel from '../CasesCarousel';
import NewsCarousel from '../NewsCarousel';
import DiscussionCard from '../DiscussionCard';
import { clearDiscussions } from '../../actions/discussion';
import { Mixpanel } from '../../mixpanel';
import SeeMore from '../DiseaseFeed/seeMore';
import DiseaseDoctorsList from '../DiseaseFeed/DiseaseDoctorsList';
import DiseaseFeedTitles from '../DiseaseFeed/DiseaseFeedTitles';
import {
  DISCUSSION_FEED_TYPE,
  FEED_CARD_VIEW_TYPES,
} from '../../constants/AppConstants';
import DrugTopCard from '../DrugsUpdates/DrugTopCard';
import TrendingDiseasesCard from '../TrendingDiseases/TrendingDiseasesCard';
import FestiveCard from '../FestiveCard';

const UserTaskCard = Loadable({
  loader: () =>
    import(/* webpackChunkName: "usertaskcard" */ '../UserTaskCard'),
  loading: () => null,
  modules: ['../UserTaskCard'],
  webpack: () => [require.resolveWeak('../UserTaskCard')],
});

function handleDiscussionClick(discussionId) {
  Mixpanel.track('NewsFeedScreen', {
    action: 'clicked_details_screen',
    screen: 'newsfeed',
    type: 'case-carousel',
    discuss_id: discussionId,
  });
}

function handleNewsClick(newsId) {
  Mixpanel.track('NewsFeedScreen', {
    action: 'clicked_details_screen',
    screen: 'newsfeed',
    type: 'news-carousel',
    news_id: newsId,
  });
}

function handleNewsCarouselButtonClick(route, dispatch) {
  dispatch(push(route));
  Mixpanel.track('NewsFeedScreen', {
    action: 'see_more_click',
    screen: 'newsfeed',
    type: 'news-carousel',
  });
}

function handleCasesCarouselButtonClick(
  route,
  carouselTitle,
  carouselSubtitle,
  dispatch
) {
  dispatch(clearDiscussions(undefined, false));
  const { returnedUrl, parsedData } = routingLinks(route);
  dispatch(
    push(
      `${returnedUrl}/${parsedData.category_id}--${getSEOUrl(
        carouselTitle
      )}--${getSEOUrl(carouselSubtitle)}`
    )
  );
  Mixpanel.track('NewsFeedScreen', {
    action: 'see_more_click',
    screen: 'newsfeed',
    type: 'case-carousel',
  });
}

function getDiscussionMap(
  obj,
  index,
  source,
  RGFeed,
  discussionFeedType = DISCUSSION_FEED_TYPE.DISCUSSIONS
) {
  let discussionJSX = [];
  const discussion = obj.discussions[0];
  if (typeof discussion.content === 'undefined') {
    if (index === 4 && !RGFeed && obj.view_type === 'discussion') {
      discussionJSX = [
        <div style={{ marginBottom: '10px' }} key="addnotif">
          <AddNotificationCard />
        </div>,
      ];
    }
    discussionJSX = [
      ...discussionJSX,
      <DiscussionCard
        key={discussion.discussion_id}
        discussionId={discussion.discussion_id}
        source={source}
        discussionFeedType={discussionFeedType}
      />,
    ];
  }
  return discussionJSX;
}

function getStartDiscussion(obj) {
  const startCaseTitle = tryFn(
    () => obj.extras.start_case_title,
    'Share a case for discussion…'
  );
  return [
    <StartDiscussion key={obj.feed_id} startCaseTitle={startCaseTitle} />,
  ];
}

export default function discussionsView(
  discussions,
  source,
  dispatch,
  RGFeed,
  isMobileViewport,
  diseaseTitle,
  discussionFeedType = DISCUSSION_FEED_TYPE.DISCUSSIONS
) {
  let discussionCard = [];
  discussions.forEach((obj, index) => {
    let indexComponent = [];
    switch (obj.view_type) {
      case 'discussion':
      case 'drug_discussion':
        indexComponent = getDiscussionMap(
          obj,
          index,
          source,
          RGFeed,
          discussionFeedType
        );
        break;
      case 'start_discussion':
        indexComponent = getStartDiscussion(obj);
        break;
      case 'actionable_banner':
        indexComponent = [
          <ActionableBanner key={obj.feed_id} {...obj.banner} />,
        ];
        break;
      case 'task_card':
        if (isMobileViewport) {
          indexComponent = [
            <div className="visible-xs" key={obj.feed_id}>
              <UserTaskCard />
            </div>,
          ];
        } else {
          indexComponent = [null];
        }
        break;
      case 'discussion_carousel':
        indexComponent = [
          <CasesCarousel
            key={obj.feed_id}
            cases={obj.discussions}
            headerData={{
              title: obj.extras.carousel_title,
              subtitle: obj.extras.carousel_subtitle,
              button: obj.extras.button,
              onButtonClick: (...data) =>
                handleCasesCarouselButtonClick(...data, dispatch),
            }}
            handleDiscussionClick={handleDiscussionClick}
            source={source}
          />,
        ];
        break;
      case 'short_news':
        indexComponent = [
          <ShortNews key={obj.feed_id} {...obj.short_news[0]} />,
        ];
        break;
      case 'news':
        indexComponent = [
          <NewsCarousel
            key={obj.feed_id}
            news={obj.news}
            headerData={{
              title: 'Trending News',
              button: {
                text: 'View All',
                action: '/news',
              },
              onButtonClick: (...data) =>
                handleNewsCarouselButtonClick(...data, dispatch),
            }}
            handleNewsClick={handleNewsClick}
          />,
        ];
        break;
      case 'see_more':
        indexComponent = [
          <SeeMore
            key={obj.feed_id}
            feedId={obj.feed_id}
            seeMoreButton={obj.extras.button}
          />,
        ];
        break;
      case 'users':
        indexComponent = [
          <DiseaseDoctorsList
            backgroundWhite
            key={obj.feed_id}
            doctorsList={obj.users}
          />,
        ];
        break;
      case 'title':
        indexComponent = [
          <DiseaseFeedTitles
            backgroundWhite
            key={obj.feed_id}
            title={obj.extras.title}
            diseaseTitle={diseaseTitle}
          />,
        ];
        break;
      case FEED_CARD_VIEW_TYPES.DRUG_TOP_CARD:
        indexComponent = [<DrugTopCard />];
        break;
      case 'trending_disease_card':
        indexComponent = [
          <TrendingDiseasesCard
            key={obj.trending_disease.title}
            trendingDiseases={obj.trending_disease.diseases}
            title={obj.trending_disease.title}
            source={discussionFeedType}
            subTitle={obj.trending_disease.subtitle}
          />,
        ];
        break;
      case 'festive_card':
        indexComponent = [
          <FestiveCard
            key={obj.feed_id}
            message={{
              title: obj.festive_card.title,
              body: obj.festive_card.message,
            }}
            button={{
              text: obj.festive_card.button_text,
              route: obj.festive_card.button_route,
            }}
            image={obj.festive_card.media[0][0].resource_url}
            id={obj.festive_card.id}
          />,
        ];
        break;
      default:
        break;
    }
    discussionCard = [...discussionCard, ...indexComponent];
  });
  return discussionCard;
}
