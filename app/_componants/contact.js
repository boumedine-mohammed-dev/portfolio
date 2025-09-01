'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { doc, setDoc } from "firebase/firestore";
import db from '../config/Firebase';
const ContactForm = () => {
    const [file, setFile] = useState(null);
    const handleUploadImage = async () => {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET);
        console.log(formData)
        const res = await fetch(`https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`, {
            method: "POST",
            body: formData
        });

        const data = await res.json();
        return data.public_id;
    };
    const [isContactForm, setIsContactForm] = useState(true);
    const [formDataContact, setFormDataContact] = useState({
        name: '',
        email: '',
        phone: '',
        message: '',
    });
    const [formDataOpinion, setFormDataOpinion] = useState({
        name: '',
        company: '',
        opinion: '',
        thankMessage: '',
        rating: 0,
        upload: '',
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState('');
    const [submitStatusContact, setSubmitStatusContact] = useState('');
    const handleRating = (value) => {
        setFormDataOpinion((prev) => ({ ...prev, rating: value }));
    };

    const handleSubmitContact = async (e) => {
        e?.preventDefault();
        setIsSubmitting(true);
        try {
            await setDoc(doc(db, "contact", Date.now().toString()), formDataContact);
            setSubmitStatusContact('success');
        } catch (error) {
            console.error("Error Firestore:", error);
            setSubmitStatusContact('error');
        } finally {
            setIsSubmitting(false);
        }
    };
    const handleSubmitOpinion = async (e) => {
        e?.preventDefault();
        setIsSubmitting(true);

        try {
            let imageId = ""
            if (file) {
                imageId = await handleUploadImage();
            }
            console.log("mohammed", imageId)
            const setinfo = { ...formDataOpinion, upload: imageId }
            await setDoc(doc(db, "testimonials", Date.now().toString()), setinfo);
            setSubmitStatus('success');


        } catch (error) {
            console.error("Error Firestore:", error);
            setSubmitStatusContact('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.2 },
        },
    };
    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
    };
    const inputVariants = {
        focus: { scale: 1.02, borderColor: '#0055fe', boxShadow: '0px 0px 0px 3px rgba(0,85,254,0.1)' },
        blur: { scale: 1, borderColor: '#ffffff19', boxShadow: 'none' },
    };
    const formVariants = {
        hidden: { opacity: 0, x: 100 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
        exit: { opacity: 0, x: -100, transition: { duration: 0.5 } },
    };
    const fadeInUp = {
        hidden: { opacity: 0, y: 60 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }
        }
    };
    const word = "Let\'s"

    return (
        <motion.section
            id='contact'
            className="w-full  py-[60px] sm:py-[80px] md:py-[100px] relative overflow-hidden"
            initial="hidden"
            whileInView="visible"
            variants={containerVariants}
            viewport={{ once: true, margin: '-100px' }}
        >
            {/* Animated Background */}
            <motion.div
                className="absolute top-1/4 left-10 w-32 h-32 bg-blue-500/10 rounded-full blur-xl"
                animate={{ x: [0, 50, 0], y: [0, -30, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
                className="absolute bottom-1/4 right-10 w-24 h-24 bg-white/5 rounded-full blur-lg"
                animate={{ x: [0, -40, 0], y: [0, 20, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
            />

            <div className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div className="text-center mb-12 sm:mb-16 md:mb-20" variants={itemVariants}>
                    <motion.div
                        className="flex flex-col justify-center items-center w-full max-w-[250px] mx-auto gap-[8px]
                               shadow-[0px_4px_10px_#00000033] border border-[#ffffff15] 
                               rounded-[12px] p-[14px] sm:p-[18px] md:p-[22px] 
                               bg-[linear-gradient(0deg,#0055fe20_0%,_#99999925_100%)]"
                        variants={fadeInUp}
                        whileHover={{ scale: 1.05 }}
                    >
                        <div className="w-[80%] max-w-[150px] h-[2px] 
                                    bg-[linear-gradient(90deg,#0055ff00_0%,#0055ff_50%,_#0055ff00_100%)] 
                                    mx-auto mb-[10px]">
                        </div>

                        <div className="flex flex-row justify-center items-center w-full max-w-[250px]">

                            <span className="text-[16px] sm:text-[18px] md:text-[30px] font-dm-sans font-medium 
                                         leading-[24px] text-center text-white">
                                Contact
                            </span>
                        </div>
                    </motion.div>
                    <motion.div className=" mt-10 mb-6" variants={itemVariants}>
                        <h2 className="text-[32px] sm:text-[45px] md:text-[58px] font-dm-sans font-normal leading-[42px] sm:leading-[60px] md:leading-[76px] text-white mb-4">
                            {word} <span className='text-[#0055fe]'>Start</span> Your Next
                        </h2>
                        <h2 className="text-[32px] sm:text-[45px] md:text-[58px] font-dm-sans font-normal leading-[42px] sm:leading-[60px] md:leading-[76px] text-[#ffffff99] -mt-4">
                            Creative Project Together
                        </h2>
                    </motion.div>
                    <motion.p className="text-[14px] md:text-[16px] text-[#ffffff99] max-w-[600px] mx-auto" variants={itemVariants}>
                        Ready to transform your vision into reality? Share your project details with us and {word} create something extraordinary together.
                    </motion.p>
                </motion.div>

                {/* Switch Title + Button */}
                <div className="flex justify-center items-center gap-6 text-center mb-10">

                    <h2 className="text-[32px] sm:text-[45px] md:text-[58px] font-dm-sans font-normal leading-[42px] sm:leading-[60px] md:leading-[76px] text-[#ffffff99] -mt-4">
                        You Can Switch
                    </h2>
                    <button
                        onClick={() => setIsContactForm((prev) => !prev)}
                        className="px-6 py-3 bg-[#0055fe] text-white rounded-xl shadow-lg hover:scale-105 transition-transform"
                    >
                        {isContactForm ? ' Opinion ' : 'Contact'}
                    </button>
                </div>

                {/* Forms */}
                <motion.div className="max-w-[800px] mx-auto" variants={itemVariants}>
                    <AnimatePresence mode="wait">
                        {isContactForm ? (
                            // Contact Form
                            <motion.form
                                key="contact"
                                variants={formVariants}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                                onSubmit={handleSubmitContact}
                                className="bg-[#080808] border border-[#ffffff0c] rounded-[20px] p-6 sm:p-8 md:p-12 shadow-[0px_10px_40px_rgba(0,0,0,0.5)]"
                            >
                                {/* Contact Inputs */}
                                <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8" variants={containerVariants}>
                                    <motion.div variants={itemVariants}>
                                        <label className="block text-white mb-3">Full Name *</label>
                                        <motion.input
                                            type="text"
                                            name="name"
                                            value={formDataContact.name}
                                            onChange={(e) => {
                                                setFormDataContact({ ...formDataContact, name: e.target.value })
                                            }}
                                            required
                                            className="w-full px-4 py-3 bg-[#0d0d0d] border border-[#ffffff19] rounded-[10px] text-white placeholder-[#ffffff66] focus:outline-none"
                                            variants={inputVariants} whileFocus="focus" initial="blur" animate="blur"
                                        />
                                    </motion.div>
                                    <motion.div variants={itemVariants}>
                                        <label className="block text-white mb-3">Email *</label>
                                        <motion.input
                                            type="email"
                                            name="email"
                                            value={formDataContact.email}
                                            onChange={(e) => {
                                                setFormDataContact({ ...formDataContact, email: e.target.value })
                                            }}
                                            required
                                            className="w-full px-4 py-3 bg-[#0d0d0d] border border-[#ffffff19] rounded-[10px] text-white placeholder-[#ffffff66] focus:outline-none"
                                            variants={inputVariants} whileFocus="focus" initial="blur" animate="blur"
                                        />
                                    </motion.div>
                                    <motion.div className="md:col-span-2" variants={itemVariants}>
                                        <label className="block text-white mb-3">Phone</label>
                                        <motion.input
                                            type="tel"
                                            name="phone"
                                            value={formDataContact.phone}
                                            onChange={(e) => {
                                                setFormDataContact({ ...formDataContact, phone: e.target.value })
                                            }}
                                            className="w-full px-4 py-3 bg-[#0d0d0d] border border-[#ffffff19] rounded-[10px] text-white placeholder-[#ffffff66] focus:outline-none"
                                            variants={inputVariants} whileFocus="focus" initial="blur" animate="blur"
                                        />
                                    </motion.div>
                                </motion.div>
                                <motion.div className="mb-8" variants={itemVariants}>
                                    <label className="block text-white mb-3">Project Details *</label>
                                    <motion.textarea
                                        name="message"
                                        value={formDataContact.message}
                                        onChange={(e) => {
                                            setFormDataContact({ ...formDataContact, message: e.target.value })
                                        }}
                                        rows={5}
                                        required
                                        className="w-full px-4 py-3 bg-[#0d0d0d] border border-[#ffffff19] rounded-[10px] text-white placeholder-[#ffffff66] focus:outline-none resize-none"
                                        variants={inputVariants} whileFocus="focus" initial="blur" animate="blur"
                                    />
                                </motion.div>
                                <motion.div className="text-center" variants={itemVariants}>
                                    <motion.button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="relative inline-flex items-center justify-center px-8 py-4 text-[16px] font-medium text-white bg-[#0055fe] border-2 border-[#ffffff26] rounded-[12px] shadow-[0px_4px_20px_rgba(0,85,254,0.3)] transition-all duration-300 min-w-[200px] disabled:opacity-50"
                                        whileHover={!isSubmitting ? { scale: 1.05, backgroundColor: '#0066ff' } : {}}
                                        whileTap={!isSubmitting ? { scale: 0.95 } : {}}
                                    >
                                        {isSubmitting ? 'Sending...' : 'Send Message'}
                                    </motion.button>
                                    {submitStatusContact === 'success' && <p className="mt-6 text-green-400">Message sent successfully!</p>}
                                    {submitStatusContact === 'error' && <p className="mt-6 text-red-400">Something went wrong!</p>}
                                </motion.div>
                            </motion.form>
                        ) : (
                            // Opinion Form
                            <motion.form
                                key="opinion"
                                variants={formVariants}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                                onSubmit={handleSubmitOpinion}
                                className="bg-[#080808] border border-[#ffffff0c] rounded-[20px] p-6 sm:p-8 md:p-12 shadow-[0px_10px_40px_rgba(0,0,0,0.5)]"
                            >
                                <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8" variants={containerVariants}>
                                    <motion.div variants={itemVariants}>
                                        <label className="block text-white mb-3">Full Name *</label>
                                        <motion.input
                                            type="text"
                                            name="name"
                                            value={formDataOpinion.name}
                                            onChange={(e) => {
                                                setFormDataOpinion({ ...formDataOpinion, name: e.target.value })
                                            }}
                                            required
                                            className="w-full px-4 py-3 bg-[#0d0d0d] border border-[#ffffff19] rounded-[10px] text-white placeholder-[#ffffff66] focus:outline-none"
                                            variants={inputVariants} whileFocus="focus" initial="blur" animate="blur"
                                        />
                                    </motion.div>

                                    <motion.div variants={itemVariants}>
                                        <label className="block text-white mb-3">Company Name*</label>
                                        <motion.input
                                            type="text"
                                            name="company"
                                            value={formDataOpinion.company}
                                            onChange={(e) => {
                                                setFormDataOpinion({ ...formDataOpinion, company: e.target.value })
                                            }}
                                            className="w-full px-4 py-3 bg-[#0d0d0d] border border-[#ffffff19] rounded-[10px] text-white placeholder-[#ffffff66] focus:outline-none"
                                            variants={inputVariants} whileFocus="focus" initial="blur" animate="blur"
                                        />
                                    </motion.div>
                                </motion.div>
                                {/* Thank You Message */}
                                <motion.div className="mb-8" variants={itemVariants}>
                                    <label className="block text-white mb-3">What I Have Accomplished for Client*</label>
                                    <motion.textarea
                                        name="thankMessage"
                                        value={formDataOpinion.thankMessage}
                                        onChange={(e) => {
                                            setFormDataOpinion({ ...formDataOpinion, thankMessage: e.target.value })
                                        }}
                                        rows={3}
                                        placeholder="Optional thank you message..."
                                        className="w-full px-4 py-3 bg-[#0d0d0d] border border-[#ffffff19] rounded-[10px] text-white placeholder-[#ffffff66] focus:outline-none resize-none"
                                        variants={inputVariants} whileFocus="focus" initial="blur" animate="blur"
                                    />
                                </motion.div>
                                {/* Star Rating */}
                                <motion.div className="mb-8" variants={itemVariants}>
                                    <label className="block text-white mb-3">Rating *</label>
                                    <div className="flex gap-2">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <motion.span
                                                key={star}
                                                className={`cursor-pointer text-3xl ${star <= formDataOpinion.rating ? 'text-yellow-400' : 'text-gray-500'}`}
                                                whileHover={{ scale: 1.2 }}
                                                onClick={() => handleRating(star)}
                                            >
                                                ★
                                            </motion.span>
                                        ))}
                                    </div>
                                </motion.div>
                                {/* Opinion Text */}
                                <motion.div className="mb-8" variants={itemVariants}>
                                    <label className="block text-white mb-3">Your Opinion About My Work*</label>
                                    <motion.textarea
                                        name="opinion"
                                        value={formDataOpinion.opinion}
                                        onChange={(e) => {
                                            setFormDataOpinion({ ...formDataOpinion, opinion: e.target.value })
                                        }}
                                        rows={5}
                                        required
                                        className="w-full px-4 py-3 bg-[#0d0d0d] border border-[#ffffff19] rounded-[10px] text-white placeholder-[#ffffff66] focus:outline-none resize-none"
                                        variants={inputVariants} whileFocus="focus" initial="blur" animate="blur"
                                    />
                                </motion.div>
                                {/* Image Upload */}
                                <motion.div className="mb-8" variants={itemVariants}>
                                    <label className="block text-white mb-3">Upload an Image*</label>
                                    <input
                                        type="file"
                                        name="upload"
                                        accept="image/*"
                                        onChange={(e) => {
                                            setFile(e.target.files[0])
                                        }}
                                        className="w-full px-4 py-3 bg-[#0d0d0d] rounded-[10px] border-[#ffffff19] hover:bg-[#0055fe] hover:scale-105 hover:transition-all text-white"
                                    />
                                </motion.div>

                                <motion.div className="text-center" variants={itemVariants}>
                                    <motion.button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="relative inline-flex items-center justify-center px-8 py-4 text-[16px] font-medium text-white bg-[#0055fe] border-2 border-[#ffffff26] rounded-[12px] shadow-[0px_4px_20px_rgba(0,85,254,0.3)] transition-all duration-300 min-w-[200px] disabled:opacity-50"
                                        whileHover={!isSubmitting ? { scale: 1.05, backgroundColor: '#0066ff' } : {}}
                                        whileTap={!isSubmitting ? { scale: 0.95 } : {}}
                                    >
                                        {isSubmitting ? 'Submitting...' : 'Submit Opinion'}
                                    </motion.button>
                                    {submitStatus === 'success' && <p className="mt-6 text-green-400">Opinion submitted successfully!</p>}
                                    {submitStatus === 'error' && <p className="mt-6 text-red-400">Something went wrong!</p>}
                                </motion.div>
                            </motion.form>
                        )}
                    </AnimatePresence>
                </motion.div>
            </div>
        </motion.section>
    );
};

export default ContactForm;
