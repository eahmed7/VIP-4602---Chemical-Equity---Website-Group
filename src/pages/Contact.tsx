import { useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Button } from '../components/ui/button';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, this would send the form data to a server
    alert('Form submitted! (This is a demo - no actual email will be sent)');
    console.log('Form data:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-white dark:bg-stone-900 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-stone-900 dark:text-white mb-4">
            Get in Touch
          <div className="w-24 h-1 bg-emerald-600 mx-auto mb-6"></div>
          </h1>
          <p className="text-lg text-stone-600 dark:text-stone-300 max-w-2xl mx-auto">
            Interested in our research or want to collaborate? We'd love to hear from you!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Form */}
          <div className="bg-white dark:bg-stone-800 rounded-lg p-8 border border-stone-200 dark:border-stone-700">
            <h2 className="text-2xl font-bold text-stone-900 dark:text-white mb-6">
              Send us a Message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-stone-300 dark:border-stone-600 rounded-lg bg-white dark:bg-stone-700 text-stone-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-stone-300 dark:border-stone-600 rounded-lg bg-white dark:bg-stone-700 text-stone-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-2"
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-stone-300 dark:border-stone-600 rounded-lg bg-white dark:bg-stone-700 text-stone-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-2 border border-stone-300 dark:border-stone-600 rounded-lg bg-white dark:bg-stone-700 text-stone-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
                />
              </div>

              <Button type="submit" size="lg" className="w-full">
                Send Message
              </Button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-stone-800 rounded-lg p-8 border border-stone-200 dark:border-stone-700">
              <h2 className="text-2xl font-bold text-stone-900 dark:text-white mb-6">
                Contact Information
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg">
                    <MapPin className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-stone-900 dark:text-white mb-1">
                      Address
                    </h3>
                    <p className="text-stone-600 dark:text-stone-300">
                      Klaus Advanced Computing Building
                      <br />
                      Georgia Institute of Technology
                      <br />
                      Atlanta, GA 30332
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg">
                    <Mail className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-stone-900 dark:text-white mb-1">
                      Email
                    </h3>
                    <a
                      href="mailto:vip-team@gatech.edu"
                      className="text-emerald-600 dark:text-emerald-400 hover:underline"
                    >
                      vip-team@gatech.edu
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                    <Phone className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-stone-900 dark:text-white mb-1">
                      Phone
                    </h3>
                    <a
                      href="tel:+14043851234"
                      className="text-emerald-600 dark:text-emerald-400 hover:underline"
                    >
                      (404) 385-1234
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-stone-800 rounded-lg p-8 border border-stone-200 dark:border-stone-700">
              <h2 className="text-2xl font-bold text-stone-900 dark:text-white mb-4">
                Office Hours
              </h2>
              <div className="space-y-2 text-stone-600 dark:text-stone-300">
                <p>
                  <span className="font-medium">Monday - Friday:</span> 9:00 AM - 5:00 PM
                </p>
                <p>
                  <span className="font-medium">Saturday - Sunday:</span> Closed
                </p>
              </div>
              <p className="text-sm text-stone-500 dark:text-stone-400 mt-4">
                Please schedule an appointment in advance for in-person meetings.
              </p>
            </div>

            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-lg p-8 text-white">
              <h2 className="text-2xl font-bold mb-4">Join Our Team</h2>
              <p className="mb-4">
                We are always looking for talented students and researchers to join our team.
              </p>
              <Button variant="outline" className="bg-white text-emerald-600 hover:bg-emerald-50">
                View Open Positions
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
