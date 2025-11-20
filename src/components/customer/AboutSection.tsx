import { Card, CardContent } from '../ui/card';
import { Leaf, Heart, Shield, Sparkles, MapPin, Users } from 'lucide-react';

export function AboutSection() {
  return (
    <div className="w-full bg-gradient-to-b from-purple-50 to-white dark:from-purple-950/20 dark:to-background py-16">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-purple-100 dark:bg-purple-900/30 px-4 py-2 rounded-full mb-4">
            <Leaf className="w-4 h-4 text-purple-600" />
            <span className="text-sm text-purple-700 dark:text-purple-300">Grown with Love & Care</span>
          </div>
          <h2 className="text-4xl md:text-5xl mb-4 text-purple-900 dark:text-purple-100">
            About HME's Berrysland
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Nestled in the midst of the Nilgiris hills at over 6,600 feet above sea level
          </p>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Left Column - Farm Story */}
          <Card className="border-purple-200 dark:border-purple-800 shadow-lg">
            <CardContent className="p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 bg-purple-100 dark:bg-purple-900/50 rounded-lg">
                  <MapPin className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-2xl mb-2 text-purple-900 dark:text-purple-100">HME's Berrysland Farm</h3>
                  <p className="text-sm text-purple-600 dark:text-purple-400">Located near Ooty, Nilgiris</p>
                </div>
              </div>
              
              <div className="space-y-4 text-muted-foreground">
                <p>
                  We reap the benefits of the best conditions to grow fruits and vegetables due to an ideal climate and fresh spring water. Together with sustainable measures, we grow produce that is clean and healthy using environmentally sound methods.
                </p>
                
                <p>
                  Our farms are home to the cultivation of strawberries, blueberries, and other premium berries. Our berries are grown in greenhouses using hydroponics and state-of-the-art Israeli technology.
                </p>

                <p>
                  We also offer small, local farmers a higher profit and assured buy-back of crop while providing them with our hybrid seeds and a calendar of operations. Through this partnership, they are protected against the fluctuations of market price and reap the benefits of improved standards of living.
                </p>
              </div>

              {/* Founder Info */}
              <div className="mt-8 pt-6 border-t border-purple-200 dark:border-purple-800">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/50 dark:to-pink-900/50 rounded-full">
                    <Users className="w-8 h-8 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Managed by</p>
                    <p className="text-lg text-purple-900 dark:text-purple-100">Mohammed Yasin</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Right Column - Our Specialties */}
          <div className="space-y-6">
            <Card className="border-pink-200 dark:border-pink-800 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-pink-100 dark:bg-pink-900/50 rounded-lg">
                    <Sparkles className="w-6 h-6 text-pink-600" />
                  </div>
                  <h3 className="text-xl text-purple-900 dark:text-purple-100">Our Premium Berries</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="text-muted-foreground"><strong className="text-purple-700 dark:text-purple-300">Strawberries</strong> - Fresh, juicy, and packed with flavor</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="text-muted-foreground"><strong className="text-purple-700 dark:text-purple-300">Blueberries</strong> - Rich in antioxidants and nutrients</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="text-muted-foreground"><strong className="text-purple-700 dark:text-purple-300">Berry Products</strong> - Jams, smoothie mixes, and more</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Image Placeholder */}
            <div className="relative h-64 rounded-xl overflow-hidden shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=800&h=400&fit=crop" 
                alt="Fresh Strawberries" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 to-transparent flex items-end">
                <div className="p-6 text-white">
                  <p className="text-lg">Fresh from our farms to your home 🍓</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
          <Card className="border-purple-200 dark:border-purple-800 hover:shadow-xl transition-shadow">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-6 h-6 text-purple-600" />
              </div>
              <h4 className="mb-2 text-purple-900 dark:text-purple-100">Grown with Care</h4>
              <p className="text-sm text-muted-foreground">
                We preserve biodiversity through sustainable farming measures and responsible cultivation
              </p>
            </CardContent>
          </Card>

          <Card className="border-purple-200 dark:border-purple-800 hover:shadow-xl transition-shadow">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-pink-100 dark:bg-pink-900/50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-6 h-6 text-pink-600" />
              </div>
              <h4 className="mb-2 text-purple-900 dark:text-purple-100">Nutritious</h4>
              <p className="text-sm text-muted-foreground">
                Our produce retains natural nutrition due to optimum growth conditions
              </p>
            </CardContent>
          </Card>

          <Card className="border-purple-200 dark:border-purple-800 hover:shadow-xl transition-shadow">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-6 h-6 text-green-600" />
              </div>
              <h4 className="mb-2 text-purple-900 dark:text-purple-100">Natural</h4>
              <p className="text-sm text-muted-foreground">
                Healthy, crunchy and more flavorsome vegetables grown naturally
              </p>
            </CardContent>
          </Card>

          <Card className="border-purple-200 dark:border-purple-800 hover:shadow-xl transition-shadow">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-6 h-6 text-blue-600" />
              </div>
              <h4 className="mb-2 text-purple-900 dark:text-purple-100">Clean</h4>
              <p className="text-sm text-muted-foreground">
                Free from artificial preservatives, coloring, drug residues and genetic engineering
              </p>
            </CardContent>
          </Card>

          <Card className="border-purple-200 dark:border-purple-800 hover:shadow-xl transition-shadow">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-6 h-6 text-purple-600" />
              </div>
              <h4 className="mb-2 text-purple-900 dark:text-purple-100">Fresh</h4>
              <p className="text-sm text-muted-foreground">
                Delivered everyday through meticulous harvesting and advanced logistics
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Healthy Living Section */}
        <div className="mt-12 text-center">
          <Card className="border-purple-200 dark:border-purple-800 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
            <CardContent className="p-8">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Heart className="w-8 h-8 text-purple-600" />
                <h3 className="text-2xl text-purple-900 dark:text-purple-100">Healthy Living</h3>
              </div>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                We adopt biocontrol measures wherever possible, ensuring our produce is not only delicious but also promotes a healthy lifestyle for you and your family.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
