'use client';

import React, { useState } from 'react';
import { GRIDS } from './constants';
import { useTransition } from '@react-spring/web';
import FollowingCursor from './components/FollowingCursor';

const MemoizedFollowingCursor = React.memo(FollowingCursor);

export default function Home() {
  const [currentGrid, setCurrentGrid] = useState(GRIDS[0]);

  const transitions = useTransition(currentGrid, {
    enter: { scale: 1 },
    leave: { scale: 0 },
    config: { duration: 300 },
  });

  return (
    <>
      <div className="flex flex-col items-center justify-center w-full min-h-screen px-4 sm:px-8 md:px-12">
        {transitions((style, item) => {
          const Grid = item.Component;
          return <Grid setCurrentGrid={setCurrentGrid} animatedStyles={style} />;
        })}
      </div>
      <MemoizedFollowingCursor />
    </>
  );
}
