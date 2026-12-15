const steps = [
  { title: "Your documents are ready", copy: "Service processing comes first. The team confirms when your documents are available." },
  { title: "We confirm the details", copy: "Share your location. We confirm the physical copies, delivery arrangements and charge with you." },
  { title: "Delivery is arranged", copy: "Once the details and payment are settled, we arrange dispatch and keep you informed." },
];

export function DeliverySteps() {
  return <section className="bg-[#121816] py-16 text-alt-mint sm:py-20"><div className="shell">
    <div className="grid gap-6 lg:grid-cols-2 lg:gap-20"><h2 className="display-title max-w-xl text-balance text-4xl font-bold leading-tight sm:text-5xl">Ready documents. Clear next steps.</h2><p className="max-w-xl text-base leading-8 text-alt-mint/70">Completing your service and sending physical documents are separate steps. We’ll help you understand what is ready and how to receive it.</p></div>
    <ol className="mt-12 grid gap-8 lg:grid-cols-3 lg:gap-12">{steps.map((step, index) => <li key={step.title} className="border-t border-white/20 pt-6"><span aria-hidden="true" className="display-title text-4xl text-alt-sage">0{index + 1}</span><h3 className="mt-5 text-lg font-bold">{step.title}</h3><p className="mt-3 text-sm leading-7 text-alt-mint/70">{step.copy}</p></li>)}</ol>
  </div></section>;
}
