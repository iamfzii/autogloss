import { FaWhatsapp, FaPhone } from 'react-icons/fa'

const whatsappText = encodeURIComponent("Hi AutoGloss! I'd like to book car detailing at my place. My area in Lahore is: ")

// Always-visible booking bar on phones (most search clicks are mobile)
export default function MobileStickyCTA() {
  return (
    <>
      <div className="h-16 md:hidden" aria-hidden="true" />
      <div className="fixed inset-x-0 bottom-0 z-40 md:hidden bg-white/95 backdrop-blur border-t border-gray-200 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] pb-[env(safe-area-inset-bottom)]">
        <div className="flex gap-2 p-2">
          <a
            href={`https://wa.me/923211193183?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-[2] inline-flex items-center justify-center gap-2 bg-[#25D366] active:bg-[#1BA84E] text-white font-bold rounded-xl py-3"
          >
            <FaWhatsapp className="text-xl" />
            <span>Book on WhatsApp</span>
          </a>
          <a
            href="tel:+923211193183"
            className="flex-1 inline-flex items-center justify-center gap-2 bg-primary-900 active:bg-primary-800 text-white font-semibold rounded-xl py-3"
          >
            <FaPhone className="text-sm" />
            <span>Call</span>
          </a>
        </div>
      </div>
    </>
  )
}
