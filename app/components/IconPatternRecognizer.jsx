"use client";

import React, { useState, useRef, useEffect } from "react";
import { 
  Trash2, Search, Home, User, Settings, Mail, Phone, Heart, Star, 
  Play, Pause, Camera, Image, File, Folder, Calendar, Clock, Map,
  Sun, Moon, Cloud, Car, Plane, Train, Bike, Building, Flower, Book,
  Music, Video, Bell, Lock, Key, Shield, Eye, Edit, Plus, Check, X,
  Menu, Grid, List, Download, Wifi, Battery, Lightbulb, Globe, Flag,
  Trophy, Target, Bookmark, Link, Flame, Smartphone, Laptop, Monitor,
  Headphones, Speaker
} from "lucide-react";

const IconPatternRecognizer = () => {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIcon, setSelectedIcon] = useState(null);

  // Icon dataset
  const iconDataset = [
    { icon: Home, name: "Home", keywords: ["house", "roof", "building"] },
    { icon: User, name: "User", keywords: ["person", "profile", "head"] },
    { icon: Settings, name: "Settings", keywords: ["gear", "cog", "options"] },
    { icon: Mail, name: "Mail", keywords: ["envelope", "letter"] },
    { icon: Phone, name: "Phone", keywords: ["telephone", "call"] },
    { icon: Heart, name: "Heart", keywords: ["love", "like"] },
    { icon: Star, name: "Star", keywords: ["favorite", "points"] },
    { icon: Play, name: "Play", keywords: ["triangle", "arrow", "media"] },
    { icon: Pause, name: "Pause", keywords: ["bars", "stop"] },
    { icon: Camera, name: "Camera", keywords: ["photo", "lens"] },
    { icon: Image, name: "Image", keywords: ["picture", "frame"] },
    { icon: File, name: "File", keywords: ["document", "paper"] },
    { icon: Folder, name: "Folder", keywords: ["directory", "storage"] },
    { icon: Calendar, name: "Calendar", keywords: ["date", "month"] },
    { icon: Clock, name: "Clock", keywords: ["time", "hands"] },
    { icon: Map, name: "Map", keywords: ["location", "navigation"] },
    { icon: Sun, name: "Sun", keywords: ["bright", "circle"] },
    { icon: Moon, name: "Moon", keywords: ["night", "crescent"] },
    { icon: Cloud, name: "Cloud", keywords: ["weather", "fluffy"] },
    { icon: Car, name: "Car", keywords: ["vehicle", "wheels"] },
    { icon: Plane, name: "Plane", keywords: ["airplane", "wings"] },
    { icon: Train, name: "Train", keywords: ["railway", "cars"] },
    { icon: Bike, name: "Bike", keywords: ["bicycle", "wheels"] },
    { icon: Building, name: "Building", keywords: ["office", "windows"] },
    { icon: Flower, name: "Flower", keywords: ["petals", "nature"] },
    { icon: Book, name: "Book", keywords: ["read", "pages"] },
    { icon: Music, name: "Music", keywords: ["note", "audio"] },
    { icon: Bell, name: "Bell", keywords: ["notification", "alert"] },
    { icon: Lock, name: "Lock", keywords: ["security", "keyhole"] },
    { icon: Key, name: "Key", keywords: ["unlock", "teeth"] },
    { icon: Shield, name: "Shield", keywords: ["protection", "defense"] },
    { icon: Eye, name: "Eye", keywords: ["see", "vision"] },
    { icon: Edit, name: "Edit", keywords: ["pencil", "modify"] },
    { icon: Plus, name: "Add", keywords: ["plus", "create"] },
    { icon: Check, name: "Check", keywords: ["correct", "done"] },
    { icon: X, name: "X", keywords: ["close", "cancel"] },
    { icon: Menu, name: "Menu", keywords: ["navigation", "hamburger"] },
    { icon: Grid, name: "Grid", keywords: ["layout", "squares"] },
    { icon: List, name: "List", keywords: ["lines", "items"] },
    { icon: Download, name: "Download", keywords: ["arrow", "save"] },
    { icon: Wifi, name: "Wifi", keywords: ["signal", "internet"] },
    { icon: Battery, name: "Battery", keywords: ["power", "charge"] },
    { icon: Lightbulb, name: "Lightbulb", keywords: ["idea", "bright"] },
    { icon: Globe, name: "Globe", keywords: ["world", "earth"] },
    { icon: Flag, name: "Flag", keywords: ["banner", "country"] },
    { icon: Trophy, name: "Trophy", keywords: ["award", "cup"] },
    { icon: Target, name: "Target", keywords: ["goal", "bullseye"] },
    { icon: Bookmark, name: "Bookmark", keywords: ["ribbon", "save"] },
    { icon: Link, name: "Link", keywords: ["chain", "connect"] },
    { icon: Flame, name: "Fire", keywords: ["flame", "hot"] },
    { icon: Smartphone, name: "Smartphone", keywords: ["mobile", "device"] },
    { icon: Laptop, name: "Laptop", keywords: ["computer", "screen"] },
    { icon: Monitor, name: "Monitor", keywords: ["display", "screen"] },
    { icon: Headphones, name: "Headphones", keywords: ["audio", "music"] },
    { icon: Speaker, name: "Speaker", keywords: ["sound", "audio"] },
  ];

  // Initialize canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#000";
    canvas.width = 300;
    canvas.height = 300;
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }, []);

  const startDrawing = (e) => {
    setIsDrawing(true);
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext("2d");
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext("2d");
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    analyzeDrawing();
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    setSuggestions([]);
    setSelectedIcon(null);
  };

  const analyzeDrawing = () => {
    // Simple random matching for demo purposes
    const matches = iconDataset
      .map((icon) => ({ ...icon, score: Math.random() }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 12);
    setSuggestions(matches);
  };

  const filteredIcons = iconDataset.filter(
    (icon) =>
      icon.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      icon.keywords.some((k) => k.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Icon Pattern Recognizer</h1>
          <p className="text-gray-600">Draw a shape and we'll suggest matching icons!</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Drawing Canvas */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-700">Draw Your Pattern</h2>
              <button
                onClick={clearCanvas}
                className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              >
                <Trash2 size={16} /> Clear
              </button>
            </div>

            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 bg-gray-50">
              <canvas
                ref={canvasRef}
                className="border border-gray-200 rounded-lg bg-white cursor-crosshair mx-auto block"
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
              />
            </div>
          </div>

          {/* Suggestions */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-700 mb-4">Suggested Icons</h2>
            {suggestions.length > 0 ? (
              <div className="grid grid-cols-4 gap-4">
                {suggestions.map((s, idx) => {
                  const Icon = s.icon;
                  return (
                    <div
                      key={idx}
                      className="flex flex-col items-center p-3 border rounded-lg hover:bg-blue-50 hover:border-blue-300 cursor-pointer transition-all"
                      onClick={() => setSelectedIcon(s)}
                    >
                      <Icon size={32} className="text-gray-600 mb-2" />
                      <span className="text-xs text-center text-gray-500">{s.name}</span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                Draw something to see icon suggestions!
              </div>
            )}
          </div>
        </div>

        {/* Search Section */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search icons..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-12 gap-3">
            {(searchQuery ? filteredIcons : iconDataset).slice(0, 48).map((icon, idx) => {
              const Icon = icon.icon;
              return (
                <div
                  key={idx}
                  className="flex flex-col items-center p-2 border rounded-lg hover:bg-blue-50 hover:border-blue-300 cursor-pointer transition-all"
                  onClick={() => setSelectedIcon(icon)}
                  title={icon.name}
                >
                  <Icon size={24} className="text-gray-600" />
                  <span className="text-xs text-center text-gray-500 mt-1 truncate w-full">{icon.name}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Icon */}
        {selectedIcon && (
          <div className="mt-8 bg-white rounded-xl shadow-lg p-6 flex items-center gap-4">
            <selectedIcon.icon size={48} className="text-blue-600" />
            <div>
              <h3 className="text-2xl font-semibold text-gray-800">{selectedIcon.name}</h3>
              <p className="text-gray-600">Keywords: {selectedIcon.keywords.join(", ")}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default IconPatternRecognizer;
