"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { 
  ArrowRight, 
  Sparkles, 
  UtensilsCrossed, 
  Upload, 
  ImageIcon, 
  X, 
  FileText, 
  Pencil, 
  Plus, 
  Trash2,
  Settings2 
} from "lucide-react"

// Mock OCR result - simulates extracted dishes from menu image
const MOCK_EXTRACTED_ITEMS = [
  "Rajma Chawal",
  "Lauki Sabzi",
  "Mixed Dal",
  "Aloo Paratha",
  "Curd Rice",
]

interface Preferences {
  spicy: number
  paneer: boolean
  healthy: number
  budget: number
}

export default function HomePage() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [extractedItems, setExtractedItems] = useState<string[]>([])
  const [preferences, setPreferences] = useState<Preferences>({
    spicy: 50,
    paneer: true,
    healthy: 60,
    budget: 50,
  })
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [showResults, setShowResults] = useState(false)

  const handleImageUpload = (file: File) => {
    const url = URL.createObjectURL(file)
    setUploadedImage(url)
    // Simulate OCR extraction with a slight delay
    setTimeout(() => {
      setExtractedItems([...MOCK_EXTRACTED_ITEMS])
    }, 500)
  }

  const handleClearImage = () => {
    setUploadedImage(null)
    setExtractedItems([])
  }

  const handleUpdateItem = (index: number, value: string) => {
    setExtractedItems((prev) => {
      const updated = [...prev]
      updated[index] = value
      return updated
    })
  }

  const handleRemoveItem = (index: number) => {
    setExtractedItems((prev) => prev.filter((_, i) => i !== index))
  }

  const handleAddItem = () => {
    setExtractedItems((prev) => [...prev, "New Item"])
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith("image/")) {
      handleImageUpload(file)
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && file.type.startsWith("image/")) {
      handleImageUpload(file)
    }
  }

  const updatePreference = <K extends keyof Preferences>(key: K, value: Preferences[K]) => {
    setPreferences(prev => ({ ...prev, [key]: value }))
  }

  const handleAnalyze = () => {
    setIsAnalyzing(true)
    setTimeout(() => {
      setIsAnalyzing(false)
      setShowResults(true)
    }, 800)
  }

  const canAnalyze = extractedItems.length > 0

  if (showResults) {
    return <ResultsView 
      items={extractedItems} 
      onBack={() => setShowResults(false)} 
    />
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="mx-auto max-w-4xl px-4 py-4">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary">
              <UtensilsCrossed className="size-4 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-semibold">MenuMind</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl px-4 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold tracking-tight">
            Analyze Today&apos;s Menu
          </h2>
          <p className="text-muted-foreground mt-1">
            Upload your hostel menu, set your preferences, and get smart food recommendations
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Left Column - Upload & Extract */}
          <div className="space-y-6">
            {/* Menu Upload Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <ImageIcon className="size-5" />
                  Upload Today&apos;s Menu
                </CardTitle>
                <CardDescription>
                  Upload an image of your hostel menu for AI-powered analysis
                </CardDescription>
              </CardHeader>
              <CardContent>
                {uploadedImage ? (
                  <div className="relative">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border bg-muted">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={uploadedImage}
                        alt="Uploaded menu"
                        className="absolute inset-0 size-full object-contain"
                      />
                    </div>
                    <Button
                      variant="secondary"
                      size="sm"
                      className="absolute right-2 top-2"
                      onClick={handleClearImage}
                    >
                      <X className="size-4 mr-1" />
                      Clear
                    </Button>
                  </div>
                ) : (
                  <label
                    htmlFor="menu-upload"
                    className={`flex flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed p-8 transition-colors cursor-pointer ${
                      isDragging
                        ? "border-primary bg-primary/5"
                        : "border-muted-foreground/25 hover:border-primary/50 hover:bg-muted/50"
                    }`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                  >
                    <div className="flex size-12 items-center justify-center rounded-full bg-muted">
                      <Upload className="size-6 text-muted-foreground" />
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-medium">
                        Drag and drop your menu image here
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        or click to browse
                      </p>
                    </div>
                    <input
                      id="menu-upload"
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={handleFileSelect}
                    />
                  </label>
                )}
              </CardContent>
            </Card>

            {/* Extracted Menu Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <FileText className="size-5" />
                  Extracted Menu
                </CardTitle>
                <CardDescription>
                  Review and edit the extracted dishes. Click to modify any item.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {extractedItems.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-8 text-center">
                    <div className="flex size-12 items-center justify-center rounded-full bg-muted mb-3">
                      <FileText className="size-6 text-muted-foreground" />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Upload a menu image to extract dishes
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {extractedItems.map((item, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="relative flex-1">
                          <Input
                            value={item}
                            onChange={(e) => handleUpdateItem(index, e.target.value)}
                            className="pr-8"
                          />
                          <Pencil className="absolute right-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground pointer-events-none" />
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="shrink-0 text-muted-foreground hover:text-destructive"
                          onClick={() => handleRemoveItem(index)}
                        >
                          <Trash2 className="size-4" />
                          <span className="sr-only">Remove item</span>
                        </Button>
                      </div>
                    ))}
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full mt-3"
                      onClick={handleAddItem}
                    >
                      <Plus className="size-4 mr-1" />
                      Add Item
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Preferences */}
          <div className="space-y-6">
            {/* Preferences Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Settings2 className="size-5" />
                  Your Preferences
                </CardTitle>
                <CardDescription>
                  Adjust settings to personalize your recommendations
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Spicy Level */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="spicy" className="text-sm font-medium">
                      Spice Level
                    </Label>
                    <span className="text-xs text-muted-foreground tabular-nums">
                      {preferences.spicy === 0 ? "Mild" : preferences.spicy === 50 ? "Medium" : "Hot"}
                    </span>
                  </div>
                  <Slider
                    id="spicy"
                    value={[preferences.spicy]}
                    onValueChange={(val) => updatePreference("spicy", val[0])}
                    max={100}
                    step={50}
                    className="w-full"
                  />
                </div>

                {/* Paneer Preference */}
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="paneer" className="text-sm font-medium">
                      Prefer Paneer
                    </Label>
                    <p className="text-xs text-muted-foreground">
                      Prioritize paneer-based dishes
                    </p>
                  </div>
                  <Switch
                    id="paneer"
                    checked={preferences.paneer}
                    onCheckedChange={(checked) => updatePreference("paneer", checked)}
                    suppressHydrationWarning
                  />
                </div>

                {/* Healthy Level */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="healthy" className="text-sm font-medium">
                      Health Focus
                    </Label>
                    <span className="text-xs text-muted-foreground tabular-nums">
                      {preferences.healthy}%
                    </span>
                  </div>
                  <Slider
                    id="healthy"
                    value={[preferences.healthy]}
                    onValueChange={(val) => updatePreference("healthy", val[0])}
                    max={100}
                    step={10}
                    className="w-full"
                  />
                </div>

                {/* Budget Level */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="budget" className="text-sm font-medium">
                      Budget Priority
                    </Label>
                    <span className="text-xs text-muted-foreground tabular-nums">
                      {preferences.budget === 0 ? "Low" : preferences.budget <= 50 ? "Medium" : "High"}
                    </span>
                  </div>
                  <Slider
                    id="budget"
                    value={[preferences.budget]}
                    onValueChange={(val) => updatePreference("budget", val[0])}
                    max={100}
                    step={25}
                    className="w-full"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Analyze Button */}
            <Button
              size="lg"
              className="w-full"
              disabled={!canAnalyze || isAnalyzing}
              onClick={handleAnalyze}
            >
              {isAnalyzing ? (
                <>
                  <Sparkles className="size-4 mr-2 animate-pulse" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="size-4 mr-2" />
                  Analyze & Recommend
                  <ArrowRight className="size-4 ml-2" />
                </>
              )}
            </Button>

            {!canAnalyze && (
              <p className="text-center text-sm text-muted-foreground">
                Upload a menu image to get started
              </p>
            )}
          </div>
        </div>

        {/* Pipeline Visualization */}
        <div className="mt-12 rounded-lg border bg-card p-6">
          <h3 className="text-sm font-medium text-muted-foreground mb-4">
            How it works
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
            <div className={`flex items-center gap-2 rounded-full px-4 py-2 ${
              uploadedImage ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
            }`}>
              <span className="font-medium">1. Image</span>
            </div>
            <ArrowRight className="size-4 text-muted-foreground hidden sm:block" />
            <div className={`flex items-center gap-2 rounded-full px-4 py-2 ${
              extractedItems.length > 0 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
            }`}>
              <span className="font-medium">2. Extract Menu</span>
            </div>
            <ArrowRight className="size-4 text-muted-foreground hidden sm:block" />
            <div className="flex items-center gap-2 rounded-full px-4 py-2 bg-muted text-muted-foreground">
              <span className="font-medium">3. Match Preferences</span>
            </div>
            <ArrowRight className="size-4 text-muted-foreground hidden sm:block" />
            <div className="flex items-center gap-2 rounded-full px-4 py-2 bg-muted text-muted-foreground">
              <span className="font-medium">4. Recommendations</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

// Results view component
function ResultsView({ items, onBack }: { items: string[]; onBack: () => void }) {
  const recommendations = [
    {
      id: "1",
      dishName: "Paneer Butter Masala",
      restaurant: "Sharma Ji Ka Dhaba",
      score: 0.92,
      price: 120,
      rating: 4.5,
      distance: "0.8 km",
      positives: ["Matches paneer preference", "High customer rating", "Within budget"],
      negatives: [],
    },
    {
      id: "2",
      dishName: "Kadhai Paneer",
      restaurant: "Punjab Grill",
      score: 0.85,
      price: 140,
      rating: 4.3,
      distance: "1.2 km",
      positives: ["Matches paneer preference", "Matches spicy level", "Popular choice"],
      negatives: ["Slightly above budget"],
    },
    {
      id: "3",
      dishName: "Palak Paneer with Rice",
      restaurant: "Green Leaf Cafe",
      score: 0.78,
      price: 110,
      rating: 4.1,
      distance: "0.5 km",
      positives: ["Matches paneer preference", "High health score", "Very close by"],
      negatives: ["Lower spice level"],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="mx-auto max-w-4xl px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex size-8 items-center justify-center rounded-lg bg-primary">
                <UtensilsCrossed className="size-4 text-primary-foreground" />
              </div>
              <h1 className="text-xl font-semibold">MenuMind</h1>
            </div>
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowRight className="size-4 mr-1 rotate-180" />
              Back
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl px-4 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold tracking-tight">
            Analysis Results
          </h2>
          <p className="text-muted-foreground mt-1">
            Based on your menu and preferences
          </p>
        </div>

        {/* Analysis Card */}
        <Card className="mb-6 border-chart-3/30 bg-chart-3/10">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Menu Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-chart-3">Low preference match detected</p>
                <p className="text-sm text-muted-foreground">Alternative recommendations activated</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold">0.3</p>
                <p className="text-xs text-muted-foreground">/1.0</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Analyzed Items */}
        <div className="mb-6 rounded-lg border bg-card p-4">
          <h3 className="text-sm font-medium text-muted-foreground mb-3">Analyzed Menu Items</h3>
          <div className="flex flex-wrap gap-2">
            {items.map((item, index) => (
              <span key={index} className="rounded-full bg-muted px-3 py-1 text-sm">
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Recommendations */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Sparkles className="size-5" />
            Top Recommendations
          </h3>
          
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recommendations.map((rec) => (
              <Card key={rec.id} className="transition-shadow hover:shadow-md">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-base">{rec.dishName}</CardTitle>
                      <p className="text-sm text-muted-foreground">{rec.restaurant}</p>
                    </div>
                    <span className={`rounded-full px-2 py-1 text-xs font-medium ${
                      rec.score >= 0.7 ? "bg-chart-1 text-white" : "bg-chart-3 text-foreground"
                    }`}>
                      {rec.score.toFixed(2)}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>Rs. {rec.price}</span>
                    <span>{rec.rating} stars</span>
                    <span>{rec.distance}</span>
                  </div>
                  <div className="space-y-1 text-sm">
                    {rec.positives.map((p, i) => (
                      <div key={i} className="flex items-center gap-2 text-chart-1">
                        <span>+</span>
                        <span className="text-foreground">{p}</span>
                      </div>
                    ))}
                    {rec.negatives.map((n, i) => (
                      <div key={i} className="flex items-center gap-2 text-destructive">
                        <span>-</span>
                        <span className="text-foreground">{n}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="mt-8 text-center">
          <Button variant="outline" onClick={onBack}>
            <ArrowRight className="size-4 mr-2 rotate-180" />
            Analyze Another Menu
          </Button>
        </div>
      </main>
    </div>
  )
}
