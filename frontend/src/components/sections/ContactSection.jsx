import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, User, Phone, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import Input from '../common/Input';
import Button from '../common/Button';
import Card from '../common/Card';
import { contactFormSchema } from '../../utils/validation';
import { submitContactForm } from '../../services/contactService';
import { ANIMATION_VARIANTS } from '../../utils/constants';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const ContactSection = () => {
    const [ref, isInView] = useScrollAnimation();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm({
        resolver: zodResolver(contactFormSchema),
    });

    const onSubmit = async (data) => {
        setIsSubmitting(true);

        try {
            const result = await submitContactForm(data);

            if (result.success) {
                toast.custom((t) => (
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.3 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
                        className="glass p-4 rounded-xl flex items-center gap-3 shadow-2xl"
                    >
                        <CheckCircle2 className="text-green-400" size={24} />
                        <div>
                            <p className="font-semibold">Message Sent!</p>
                            <p className="text-sm text-gray-400">We'll get back to you soon.</p>
                        </div>
                    </motion.div>
                ), {
                    duration: 4000,
                    position: 'bottom-center',
                });
                reset();
            } else {
                toast.error(result.message || 'Failed to send message. Please try again.', {
                    style: {
                        background: 'rgba(239, 68, 68, 0.1)',
                        backdropFilter: 'blur(10px)',
                        color: '#fff',
                        border: '1px solid rgba(239, 68, 68, 0.2)',
                    },
                });
            }
        } catch (error) {
            toast.error('An unexpected error occurred. Please try again later.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="section bg-dark-200" ref={ref}>
            <Toaster />

            <div className="container-custom">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left Side - Info */}
                    <motion.div
                        initial="hidden"
                        animate={isInView ? 'visible' : 'hidden'}
                        variants={ANIMATION_VARIANTS.fadeInUp}
                    >
                        <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">
                            Let's Build Something <span className="gradient-text">Amazing</span>
                        </h2>
                        <p className="text-xl text-gray-400 mb-8">
                            Have a project in mind? We'd love to hear about it. Send us a message and we'll get back to you as soon as possible.
                        </p>

                        {/* Contact Info Cards */}
                        <div className="space-y-4">
                            <Card hoverable={false} className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                                    <Mail className="text-white" size={20} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400">Email</p>
                                    <p className="font-semibold">hello@webcraft.studio</p>
                                </div>
                            </Card>

                            <Card hoverable={false} className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                                    <Phone className="text-white" size={20} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400">Phone</p>
                                    <p className="font-semibold">+1 (555) 123-4567</p>
                                </div>
                            </Card>
                        </div>
                    </motion.div>

                    {/* Right Side - Form */}
                    <motion.div
                        initial="hidden"
                        animate={isInView ? 'visible' : 'hidden'}
                        variants={ANIMATION_VARIANTS.fadeInUp}
                    >
                        <Card>
                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                                <Input
                                    label="Name"
                                    icon={User}
                                    placeholder="John Doe"
                                    error={errors.name?.message}
                                    {...register('name')}
                                />

                                <Input
                                    label="Email"
                                    type="email"
                                    icon={Mail}
                                    placeholder="john@example.com"
                                    error={errors.email?.message}
                                    {...register('email')}
                                />

                                <Input
                                    label="Phone Number"
                                    type="tel"
                                    icon={Phone}
                                    placeholder="+1 (555) 123-4567"
                                    error={errors.phone?.message}
                                    {...register('phone')}
                                />

                                <Input
                                    label="Message"
                                    multiline
                                    rows={5}
                                    icon={MessageSquare}
                                    placeholder="Tell us about your project..."
                                    error={errors.message?.message}
                                    {...register('message')}
                                />

                                <Button
                                    type="submit"
                                    variant="primary"
                                    loading={isSubmitting}
                                    className="w-full"
                                >
                                    {!isSubmitting && (
                                        <>
                                            Send Message <Send size={20} />
                                        </>
                                    )}
                                </Button>
                            </form>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
