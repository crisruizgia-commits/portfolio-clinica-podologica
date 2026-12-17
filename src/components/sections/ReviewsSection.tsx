import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { reviews } from "@/data/clinic";

const ReviewsSection = () => (
  <section id="opiniones" className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="flex items-center justify-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
          ))}
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Lo que opinan nuestros pacientes
        </h2>
        <p className="text-slate-600 mt-2 text-sm">
          La satisfacción y recuperación de nuestros pacientes es nuestro mayor
          compromiso en Antequera.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {reviews.map((review, i) => (
          <Card
            key={i}
            className="bg-slate-50 border-slate-200/80 rounded-2xl p-6 flex flex-col justify-between"
          >
            <CardContent className="p-0 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex gap-1">
                  {[...Array(review.rating)].map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <span className="text-[11px] text-slate-400 font-medium">
                  {review.date}
                </span>
              </div>
              <p className="text-slate-700 text-sm leading-relaxed italic">
                "{review.comment}"
              </p>
            </CardContent>
            <div className="pt-4 mt-4 border-t border-slate-200/60 flex items-center justify-between">
              <span className="font-bold text-slate-900 text-sm">
                {review.author}
              </span>
              <Badge
                variant="outline"
                className="text-[10px] text-emerald-700 border-emerald-300 bg-emerald-50"
              >
                Paciente Verificado
              </Badge>
            </div>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

export default ReviewsSection;
