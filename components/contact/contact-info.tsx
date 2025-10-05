import { Card } from "@/components/ui/card"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export function ContactInfo() {
  return (
    <div className="space-y-6">
      <Card className="glass-card p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
            <MapPin className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold mb-1">Office Address</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              HIGH COURT, HUSSAIN LAW, Lahore High Court
              <br />
              Lahore, Punjab, Pakistan
            </p>
          </div>
        </div>
      </Card>

      <Card className="glass-card p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
            <Phone className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold mb-1">Phone Numbers</h3>
            <p className="text-muted-foreground text-sm">
              +92 302 1698197
              <br />
              +92 300 8188416
            </p>
          </div>
        </div>
      </Card>

      <Card className="glass-card p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
            <Mail className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold mb-1">Email</h3>
            <p className="text-muted-foreground text-sm">
              Malikzaid965@gmail.com
              <br />
              Malikzaid9652gmail.com
            </p>
          </div>
        </div>
      </Card>

      <Card className="glass-card p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
            <Clock className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold mb-1">Office Hours</h3>
            <p className="text-muted-foreground text-sm">
              Monday - Friday: 9:00 AM - 6:00 PM
              <br />
              Saturday: 10:00 AM - 2:00 PM
              <br />
              Sunday: Closed
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}
