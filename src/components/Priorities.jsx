import React from "react";
import { TrendingUp } from "lucide-react";
import Details from "../components/config/details.json";

export default function Priorities() {
  return (
    // main component
    <div className="flex flex-col overflow-hidden w-full items-center justify-center pt-3 my-3 border bg-white/50 backdrop-blur-md shadow-md p-4 py-5 rounded-2xl">
      <h3 className="text-3xl sm:text-2xl   w-full flex flex-row-reverse aling-centeritems-center text-right justify-end gap-2 mt-2 font-modam font-extrabold   text-[var(--text)] mb-4 leading-snug ">
        اولویت های سرمایه گذاری محله {Details.alley.name}
        <TrendingUp size={28} />
      </h3>
      {/* itmes container */}
      <div className="w-full   flex flex-col lg:flex-row gap-[10px] justify-evenly xl:justify-center items-center">
        {/* Box 1 */}
        <div className="rounded-xl shadow p-4 flex flex-col items-center justify-between w-full max-w-xs md:h-[210px] lg:h-[240px] h-[150px] bg-gradient-to-t  from-[#c79a9a]  to-[#cccaca] ">
          <h2 className="text-lg font-bold  text-gray-800">
            {Details.priorities[0].title}:
          </h2>
          <p className="text-gray-900 text-center md:mt-5  text-base">
            {Details.priorities[0].context}
          </p>
        </div>
        {/* Box 2 */}
        <div className="rounded-xl shadow p-4 flex flex-col  items-center justify-between w-full max-w-xs md:h-[210px] lg:h-[240px] h-[150px] bg-gradient-to-t  from-[#44301c]  to-[#5c0000]">
          <h2 className="text-lg font-bold  text-white">
            {" "}
            {Details.priorities[1].title}:
          </h2>
          <p className="text-white text-center md:mt-5  text-base">
            {Details.priorities[1].context}
          </p>
        </div>
        {/* Box 3 */}
        <div className="rounded-xl shadow p-4 flex flex-col items-center justify-between w-full max-w-xs md:h-[210px] lg:h-[240px] h-[150px] bg-gradient-to-t from-[#f5f5ed] to-[#f08f8f]">
          <h2 className="text-lg font-bold  text-gray-900">
            خرید زمین خام:
          </h2>
          <p className="text-gray-800 text-center md:mt-5  text-base">
            مناسب برای سرمایه گذاری <strong > بلند مدت با تجاری سازی محدود</strong>، وابسته به
            برنامه ریزی شهری آینده.{" "}
          </p>
        </div>
        {/* Box 4 */}
        <div className="rounded-xl shadow p-4 flex flex-col items-center justify-between w-full max-w-xs md:h-[210px] lg:h-[240px] h-[150px] bg-gradient-to-t from-[#962525] to-[rgba(148,5,5,0.95)]">
          <h2 className="text-lg font-bold  text-white">
            ریسک سرمایه‌گذاری:
          </h2>
          <p className="text-white text-center md:mt-5  text-base">نوسازی و ساخت و ساز  <strong className="text-red-100" >ریسک متوسط تا پایین</strong> دارند، اما زمین خام یا نوسازی بدون مشارکت پرریسک تر است.</p>
        </div>
        {/* Box 5*/}
        <div className="rounded-xl shadow p-4 flex flex-col items-center justify-between w-full max-w-xs md:h-[210px] lg:h-[240px] h-[150px] bg-gradient-to-t from-[#e96b6b] to-[#f0e4e4]">
          <h2 className="text-lg font-bold  text-gray-900">
            سرمایه گذاری تجاری:
          </h2>
          <p className="text-gray-800 text-center md:mt-5  text-base">
          در زمینه خرید و <strong  className="text-gray-900">فروش و اجاره ملک تجاری</strong>، گزینه ای مناسب و با سوددهی بالاست.
</p>
        </div>
      </div>
    </div>
  );
}
