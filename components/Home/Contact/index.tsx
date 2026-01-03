import { Button } from "@/components/ui/button";

export function Contact() {
  return (
    <footer
      id="contact"
      className="bg-slate-50 border-t border-slate-200 pt-20 pb-10"
    >
      <div className="container gap-12 mb-20 mx-auto">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-primary text-lg font-bold uppercase text-center">
            contact
          </p>
          <h2 className="text-balance font-bold text-5xl lg:text-6xl leading-[1.1]">
            Get In Touch With Us
          </h2>
        </div>
        <div className="mx-auto w-full max-w-2xl text-center mt-12">
          <div className="">
            <h4 className="font-bold text-xl mb-6">Location</h4>
            <address className="space-y-3 not-italic text-lg">
              <p>40/2928 & 40/2929, Fourth Floor</p>
              <p>Vadakumthala | Elanjikal Arcade</p>
              <p>Palarivattam Jn. Ernakulam </p>
              <p>Pin: 682025</p>
            </address>
          </div>
          <div className="mt-12">
            <h4 className="text-xl font-bold mb-6">Direct Connect</h4>
            <div className="space-y-3 text-lg">
              <p>Ph: 0484 2334400 / 2334488 / 2334499</p>
              <p>Mob: +91 7907046875</p>
              <p className="text-amber-600 font-medium">
                info@rightsourceintl.com
              </p>
              <p className="underline underline-offset-4 font-bold">
                www.rightsourceintl.com
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
