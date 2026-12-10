import React from 'react';
import { Composition } from 'remotion';
import {
  DEFAULT_PROPS,
  LongLinkTestingComposition,
  longLinkTestingSchema,
} from './LongLinkTestingComposition';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="LongLinkTesting"
      component={LongLinkTestingComposition}
      durationInFrames={240}
      fps={30}
      width={1920}
      height={1080}
      schema={longLinkTestingSchema}
      defaultProps={DEFAULT_PROPS}
    />
  );
};
