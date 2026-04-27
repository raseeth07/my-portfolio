import { useState, useRef } from "react";
import emailjs from "emailjs-com";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaDownload } from "react-icons/fa";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import ShinyButton from "./ShinyButton";

export default function Contact() {
  const formRef = useRef(null);
  const [isSending, setIsSending] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const sendEmail = async (e) => {
    e.preventDefault();
    if (isSending) return;

    setIsSending(true);
    setSubmitStatus(null);

    try {
      // NOTE: Because you are using Create React App (react-scripts), environment
      // variables must strictly start with REACT_APP_. If you use VITE_, they
      // will be undefined in your app. I've used REACT_APP_ instead.
      const serviceID = process.env.REACT_APP_EMAILJS_SERVICE_ID || "YOUR_SERVICE_ID";
      const templateID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID || "YOUR_TEMPLATE_ID";
      const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY || "YOUR_PUBLIC_KEY";

      if (serviceID === "your_actual_service_id_here" || serviceID === "YOUR_SERVICE_ID") {
        alert("🛑 STOP: You haven't added your real EmailJS keys to the .env file yet!\n\nPlease open the .env file, paste your keys from EmailJS, save the file, and completely RESTART your terminal (npm start).");
        setIsSending(false);
        return;
      }

      await emailjs.sendForm(
        serviceID,
        templateID,
        formRef.current,
        publicKey
      );

      setSubmitStatus("success");
      formRef.current.reset();
    } catch (error) {
      console.error("EmailJS Error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 px-6 md:px-16"
    >
      <Reveal>
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent mb-14">
          Contact
        </h2>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14">

          {/* LEFT SIDE – CONTACT DETAILS */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="flex items-center gap-4">
              <FaEnvelope className="text-purple-500 text-2xl" />
              <p className="text-lg text-gray-800 dark:text-gray-300">
                raseeth961@gmail.com
              </p>
            </div>

            <div className="flex items-center gap-4">
              <FaPhoneAlt className="text-purple-500 text-2xl" />
              <p className="text-lg text-gray-800 dark:text-gray-300">
                7092140845
              </p>
            </div>

            <div className="flex items-center gap-4">
              <FaMapMarkerAlt className="text-purple-500 text-2xl" />
              <p className="text-lg text-gray-800 dark:text-gray-300">
                Tirunelveli, Tamil Nadu, India
              </p>
            </div>
          </motion.div>

          {/* RIGHT SIDE – CONTACT FORM */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white/10 dark:bg-gray-900/10 backdrop-blur-lg border border-white/20 p-8 rounded-xl shadow-xl"
          >
            <h3 className="text-2xl font-semibold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent mb-6">
              Contact Me
            </h3>

            {/* FORM */}
            <form ref={formRef} onSubmit={sendEmail} className="space-y-5">
              <input
                type="text"
                name="user_name"
                placeholder="Your Name"
                className="
                  w-full p-3 rounded
                  bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-transparent focus:border-purple-400
                  text-gray-900 dark:text-white
                  placeholder-gray-600 dark:placeholder-gray-400
                  focus:outline-none transition-colors
                "
                required
              />

              <input
                type="email"
                name="user_email"
                placeholder="Your Email"
                className="
                  w-full p-3 rounded
                  bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-transparent focus:border-purple-400
                  text-gray-900 dark:text-white
                  placeholder-gray-600 dark:placeholder-gray-400
                  focus:outline-none transition-colors
                "
                required
              />

              <textarea
                name="message"
                placeholder="Your Message"
                rows="4"
                className="
                  w-full p-3 rounded
                  bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-transparent focus:border-purple-400
                  text-gray-900 dark:text-white
                  placeholder-gray-600 dark:placeholder-gray-400
                  focus:outline-none transition-colors
                "
                required
              ></textarea>

              {/* Status Messages */}
              {submitStatus === "success" && (
                <p className="text-green-500 font-semibold text-center sm:text-left transition-opacity">Message sent successfully!</p>
              )}
              {submitStatus === "error" && (
                <p className="text-red-500 font-semibold text-center sm:text-left transition-opacity">Failed to send message. Please try again.</p>
              )}

              {/* BUTTONS */}
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button
                  type="submit"
                  disabled={isSending}
                  className={`flex-1 rounded-md px-8 py-3 font-medium text-white transition-all
                    ${isSending 
                      ? "bg-gray-400 dark:bg-gray-600 cursor-not-allowed opacity-70" 
                      : "bg-[linear-gradient(110deg,#9333ea,45%,#c084fc,55%,#9333ea)] bg-[length:200%_100%] hover:scale-[1.02] active:scale-95 shadow-md shadow-purple-500/30 hover:shadow-purple-500/50 cursor-pointer"}`}
                >
                  {isSending ? "Sending..." : "Send Message"}
                </button>

                <a
                  href="/resume.pdf"
                  download
                  className="flex-1 flex items-center justify-center gap-2
                             border border-purple-400
                             text-purple-500
                             py-3 rounded-md font-semibold
                             hover:bg-purple-500 hover:text-white transition-all hover:scale-[1.02] active:scale-95"
                >
                  <FaDownload />
                  Download Resume
                </a>
              </div>
            </form>
          </motion.div>

        </div>
      </Reveal>
    </section>
  );
}
