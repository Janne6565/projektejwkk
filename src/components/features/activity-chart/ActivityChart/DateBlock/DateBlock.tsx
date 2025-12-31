import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip.tsx';

const DateBlock = (props: { date: Date }) => {
  return (
    <div className={'p-0.75'}>
      <Tooltip delayDuration={200}>
        <TooltipTrigger asChild>
          <div
            style={{ backgroundColor: '#D9D9D9' }}
            className={'w-5 aspect-square h-auto rounded-[5px]'}
          ></div>
        </TooltipTrigger>
        <TooltipContent>{props.date.toDateString()}</TooltipContent>
      </Tooltip>
    </div>
  );
};

export default DateBlock;
