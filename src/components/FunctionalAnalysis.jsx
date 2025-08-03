import FunctionalPieChart from "./FunctionalPieChart";
import MapFunctionalAnalysis from "./MapFunctionalAnalysis";
/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import Details from "../components/config/details.json";
import { LocateIcon } from "lucide-react";

export default function FunctionalAnalysis() {
  return (
    <motion.div
      className="grid w-full lg-grid-cols-3 mt-3 lg:mb-5 gap-3"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      {/* ستون 1: متن و نمودار */}
      <div className="lg:col-span-2 col-span-3  border bg-white/40 backdrop-blur-md  rounded-2xl shadow-sm p-5   text-xl w-full">
        <h3 className="text-3xl sm:text-2xl   w-full flex flex-row-reverse aling-centeritems-center text-right justify-end gap-2  font-modam font-extrabold   text-[var(--text)] mb-4 leading-snug ">
          محله جاجرمی، نگاهی به عملکرد شهری و نقش آن در پویایی مرکز شهر
          <span>
            <Layers size={28} />
          </span>
        </h3>
        <p className="md:leading-loose  whitespace-pre-line lg:leading-loose font-modam  text-justify text-base  ">
          محله جاجرمی یکی از محلات{" "}
          <strong className="text-orange-800">چند وجهی</strong> و فعال شهر
          بجنورد است که با تمرکز بر محور تجاری، عملکردی متنوع و پویا دارد. وجود
          ۵۳۸ قطعه مسکونی، بیانگر ساختاری متراکم و سرزنده{" "}
          <strong className="text-red-900"></strong> است. وجود کاربری های تجاری
          ومختلط در حاشیه اکثر معابر به تقویت جایگاه اقتصادی محله به عنوان یکی
          از قطب های تجاری شهرکمک کرده است.
        </p>
        {/* باکس ۳: نکته کلیدی */}
        <div className="bg-white/40  border-r-4 border-blue-500 shadow-md p-1 mt-2 mb-2">
          <h4 className="flex gap-2 text-blue-600">
            <span>
              <LocateIcon size={20} />
            </span>
            {/* <FaLightbulb size={22} className="text-blue-600" /> */}
            <span className="font-bold text-base">موقعیت مرکزی:</span>
          </h4>
          <p className="font-modam text-[15px] leading-loose text-gray-800  ">
            مجاورت با بازار اصلی بجنورد و قرارگیری در قلب شهر، این محله را به
            گزینه ‌ای ایده‌آل برای خرید، فروش یا اجاره
            <strong className="text-amber-700"> واحد های تجاری</strong> تبدیل
            کرده است.
          </p>
        </div>
        <p className="md:leading-loose  whitespace-pre-line lg:leading-loose font-modam  text-justify text-base  ">
          وجود <strong className="text-green-800">حسینیه تاریخی جاجرمی</strong>{" "}
          به‌ عنوان یک عنصر شاخص هویتی، بر ارزش فرهنگی و اجتماعی محله افزوده و
          آن را از دیگر نواحی شهری متمایز کرده است. افزون بر این، تنوع بالای
          کاربری ‌ها در جاجرمی ( از مراکز مذهبی گرفته تا فضا های اداری و خدماتی
          ) باعث شده این محله فقط یک بافت مسکونی یا تجاری نباشد.
          <br />
          همین تنوع عملکردی، جاجرمی را به یکی از جذاب‌ترین و پویاترین نقاط برای{" "}
          <strong className="text-blue-700">
            زندگی، کار و سرمایه‌گذاری
          </strong>{" "}
          تبدیل کرده است.
        </p>
      </div>
      <div className="col-span-3 lg:col-span-1 border bg-white/40 backdrop-blur-md  rounded-2xl shadow-sm pl-5 pr-5 pt-5   text-xl w-full">
        <FunctionalPieChart />
      </div>

      {/* ستون 2 و 3: نقشه */}
      <motion.div
        className="col-span-3 shadow-md rounded-xl"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <MapFunctionalAnalysis />
      </motion.div>
    </motion.div>
  );
}
