import { Mail, Phone, MapPin, Github, Linkedin, NotebookPen } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const contactSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(1, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters long"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export function ContactSection() {
  const { toast } = useToast();
  const leftRef = useScrollAnimation();
  const rightRef = useScrollAnimation();

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      // Here you would typically send the data to your backend
      console.log("Contact form data:", data);
      
      toast({
        title: "Message sent successfully!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
      
      form.reset();
    } catch (error) {
      toast({
        title: "Error sending message",
        description: "Please try again or contact me directly via email.",
        variant: "destructive",
      });
    }
  };

  return (
    <section id="contact" className="py-20 bg-gray-50 dark:bg-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold gradient-text mb-4">Get In Touch</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded"></div>
          <p className="text-xl text-gray-600 dark:text-gray-300 mt-6">
            Let's collaborate on your next project
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Information */}
          <div className="space-y-8" ref={leftRef}>
            <div>
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4 magnetic-hover p-4 glass rounded-xl">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-purple-400">Email</h4>
                    <p className="text-gray-600 dark:text-gray-300">clintonfaze@gmail.com</p>
                    <p className="text-gray-600 dark:text-gray-300">onoyimab@veritas.edu.ng</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 magnetic-hover p-4 glass rounded-xl">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-blue-400">Phone</h4>
                    <p className="text-gray-600 dark:text-gray-300">+234 816 843 8930</p>
                    <p className="text-gray-600 dark:text-gray-300">+234 812 021 2639</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 magnetic-hover p-4 glass rounded-xl">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-green-400">Location</h4>
                    <p className="text-gray-600 dark:text-gray-300">Nigeria</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Available for remote work worldwide</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-2xl font-bold mb-6">Connect With Me</h3>
              <div className="flex space-x-4">
                <a
                  href="https://github.com/bonifaze"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="magnetic-hover p-4 glass rounded-xl hover:shadow-xl hover:scale-105 transition-all duration-300"
                >
                  <Github className="w-8 h-8 text-purple-400" />
                </a>
                <a
                  href="https://github.com/onoyima"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="magnetic-hover p-4 glass rounded-xl hover:shadow-xl hover:scale-105 transition-all duration-300"
                >
                  <Github className="w-8 h-8 text-blue-400" />
                </a>
                <a
                  href="https://linkedin.com/in/onoyima-boniface"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="magnetic-hover p-4 glass rounded-xl hover:shadow-xl hover:scale-105 transition-all duration-300"
                >
                  <Linkedin className="w-8 h-8 text-green-400" />
                </a>
                <a
                  href="mailto:clintonfaze@gmail.com"
                  className="magnetic-hover p-4 glass rounded-xl hover:shadow-xl hover:scale-105 transition-all duration-300"
                >
                  <Mail className="w-8 h-8 text-pink-400" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass rounded-xl p-8" ref={rightRef}>
            <h3 className="text-2xl font-bold mb-6">Send Message</h3>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>First Name *</FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            className="magnetic-hover bg-white/10 border-gray-300/20 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="lastName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Last Name *</FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            className="magnetic-hover bg-white/10 border-gray-300/20 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email *</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          type="email"
                          className="magnetic-hover bg-white/10 border-gray-300/20 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="subject"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Subject *</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          className="magnetic-hover bg-white/10 border-gray-300/20 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Message *</FormLabel>
                      <FormControl>
                        <Textarea 
                          {...field} 
                          rows={5}
                          className="magnetic-hover bg-white/10 border-gray-300/20 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 resize-none"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  className="w-full magnetic-hover px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg text-white font-semibold hover:shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 hover:scale-105"
                  disabled={form.formState.isSubmitting}
                >
                  <NotebookPen className="w-5 h-5 mr-2" />
                  {form.formState.isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
}
