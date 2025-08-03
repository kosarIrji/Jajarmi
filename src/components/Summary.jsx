import SummaryChart from "./SummryChart";
/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { ClipboardCheck } from "lucide-react";
import Details from "../components/config/details.json";

export default function Summary() {
  return (
    <section className="relative my-3 border bg-white/50 backdrop-blur-sm  rounded-2xl shadow-lg  py-3 sm:p-2 ">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className=" col-span-2 md:col-span-1  sm:p-2 p-5"
      >
          <h3 className="text-3xl  w-full flex flex-row-reverse items-center text-right justify-end gap-2 font-modam font-extrabold text-[var(--text)] mb-4 leading-snug">
          جمع‌بندی نهایی {Details.alley.name}
            <ClipboardCheck size={28} />
          </h3>

        <p className="md:leading-loose lg:leading-loose font-modam text-justify text-base ">
          محله جاجرمی با{" "}
          <strong className="text-stone-900">
            موقعیت مرکزی، دسترسی مناسب به معابر اصلی، حمل‌ و نقل عمومی فعال و
            ساختار پیاده ‌مدار
          </strong>
          ، یکی از محلات پررفت ‌و آمد و زنده شهر بجنورد است. با وجود بافت قدیمی
          و درصد بالای املاک فرسوده، روند نوسازی در آن فعال بوده و ظرفیت بالایی
          برای توسعه و سرمایه ‌گذاری دارد. محدودیت ‌هایی مانند کمبود پارکینگ و
          برخی تنگنا های ترافیکی، نیازمند مدیریت شهری هدفمند هستند. در مجموع،
          جاجرمی محله‌ ای با <strong> ریسک سرمایه ‌گذاری پایین</strong>، ظرفیت بالا برای نوسازی و
          جذابیت قابل‌توجه برای سکونت و سرمایه‌گذاری مشارکتی است.
        </p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="col-span-2 md:col-span-1"
      >
        <SummaryChart />
      </motion.div>
    </section>
  );
}
