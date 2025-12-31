import { generateDatesForYear, groupByWeek } from '@/utils/dateUtility.ts';
import { useMemo } from 'react';
import DateBlock from '@/components/features/activity-chart/ActivityChart/DateBlock/DateBlock.tsx';

const ActivityChart = (props: { year?: number }) => {
  const dates = useMemo(
    () => generateDatesForYear(props.year ?? new Date().getFullYear()),
    [props.year]
  );
  const groupedWeeks = useMemo(() => groupByWeek(dates), [dates]);

  return (
    <div className={'bg-gray-600 flex w-[80vw] overflow-x-scroll'} id={'weeks'}>
      {groupedWeeks.map((week, index) => (
        <div key={index} className={'flex flex-col'}>
          {week.map((date) => (
            <DateBlock date={date} key={date.toUTCString()} />
          ))}
        </div>
      ))}
    </div>
  );
};

export default ActivityChart;
