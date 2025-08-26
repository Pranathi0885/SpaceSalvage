import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useSpaceGame } from "@/lib/stores/useSpaceGame";
import { Rocket, Globe, Zap, ArrowRight } from "lucide-react";
import { useState } from "react";

const storySlides = [
  {
    title: "The Year 2157",
    content: "Humanity has expanded across the solar system, but decades of space exploration have left orbital debris scattered around every planet.",
    icon: <Globe className="h-8 w-8 text-blue-400" />
  },
  {
    title: "The Crisis",
    content: "Space lanes are clogged with nuts, bolts, satellite fragments, and fuel cells. Navigation has become dangerous for all spacecraft.",
    icon: <Zap className="h-8 w-8 text-red-400" />
  },
  {
    title: "Your Mission",
    content: "As an elite orbital salvage specialist, you must clean up the debris fields and convert waste into valuable manufactured goods.",
    icon: <Rocket className="h-8 w-8 text-green-400" />
  },
  {
    title: "The Journey Begins",
    content: "Starting from Earth orbit, you'll travel to all seven planets. Each world offers unique challenges and more valuable materials.",
    icon: <Globe className="h-8 w-8 text-purple-400" />
  }
];

export default function StoryIntro() {
  const { setGamePhase } = useSpaceGame();
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    if (currentSlide < storySlides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      setGamePhase('start');
    }
  };

  const skipStory = () => {
    setGamePhase('start');
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-black via-blue-900 to-purple-900">
      {/* Animated stars */}
      <div className="absolute inset-0">
        {Array.from({ length: 150 }).map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full opacity-60"
            style={{
              left: `${(i * 137.508) % 100}%`,
              top: `${(i * 41.237) % 100}%`,
              width: `${((i * 7.489) % 3) + 1}px`,
              height: `${((i * 7.489) % 3) + 1}px`,
              animation: `twinkle ${2 + (i % 3)}s infinite`,
              animationDelay: `${(i * 0.1) % 3}s`,
            }}
          />
        ))}
      </div>

      <Card className="relative z-10 w-full max-w-2xl mx-4 bg-black/80 border-blue-500/50 text-white">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            {storySlides[currentSlide].icon}
          </div>
          <CardTitle className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            {storySlides[currentSlide].title}
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-6">
          <p className="text-lg text-gray-300 text-center leading-relaxed">
            {storySlides[currentSlide].content}
          </p>

          {/* Progress indicators */}
          <div className="flex justify-center gap-2">
            {storySlides.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentSlide ? 'bg-blue-400' : 'bg-gray-600'
                }`}
              />
            ))}
          </div>

          <div className="flex justify-between gap-4">
            <Button
              variant="outline"
              onClick={skipStory}
              className="border-gray-500/50 text-gray-400 hover:bg-gray-500/20"
            >
              Skip Story
            </Button>
            <Button
              onClick={nextSlide}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold"
            >
              {currentSlide < storySlides.length - 1 ? (
                <>
                  Next <ArrowRight className="h-4 w-4 ml-2" />
                </>
              ) : (
                'Begin Mission'
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

    </div>
  );
}