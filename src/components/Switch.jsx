import * as SwitchPrimitive from "@radix-ui/react-switch";

import cn from "utils/cn";

const Switch = ({ className, children, loading, ...props }) => {
  return (
    <SwitchPrimitive.Root
      className={cn(
        "w-[38px] h-[20px] cursor-pointer bg-slate-200 rounded-full relative border-1 data-[state=checked]:bg-[#004586] outline-none",
        className,
        loading && "bg-[#8694a1] data-[state=checked]:bg-[#8694a1]",
      )}
      id="airplane-mode"
      style={{ "-webkit-tap-highlight-color": "rgba(0, 0, 0, 0)" }}
      {...props}
    >
      {children}
    </SwitchPrimitive.Root>
  );
};

const Thumb = ({ ...props }) => {
  return (
    <SwitchPrimitive.Thumb
      className="block w-[14px] h-[14px]  bg-white rounded-full transition-transform duration-100 translate-x-0.5 will-change-transform data-[state=checked]:translate-x-[19px]"
      {...props}
    />
  );
};

export default { Root: Switch, Thumb };
