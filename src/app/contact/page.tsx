import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ContactForm from "../components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Support | RepostOps",
  description: "Get in touch with the RepostOps support desk. Contact our billing department, product support crew, or report policy violations.",
};

export default function Contact() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-950 text-white">
      <Navbar />
      
      <main className="flex-grow py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-6">
          
          {/* Support Information Sections */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h1 className="text-3xl font-extrabold text-white sm:text-4xl">Get in touch</h1>
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mt-2">
                Have questions about setting up your workspace? Need help connecting the Chrome extension? Our support team is here to assist.
              </p>
            </div>
            
            <div className="space-y-6 pt-2">
              
              {/* Product Support */}
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-lg bg-indigo-600/15 border border-indigo-500/20 flex items-center justify-center text-indigo-400 flex-shrink-0">
                  ⚙️
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Product Support</h4>
                  <p className="text-xs text-zinc-400 mt-0.5">Assistance with pairing keys, extension logs, and workspace task dashboard settings.</p>
                  <a href="mailto:support@repostops.xyz" className="text-xs text-indigo-400 hover:underline mt-1 inline-block">
                    support@repostops.xyz
                  </a>
                </div>
              </div>

              {/* Billing Support */}
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-lg bg-indigo-600/15 border border-indigo-500/20 flex items-center justify-center text-indigo-400 flex-shrink-0">
                  💳
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Billing Support</h4>
                  <p className="text-xs text-zinc-400 mt-0.5">Subscription inquiries, cancellation receipts, invoices, and refund review requests.</p>
                  <a href="mailto:support@repostops.xyz" className="text-xs text-indigo-400 hover:underline mt-1 inline-block">
                    support@repostops.xyz
                  </a>
                </div>
              </div>

              {/* Abuse/Policy Report Section */}
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-lg bg-amber-600/15 border border-amber-500/20 flex items-center justify-center text-amber-400 flex-shrink-0">
                  ⚠️
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Abuse &amp; Policy Reports</h4>
                  <p className="text-xs text-zinc-400 mt-0.5">Report inauthentic workspace behavior, spam queue logging, or policy violations.</p>
                  <a href="mailto:support@repostops.xyz" className="text-xs text-indigo-400 hover:underline mt-1 inline-block">
                    support@repostops.xyz
                  </a>
                </div>
              </div>

            </div>

            <div className="rounded-2xl border border-zinc-900 bg-zinc-900/10 p-5 text-xs text-zinc-500 space-y-2">
              <p>
                <strong>Operational Hours:</strong> Monday - Friday, 9:00 AM - 5:00 PM EST. 
              </p>
              <p>
                Please write to us from your registered account email address to allow us to locate your workspace logs quickly.
              </p>
            </div>
          </div>

          {/* Client Form Component */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
          
        </div>
      </main>

      <Footer />
    </div>
  );
}
