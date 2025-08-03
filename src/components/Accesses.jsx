/* eslint-disable no-unused-vars */
import { motion, AnimatePresence } from "framer-motion";
import AccsessesArzeMabar from "./AccessesArzeMabar";
import AccsessesKyfiatMabar from "./AccsessesKyfiatMabar";
import MapStreet from "./MapStreet";
import { Map } from "lucide-react";
import { Button } from "./Button";
import Details from "../components/config/details.json";
import { useState } from "react";

export default function Accesses() {
  const [selectedComponent, setSelectedComponent] = useState("key");

  return (
    <section className="w-full mt-3">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-3">
        {/* باکس توضیحات */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className=" rounded-2xl shadow-sm p-5 border lg:col-span-3 bg-white/50 backdrop-blur-md "
        >
          <h3 className="text-3xl    w-full flex flex-row-reverse aling-centeritems-center text-right justify-end gap-2  font-modam font-extrabold   text-[var(--text)] mb-4 leading-snug">
          تحلیل دسترسی و کیفیت معابر محله {" "}
            {Details.alley.name}{" "}
            <span>
              <Map size={28} />
            </span>
          </h3>
          <p className="md:leading-loose lg:leading-loose font-modam  text-justify text-base  ">
            محله جاجرمی با قرارگیری در ناحیه مرکزی شهر بجنورد، از <strong className="text-green-800">دسترسی مناسبی
           </strong> به معابر اصلی و شریان ‌های شهری برخوردار است. این محله در مجاورت
            مسیر های پرتردد مانند <strong>میدان شهید، میدان کارگر، چهارراه ۱۷ شهریور و
            پست (باسکول)</strong> قرار دارد که آن را به یکی از نقاط کلیدی در شبکه دسترسی
            شهر تبدیل کرده‌ است.
            <br />
            از نظر <strong className="text-yellow-700"> دسترسی سواره</strong>، بیشتر معابر داخلی آن با عرض حدود ۶ متر، همراه
            با کوچه ‌های بن ‌بست، مسیر های یک ‌طرفه و کمبود پارکینگ، محدودیت
            ‌هایی در دسترسی سواره درون ‌محله ‌ای ایجاد کرده است.
            <br />
            در زمینه <strong className="text-orange-800">حمل ‌و نقل عمومی،</strong> این محله شرایط مطلوبی دارد و ساکنان ‌به طور گسترده از وسایل نقلیه عمومی برای ترددهای درون‌شهری استفاده می‌کنند. همچنین به‌دلیل تراکم جمعیتی، موقعیت مرکزی و نزدیکی به مراکز تجاری و خدماتی، این محله یکی از پرتردد ترین نواحی شهر برای تردد های پیاده به شمار می‌رود.
          </p>
        
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className=" rounded-2xl shadow-sm p-5 border lg:col-span-2 lg:leading-loose bg-white/50 backdrop-blur-md "
        >
          <div className="flex flex-wrap justify-center gap-3 mb-2">
            {[
              { label: "عرض معبر", value: "arze" },
              { label: "کیفیت معبر", value: "key" },
            ].map((btn) => (
              <Button
                key={btn.value}
                onClick={() => setSelectedComponent(btn.value)}
                variant={
                  selectedComponent === btn.value ? "default" : "outline"
                }
                className="w-28 text-sm"
              >
                {btn.label}
              </Button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {selectedComponent === "arze" && (
              <motion.div
                key="arze"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <AccsessesArzeMabar />
              </motion.div>
            )}

            {selectedComponent === "key" && (
              <motion.div
                key="key"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <AccsessesKyfiatMabar />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* نقشه - کل عرض پایین */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 rounded-xl shadow-sm min-h-[600px] lg:h-full"
        >
          <MapStreet />
        </motion.div>
      </div>
    </section>
  );
}
