import { useState } from 'react';
import { createGlobalStyle, styled } from 'styled-components';

import { SegmentedControl } from './components/segmented-control';

const PERIODS = ['Day', 'Week', 'Month', 'Year'] as const;
const FILTERS = ['All', 'Active', 'Completed', 'Archived'] as const;

type Period = (typeof PERIODS)[number];
type Filter = (typeof FILTERS)[number];

export const App = () => {
  const [period, setPeriod] = useState<Period>('Week');
  const [filter, setFilter] = useState<Filter>('All');

  return (
    <>
      <GlobalStyle />
      <Page>
        <Title>Segmented Control</Title>
        <Subtitle>
          One animated thumb, keyboard navigation, resize-aware. Try the arrow keys.
        </Subtitle>

        <Card>
          <Caption>Medium · content-sized segments</Caption>
          <SegmentedControl
            items={PERIODS}
            activeKey={period}
            onChange={setPeriod}
            aria-label="Period"
          />
          <Value>
            Selected: <b>{period}</b>
          </Value>
        </Card>

        <Card $dark>
          <Caption>Small · equal segments, themed via CSS variables</Caption>
          <SegmentedControl
            items={FILTERS}
            activeKey={filter}
            onChange={setFilter}
            size="small"
            aria-label="Filter"
          />
          <Value>
            Selected: <b>{filter}</b>
          </Value>
        </Card>
      </Page>
    </>
  );
};

const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    font-family: Inter, -apple-system, 'Segoe UI', Roboto, sans-serif;
    background: #f7f7f9;
    color: #111827;
  }
`;

const Page = styled.main`
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 480px;
  margin: 0 auto;
  padding: 48px 16px;
`;

const Title = styled.h1`
  margin: 0;
  font-size: 28px;
  line-height: 36px;
`;

const Subtitle = styled.p`
  margin: 0 0 8px;
  color: #6b7280;
`;

const Card = styled.section<{ $dark?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px;
  border-radius: 16px;
  background: ${({ $dark }) => ($dark ? '#111827' : '#ffffff')};
  color: ${({ $dark }) => ($dark ? '#f9fafb' : 'inherit')};
  box-shadow: 0 1px 3px rgb(0 0 0 / 8%);

  ${({ $dark }) =>
    $dark &&
    `
    --segmented-track: #1f2937;
    --segmented-thumb: #374151;
    --segmented-text: #f9fafb;
    --segmented-focus: #60a5fa;
  `}
`;

const Caption = styled.span`
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  opacity: 0.6;
`;

const Value = styled.span`
  font-size: 14px;
  opacity: 0.8;
`;
