import { useEffect } from "react";
import { QuoteForm } from "@/components/QuoteForm";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Star, Quote, Award, Clock, MessageCircle, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { setPageMetadata } from "@/lib/seo";

import heroBg from "@assets/generated_images/hero-basement.jpg";
import serviceCarpentry from "@assets/generated_images/service-carpentry.jpg";
import serviceDrywall from "@assets/generated_images/service-drywall.jpg";
import realBasement from "@/assets/gallery/gallery-p-img41.webp";
import realCountertop from "@/assets/gallery/gallery-p-img33.webp";
import realShower from "@/assets/gallery/gallery-p-img37.webp";
import realFlooring from "@/assets/gallery/gallery-p-img34.webp";
import realPainting from "@/assets/gallery/gallery-p-img40.webp";
import beforeAfterKitchen from "@/assets/gallery/gallery-p-img2.webp";

export function Home() {
  useEffect(() => {
    setPageMetadata({
      title: "Home Renovations in Edmonton & Sherwood Park | Bakir Contracting",
      description:
        "Bakir Contracting provides kitchen, bathroom, basement, and full home renovations for homeowners in Edmonton and Sherwood Park.",
      path: "/",
    });
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <div className="w-full flex flex-col">
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center pt-10 pb-20" id="quote">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="Luxury Finished Basement" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/95 via-foreground/80 to-foreground/40" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Copy */}
            <div className="lg:col-span-7 text-white space-y-8 animate-in slide-in-from-left-8 duration-1000">
              <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm border border-primary/30 px-4 py-2 rounded-sm text-sm font-display tracking-widest text-primary-foreground uppercase">
                <CheckCircle2 className="h-4 w-4" /> Edmonton & Sherwood Park
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-semibold leading-[1.1] tracking-tight">
                EDMONTON & SHERWOOD PARK <span className="text-primary block">HOME RENOVATIONS</span>
              </h1>
              
              <p className="text-lg md:text-xl text-gray-300 font-light max-w-2xl leading-relaxed">
                Specializing in high-end residential renovations, pristine finishing carpentry, premium flooring, and custom tile installations. We bring your vision to life with uncompromising quality.
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-4">
                {[
                  "Free Quotes",
                  "Fully Insured",
                  "Expert Team",
                  "On-Time Delivery",
                  "Premium Materials",
                  "Transparent Pricing"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm font-medium text-gray-200">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Form */}
            <div className="lg:col-span-5 w-full max-w-md mx-auto lg:ml-auto animate-in slide-in-from-right-8 duration-1000 delay-200 fill-mode-both">
              <div className="bg-white rounded-sm shadow-2xl p-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-primary" />
                <div className="mb-8">
                  <h2 className="text-3xl font-display font-semibold text-foreground mb-2">Request a Quote</h2>
                  <p className="text-muted-foreground text-sm">
                    Fill out the form below and Tariq will get back to you with a free, no-obligation estimate.
                  </p>
                </div>
                
                <QuoteForm />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SEO RENOVATION OVERVIEW */}
      <section className="py-20 bg-white" id="renovation-services">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center space-y-5 mb-12">
            <p className="text-primary font-display tracking-widest uppercase font-medium">Edmonton & Sherwood Park Renovations</p>
            <h2 className="text-4xl md:text-5xl font-display font-semibold text-foreground">
              Home Renovations Built Around How You Live
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Bakir Contracting helps homeowners in Edmonton and Sherwood Park improve the spaces they use every day. From kitchens and bathrooms to finished basements and coordinated whole-home renovations, we combine thoughtful planning, trusted trades, and careful finishing to create homes that feel more functional and more like your own.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <RenovationSpecialtyCard
              title="Kitchen Renovations"
              description="Improve your kitchen with better storage, practical layouts, quartz or granite countertops, backsplash installation, lighting, and detailed finishing."
              link="/services/countertops-backsplashes"
            />
            <RenovationSpecialtyCard
              title="Full Home Renovations"
              description="Coordinate multiple rooms and trades through one clear plan, from demolition and rough-ins to flooring, paint, trim, and final details."
              link="/services/general-contracting"
            />
            <RenovationSpecialtyCard
              title="Bathroom Renovations"
              description="Create a more comfortable bathroom with durable tile, waterproofing, custom showers, updated fixtures, practical storage, and clean finishes."
              link="/services/bathroom-renovations"
            />
            <RenovationSpecialtyCard
              title="Basement Renovations"
              description="Turn underused basement space into a family room, office, guest area, or entertainment zone with coordinated construction and finishing."
              link="/services/general-contracting"
            />
          </div>

          <div className="flex justify-center mt-10">
            <Button asChild size="lg">
              <a href={`${import.meta.env.BASE_URL}contact`}>Request a Consultation</a>
            </Button>
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="py-24 bg-background relative" id="services">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div className="max-w-2xl space-y-4">
              <h4 className="text-primary font-display tracking-widest uppercase font-medium">Our Expertise</h4>
              <h2 className="text-4xl md:text-5xl font-display font-semibold text-foreground">
                PREMIUM RENOVATION SERVICES
              </h2>
            </div>
            <Button asChild variant="outline" size="lg">
              <a href={`${import.meta.env.BASE_URL}contact`}>Start Your Project</a>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard 
              image={realBasement}
              title="General Contracting"
              description="Turn unused space into a stunning living area. Complete framing, drywall, flooring, and finishing for a seamless extension of your home."
              link="/services/general-contracting"
            />
            <ServiceCard 
              image={realCountertop}
              title="Countertops & Backsplashes"
              description="Stunning quartz, granite, and tile installations. Premium materials with flawless execution for kitchens and bathrooms."
              link="/services/countertops-backsplashes"
            />
            <ServiceCard 
              image={realShower}
              title="Bathroom Renovations"
              description="Luxury custom tile showers, backsplashes, and floors. Impeccable grout lines, waterproofing, and high-end finishes."
              link="/services/bathroom-renovations"
            />
            <ServiceCard 
              image={serviceDrywall}
              title="Drywall & Taping"
              description="Smooth, perfect walls ready for paint. Expert boarding, taping, mudding, and sanding with an eye for absolute perfection."
              link="/services/drywall-taping"
            />
            <ServiceCard 
              image={realFlooring}
              title="Flooring & Carpet"
              description="Flawless installation of laminate, luxury vinyl plank (LVP), tile, and carpet. Precision cuts and seamless transitions."
              link="/services/flooring-carpet"
            />
            <ServiceCard 
              image={serviceCarpentry}
              title="Finishing Carpentry"
              description="Crown molding, wainscoting, baseboards, and custom trim work. The meticulous details that elevate a home from standard to luxury."
              link="/services/finishing-carpentry"
            />
            <ServiceCard 
              image={realPainting}
              title="Painting & Coatings"
              description="Crisp lines, even coverage, and premium paints. We breathe new life into cabinets, walls, and exteriors with professional application."
              link="/services/painting-coatings"
            />
          </div>
        </div>
      </section>

      {/* BEFORE & AFTER PROJECT GALLERY */}
      <section className="py-24 bg-white" id="projects">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative overflow-hidden rounded-sm shadow-lg border border-border">
              <img
                src={beforeAfterKitchen}
                alt="Before and after kitchen renovation in Edmonton and Sherwood Park"
                className="w-full h-auto"
                loading="lazy"
              />
            </div>
            <div className="space-y-6">
              <p className="text-primary font-display tracking-widest uppercase font-medium">Project Gallery</p>
              <h2 className="text-4xl md:text-5xl font-display font-semibold text-foreground">
                See the Difference Careful Planning Makes
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Before-and-after transformations show how the right layout, materials, and installation plan can change the way a home feels. Browse Bakir Contracting’s project gallery for kitchen, bathroom, flooring, basement, and finishing work completed for Edmonton-area homeowners.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg">
                  <Link href="/gallery">View Project Gallery</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href={`${import.meta.env.BASE_URL}contact`}>Request a Consultation</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR PROCESS SECTION */}
      <section className="py-24 bg-background" id="process">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h4 className="text-primary font-display tracking-widest uppercase font-medium">Our Process</h4>
            <h2 className="text-4xl md:text-5xl font-display font-semibold text-foreground">
              TRANSPARENT AND EASY-TO-FOLLOW
            </h2>
            <p className="text-muted-foreground text-lg">
              We strive to make this process as simple as possible for the customer, and understand the importance of guiding and ensuring participation of our clients from start to finish. We value <strong>transparancy</strong> and maintaining an open <strong>communication</strong>. Our step by step ensures customers are always informed each step of the way, and that necessary details are gathered to ensure a <strong>smooth</strong> process.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <ProcessStep 
              number="01"
              title="THE ESTIMATE"
              subtitle="Clear, Detailed, and Comprehensive"
              icon={<MessageCircle className="h-8 w-8" />}
              description="The first step in our process is the initial walk-through. We take the time to understand exactly what needs to be done, addressing any special considerations you may have. During this step, we'll also discuss your colour and design ideas, the prep work required on your end, and the overall timeline for your project."
              details="We'll measure your space, evaluate the current condition of the surfaces, and provide you with multiple quote options to help you choose the best fit for your needs. Depending on the scope of the work, the estimate may be provided on the spot or sent to you via email shortly after the walk-through."
            />
            
            <ProcessStep 
              number="02"
              title="THE CONFIRMATION"
              subtitle="Finalizing Details for a Smooth Start"
              icon={<CheckCircle2 className="h-8 w-8" />}
              description="Once you approve the quote, we'll schedule a follow-up call to review all the details and ensure everything is set for the job. During this call, we'll finalize the colours, materials, and timelines, and discuss the work hours that fit your schedule."
              details="Our goal is to have a clear, agreed-upon plan before any work begins, ensuring there are no surprises along the way."
            />
            
            <ProcessStep 
              number="03"
              title="THE JOB"
              subtitle="Seamless Execution with Ongoing Communication"
              icon={<Clock className="h-8 w-8" />}
              description="Once the project kicks off, we maintain open communication throughout. A project manager will be your primary point of contact, keeping you updated on the progress, answering questions, and addressing any concerns."
              details="We make sure that all contractors and employees have access to your shared contact info, so they can communicate directly with you regarding their daily arrivals, work schedules, and any updates throughout the day. We encourage you to voice any concerns or questions at any point during the project. The more communication we have, the smoother the process will be."
            />
            
            <ProcessStep 
              number="04"
              title="FINAL TOUCHES"
              subtitle="Quality Control and Clean-Up"
              icon={<Sparkles className="h-8 w-8" />}
              description="At the end of every job, we allocate time for final touch-ups and clean-up to ensure everything is in perfect condition. Our team will walk through your project with you, marking any deficiencies with green tape and addressing any concerns before completing the final touches."
              details="We take pride in delivering top-notch results, so we make sure everything meets your expectations."
            />
          </div>

          <div className="bg-white p-8 md:p-12 rounded-sm shadow-md max-w-4xl mx-auto mt-16">
            <h3 className="text-2xl font-display font-semibold text-foreground mb-6 text-center">
              Why Choose Us?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { label: "Transparency", desc: "We keep you informed every step of the way, ensuring you know what to expect." },
                { label: "Clear Communication", desc: "We value your input and encourage open dialogue throughout the process." },
                { label: "Expert Craftsmanship", desc: "Our experienced team delivers high-quality results that last." },
                { label: "Timely Completion", desc: "We work efficiently to meet deadlines and minimize disruption to your daily life." },
                { label: "Customer Satisfaction", desc: "Your happiness is our priority. We ensure you're comfortable and satisfied with the final outcome." }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-foreground">{item.label}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* OUR STORY SECTION */}
      <section className="py-24 bg-white" id="story">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h4 className="text-primary font-display tracking-widest uppercase font-medium">Our Story</h4>
            <h2 className="text-4xl md:text-5xl font-display font-semibold text-foreground">
              IT ALL STARTED IN 2014
            </h2>
          </div>

          <div className="max-w-4xl mx-auto prose prose-lg">
            <p className="text-muted-foreground leading-relaxed">
              When fresh high school graduate Tariq Bakir took on a summer job as a painter for a College Pro Franchise in Sherwood Park. After a few months he was promoted as job site manager, and then eventually got offered the role of taking over the franchise at the young age of 18.
            </p>
            
            <p className="text-muted-foreground leading-relaxed mt-6">
              After 4 hour long interviews and several tests, Tariq was accepted and became the official franchise owner in 2015. Knowing how to paint was only a fraction of what is required, and he underwent several months of coaching, conferences, and training to gain the skills required to run a business. It started with long days of going to school, working a part time job, and then going out door to door handing out fliers. All the money from the part time job went into paying for equipment and marketing, and he vigorously worked to be able to set up the business with a solid team, work booked, and a plan for the summer.
            </p>
            
            <p className="text-muted-foreground leading-relaxed mt-6">
              Fast forward to 2019, and Tariq and his team had produced nearly $1.5 million in work with an average customer recommendation rating of 93%. He became absolutely immersed in the industry and made some amazing connections as well as bringing on a stellar group of skilled workers and students to be a part of his team.
            </p>

            <div className="bg-primary/5 p-8 rounded-sm my-8 border-l-4 border-primary">
              <p className="text-foreground font-medium mb-4">
                Throughout his College Pro years, Tariq received numerous awards including:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <Award className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span>President's Award for revenue and quality (5x)</span>
                </li>
                <li className="flex items-start gap-2">
                  <Award className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span>Diamond Award for being in the top 10% franchise wide</span>
                </li>
                <li className="flex items-start gap-2">
                  <Award className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span>Personal Development Award</span>
                </li>
                <li className="flex items-start gap-2">
                  <Award className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span>"Grinder" of the Year Award</span>
                </li>
                <li className="flex items-start gap-2">
                  <Award className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span>Enactus Provincial Student Entrepreneur Champion Award</span>
                </li>
              </ul>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              In his 3rd year, Tariq began learning about and meeting other contractors in different trades such as drywalling, flooring, and finishing carpentry. Through these networks he would team up with other speciality trades to collaborate on projects together. One of his clients was looking to paint, as well as change trim and flooring in their home, but were quite overwhelmed and nervous about the process of lining up the trades and making a schedule. Tariq offered to take on the role as a GC, and took care of lining up trades, arranging the schedule in them most efficient and least invasive way, and providing the service with top notch quality and a reasonable price. It was after this job that Tariq realized the mutually beneficial process of having a General Contractor take care of projects, and decided he would begin expanding his services. Through this, Tariq can control the schedule so there are no delays and miscommunications among the various trades, and take a huge load off of the client.
            </p>

            <p className="text-muted-foreground leading-relaxed mt-6">
              Since 2015 and the inception of Bakir Contracting, Tariq has successfully serviced hundreds of client's renovations and has continually grown his level of expertise, quality, and team. The learning never stops, and Tariq strives to continue his path of excellence and mastery of the trade. We would love you to be part of our journey, and help achieve the home of your dreams without dedicated team and earnest strive for greatness. We care about each project, and appreciate each client as part of our story.
            </p>

            <div className="bg-foreground text-white p-8 rounded-sm mt-12 text-center">
              <p className="text-lg leading-relaxed">
                <strong className="text-primary">Bakir Contracting</strong> is Tariq's next venture, with the vision to provide quality service and workmanship, emphasizing relationship building and communication. Since 2017, we have been dedicated to delivering exceptional results, and we would be honored to collaborate on your next project!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS SECTION */}
      <section className="py-24 bg-background" id="reviews">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h4 className="text-primary font-display tracking-widest uppercase font-medium">Client Testimonials</h4>
            <h2 className="text-4xl md:text-5xl font-display font-semibold text-foreground">
              TRUSTED BY HOMEOWNERS
            </h2>
            <p className="text-muted-foreground text-lg">
              Don't just take our word for it. Read what our clients have to say about their renovation experience with Bakir Contracting.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ReviewCard 
              name="Lindsay Eckert"
              text="After getting a few quotes to re-paint our kitchen cabinets, I was so discouraged. BUT then Tariq gave us an incredible quote to refresh the entire kitchen for the cost the other company gave us to do only the cabinets. And it looks INCREDIBLE! Tariq and his contractors painted all our cabinets, replaced our countertop, and installed a backsplash. I really appreciated the attention to detail... Our kitchen is completely transformed. Would absolutely hire his services again!"
            />
            <ReviewCard 
              name="Debbie Ryder"
              text="This is my first renovation experience so I was a little nervous but I really needed new floors. Tariq made the entire process seamless and really easy. The craftsmanship is excellent and they left the site cleaner than they found it."
            />
            <ReviewCard 
              name="John M."
              text="Incredible attention to detail on our custom shower rebuild. Tariq's team is professional, clean, and delivered beyond our expectations. The tile work is flawless and the glass installation was perfectly executed."
            />
            <ReviewCard 
              name="Sarah W."
              text="Bakir Contracting transformed our outdated main floor with beautiful hardwood and fresh paint. Highly recommend for any premium renovation. They showed up on time every day and finished the project right on schedule."
            />
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 bg-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 pattern-grid" />
        <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl space-y-8">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-semibold text-white">
            READY TO TRANSFORM YOUR SPACE?
          </h2>
          <p className="text-xl text-gray-300 font-light leading-relaxed">
            Contact Tariq today for a free, no-obligation quote. Let's discuss your vision and bring it to life with unparalleled craftsmanship.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <Button size="lg" asChild className="w-full sm:w-auto h-16 px-10 text-lg">
              <a href={`${import.meta.env.BASE_URL}contact`}>Request A Quote</a>
            </Button>
            <Button size="lg" variant="outline" asChild className="w-full sm:w-auto h-16 px-10 text-lg border-white/20 text-white hover:bg-white/10">
              <a href="tel:7806555709">Call (780) 655-5709</a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

function ServiceCard({ image, title, description, link }: { image: string, title: string, description: string, link: string }) {
  return (
    <div className="group relative overflow-hidden rounded-sm bg-white border border-border shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full">
      <div className="aspect-[4/3] overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-xl font-display font-semibold text-foreground mb-3">{title}</h3>
        <p className="text-muted-foreground leading-relaxed text-sm">{description}</p>
        <div className="mt-auto pt-6">
          <Link href={link} className="text-primary font-display uppercase tracking-widest text-sm font-medium hover:text-foreground transition-colors inline-flex items-center gap-2">
            Learn More <span className="text-lg leading-none transition-transform group-hover:translate-x-1">&rarr;</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

function RenovationSpecialtyCard({
  title,
  description,
  link,
}: {
  title: string;
  description: string;
  link: string;
}) {
  return (
    <article className="border border-border bg-background p-6 rounded-sm shadow-sm hover:shadow-md transition-shadow flex flex-col">
      <h3 className="text-2xl font-display font-semibold text-foreground mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed text-sm flex-1">{description}</p>
      <Link
        href={link}
        className="mt-6 text-primary font-display uppercase tracking-widest text-sm font-medium hover:text-foreground transition-colors inline-flex items-center gap-2"
      >
        Explore Service <span aria-hidden="true">&rarr;</span>
      </Link>
    </article>
  );
}

function ProcessStep({ number, title, subtitle, icon, description, details }: { 
  number: string, 
  title: string, 
  subtitle: string, 
  icon: React.ReactNode,
  description: string,
  details: string
}) {
  return (
    <div className="bg-white p-8 rounded-sm shadow-sm border border-border hover:shadow-md transition-shadow">
      <div className="flex items-start gap-4 mb-4">
        <div className="flex items-center justify-center h-16 w-16 rounded-sm bg-primary/10 text-primary shrink-0">
          {icon}
        </div>
        <div className="flex-1">
          <div className="text-sm font-display tracking-widest text-primary font-medium mb-1">{number}.</div>
          <h3 className="text-xl font-display font-semibold text-foreground mb-1">{title}</h3>
          <p className="text-sm text-muted-foreground font-medium">{subtitle}</p>
        </div>
      </div>
      <p className="text-muted-foreground text-sm leading-relaxed mb-3">
        {description}
      </p>
      <p className="text-muted-foreground text-sm leading-relaxed">
        {details}
      </p>
    </div>
  );
}

function ReviewCard({ name, text }: { name: string, text: string }) {
  return (
    <div className="bg-background border border-border p-6 rounded-sm shadow-sm flex flex-col h-full hover:shadow-md transition-shadow">
      <div className="flex items-center gap-3 mb-4">
        <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-display font-bold text-lg">
          {name.charAt(0)}
        </div>
        <div>
          <h4 className="font-semibold text-foreground text-sm">{name}</h4>
          <div className="flex text-yellow-500">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-3 w-3 fill-current" />
            ))}
          </div>
        </div>
      </div>
      <div className="relative flex-1">
        <Quote className="absolute -top-2 -left-2 h-8 w-8 text-primary/10 -rotate-12" />
        <p className="text-sm text-muted-foreground leading-relaxed relative z-10 line-clamp-6 hover:line-clamp-none transition-all">
          "{text}"
        </p>
      </div>
      <div className="mt-4 pt-4 border-t border-border flex items-center gap-2 text-xs font-medium text-gray-500">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
        </svg>
        Google Review
      </div>
    </div>
  );
}
