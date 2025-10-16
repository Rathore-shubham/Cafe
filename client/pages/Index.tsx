import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  MapPin,
  Phone,
  Clock,
  Instagram,
  Facebook,
  Star,
  Coffee,
  Wifi,
  Heart,
} from "lucide-react";
import { useState } from "react";

export default function Index() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Handle form submission here
    setFormData({ name: "", mobile: "", message: "" });
  };

  const featuredDrinks = [
    {
      name: "Signature Espresso",
      description: "Rich and bold, our house blend",
      image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg",
      price: "$3.50",
    },
    {
      name: "Creamy Cappuccino",
      description: "Perfect milk foam art",
      image: "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg",
      price: "$4.25",
    },
    {
      name: "Cold Brew",
      description: "Smooth and refreshing",
      image:
        "https://images.pexels.com/photos/1695052/pexels-photo-1695052.jpeg",
      price: "$4.75",
    },
    {
      name: "Caramel Latte",
      description: "Sweet and comforting",
      image: "https://images.pexels.com/photos/851555/pexels-photo-851555.jpeg",
      price: "$5.00",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      review:
        "The best coffee in town! The atmosphere is so cozy and welcoming. I come here every morning.",
      rating: 5,
    },
    {
      name: "Mike Chen",
      review:
        "Amazing cappuccino and friendly staff. The perfect place to work or catch up with friends.",
      rating: 5,
    },
    {
      name: "Emma Davis",
      review:
        "Love their cold brew! The café has such a warm, inviting vibe. Highly recommend!",
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section
        className="relative h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('https://images.pexels.com/photos/32737422/pexels-photo-32737422.jpeg')",
        }}
      >
        <div className="text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 animate-fade-in">
            Brewed Fresh. Served Warm.
          </h1>
          <p className="text-xl md:text-2xl mb-8 font-light opacity-90">
            Where every cup tells a story and every sip feels like home
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-coffee-600 hover:bg-coffee-700 text-white px-8 py-3 text-lg"
            >
              Visit Us Today
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-black hover:bg-white hover:text-coffee-800 px-8 py-3 text-lg"
            >
              View Our Menu
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 bg-coffee-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-coffee-900 mb-6">
                Our Story
              </h2>
              <p className="text-lg text-coffee-700 mb-6 leading-relaxed">
                Founded in 2018, Brew Haven started as a small neighborhood café
                with a big dream: to create the perfect gathering place where
                exceptional coffee meets genuine community.
              </p>
              <p className="text-lg text-coffee-700 mb-8 leading-relaxed">
                We source our beans directly from sustainable farms, roast them
                in-house daily, and craft each cup with passion and precision.
                Our cozy space features local art, comfortable seating, and the
                warmth that only comes from a place built with love.
              </p>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Coffee className="h-6 w-6 text-coffee-600" />
                  <span className="text-coffee-800 font-medium">
                    Fresh Roasted Daily
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Wifi className="h-6 w-6 text-coffee-600" />
                  <span className="text-coffee-800 font-medium">Free WiFi</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg"
                alt="Café interior"
                className="rounded-lg shadow-2xl w-full h-96 object-cover"
              />
              <div className="absolute -bottom-6 -left-6 bg-coffee-800 text-white p-6 rounded-lg shadow-xl">
                <p className="text-2xl font-bold">5+</p>
                <p className="text-sm">Years Serving Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Drinks Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-coffee-900 mb-4">
              Featured Drinks
            </h2>
            <p className="text-lg text-coffee-600 max-w-2xl mx-auto">
              Discover our carefully crafted signature beverages, made with
              premium ingredients and expert techniques
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredDrinks.map((drink, index) => (
              <Card
                key={index}
                className="overflow-hidden hover:shadow-xl transition-shadow duration-300 border-coffee-200"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={drink.image}
                    alt={drink.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-coffee-800 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {drink.price}
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-coffee-900 font-serif">
                    {drink.name}
                  </CardTitle>
                  <CardDescription className="text-coffee-600">
                    {drink.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-coffee-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-coffee-900 mb-4">
              What Our Customers Say
            </h2>
            <p className="text-lg text-coffee-600">
              Don't just take our word for it - hear from our coffee-loving
              community
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="bg-white border-coffee-200 hover:shadow-lg transition-shadow duration-300"
              >
                <CardHeader>
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <CardDescription className="text-coffee-700 text-base leading-relaxed">
                    "{testimonial.review}"
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="font-semibold text-coffee-900">
                    — {testimonial.name}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="text-4xl font-serif font-bold text-coffee-900 mb-6">
                Get In Touch
              </h2>
              <p className="text-lg text-coffee-600 mb-8">
                Have a question or want to book a private event? We'd love to
                hear from you!
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="text-coffee-800 font-medium">
                    Name
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="mt-2 border-coffee-300 focus:border-coffee-600"
                    required
                  />
                </div>
                <div>
                  <Label
                    htmlFor="mobile"
                    className="text-coffee-800 font-medium"
                  >
                    Mobile
                  </Label>
                  <Input
                    id="mobile"
                    type="tel"
                    value={formData.mobile}
                    onChange={(e) =>
                      setFormData({ ...formData, mobile: e.target.value })
                    }
                    className="mt-2 border-coffee-300 focus:border-coffee-600"
                    required
                  />
                </div>
                <div>
                  <Label
                    htmlFor="message"
                    className="text-coffee-800 font-medium"
                  >
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="mt-2 border-coffee-300 focus:border-coffee-600 min-h-32"
                    required
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="bg-coffee-600 hover:bg-coffee-700 w-full"
                >
                  Send Message
                </Button>
              </form>
            </div>

            {/* Location & Contact Info */}
            <div>
              <h3 className="text-2xl font-serif font-bold text-coffee-900 mb-6">
                Visit Our Café
              </h3>

              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4">
                  <MapPin className="h-6 w-6 text-coffee-600 mt-1" />
                  <div>
                    <p className="font-semibold text-coffee-900">Address</p>
                    <p className="text-coffee-700">
                      123 Coffee Street
                      <br />
                      Downtown District, City 12345
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="h-6 w-6 text-coffee-600 mt-1" />
                  <div>
                    <p className="font-semibold text-coffee-900">Phone</p>
                    <p className="text-coffee-700">(555) 123-BREW</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="h-6 w-6 text-coffee-600 mt-1" />
                  <div>
                    <p className="font-semibold text-coffee-900">Hours</p>
                    <p className="text-coffee-700">
                      Mon-Fri: 6:00 AM - 8:00 PM
                      <br />
                      Sat-Sun: 7:00 AM - 9:00 PM
                    </p>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="w-full h-64 bg-coffee-200 rounded-lg flex items-center justify-center">
                <div className="text-center text-coffee-600">
                  <MapPin className="h-12 w-12 mx-auto mb-2" />
                  <p>Interactive Map Coming Soon</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-coffee-900 text-white py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            {/* Logo & Description */}
            <div>
              <h3 className="text-2xl font-serif font-bold mb-4 flex items-center gap-2">
                <Coffee className="h-8 w-8" />
                Brew Haven
              </h3>
              <p className="text-coffee-200 mb-6 leading-relaxed">
                Your neighborhood coffee shop where every cup is crafted with
                passion and every visit feels like coming home.
              </p>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="bg-coffee-800 p-3 rounded-full hover:bg-coffee-700 transition-colors"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="bg-coffee-800 p-3 rounded-full hover:bg-coffee-700 transition-colors"
                >
                  <Facebook className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Opening Hours */}
            <div>
              <h4 className="text-xl font-serif font-semibold mb-4">
                Opening Hours
              </h4>
              <div className="space-y-2 text-coffee-200">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span>6:00 AM - 8:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span>7:00 AM - 9:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span>7:00 AM - 9:00 PM</span>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-xl font-serif font-semibold mb-4">Contact</h4>
              <div className="space-y-3 text-coffee-200">
                <p>
                  123 Coffee Street
                  <br />
                  Downtown District, City 12345
                </p>
                <p>(555) 123-BREW</p>
                <p>hello@brewhaven.com</p>
              </div>
            </div>
          </div>

          <div className="border-t border-coffee-700 mt-12 pt-8 text-center text-coffee-300">
            <p>
              &copy; 2024 Brew Haven. Made with{" "}
              <Heart className="h-4 w-4 inline mx-1 text-red-400" /> for coffee
              lovers.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
