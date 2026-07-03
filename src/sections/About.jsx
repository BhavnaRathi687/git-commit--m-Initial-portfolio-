import { Code2 } from "lucide-react";
const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing maintainable code.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Frontend Developer
              <span className="font-serif italic font-normal text-white">
                {" "}
                & Shopify Expert
              </span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                I'm a passionate Frontend & Shopify Developer who loves building modern, responsive, and performance-driven web applications. With 8 months of professional experience and 120+ successfully delivered Shopify projects.
              </p>
              <p>
                I've worked on creating scalable e-commerce solutions, optimizing user experiences, and developing intuitive interfaces using React.js, JavaScript, Tailwind CSS, Shopify, and Liquid. I enjoy solving real-world problems through clean code, continuous learning, and collaboration, and I'm always excited to take on new challenges that help businesses grow.
              </p>
              
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "Driven by curiosity and inspired by innovation, I enjoy building modern, responsive, and user-focused web applications. I specialize in React.js, Shopify, JavaScript, and Tailwind CSS, creating scalable digital solutions with clean code and intuitive user experiences. Having contributed to 120+ Shopify projects."
              </p>
            </div>
          </div>

          {/* Right Column - Hilights */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};