"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { CheckCircle2, Copy, Loader2, Mail, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";

import { Icons } from "@/components/common/icons";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/config/site";
import { useModalStore } from "@/hooks/use-modal-store";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must contain at least 2 characters.",
  }),
  email: z.string().email("Please enter a valid email address."),
  subject: z.string().optional(),
  message: z.string().min(10, {
    message: "Message must be at least 10 characters long.",
  }),
  social: z.string().url().optional().or(z.literal("")),
});

type FormValues = z.infer<typeof formSchema>;

export function ContactForm() {
  const storeModal = useModalStore();
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      social: "",
    },
  });

  const { isSubmitting } = form.formState;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(siteConfig.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  async function onSubmit(values: FormValues) {
    setServerError(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      if (response.ok) {
        setIsSuccess(true);
        form.reset();
        storeModal.onOpen({
          title: "Message Sent!",
          description:
            "Thank you for reaching out! Your message has been sent to Zunaid Mullick and I will respond shortly.",
          icon: Icons.successAnimated,
        });
      } else {
        const data = await response.json();
        setServerError(
          data.error || "Failed to send message. Please try again."
        );
      }
    } catch (err) {
      console.error("Submission error:", err);
      setServerError("An unexpected error occurred. Please try again later.");
    }
  }

  // Motion variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.08,
        delayChildren: prefersReducedMotion ? 0 : 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full max-w-2xl mx-auto space-y-6"
    >


      {/* Main Glassmorphism Card */}
      <motion.div
        variants={itemVariants}
        className="relative bg-[#0A0A10]/60 backdrop-blur-2xl border border-white/5 shadow-[0_0_60px_-15px_rgba(124,58,237,0.3)] rounded-3xl p-6 sm:p-10 transition-all"
      >
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-violet-500/5 via-transparent to-transparent pointer-events-none" />

        {!isSuccess && (
          <div className="mb-8 flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-violet-500/10 border border-violet-500/20 text-violet-400">
              <Send className="w-6 h-6 -ml-0.5 mt-0.5" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white tracking-tight">Send a Message</h2>
              <p className="text-muted-foreground text-sm mt-1">Fill out the form below and I'll get back to you as soon as possible.</p>
            </div>
          </div>
        )}

        {isSuccess ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-10 space-y-4"
          >
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto border border-emerald-500/20">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-foreground">Message Sent!</h3>
            <p className="text-muted-foreground text-sm max-w-md mx-auto leading-relaxed">
              Thank you for getting in touch. Your message has been sent to{" "}
              <strong className="text-foreground">{siteConfig.email}</strong>.
            </p>
            <Button
              onClick={() => setIsSuccess(false)}
              variant="outline"
              className="mt-4 rounded-xl"
            >
              Send another message
            </Button>
          </motion.div>
        ) : (
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-6 relative"
            >
              {serverError && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl bg-destructive/10 border border-destructive/30 text-destructive text-sm"
                >
                  {serverError}
                </motion.div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <motion.div variants={itemVariants}>
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-foreground/90 font-medium">
                          Your Name <span className="text-destructive">*</span>
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="John Doe"
                            disabled={isSubmitting}
                            className="bg-white/5 backdrop-blur-md border-white/10 focus:border-violet-500/50 focus:bg-white/10 text-white placeholder:text-muted-foreground/60 rounded-xl transition-all"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </motion.div>

                <motion.div variants={itemVariants}>
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-foreground/90 font-medium">
                          Email Address <span className="text-destructive">*</span>
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="john@example.com"
                            disabled={isSubmitting}
                            className="bg-white/5 backdrop-blur-md border-white/10 focus:border-violet-500/50 focus:bg-white/10 text-white placeholder:text-muted-foreground/60 rounded-xl transition-all"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </motion.div>
              </div>

              <motion.div variants={itemVariants}>
                <FormField
                  control={form.control}
                  name="subject"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground/90 font-medium">
                        Subject (optional)
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Project Inquiry / Job Opportunity"
                          disabled={isSubmitting}
                          className="bg-white/5 backdrop-blur-md border-white/10 focus:border-violet-500/50 focus:bg-white/10 text-white placeholder:text-muted-foreground/60 rounded-xl h-11 transition-all"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </motion.div>

              <motion.div variants={itemVariants}>
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground/90 font-medium">
                        Your Message <span className="text-destructive">*</span>
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Hi Zunaid, I would like to discuss..."
                          disabled={isSubmitting}
                          rows={5}
                          className="bg-white/5 backdrop-blur-md border-white/10 focus:border-violet-500/50 focus:bg-white/10 text-white placeholder:text-muted-foreground/60 rounded-xl resize-none transition-all"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </motion.div>

              <motion.div variants={itemVariants}>
                <FormField
                  control={form.control}
                  name="social"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground/90 font-medium">
                        LinkedIn / Portfolio Link (optional)
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="https://linkedin.com/in/username"
                          disabled={isSubmitting}
                          className="bg-white/5 backdrop-blur-md border-white/10 focus:border-violet-500/50 focus:bg-white/10 text-white placeholder:text-muted-foreground/60 rounded-xl h-11 transition-all"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </motion.div>

              <motion.div variants={itemVariants} className="pt-2">
                <motion.div
                  whileHover={prefersReducedMotion ? {} : { scale: 1.01 }}
                  whileTap={prefersReducedMotion ? {} : { scale: 0.98 }}
                >
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-12 rounded-xl text-base font-semibold bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-[0_0_30px_-5px_rgba(124,58,237,0.5)] transition-all flex items-center justify-center gap-2 border-0"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Sending message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </Button>
                </motion.div>
              </motion.div>
            </form>
          </Form>
        )}
      </motion.div>
    </motion.div>
  );
}

