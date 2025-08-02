"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls, Environment, Float, Text3D, Center, Html } from "@react-three/drei"
import { Suspense, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, Users, Star, Sparkles, Smile, Coffee } from "lucide-react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"

// 3D Friendship Symbol Component
function FriendshipHeart({ position, color = "#ff6b9d", scale = 1 }) {
  const meshRef = useRef()

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2
    }
  })

  const heartShape = new THREE.Shape()
  heartShape.moveTo(0, 0)
  heartShape.bezierCurveTo(0, -0.3, -0.6, -0.3, -0.6, 0)
  heartShape.bezierCurveTo(-0.6, 0.3, 0, 0.6, 0, 1)
  heartShape.bezierCurveTo(0, 0.6, 0.6, 0.3, 0.6, 0)
  heartShape.bezierCurveTo(0.6, -0.3, 0, -0.3, 0, 0)

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.4}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <extrudeGeometry args={[heartShape, { depth: 0.15, bevelEnabled: true, bevelSize: 0.03 }]} />
        <meshStandardMaterial color={color} />
      </mesh>
    </Float>
  )
}

// 3D Star Component
function FriendshipStar({ position, color = "#ffd93d" }) {
  const meshRef = useRef()

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.3
    }
  })

  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.6}>
      <mesh ref={meshRef} position={position}>
        <cylinderGeometry args={[0, 0.25, 0.5, 5]} />
        <meshStandardMaterial color={color} />
      </mesh>
    </Float>
  )
}

// 3D Balloon Component
function Balloon({ position, color = "#ff8fab" }) {
  const [hovered, setHovered] = useState(false)

  return (
    <Float speed={0.8} rotationIntensity={0.1} floatIntensity={0.8}>
      <group position={position}>
        <mesh onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)} scale={hovered ? 1.1 : 1}>
          <sphereGeometry args={[0.4, 16, 16]} />
          <meshStandardMaterial color={hovered ? "#ff6b9d" : color} />
        </mesh>
        <mesh position={[0, -0.6, 0]}>
          <cylinderGeometry args={[0.01, 0.01, 0.3]} />
          <meshStandardMaterial color="#8b5a3c" />
        </mesh>
      </group>
    </Float>
  )
}

// Main 3D Scene
function Scene() {
  return (
    <>
      <ambientLight intensity={0.7} />
      <pointLight position={[10, 10, 10]} intensity={1.2} />
      <pointLight position={[-10, -10, -10]} intensity={0.6} color="#ff8fab" />
      <spotLight position={[0, 10, 0]} intensity={0.8} color="#ffd93d" />

      {/* Shaista's Name in 3D */}
      <Center position={[0, 2.5, 0]}>
        <Text3D
          font="/fonts/Geist_Bold.json"
          size={0.6}
          height={0.12}
          curveSegments={12}
          bevelEnabled
          bevelThickness={0.02}
          bevelSize={0.02}
          bevelOffset={0}
          bevelSegments={5}
        >
          SHAISTA
          <meshStandardMaterial color="#6366f1" />
        </Text3D>
      </Center>

      {/* Friendship Text */}
      <Center position={[0, 1.5, 0]}>
        <Text3D font="/fonts/Geist_Regular.json" size={0.3} height={0.08} curveSegments={8}>
          Happy Friendship Day!
          <meshStandardMaterial color="#ec4899" />
        </Text3D>
      </Center>

      {/* 3D Objects arranged around */}
      <FriendshipHeart position={[-3, 0, 0]} color="#ec4899" scale={1} />
      <FriendshipHeart position={[3, 0.5, -1]} color="#8b5cf6" scale={0.8} />
      <FriendshipStar position={[-2, -1, 1]} color="#fbbf24" />
      <FriendshipStar position={[2.5, -1.5, 0]} color="#10b981" />
      <Balloon position={[0, -0.5, 2]} color="#f472b6" />
      <Balloon position={[-1.5, 1, -2]} color="#a78bfa" />
      <Balloon position={[1.8, 0.8, -1.5]} color="#fbbf24" />

      {/* Additional floating elements */}
      <FriendshipHeart position={[-4, 2, -2]} color="#f472b6" scale={0.5} />
      <FriendshipHeart position={[4, -0.5, -3]} color="#a78bfa" scale={0.6} />
      <FriendshipStar position={[0, 3.5, -1]} color="#34d399" />

      <Environment preset="dawn" />
      <OrbitControls enablePan={false} enableZoom={false} maxPolarAngle={Math.PI / 2} />
    </>
  )
}

// Loading component
function Loader() {
  return (
    <Html center>
      <div className="flex items-center space-x-2">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
        <span className="text-purple-500 font-medium">Loading your special message...</span>
      </div>
    </Html>
  )
}

export default function ShaistaFriendshipDay() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50">
      {/* Hero Section with 3D Scene */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
            <Suspense fallback={<Loader />}>
              <Scene />
            </Suspense>
          </Canvas>
        </div>

        {/* Overlay Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/30">
            <div className="flex justify-center mb-6">
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-full p-4">
                <Users className="h-12 w-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-yellow-500 bg-clip-text text-transparent mb-4">
              Dear Shaista
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-6 leading-relaxed">
              Wishing you a very Happy Friendship Day!
            </p>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              Thank you for being such an amazing friend. You’ve brought light, laughter, and strength into my life your friendship means more than words can ever say
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-3 rounded-full text-lg font-semibold shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                <Smile className="mr-2 h-5 w-5" />
                Celebrate Friendship
              </Button>
            </div>
          </div>
        </div>

        {/* Floating UI Elements */}
        <div className="absolute top-20 left-10 z-20 animate-bounce">
          <div className="bg-yellow-400 rounded-full p-3 shadow-lg">
            <Sparkles className="h-6 w-6 text-white" />
          </div>
        </div>
        <div className="absolute bottom-20 right-10 z-20 animate-pulse">
          <div className="bg-pink-500 rounded-full p-3 shadow-lg">
            <Heart className="h-6 w-6 text-white" />
          </div>
        </div>
      </section>

      {/* Personal Message Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">What Makes Our Friendship Special</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Every friendship is unique, and ours is filled with laughter, support, and countless beautiful moments.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-purple-100 to-pink-100 border-0">
              <CardContent className="p-8 text-center">
                <div className="bg-purple-500 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Smile className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Genuine Care</h3>
                <p className="text-gray-600 leading-relaxed">
                  Your kindness and genuine care for others always inspires me. You have such a beautiful heart,
                  Shaista.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-pink-100 to-yellow-100 border-0">
              <CardContent className="p-8 text-center">
                <div className="bg-pink-500 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Coffee className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Great Conversations</h3>
                <p className="text-gray-600 leading-relaxed">
                  Whether we're sharing stories or just chatting about life, our conversations always brighten my day.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-yellow-100 to-purple-100 border-0">
              <CardContent className="p-8 text-center">
                <div className="bg-yellow-500 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Star className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Positive Energy</h3>
                <p className="text-gray-600 leading-relaxed">
                  Your positive attitude and wonderful sense of humor make every moment we spend together memorable.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Friendship Wishes */}
      <section className="py-20 bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-500">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">My Friendship Day Wishes for You</h2>
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8 mb-8">
            <p className="text-xl text-white leading-relaxed mb-6">
              "Dear Shaista, on this special Friendship Day, I want you to know how grateful I am to have you as a
              friend. Your friendship has brought so much joy and positivity into my life."
            </p>
            <p className="text-lg text-white/90 leading-relaxed mb-6">
              "May our friendship continue to grow stronger with each passing day. May you always be surrounded by
              happiness, success, and all the beautiful things life has to offer."
            </p>
            <p className="text-lg text-white/90 leading-relaxed">
              "Thank you for being the wonderful person you are. Happy Friendship Day, my dear friend!"
            </p>
          </div>
          <div className="flex justify-center">
            <Button
              size="lg"
              className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-3 rounded-full text-lg font-semibold shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              <Heart className="mr-2 h-5 w-5" />
              Friendship Forever
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-4xl mx-auto text-center px-4">
          <div className="flex justify-center space-x-6 mb-8">
            <div className="bg-purple-500 rounded-full p-3 hover:bg-purple-600 transition-colors">
              <Users className="h-6 w-6" />
            </div>
            <div className="bg-pink-500 rounded-full p-3 hover:bg-pink-600 transition-colors">
              <Heart className="h-6 w-6" />
            </div>
            <div className="bg-yellow-500 rounded-full p-3 hover:bg-yellow-600 transition-colors">
              <Star className="h-6 w-6" />
            </div>
          </div>
          <p className="text-gray-400 mb-4">A special friendship day message created with care and respect</p>
          <p className="text-sm text-gray-500">
            Celebrating the beautiful bond of friendship • Happy Friendship Day 2024
          </p>
        </div>
      </footer>
    </div>
  )
}
