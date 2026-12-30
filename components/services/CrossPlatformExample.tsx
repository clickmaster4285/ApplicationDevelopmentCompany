// Made-up example project for the cross-platform service page: "Sarah" and her
// delivery business do not exist. Keep the visible "not a client project" and
// "Concept design" labels, and never turn this into a quote, review or case study.
import type { ReactNode } from "react";
import { Camera, Check, ChevronLeft, CloudOff, MapPin, Menu, Package } from "lucide-react";

function Phone({ label, device, title, text, children }: { label: string; device: "iPhone" | "Android"; title: string; text: string; children: ReactNode }) {
  const ios = device === "iPhone";
  return (
    <li className="w-60 shrink-0 snap-start lg:w-auto lg:shrink">
      <div role="img" aria-label={label} className={`h-[26rem] w-full max-w-60 overflow-hidden border-4 border-white/15 bg-[#0b1016] ${ios ? "rounded-[2.25rem]" : "rounded-3xl"}`}>
        <div aria-hidden="true" className="flex h-full flex-col">
          <div className="flex h-8 shrink-0 items-center justify-center">
            <span className={ios ? "h-4 w-16 rounded-full bg-black" : "size-2.5 rounded-full bg-black"} />
          </div>
          {children}
          <div className="flex h-5 shrink-0 items-center justify-center">
            <span className="h-1 w-20 rounded-full bg-white/30" />
          </div>
        </div>
      </div>
      <p className="mt-4 text-xs text-cyan-200/80">Concept design · {device}</p>
      <p className="mt-1 text-base font-medium text-white/90">{title}</p>
      <p className="mt-1 text-sm leading-relaxed text-white/65">{text}</p>
    </li>
  );
}

const STEPS = [
  { name: "Order packed", done: true },
  { name: "Out for delivery", done: true },
  { name: "Delivered", done: false },
];

const STOPS = [
  { name: "Stop 4", note: "Leave with reception", state: "Next" },
  { name: "Stop 5", note: "Ring twice", state: "Waiting" },
  { name: "Stop 6", note: "Keep flowers upright", state: "Waiting" },
];

/** Three drawn app screens. On small screens they scroll sideways. */
export function ConceptScreens() {
  return (
    <div role="region" aria-label="Concept app screens" tabIndex={0} className="relative mt-10 snap-x overflow-x-auto pb-4 lg:overflow-visible">
      <ul className="flex gap-6 lg:grid lg:grid-cols-3">
        <Phone
          device="iPhone"
          label="Concept iPhone screen: an order on its way, with a map and three delivery steps"
          title="Customer: track an order"
          text="Shared: the order steps. Per platform: notifications and the way back."
        >
          <div className="flex items-center gap-1 px-3 pb-2 text-xs text-cyan-200"><ChevronLeft className="size-4" />Orders</div>
          <p className="px-4 text-lg font-medium text-white">On its way</p>
          <div className="relative mx-4 mt-3 h-28 shrink-0 overflow-hidden rounded-2xl bg-cyan-950">
            <span className="absolute inset-x-0 top-9 h-2 -rotate-6 bg-white/10" />
            <span className="absolute inset-y-0 left-24 w-2 rotate-12 bg-white/10" />
            <MapPin className="absolute left-[5.5rem] top-5 size-6 text-cyan-300" />
          </div>
          <div className="mx-4 mt-4 flex-1 space-y-4">
            {STEPS.map((x) => (
              <div key={x.name} className="flex items-center gap-3 text-xs text-white/85">
                <span className={`flex size-5 items-center justify-center rounded-full ${x.done ? "bg-cyan-300 text-black" : "border border-white/30"}`}>{x.done && <Check className="size-3" />}</span>
                {x.name}
              </div>
            ))}
          </div>
          <div className="mx-4 mb-2 rounded-xl bg-cyan-300 py-2.5 text-center text-xs font-medium text-black">Message the driver</div>
        </Phone>

        <Phone
          device="Android"
          label="Concept Android screen: a driver's list of stops, with a note that the phone is offline and changes are saved"
          title="Driver: today’s stops, offline"
          text="Shared: the list and the saving. Per platform: location in the background."
        >
          <div className="flex items-center gap-3 px-4 pb-3 text-sm font-medium text-white"><Menu className="size-4" />Today’s stops</div>
          <div className="mx-3 flex items-center gap-2 rounded-lg bg-amber-200/15 px-3 py-2 text-xs text-amber-100"><CloudOff className="size-4 shrink-0" />Offline. Changes are saved.</div>
          <div className="mx-3 mt-3 flex-1 space-y-2">
            {STOPS.map((x) => (
              <div key={x.name} className="rounded-lg bg-white/[0.06] p-3">
                <div className="flex justify-between text-xs"><span className="font-medium text-white">{x.name}</span><span className={x.state === "Next" ? "text-cyan-200" : "text-white/60"}>{x.state}</span></div>
                <p className="mt-1.5 text-xs text-white/70">{x.note}</p>
              </div>
            ))}
          </div>
          <div className="mx-3 mb-2 rounded-full bg-cyan-300 py-2.5 text-center text-xs font-medium text-black">Start stop 4</div>
        </Phone>

        <Phone
          device="Android"
          label="Concept Android screen: a photo of a delivered parcel and a button to confirm the delivery"
          title="Driver: proof of delivery"
          text="Shared: the form and upload. Per platform: camera and permission."
        >
          <div className="flex items-center gap-3 px-4 pb-3 text-sm font-medium text-white"><ChevronLeft className="size-4" />Stop 4</div>
          <div className="relative mx-3 flex h-40 shrink-0 items-center justify-center rounded-xl bg-white/[0.06]">
            <Package className="size-14 text-cyan-200/80" strokeWidth={1.25} />
            <span className="absolute bottom-3 right-3 flex size-9 items-center justify-center rounded-full bg-white text-black"><Camera className="size-4" /></span>
          </div>
          <div className="mx-3 mt-4 flex-1">
            <p className="text-xs text-white/70">Who received it?</p>
            <div className="mt-2 rounded-lg border border-white/20 px-3 py-2.5 text-xs text-white">Reception</div>
          </div>
          <div className="mx-3 mb-2 rounded-full bg-cyan-300 py-2.5 text-center text-xs font-medium text-black">Confirm delivery</div>
        </Phone>
      </ul>
    </div>
  );
}

/** Planning table for the same made-up project. */
export const EXAMPLE_PLAN: string[][] = [
  ["First version", "Customer: order, track and message the driver. Driver: stop list, photo and offline mode. Loyalty points and route planning can wait."],
  ["Framework", "React Native, because in this example Sarah’s web shop already uses React and the same developers will look after the apps."],
  ["Shared between both apps", "Accounts, orders, stop lists, forms, offline saving and most screens."],
  ["Work on each platform", "Notifications, camera permission, and the driver’s location while the phone is locked."],
  ["Test first", "Driver location. We would try it on real iPhones and Android phones before designing the rest, because it could change the plan."],
  ["Server", "One API for the web shop and both apps. A delivery sent twice after a lost signal is saved only once."],
  ["Release", "A small group of drivers first, then all drivers, then customers. Apple and Google review each app separately."],
];
