import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { Recycle, Leaf, Users, Plus, Search } from "lucide-react"

const HeroSection = () => {
  return (
    <div className="bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-950 dark:to-blue-950 py-12 mb-8">
      <div className="wrapper">
        <div className="text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold text-green-800 dark:text-green-200">
            EcoFinds Marketplace
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
            Buy and sell pre-owned goods to reduce waste and find unique treasures. 
            Join our sustainable community today!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild size="lg" className="bg-green-600 hover:bg-green-700">
              <Link href="/search">
                <Search className="w-5 h-5 mr-2" />
                Shop Second-Hand
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/user/add-product">
                <Plus className="w-5 h-5 mr-2" />
                Sell Your Items
              </Link>
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <Card>
            <CardContent className="p-6 text-center">
              <Recycle className="w-12 h-12 mx-auto mb-4 text-green-600" />
              <h3 className="text-lg font-semibold mb-2">Reduce Waste</h3>
              <p className="text-sm text-muted-foreground">
                Give items a second life and help reduce environmental impact
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6 text-center">
              <Users className="w-12 h-12 mx-auto mb-4 text-blue-600" />
              <h3 className="text-lg font-semibold mb-2">Community Driven</h3>
              <p className="text-sm text-muted-foreground">
                Connect with local sellers and buyers in your community
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6 text-center">
              <Leaf className="w-12 h-12 mx-auto mb-4 text-emerald-600" />
              <h3 className="text-lg font-semibold mb-2">Sustainable Living</h3>
              <p className="text-sm text-muted-foreground">
                Make eco-friendly choices while saving money
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default HeroSection
