import React from 'react';
import '../../componentcss/emptyicon.css';

const Empty = ({ classNames = '', title, subtitle }) => (
  <div className={`empty-icon-container ${classNames}`}>
    <svg
      className={classNames}
      xmlnsXlink="http://www.w3.org/1999/xlink"
      width={153}
      height={113}
    >
      <defs>
        <rect id="emptya" width="90.659" height="18.956" rx={4} />
        <mask
          id="emptyd"
          width="90.659"
          height="18.956"
          x={0}
          y={0}
          fill="#fff"
        >
          <use xlinkHref="#emptya" />
        </mask>
        <rect id="emptyb" width="90.659" height="18.956" rx={4} />
        <mask
          id="emptye"
          width="90.659"
          height="18.956"
          x={0}
          y={0}
          fill="#fff"
        >
          <use xlinkHref="#emptyb" />
        </mask>
        <rect id="emptyc" width="90.659" height="18.956" rx={4} />
        <mask
          id="emptyf"
          width="90.659"
          height="18.956"
          x={0}
          y={0}
          fill="#fff"
        >
          <use xlinkHref="#emptyc" />
        </mask>
      </defs>
      <g fill="none" fillRule="evenodd" transform="translate(0 -3)">
        <ellipse
          cx="141.297"
          cy="84.879"
          stroke="#B0BEC5"
          rx="2.473"
          ry="2.473"
        />
        <circle
          cx="81.297"
          cy="6.088"
          r="1.648"
          stroke="#B0BEC5"
          strokeOpacity=".485"
        />
        <g transform="translate(62.34 45.648)">
          <use
            fill="#FCFFFF"
            stroke="#898E91"
            strokeWidth={2}
            mask="url(#emptyd)"
            xlinkHref="#emptya"
          />
          <ellipse cx="9.066" cy="9.89" fill="#8792F9" rx="3.297" ry="3.297" />
          <rect
            width="59.341"
            height="3.297"
            x="18.956"
            y="8.242"
            fill="#B4C1C9"
            rx={1}
          />
        </g>
        <g transform="translate(26.077 72.846)">
          <use
            fill="#FCFFFF"
            stroke="#898E91"
            strokeWidth={2}
            mask="url(#emptye)"
            xlinkHref="#emptyb"
          />
          <ellipse cx="9.066" cy="9.89" fill="#FBA2A5" rx="3.297" ry="3.297" />
          <rect
            width="59.341"
            height="3.297"
            x="18.956"
            y="8.242"
            fill="#B4C1C9"
            rx={1}
          />
        </g>
        <g transform="translate(3 21.747)">
          <use
            fill="#FCFFFF"
            stroke="#898E91"
            strokeWidth={2}
            mask="url(#emptyf)"
            xlinkHref="#emptyc"
          />
          <ellipse cx="9.066" cy="9.89" fill="#78E1BD" rx="3.297" ry="3.297" />
          <rect
            width="59.341"
            height="3.297"
            x="18.956"
            y="8.242"
            fill="#B4C1C9"
            rx={1}
          />
        </g>
        <text
          fill="#B0BEC5"
          fontFamily="Ionicons"
          fontSize={14}
          fontWeight={400}
          opacity=".184"
        >
          <tspan x="30.198" y="12.538">
            
          </tspan>
        </text>
        <text
          fill="#B0BEC5"
          fontFamily="Ionicons"
          fontSize={14}
          fontWeight={400}
          opacity=".184"
        >
          <tspan x=".198" y="92.538">
            
          </tspan>
        </text>
        <text
          fill="#B0BEC5"
          fontFamily="Ionicons"
          fontSize={14}
          fontWeight={400}
          opacity=".294"
        >
          <tspan x="34.923" y="59.352">
            
          </tspan>
        </text>
        <text
          fill="#B0BEC5"
          fontFamily="Ionicons"
          fontSize={14}
          fontWeight={400}
          opacity=".184"
        >
          <tspan x="132.396" y="19.736">
            
          </tspan>
        </text>
        <path
          fill="#15D120"
          d="M13 55.582a3 3 0 1 0-6 0 3 3 0 0 0 6 0zm-5.143 0a2.143 2.143 0 1 1 4.286 0 2.143 2.143 0 0 1-4.286 0z"
          opacity=".403"
        />
        <path
          fill="#15D1C4"
          d="M127.725 31.664a3.5 3.5 0 1 0-7 0 3.5 3.5 0 0 0 7 0zm-6 0a2.5 2.5 0 1 1 5 0 2.5 2.5 0 0 1-5 0z"
          opacity=".403"
        />
        <path
          fill="#FF8500"
          d="M48.726 110.418h-2.327a.778.778 0 0 0-.771.775c0 .43.345.774.77.774h2.328v2.327c0 .418.346.77.774.77a.77.77 0 0 0 .774-.77v-2.327h2.327a.778.778 0 0 0 .771-.774.77.77 0 0 0-.77-.775h-2.328v-2.326a.778.778 0 0 0-.774-.771.77.77 0 0 0-.774.77v2.327z"
          opacity=".403"
        />
      </g>
    </svg>
    <div className="empty-icon-title">{title}</div>
    <div className="empty-icon-subtitle">{subtitle}</div>
  </div>
);

export default Empty;
