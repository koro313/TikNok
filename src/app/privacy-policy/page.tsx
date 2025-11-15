
'use client';

import Link from 'next/link';
import { ArrowLeft, FileText } from 'lucide-react';

const PrivacyPolicyPage = () => {
  const lastUpdatedDate = '2024-07-15'; // Using a static date to prevent hydration errors

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 max-w-screen-2xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Link href="/profile/me" className="text-primary hover:text-primary/80" aria-label="Back to Profile">
              <ArrowLeft className="h-6 w-6" />
            </Link>
            <h1 className="text-xl font-headline text-primary flex items-center gap-2">
              <FileText className="h-6 w-6" />
              Privacy Policy
            </h1>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto py-8 px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="space-y-6 text-muted-foreground leading-relaxed">
          <h2 className="text-3xl font-bold text-primary">Privacy Policy for TikNok</h2>
          <p><strong>Last Updated:</strong> {lastUpdatedDate}</p>
          
          <div className="p-4 border-l-4 border-destructive bg-destructive/10 my-6 rounded-r-lg">
            <p className="font-semibold text-destructive-foreground">Disclaimer:</p>
            <p className="text-sm text-destructive-foreground/90">This is a template and not legal advice. You must consult with a legal professional to ensure your privacy policy is complete, accurate, and complies with all applicable laws and regulations (like GDPR, CCPA, etc.) for your specific situation.</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-foreground mb-2 mt-4">Introduction</h3>
            <p>Welcome to TikNok ("we," "our," "us"). We are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile application and services (collectively, the "Services"). Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access the application.</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-foreground mb-2 mt-4">1. Information We Collect</h3>
            <p>We may collect information about you in a variety of ways. The information we may collect via the Services includes:</p>
            <ul className="list-disc space-y-2 pl-5 mt-2">
              <li>
                <strong>Personal Data:</strong> Personally identifiable information, such as your name, username, email address, and profile picture, and other personal information you voluntarily give to us when you register with or use our Services, such as your bio, and user-generated content (videos, comments, etc.).
              </li>
              <li>
                <strong>Derivative Data:</strong> Information our servers automatically collect when you access the Services, such as your IP address, browser type, operating system, access times, and the pages you have viewed directly before and after accessing the Services. This also includes usage data like your interactions with content (likes, shares, follows) and other users.
              </li>
              <li>
                <strong>Financial Data:</strong> We may collect data related to your in-app purchases, such as the purchase of virtual currency. However, we do not store or collect full credit card details. All payment information is stored and processed by our third-party payment processors.
              </li>
              <li>
                <strong>Data from Mobile Devices:</strong> Device information such as your mobile device ID, model, and manufacturer, and information about the location of your device, if you permit us to access this information.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-foreground mb-2 mt-4">2. How We Use Your Information</h3>
            <p>Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the Services to:</p>
            <ul className="list-disc space-y-2 pl-5 mt-2">
                <li>Create and manage your account.</li>
                <li>Provide, operate, and maintain our Services.</li>
                <li>Improve, personalize, and expand our Services, including showing you content we think you will find interesting.</li>
                <li>Process your transactions and manage your in-app purchases.</li>
                <li>Communicate with you, either directly or through one of our partners, including for customer service, to provide you with updates and other information relating to the Service.</li>
                <li>Monitor and analyze usage and trends to improve your experience with the Services.</li>
                <li>Detect, prevent, and address technical issues and fraudulent or illegal activity.</li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-2 mt-4">3. Disclosure of Your Information</h3>
            <p>We may share information we have collected about you in certain situations. Your information may be disclosed as follows:</p>
             <ul className="list-disc space-y-2 pl-5 mt-2">
                <li>
                    <strong>By Law or to Protect Rights:</strong> If we believe the release of information about you is necessary to respond to legal process, to investigate or remedy potential violations of our policies, or to protect the rights, property, and safety of others, we may share your information as permitted or required by any applicable law, rule, or regulation.
                </li>
                <li>
                    <strong>Third-Party Service Providers:</strong> We may share your information with third parties that perform services for us or on our behalf, including data analysis, hosting services, customer service, and marketing assistance.
                </li>
                <li>
                    <strong>Publicly Visible Information:</strong> Your username, profile picture, and activity (such as your videos, comments, and likes) are visible to all users of the Services. Your followers can also see the list of people you follow and who follows you.
                </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-foreground mb-2 mt-4">4. Security of Your Information</h3>
            <p>We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable, and no method of data transmission can be guaranteed against any interception or other type of misuse.</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-foreground mb-2 mt-4">5. Policy for Children</h3>
            <p>We do not knowingly solicit information from or market to children under the age of 13. If you become aware of any data we have collected from children under age 13, please contact us using the contact information provided below.</p>
          </div>
          
          <div>
             <h3 className="text-xl font-semibold text-foreground mb-2 mt-4">6. Your Data Rights and Choices</h3>
            <p>You may at any time review or change the information in your account or terminate your account by logging into your account settings and updating your account. You can also request deletion of your data. Please note that some information may be retained in our files to prevent fraud, troubleshoot problems, assist with any investigations, enforce our Terms of Use and/or comply with legal requirements.</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-foreground mb-2 mt-4">7. Changes to This Privacy Policy</h3>
            <p>We may update this Privacy Policy from time to time. We will notify you of any changes by updating the "Last Updated" date of this Privacy Policy. You are encouraged to periodically review this Privacy Policy to stay informed of our updates.</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-foreground mb-2 mt-4">8. Contact Us</h3>
            <p>If you have questions or comments about this Privacy Policy, please contact us at: [Your Contact Email/Address Here]</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PrivacyPolicyPage;

    