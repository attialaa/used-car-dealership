"use client"

import { useState } from "react"
import {
  Search,
  Filter,
  Car,
  Calendar,
  Gauge,
  Fuel,
  Users,
  Settings,
  DollarSign,
  ArrowRightLeft,
  ShoppingCart,
  Handshake,
  CalendarDays,
} from "lucide-react"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"

const cars = [
  {
    id: 1,
    make: "Toyota",
    model: "Camry",
    year: 2020,
    price: 24999,
    kilometers: 45000,
    fuelType: "Gasoline",
    transmission: "Automatic",
    seats: 5,
    color: "Silver",
    condition: "Excellent",
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=300&fit=crop&auto=format",
  },
  {
    id: 2,
    make: "Honda",
    model: "Civic",
    year: 2019,
    price: 19999,
    kilometers: 62000,
    fuelType: "Gasoline",
    transmission: "Manual",
    seats: 5,
    color: "Blue",
    condition: "Good",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/RD0SLa5hb02t74q4MVQT0HF3XyS8pyNt.JPG-U2tUXDyYdDCF2qUWO5uwPVAjwfta0E.jpeg",
  },
  {
    id: 3,
    make: "BMW",
    model: "X5",
    year: 2021,
    price: 45999,
    kilometers: 28000,
    fuelType: "Gasoline",
    transmission: "Automatic",
    seats: 7,
    color: "Black",
    condition: "Excellent",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop&auto=format",
  },
  {
    id: 4,
    make: "Mercedes-Benz",
    model: "C-Class",
    year: 2018,
    price: 32999,
    kilometers: 55000,
    fuelType: "Gasoline",
    transmission: "Automatic",
    seats: 5,
    color: "White",
    condition: "Good",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Used-2018-Mercedes-Benz-C-Class-C-300-PREMIUM-NAV-PANO-ROOF-AMG-LINE-MULTIMEDIA-1614269872.jpg-Qw74rVqJpz2IiCRYRrNbUw6KtqRM7z.jpeg",
  },
  {
    id: 5,
    make: "Ford",
    model: "F-150",
    year: 2022,
    price: 38999,
    kilometers: 15000,
    fuelType: "Gasoline",
    transmission: "Automatic",
    seats: 5,
    color: "Red",
    condition: "Excellent",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/maxresdefault.jpg-qCPnSSgoIhoR45Xvt3jdUELryStta2.jpeg",
  },
  {
    id: 6,
    make: "Audi",
    model: "A4",
    year: 2019,
    price: 29999,
    kilometers: 48000,
    fuelType: "Gasoline",
    transmission: "Automatic",
    seats: 5,
    color: "Gray",
    condition: "Good",
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=300&fit=crop&auto=format",
  },
  {
    id: 7,
    make: "Tesla",
    model: "Model 3",
    year: 2021,
    price: 42999,
    kilometers: 32000,
    fuelType: "Electric",
    transmission: "Automatic",
    seats: 5,
    color: "White",
    condition: "Excellent",
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400&h=300&fit=crop&auto=format",
  },
  {
    id: 8,
    make: "Volkswagen",
    model: "Golf",
    year: 2020,
    price: 22999,
    kilometers: 38000,
    fuelType: "Gasoline",
    transmission: "Manual",
    seats: 5,
    color: "Blue",
    condition: "Good",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/images-7m8EQXmZwX45xC19l3JI7EBJ9ebttg.jpeg",
  },
  {
    id: 9,
    make: "Nissan",
    model: "Altima",
    year: 2019,
    price: 21999,
    kilometers: 52000,
    fuelType: "Gasoline",
    transmission: "Automatic",
    seats: 5,
    color: "Black",
    condition: "Good",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2019-Altima.png-ze8hFhruP3gHUHkEIegNrgnEabWpIa.avif",
  },
  {
    id: 10,
    make: "Chevrolet",
    model: "Malibu",
    year: 2020,
    price: 23999,
    kilometers: 41000,
    fuelType: "Gasoline",
    transmission: "Automatic",
    seats: 5,
    color: "Silver",
    condition: "Excellent",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2020CHC11000601.jpg-Wo9mhe69NlVI2dF2IIToOsH648FEbP.jpeg",
  },
  {
    id: 11,
    make: "Hyundai",
    model: "Elantra",
    year: 2021,
    price: 20999,
    kilometers: 35000,
    fuelType: "Gasoline",
    transmission: "Automatic",
    seats: 5,
    color: "Red",
    condition: "Excellent",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Red.jpg-3E0yvNPw2nRtN6qhuE1eVYWaAPosb0.jpeg",
  },
  {
    id: 12,
    make: "Mazda",
    model: "CX-5",
    year: 2020,
    price: 27999,
    kilometers: 39000,
    fuelType: "Gasoline",
    transmission: "Automatic",
    seats: 5,
    color: "Blue",
    condition: "Excellent",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/cc_2025MAS061960066_01_1280_42M.png-x5Fq8nL1mgEZTK4Cb58qOs8kMPxOOr.jpeg",
  },
  {
    id: 13,
    make: "Subaru",
    model: "Outback",
    year: 2019,
    price: 26999,
    kilometers: 47000,
    fuelType: "Gasoline",
    transmission: "Automatic",
    seats: 5,
    color: "Green",
    condition: "Good",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6441347.JPG-ELo67Ob90Y92NS7hO2t9lAr8QZ29Nv.jpeg",
  },
  {
    id: 14,
    make: "Lexus",
    model: "RX 350",
    year: 2018,
    price: 39999,
    kilometers: 58000,
    fuelType: "Gasoline",
    transmission: "Automatic",
    seats: 5,
    color: "White",
    condition: "Good",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7c703d1b-b9de-4ca7-b7c2-44e65c83b26f-2018-Lexus-RX-350L-02.JPG-hvbqs1Hj6bSzQ8il38EIQh3bo4U4ie.webp",
  },
  {
    id: 15,
    make: "Jeep",
    model: "Wrangler",
    year: 2021,
    price: 35999,
    kilometers: 25000,
    fuelType: "Gasoline",
    transmission: "Manual",
    seats: 4,
    color: "Orange",
    condition: "Excellent",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/images-nbGsBDSyoQsNvF7qO0EQ5PRnm2OPKm.jpeg",
  },
  {
    id: 16,
    make: "Kia",
    model: "Sorento",
    year: 2020,
    price: 28999,
    kilometers: 43000,
    fuelType: "Gasoline",
    transmission: "Automatic",
    seats: 7,
    color: "Gray",
    condition: "Good",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/maxresdefault.jpg-o7GRvlCgNF8DqmvnW93uPy0v694AAa.jpeg",
  },
  {
    id: 17,
    make: "Acura",
    model: "TLX",
    year: 2019,
    price: 31999,
    kilometers: 49000,
    fuelType: "Gasoline",
    transmission: "Automatic",
    seats: 5,
    color: "Black",
    condition: "Good",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/new2019tlx.jpg-EQ7kgYspw5VO5wgxBui7MVn8Kna9NA.webp",
  },
  {
    id: 18,
    make: "Infiniti",
    model: "Q50",
    year: 2018,
    price: 29999,
    kilometers: 54000,
    fuelType: "Gasoline",
    transmission: "Automatic",
    seats: 5,
    color: "Silver",
    condition: "Good",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2018-INFINITI-Q50-front_12214_032_1812x747_K23_cropped.png-gyXbhkDzqQHF8OfXccCLy8xyBZmVVS.avif",
  },
  {
    id: 19,
    make: "Cadillac",
    model: "XT5",
    year: 2020,
    price: 37999,
    kilometers: 36000,
    fuelType: "Gasoline",
    transmission: "Automatic",
    seats: 5,
    color: "White",
    condition: "Excellent",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2020-Cadillac-XT5-front_13933_032_2400x1800_G1W.png-e4L4S9ZJNDxdvAwBu0OK5tiQ1cN1wB.avif",
  },
  {
    id: 20,
    make: "Genesis",
    model: "G90",
    year: 2019,
    price: 44999,
    kilometers: 31000,
    fuelType: "Gasoline",
    transmission: "Automatic",
    seats: 5,
    color: "Black",
    condition: "Excellent",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2019-genesis-g90-5-0l-ultimate-rwd-angular-front-exterior-view_100686347_l.jpg-zWEcgD3oFtnIolDZ9Cj3Yi5aYwu33X.jpeg",
  },
]

export default function UsedCarDealership() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedMake, setSelectedMake] = useState("all")
  const [selectedYear, setSelectedYear] = useState("all")
  const [priceRange, setPriceRange] = useState("all")
  const [selectedBudget, setSelectedBudget] = useState("all")
  const [showBudgetSelector, setShowBudgetSelector] = useState(true)
  const [selectedAppointmentCar, setSelectedAppointmentCar] = useState(null)

  const filteredCars = cars.filter((car) => {
    const matchesSearch =
      car.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.model.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesMake = selectedMake === "all" || car.make === selectedMake
    const matchesYear = selectedYear === "all" || car.year.toString() === selectedYear
    const matchesPrice =
      priceRange === "all" ||
      (priceRange === "under-25000" && car.price < 25000) ||
      (priceRange === "25000-40000" && car.price >= 25000 && car.price <= 40000) ||
      (priceRange === "over-40000" && car.price > 40000)

    const matchesBudget =
      selectedBudget === "all" ||
      (selectedBudget === "under-20000" && car.price < 20000) ||
      (selectedBudget === "20000-30000" && car.price >= 20000 && car.price <= 30000) ||
      (selectedBudget === "30000-40000" && car.price >= 30000 && car.price <= 40000) ||
      (selectedBudget === "over-40000" && car.price > 40000)

    return matchesSearch && matchesMake && matchesYear && matchesPrice && matchesBudget
  })

  const uniqueMakes = [...new Set(cars.map((car) => car.make))].sort()
  const uniqueYears = [...new Set(cars.map((car) => car.year))].sort((a, b) => b - a)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Car className="h-8 w-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">AutoDealer Pro</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-700 hover:text-blue-600">
                Home
              </a>
              <a href="#inventory" className="text-gray-700 hover:text-blue-600">
                Inventory
              </a>
              <a href="#" className="text-gray-700 hover:text-blue-600">
                Financing
              </a>
              <a href="#" className="text-gray-700 hover:text-blue-600">
                About
              </a>
              <a href="#" className="text-gray-700 hover:text-blue-600">
                Contact
              </a>
            </nav>
            <Button>Contact Us</Button>
          </div>
        </div>
      </header>

      {/* Budget Selection Banner */}
      {showBudgetSelector && (
        <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">What's Your Budget?</h2>
              <p className="text-lg mb-6">Let us show you cars that fit your budget perfectly</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                <Button
                  variant="outline"
                  className="bg-white text-blue-600 hover:bg-blue-50 border-white"
                  onClick={() => {
                    setSelectedBudget("under-20000")
                    setShowBudgetSelector(false)
                  }}
                >
                  <DollarSign className="h-4 w-4 mr-2" />
                  Under $20K
                </Button>
                <Button
                  variant="outline"
                  className="bg-white text-blue-600 hover:bg-blue-50 border-white"
                  onClick={() => {
                    setSelectedBudget("20000-30000")
                    setShowBudgetSelector(false)
                  }}
                >
                  <DollarSign className="h-4 w-4 mr-2" />
                  $20K - $30K
                </Button>
                <Button
                  variant="outline"
                  className="bg-white text-blue-600 hover:bg-blue-50 border-white"
                  onClick={() => {
                    setSelectedBudget("30000-40000")
                    setShowBudgetSelector(false)
                  }}
                >
                  <DollarSign className="h-4 w-4 mr-2" />
                  $30K - $40K
                </Button>
                <Button
                  variant="outline"
                  className="bg-white text-blue-600 hover:bg-blue-50 border-white"
                  onClick={() => {
                    setSelectedBudget("over-40000")
                    setShowBudgetSelector(false)
                  }}
                >
                  <DollarSign className="h-4 w-4 mr-2" />
                  $40K+
                </Button>
              </div>
              <Button
                variant="ghost"
                className="mt-4 text-white hover:text-blue-200"
                onClick={() => {
                  setSelectedBudget("all")
                  setShowBudgetSelector(false)
                }}
              >
                Skip - Show All Cars
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Find Your Perfect Used Car</h2>
          <p className="text-xl mb-8">Quality pre-owned vehicles with detailed history and competitive prices</p>
          <div className="flex justify-center space-x-4 mb-8">
            <div className="bg-white p-3 rounded-lg">
              <span className="text-blue-600 font-semibold">{cars.length} Cars Available</span>
            </div>
            {selectedBudget !== "all" && (
              <div className="bg-white p-3 rounded-lg">
                <span className="text-blue-600 font-semibold">{filteredCars.length} Cars in Your Budget</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {/* Buy Cars */}
          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <ShoppingCart className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <CardTitle>Buy Quality Cars</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">Browse our extensive inventory of quality pre-owned vehicles</p>
              <Button className="w-full">Browse Inventory</Button>
            </CardContent>
          </Card>

          {/* Book Appointment */}
          <Dialog>
            <DialogTrigger asChild>
              <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <CalendarDays className="h-12 w-12 text-orange-600 mx-auto mb-4" />
                  <CardTitle>Book Appointment</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">Schedule a visit to view and test drive any vehicle</p>
                  <Button variant="outline" className="w-full bg-transparent">
                    Schedule Visit
                  </Button>
                </CardContent>
              </Card>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Book Your Appointment</DialogTitle>
                <DialogDescription>
                  Schedule a time to visit our dealership and test drive your preferred vehicle.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Select Vehicle (Optional)</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a specific car or leave blank for general visit" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">General Visit - Browse All Cars</SelectItem>
                      {cars.slice(0, 10).map((car) => (
                        <SelectItem key={car.id} value={car.id.toString()}>
                          {car.year} {car.make} {car.model} - ${car.price.toLocaleString()}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Preferred Date</label>
                    <Input type="date" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Preferred Time</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="09:00">9:00 AM</SelectItem>
                        <SelectItem value="10:00">10:00 AM</SelectItem>
                        <SelectItem value="11:00">11:00 AM</SelectItem>
                        <SelectItem value="12:00">12:00 PM</SelectItem>
                        <SelectItem value="13:00">1:00 PM</SelectItem>
                        <SelectItem value="14:00">2:00 PM</SelectItem>
                        <SelectItem value="15:00">3:00 PM</SelectItem>
                        <SelectItem value="16:00">4:00 PM</SelectItem>
                        <SelectItem value="17:00">5:00 PM</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input placeholder="Your Name" />
                  <Input placeholder="Phone Number" />
                </div>
                <Input placeholder="Email Address" type="email" />
                <div>
                  <label className="text-sm font-medium mb-2 block">Visit Purpose</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="What would you like to do?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="test-drive">Test Drive</SelectItem>
                      <SelectItem value="inspection">Vehicle Inspection</SelectItem>
                      <SelectItem value="financing">Discuss Financing</SelectItem>
                      <SelectItem value="trade-in">Trade-in Evaluation</SelectItem>
                      <SelectItem value="general">General Inquiry</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Textarea placeholder="Additional notes or special requests..." />
                <Button className="w-full">Book Appointment</Button>
              </div>
            </DialogContent>
          </Dialog>

          {/* Sell Your Car */}
          <Dialog>
            <DialogTrigger asChild>
              <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <DollarSign className="h-12 w-12 text-green-600 mx-auto mb-4" />
                  <CardTitle>Sell Your Car</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">Get top dollar for your vehicle with our instant quote system</p>
                  <Button variant="outline" className="w-full bg-transparent">
                    Get Instant Quote
                  </Button>
                </CardContent>
              </Card>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Sell Your Car</DialogTitle>
                <DialogDescription>
                  Fill out the details below and we'll provide you with an instant quote for your vehicle.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input placeholder="Make (e.g., Toyota)" />
                  <Input placeholder="Model (e.g., Camry)" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input placeholder="Year" type="number" />
                  <Input placeholder="Kilometers" type="number" />
                </div>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Condition" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="excellent">Excellent</SelectItem>
                    <SelectItem value="good">Good</SelectItem>
                    <SelectItem value="fair">Fair</SelectItem>
                    <SelectItem value="poor">Poor</SelectItem>
                  </SelectContent>
                </Select>
                <Textarea placeholder="Additional details about your car..." />
                <Input placeholder="Your phone number" />
                <Button className="w-full">Get My Quote</Button>
              </div>
            </DialogContent>
          </Dialog>

          {/* Trade Your Car */}
          <Dialog>
            <DialogTrigger asChild>
              <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <ArrowRightLeft className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                  <CardTitle>Trade Your Car</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">Trade in your current vehicle towards your next purchase</p>
                  <Button variant="outline" className="w-full bg-transparent">
                    Start Trade-In
                  </Button>
                </CardContent>
              </Card>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Trade Your Car</DialogTitle>
                <DialogDescription>Tell us about your current car and the car you're interested in.</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <h4 className="font-semibold">Your Current Car</h4>
                <div className="grid grid-cols-2 gap-4">
                  <Input placeholder="Make" />
                  <Input placeholder="Model" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input placeholder="Year" type="number" />
                  <Input placeholder="Kilometers" type="number" />
                </div>
                <h4 className="font-semibold">Car You're Interested In</h4>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select from our inventory" />
                  </SelectTrigger>
                  <SelectContent>
                    {cars.slice(0, 5).map((car) => (
                      <SelectItem key={car.id} value={car.id.toString()}>
                        {car.year} {car.make} {car.model} - ${car.price.toLocaleString()}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Input placeholder="Your phone number" />
                <Button className="w-full">Calculate Trade Value</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </section>

      {/* Search and Filters */}
      <section id="inventory" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Filter Cars</h3>
            {selectedBudget !== "all" && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSelectedBudget("all")
                  setShowBudgetSelector(true)
                }}
              >
                Change Budget
              </Button>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search make or model..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedMake} onValueChange={setSelectedMake}>
              <SelectTrigger>
                <SelectValue placeholder="All Makes" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Makes</SelectItem>
                {uniqueMakes.map((make) => (
                  <SelectItem key={make} value={make}>
                    {make}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedYear} onValueChange={setSelectedYear}>
              <SelectTrigger>
                <SelectValue placeholder="All Years" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Years</SelectItem>
                {uniqueYears.map((year) => (
                  <SelectItem key={year} value={year.toString()}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={priceRange} onValueChange={setPriceRange}>
              <SelectTrigger>
                <SelectValue placeholder="Price Range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Prices</SelectItem>
                <SelectItem value="under-25000">Under $25,000</SelectItem>
                <SelectItem value="25000-40000">$25,000 - $40,000</SelectItem>
                <SelectItem value="over-40000">Over $40,000</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="w-full bg-transparent">
              <Filter className="h-4 w-4 mr-2" />
              More Filters
            </Button>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredCars.length} of {cars.length} vehicles
            {selectedBudget !== "all" && " in your budget range"}
          </p>
        </div>

        {/* Car Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCars.map((car) => (
            <Card key={car.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <Image
                  src={car.image || "/placeholder.svg"}
                  alt={`${car.year} ${car.make} ${car.model}`}
                  width={400}
                  height={300}
                  className="w-full h-48 object-cover"
                />
                <Badge className="absolute top-2 right-2 bg-green-600">{car.condition}</Badge>
              </div>
              <CardContent className="p-4">
                <div className="mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {car.year} {car.make} {car.model}
                  </h3>
                  <p className="text-2xl font-bold text-blue-600">${car.price.toLocaleString()}</p>
                </div>

                <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 mb-4">
                  <div className="flex items-center">
                    <Gauge className="h-4 w-4 mr-1" />
                    {car.kilometers.toLocaleString()} km
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    {car.year}
                  </div>
                  <div className="flex items-center">
                    <Fuel className="h-4 w-4 mr-1" />
                    {car.fuelType}
                  </div>
                  <div className="flex items-center">
                    <Settings className="h-4 w-4 mr-1" />
                    {car.transmission}
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-1" />
                    {car.seats} seats
                  </div>
                  <div className="flex items-center">
                    <div
                      className={`h-4 w-4 rounded-full mr-1 ${
                        car.color.toLowerCase() === "white"
                          ? "bg-gray-200 border"
                          : car.color.toLowerCase() === "black"
                            ? "bg-black"
                            : car.color.toLowerCase() === "silver"
                              ? "bg-gray-400"
                              : car.color.toLowerCase() === "gray"
                                ? "bg-gray-500"
                                : car.color.toLowerCase() === "blue"
                                  ? "bg-blue-500"
                                  : car.color.toLowerCase() === "red"
                                    ? "bg-red-500"
                                    : car.color.toLowerCase() === "green"
                                      ? "bg-green-500"
                                      : car.color.toLowerCase() === "orange"
                                        ? "bg-orange-500"
                                        : "bg-gray-300"
                      }`}
                    />
                    {car.color}
                  </div>
                </div>
              </CardContent>
              <CardFooter className="p-4 pt-0 space-x-2">
                <Button className="flex-1">View Details</Button>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm">
                      <CalendarDays className="h-4 w-4 mr-1" />
                      Book Visit
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>Book Appointment</DialogTitle>
                      <DialogDescription>Schedule a visit to see this specific vehicle.</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="p-4 bg-blue-50 rounded-lg">
                        <h4 className="font-semibold text-blue-900">Selected Vehicle</h4>
                        <p className="text-blue-700">
                          {car.year} {car.make} {car.model}
                        </p>
                        <p className="text-blue-700 font-bold">${car.price.toLocaleString()}</p>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium mb-2 block">Preferred Date</label>
                          <Input type="date" />
                        </div>
                        <div>
                          <label className="text-sm font-medium mb-2 block">Preferred Time</label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select time" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="09:00">9:00 AM</SelectItem>
                              <SelectItem value="10:00">10:00 AM</SelectItem>
                              <SelectItem value="11:00">11:00 AM</SelectItem>
                              <SelectItem value="12:00">12:00 PM</SelectItem>
                              <SelectItem value="13:00">1:00 PM</SelectItem>
                              <SelectItem value="14:00">2:00 PM</SelectItem>
                              <SelectItem value="15:00">3:00 PM</SelectItem>
                              <SelectItem value="16:00">4:00 PM</SelectItem>
                              <SelectItem value="17:00">5:00 PM</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <Input placeholder="Your Name" />
                        <Input placeholder="Phone Number" />
                      </div>
                      <Input placeholder="Email Address" type="email" />
                      <div>
                        <label className="text-sm font-medium mb-2 block">Visit Purpose</label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="What would you like to do?" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="test-drive">Test Drive</SelectItem>
                            <SelectItem value="inspection">Vehicle Inspection</SelectItem>
                            <SelectItem value="financing">Discuss Financing</SelectItem>
                            <SelectItem value="purchase">Ready to Purchase</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <Textarea placeholder="Additional notes or questions about this vehicle..." />
                      <Button className="w-full">Book Appointment</Button>
                    </div>
                  </DialogContent>
                </Dialog>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm">
                      <Handshake className="h-4 w-4 mr-1" />
                      Trade
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>
                        Trade for {car.year} {car.make} {car.model}
                      </DialogTitle>
                      <DialogDescription>Tell us about your current car to calculate trade value.</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="p-4 bg-blue-50 rounded-lg">
                        <h4 className="font-semibold text-blue-900">Selected Car</h4>
                        <p className="text-blue-700">
                          {car.year} {car.make} {car.model}
                        </p>
                        <p className="text-blue-700 font-bold">${car.price.toLocaleString()}</p>
                      </div>
                      <h4 className="font-semibold">Your Current Car</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <Input placeholder="Make" />
                        <Input placeholder="Model" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <Input placeholder="Year" type="number" />
                        <Input placeholder="Kilometers" type="number" />
                      </div>
                      <Input placeholder="Your phone number" />
                      <Button className="w-full">Calculate Trade Value</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardFooter>
            </Card>
          ))}
        </div>

        {filteredCars.length === 0 && (
          <div className="text-center py-12">
            <Car className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No cars found</h3>
            <p className="text-gray-600">Try adjusting your search criteria or budget range</p>
            <Button
              variant="outline"
              className="mt-4 bg-transparent"
              onClick={() => {
                setSelectedBudget("all")
                setSearchTerm("")
                setSelectedMake("all")
                setSelectedYear("all")
                setPriceRange("all")
              }}
            >
              Clear All Filters
            </Button>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Car className="h-6 w-6" />
                <span className="text-xl font-bold">AutoDealer Pro</span>
              </div>
              <p className="text-gray-400">
                Your trusted partner for buying, selling, and trading quality used cars with transparent pricing.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white">
                    Buy Cars
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Sell Your Car
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Trade-In
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Financing
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Warranty
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Vehicle History
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
              <div className="space-y-2 text-gray-400">
                <p>123 Auto Street</p>
                <p>Car City, CC 12345</p>
                <p>Phone: (555) 123-4567</p>
                <p>Email: info@autodealer.com</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 AutoDealer Pro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
