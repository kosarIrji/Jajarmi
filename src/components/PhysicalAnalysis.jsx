import MapAnalysis from "./MapAnalysis";

import FloorChartSelector from "./FloorChartSelector";
import GhedmatChartSelector from "./GhedmatChartSelector";
/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { Button } from "./Button";
import { useState } from "react";
import { FaCity, FaChartBar, FaLightbulb } from "react-icons/fa";

function PhysicalAnalysis() {
  const [selectedComponent, setSelectedComponent] = useState("ghemat");
  const [chartType, setChartType] = useState("bar");
  return (
    <section className="w-full  ">
      <motion.div
        className=" "
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <div className="col-span-1 grid-cols-2 lg:grid lg:gap-4 md:grid-cols-6 h-full ">
          <div className="border md:col-span-4 bg-white/50 backdrop-blur-md rounded-2xl shadow-lg pb-6 sm:px-4 md:px-4 p-5 mt-3 ">
            <h3 className="text-3xl  w-full flex flex-row-reverse items-center text-right justify-end gap-2 font-modam font-extrabold text-[var(--text)] mb-4 leading-snug">
                 تحلیل کالبدی محله‌ جاجرمی ، میان گذشته، حال و آینده
              <span className="">
                {" "}
                <FaCity size={28} />
              </span>
            </h3>
            <div className=" md:leading-loose  whitespace-pre-line lg:leading-loose   text-justify text-base ">
              <p className="font-modam text-base lg:leading-loose text-gray-800 ">
                محله جاجرمی دارای بافتی <strong className="text-amber-900">قدیمی و کم‌تراکم</strong> است؛ به ‌طوری که بیش از
                ۵۰ درصد قطعات آن قدمتی بالای ۳۰ سال دارند و عمدتاً شامل ساختمان
                ‌های یک تا دو طبقه با <strong className="text-indigo-800">مالکیت خصوصی</strong> هستند. در کنار این ساختار
                فرسوده، وجود ۸۲ قطعه نوساز (1-5 سال) و ۲۷ قطعه در حال ساخت،
                نشان‌دهنده شکل‌گیری تدریجی روند نوسازی و پویایی بازار ساخت ‌و
                ساز در محله است. همچنین، ۳۳ قطعه بایر و ۸۴ قطعه غیرقابل سکونت،
                ظرفیت مناسبی برای سرمایه گذاری و ارتقاء کیفیت کالبدی ایجاد
                کرده‌اند. با این حال، ناهماهنگی نما ها و ناهماهنگی ساختاری محله،
                از ضعف ‌های بصری مهم محله به‌ شمار می‌رود.
              </p>
            </div>
            {/* باکس ۳: نکته کلیدی */}
            <div className="bg-white/40  border-r-4 border-green-500 shadow-md p-2 my-2">
              <h4 className="flex gap-2  text-green-600">
                <FaLightbulb size={22} className="text-green-600" />
                <span className="font-bold text-base"> نکته کلیدی:</span>
              </h4>
              <p className="font-modam text-base lg:leading-loose text-gray-800 mt-2 ">
                حرکت ساخت‌ و ساز در جاجرمی با بیش از ۲۰ پروژه عمرانی فعال، نشان
                ‌دهنده آغاز یک دوره جدید نوسازی در محله است؛ شرایطی که فرصت‌ های
                جذابی را برای سرمایه‌گذاران و علاقه ‌مندان به توسعه شهری فراهم
                کرده است.
              </p>
            </div>
            <div className=" md:leading-loose  whitespace-pre-line  text-justify text-base ">
              
             
                  <p className="font-modam text-base text-gray-800 ">
                    در مجموع، ویژگی‌ های کالبدی جاجرمی ترکیبی از فرصت و فرسودگی
                    است. اگر به ‌دنبال سکونت در محله‌ای با{" "}
                    <strong className="text-orange-900">هویت تاریخی و موقعیت مرکزی</strong> هستید، جاجرمی گزینه‌
                     ای قابل‌ توجه است. همچنین، برای 
                    <strong className="text-green-900" > سرمایه‌گذاران و مشارکت در ساخت </strong>، وجود قطعات بایر 
                    و غیرقابل سکونت، فرصتی ارزشمند برای ورود به فرآیند بازآفرینی
                    شهری فراهم کرده است.
                  </p>
                
           
            </div>
          </div>

          <motion.div
            className="flex- flex-col gap-3 border md:col-span-2   bg-white/50 backdrop-blur-md rounded-2xl shadow-lg mt-3  sm:px-4 md:px-4 "
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            {/* دکمه‌ها و سلکت نوع نمودار */}
            <div className="flex flex-row justify-between gap-2 lg:max-w-[660px] mx-auto  px-4 sm:px-6 md:px-10 mt-5">
              {/* دکمه‌ها - در یک طرف */}
              <div className="flex gap-1 w-full ">
                {[
                  { label: "قدمت", value: "ghemat" },
                  { label: "طبقات", value: "tabaghat" },
                
                ].map((btn) => (
                  <Button
                    key={btn.value}
                    onClick={() => setSelectedComponent(btn.value)}
                    variant={
                      selectedComponent === btn.value ? "default" : "outline"
                    }
                    className="w-30 text-sm sm:text-base"
                  >
                    {btn.label}
                  </Button>
                ))}
              </div>

              {/* سلکت - در سمت دیگر */}
              <div className="w-full grid  justify-end">
                <select
                  value={chartType}
                  onChange={(e) => setChartType(e.target.value)}
                  className=" h-10 px-1 py-1 rounded-xl   self-end text-base font-medium text-white bg-[var(--accent)] hover:bg-[var(--accent-soft)] transition"
                >
                  <option value="bar">نمودار میله‌ای</option>
                  <option value="line">نمودار خطی</option>
                  <option value="pie">نمودار دایره‌ای</option>
                </select>
              </div>
            </div>

            {/* نمایش نمودار انتخاب‌شده */}
            <div className="w-full lg:max-w-[600px] mx-auto mt-8">
              {selectedComponent === "tabaghat" && (
                <FloorChartSelector chartType={chartType} />
              )}
              
              {selectedComponent === "ghemat" && (
                <GhedmatChartSelector chartType={chartType} />
              )}
            </div>
          </motion.div>
        </div>

        <motion.div
          className="col-span-1 md:col-span-2 shadow-md mt-3"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <MapAnalysis />
        </motion.div>
      </motion.div>
    </section>
  );
}

export default PhysicalAnalysis;
