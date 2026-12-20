import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { useNavigate } from "react-router-dom";

/* ================= ANIMATIONS ================= */
const backdrop = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const modal = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.9 },
};

const TemplatePreview = ({ template, onClose }) => {
  const navigate = useNavigate();

  if (!template) return null;

  const handleProceed = () => {
    // 🔥 Single source of truth
    localStorage.setItem("selectedTemplate", template.id);

    navigate("/resume-builder", {
      state: {
        selectedTemplate: template.id,
      },
    });
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 px-4"
        variants={backdrop}
        initial="hidden"
        animate="visible"
        exit="hidden"
        onClick={onClose}
      >
        <motion.div
          variants={modal}
          initial="hidden"
          animate="visible"
          exit="exit"
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="relative w-full max-w-3xl bg-white rounded-xl overflow-hidden shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-full text-lg z-10"
            aria-label="Close preview"
          >
            ✖
          </button>

          <Card className="p-6">
            <CardContent className="flex flex-col items-center">
              {/* Template Name */}
              <h2 className="text-3xl font-bold text-center mb-4">
                {template.name} Preview
              </h2>

              {/* Template Image */}
              <motion.img
                src={template.image}
                alt={`${template.name} resume preview`}
                className="w-full max-h-[26rem] object-contain rounded-md border shadow-md"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              />

              {/* Template Description */}
              {template.description && (
                <p className="text-md text-gray-600 mt-3 text-center">
                  {template.description}
                </p>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row justify-between w-full mt-6 gap-2">
                <Button
                  variant="outline"
                  onClick={onClose}
                  className="w-full sm:w-1/2"
                >
                  Choose Another
                </Button>

                <Button
                  onClick={handleProceed}
                  className="bg-blue-600 hover:bg-blue-700 text-white w-full sm:w-1/2"
                >
                  Use This Template
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default TemplatePreview;
