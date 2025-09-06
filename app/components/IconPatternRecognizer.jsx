"use client";
import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, Trash2, Download, Home, Settings, User, Mail, Phone, Heart, Star, 
  Play, Pause, Volume2, Camera, Image, File, Folder, Calendar, Clock, Map, 
  Sun, Moon, Cloud, Umbrella, Car, Plane, Train, Bike, Ship, Building, 
  Flower, Book, Music, Video, Gift, Bell, Lock, Key, Shield, Eye, EyeOff, 
  Edit, Trash, Plus, Minus, Check, X, ChevronUp, ChevronDown, ChevronLeft, 
  ChevronRight, Menu, Grid, List, Filter, Share, Save, Copy, Undo, Redo, 
  ZoomIn, ZoomOut, Maximize, Minimize, RotateCw, RotateCcw, FlipHorizontal, 
  FlipVertical, Crop, Scissors, Paintbrush, Palette, Droplet, Thermometer, 
  Battery, Wifi, Bluetooth, Signal, Power, Plug, Zap, Lightbulb, Flashlight, 
  Radio, Tv, Monitor, Smartphone, Tablet, Laptop, Keyboard, Mouse, Printer, 
  Headphones, Speaker, Router, Server, Database, HardDrive, Usb, Archive, 
  Package, Truck, Box, Tag, Barcode, QrCode, CreditCard, Wallet, Calculator, 
  Scale, Ruler, Compass, Globe, Flag, Trophy, Medal, Award, Target, Crosshair, 
  Focus, Bookmark, Link, Paperclip, Pin, Magnet, Anchor, Feather, Leaf, 
  Snowflake, Flame, Wind, Tornado, Mountain, Footprints, Bone, Fish, Bird, 
  Bug, Snail, Shell, Egg, Sprout, Crown, Gem, Diamond, Pocket, Backpack, Briefcase 
} from 'lucide-react';

const IconPatternRecognizer = () => {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIcon, setSelectedIcon] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [debugInfo, setDebugInfo] = useState(null);

  // Enhanced icon dataset with more detailed keywords and categories
  const iconDataset = [
    { icon: Home, name: 'Home', keywords: ['house', 'roof', 'building', 'square', 'triangle', 'shelter'], category: 'buildings', shape: 'house' },
    { icon: User, name: 'User', keywords: ['person', 'profile', 'head', 'circle', 'human', 'avatar'], category: 'people', shape: 'circular' },
    { icon: Settings, name: 'Settings', keywords: ['gear', 'cog', 'circle', 'spokes', 'options', 'wheel'], category: 'interface', shape: 'circular' },
    { icon: Mail, name: 'Mail', keywords: ['envelope', 'letter', 'rectangle', 'flap', 'message'], category: 'communication', shape: 'rectangular' },
    { icon: Phone, name: 'Phone', keywords: ['call', 'telephone', 'rectangle', 'rounded', 'mobile'], category: 'communication', shape: 'rectangular' },
    { icon: Heart, name: 'Heart', keywords: ['love', 'like', 'curved', 'valentine', 'emotion'], category: 'emotions', shape: 'heart' },
    { icon: Star, name: 'Star', keywords: ['rating', 'favorite', 'points', 'sharp', 'angular'], category: 'symbols', shape: 'star' },
    { icon: Play, name: 'Play', keywords: ['triangle', 'arrow', 'right', 'media', 'start'], category: 'media', shape: 'triangular' },
    { icon: Pause, name: 'Pause', keywords: ['bars', 'rectangle', 'stop', 'parallel', 'vertical'], category: 'media', shape: 'rectangular' },
    { icon: Camera, name: 'Camera', keywords: ['photo', 'rectangle', 'lens', 'circle', 'capture'], category: 'media', shape: 'rectangular' },
    { icon: Image, name: 'Image', keywords: ['picture', 'rectangle', 'photo', 'frame', 'visual'], category: 'media', shape: 'rectangular' },
    { icon: File, name: 'File', keywords: ['document', 'rectangle', 'paper', 'corner', 'text'], category: 'files', shape: 'rectangular' },
    { icon: Folder, name: 'Folder', keywords: ['directory', 'rectangle', 'tab', 'storage', 'container'], category: 'files', shape: 'rectangular' },
    { icon: Calendar, name: 'Calendar', keywords: ['date', 'grid', 'square', 'month', 'schedule'], category: 'time', shape: 'square' },
    { icon: Clock, name: 'Clock', keywords: ['time', 'circle', 'hands', 'round', 'watch'], category: 'time', shape: 'circular' },
    { icon: Map, name: 'Map', keywords: ['location', 'rectangle', 'folded', 'navigation', 'geography'], category: 'navigation', shape: 'rectangular' },
    { icon: Sun, name: 'Sun', keywords: ['weather', 'circle', 'rays', 'bright', 'light'], category: 'weather', shape: 'circular' },
    { icon: Moon, name: 'Moon', keywords: ['night', 'crescent', 'curved', 'sleep', 'dark'], category: 'weather', shape: 'crescent' },
    { icon: Cloud, name: 'Cloud', keywords: ['weather', 'fluffy', 'rounded', 'sky', 'soft'], category: 'weather', shape: 'cloud' },
    { icon: Car, name: 'Car', keywords: ['vehicle', 'rectangle', 'wheels', 'transport', 'automotive'], category: 'transport', shape: 'rectangular' },
    { icon: Plane, name: 'Plane', keywords: ['airplane', 'wings', 'travel', 'triangle', 'flight'], category: 'transport', shape: 'triangular' },
    { icon: Train, name: 'Train', keywords: ['railway', 'rectangle', 'cars', 'transport', 'locomotive'], category: 'transport', shape: 'rectangular' },
    { icon: Bike, name: 'Bike', keywords: ['bicycle', 'circles', 'wheels', 'cycle', 'round'], category: 'transport', shape: 'circular' },
    { icon: Building, name: 'Building', keywords: ['office', 'rectangle', 'windows', 'tall', 'structure'], category: 'buildings', shape: 'rectangular' },
    { icon: Flower, name: 'Flower', keywords: ['nature', 'petals', 'circle', 'plant', 'bloom'], category: 'nature', shape: 'circular' },
    { icon: Book, name: 'Book', keywords: ['read', 'rectangle', 'pages', 'knowledge', 'education'], category: 'education', shape: 'rectangular' },
    { icon: Music, name: 'Music', keywords: ['note', 'sound', 'curved', 'audio', 'melody'], category: 'media', shape: 'curved' },
    { icon: Bell, name: 'Bell', keywords: ['notification', 'curved', 'alert', 'round', 'sound'], category: 'interface', shape: 'bell' },
    { icon: Lock, name: 'Lock', keywords: ['security', 'rectangle', 'keyhole', 'closed', 'protect'], category: 'security', shape: 'rectangular' },
    { icon: Key, name: 'Key', keywords: ['unlock', 'teeth', 'long', 'access', 'open'], category: 'security', shape: 'linear' },
    { icon: Shield, name: 'Shield', keywords: ['protection', 'security', 'curved', 'defense', 'guard'], category: 'security', shape: 'shield' },
    { icon: Eye, name: 'Eye', keywords: ['see', 'vision', 'oval', 'pupil', 'watch'], category: 'interface', shape: 'oval' },
    { icon: Edit, name: 'Edit', keywords: ['pencil', 'write', 'modify', 'long', 'create'], category: 'tools', shape: 'linear' },
    { icon: Trash, name: 'Delete', keywords: ['trash', 'remove', 'bin', 'rectangle', 'waste'], category: 'interface', shape: 'rectangular' },
    { icon: Plus, name: 'Add', keywords: ['plus', 'create', 'cross', 'new', 'addition'], category: 'interface', shape: 'cross' },
    { icon: Check, name: 'Check', keywords: ['correct', 'done', 'tick', 'mark', 'validate'], category: 'interface', shape: 'checkmark' },
    { icon: X, name: 'Close', keywords: ['close', 'cancel', 'cross', 'delete', 'exit'], category: 'interface', shape: 'cross' },
    { icon: Search, name: 'Search', keywords: ['find', 'circle', 'magnify', 'lens', 'look'], category: 'interface', shape: 'circular' },
    { icon: Menu, name: 'Menu', keywords: ['hamburger', 'lines', 'navigation', 'bars', 'list'], category: 'interface', shape: 'linear' },
    { icon: Grid, name: 'Grid', keywords: ['squares', 'layout', 'boxes', 'array', 'matrix'], category: 'interface', shape: 'square' },
    { icon: List, name: 'List', keywords: ['lines', 'items', 'vertical', 'menu', 'sequence'], category: 'interface', shape: 'linear' },
    { icon: Share, name: 'Share', keywords: ['arrow', 'network', 'spread', 'connect', 'distribute'], category: 'interface', shape: 'branched' },
    { icon: Save, name: 'Save', keywords: ['disk', 'store', 'floppy', 'preserve', 'keep'], category: 'interface', shape: 'rectangular' },
    { icon: Download, name: 'Download', keywords: ['arrow', 'down', 'save', 'import', 'get'], category: 'interface', shape: 'arrow' },
    { icon: Wifi, name: 'Wifi', keywords: ['wireless', 'signal', 'curved', 'internet', 'network'], category: 'technology', shape: 'curved' },
    { icon: Battery, name: 'Battery', keywords: ['power', 'rectangle', 'charge', 'energy', 'electric'], category: 'technology', shape: 'rectangular' },
    { icon: Lightbulb, name: 'Lightbulb', keywords: ['idea', 'bright', 'bulb', 'illuminate', 'innovation'], category: 'symbols', shape: 'bulb' },
    { icon: Globe, name: 'Globe', keywords: ['world', 'earth', 'circle', 'planet', 'global'], category: 'geography', shape: 'circular' },
    { icon: Flag, name: 'Flag', keywords: ['banner', 'triangle', 'country', 'mark', 'signal'], category: 'symbols', shape: 'triangular' },
    { icon: Trophy, name: 'Trophy', keywords: ['award', 'win', 'cup', 'achievement', 'victory'], category: 'symbols', shape: 'trophy' },
    { icon: Target, name: 'Target', keywords: ['aim', 'circle', 'bullseye', 'goal', 'focus'], category: 'symbols', shape: 'circular' },
    { icon: Bookmark, name: 'Bookmark', keywords: ['save', 'mark', 'ribbon', 'remember', 'tag'], category: 'interface', shape: 'bookmark' },
    { icon: Link, name: 'Link', keywords: ['chain', 'connect', 'url', 'reference', 'bond'], category: 'interface', shape: 'chain' },
    { icon: Flame, name: 'Fire', keywords: ['flame', 'hot', 'burn', 'heat', 'energy'], category: 'elements', shape: 'flame' },
    { icon: Smartphone, name: 'Smartphone', keywords: ['mobile', 'phone', 'rectangle', 'device', 'screen'], category: 'technology', shape: 'rectangular' },
    { icon: Laptop, name: 'Laptop', keywords: ['computer', 'rectangle', 'screen', 'keyboard', 'portable'], category: 'technology', shape: 'rectangular' },
    { icon: Monitor, name: 'Monitor', keywords: ['screen', 'display', 'rectangle', 'computer', 'wide'], category: 'technology', shape: 'rectangular' },
    { icon: Crown, name: 'Crown', keywords: ['king', 'queen', 'royal', 'points', 'authority'], category: 'symbols', shape: 'crown' },
    { icon: Diamond, name: 'Diamond', keywords: ['gem', 'jewel', 'precious', 'sharp', 'crystal'], category: 'symbols', shape: 'diamond' },
    { icon: Mountain, name: 'Mountain', keywords: ['peak', 'triangle', 'nature', 'high', 'summit'], category: 'nature', shape: 'triangular' }
  ];

  // Initialize canvas with better settings
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#1f2937';
    
    canvas.width = 400;
    canvas.height = 400;
    
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }, []);

  const startDrawing = (e) => {
    setIsDrawing(true);
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) * (canvas.width / rect.width);
    const y = (e.clientY - rect.top) * (canvas.height / rect.height);
    
    const ctx = canvas.getContext('2d');
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) * (canvas.width / rect.width);
    const y = (e.clientY - rect.top) * (canvas.height / rect.height);
    
    const ctx = canvas.getContext('2d');
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    setIsAnalyzing(true);
    
    // Add small delay for better UX
    setTimeout(() => {
      analyzeDrawing();
      setIsAnalyzing(false);
    }, 500);
  };

  // Advanced pattern analysis algorithm
  const analyzePattern = (imageData) => {
    const data = imageData.data;
    const width = imageData.width;
    const height = imageData.height;
    
    let pixels = [];
    let pixelCount = 0;
    
    // Extract all drawn pixels
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      
      if (r < 250 || g < 250 || b < 250) {
        const pixelIndex = i / 4;
        const x = pixelIndex % width;
        const y = Math.floor(pixelIndex / width);
        pixels.push({ x, y });
        pixelCount++;
      }
    }
    
    if (pixelCount < 10) return null; // Too few pixels
    
    // Calculate bounding box
    const minX = Math.min(...pixels.map(p => p.x));
    const maxX = Math.max(...pixels.map(p => p.x));
    const minY = Math.min(...pixels.map(p => p.y));
    const maxY = Math.max(...pixels.map(p => p.y));
    
    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2;
    const drawingWidth = maxX - minX;
    const drawingHeight = maxY - minY;
    const aspectRatio = drawingWidth / drawingHeight;
    
    // Advanced shape analysis
    const analysis = {
      pixelCount,
      centerX,
      centerY,
      drawingWidth,
      drawingHeight,
      aspectRatio,
      boundingBox: { minX, maxX, minY, maxY }
    };
    
    // Analyze shape characteristics
    analysis.isCircular = detectCircular(pixels, centerX, centerY, drawingWidth, drawingHeight);
    analysis.isTriangular = detectTriangular(pixels, centerX, centerY);
    analysis.isRectangular = detectRectangular(pixels, minX, maxX, minY, maxY);
    analysis.isLinear = detectLinear(pixels, drawingWidth, drawingHeight);
    analysis.isCross = detectCross(pixels, centerX, centerY);
    analysis.isHeart = detectHeart(pixels, centerX, centerY);
    analysis.isStar = detectStar(pixels, centerX, centerY);
    analysis.isArrow = detectArrow(pixels, centerX, centerY);
    
    // Position analysis
    analysis.topHeavy = pixels.filter(p => p.y < centerY).length > pixels.filter(p => p.y > centerY).length * 1.5;
    analysis.bottomHeavy = pixels.filter(p => p.y > centerY).length > pixels.filter(p => p.y < centerY).length * 1.5;
    analysis.leftHeavy = pixels.filter(p => p.x < centerX).length > pixels.filter(p => p.x > centerX).length * 1.5;
    analysis.rightHeavy = pixels.filter(p => p.x > centerX).length > pixels.filter(p => p.x < centerX).length * 1.5;
    
    return analysis;
  };

  // Shape detection functions
  const detectCircular = (pixels, centerX, centerY, width, height) => {
    if (Math.abs(width - height) > Math.min(width, height) * 0.4) return false;
    
    const radius = Math.min(width, height) / 2;
    let circularPixels = 0;
    
    pixels.forEach(pixel => {
      const distance = Math.sqrt((pixel.x - centerX) ** 2 + (pixel.y - centerY) ** 2);
      if (distance > radius * 0.6 && distance < radius * 1.4) {
        circularPixels++;
      }
    });
    
    return circularPixels > pixels.length * 0.4;
  };

  const detectTriangular = (pixels, centerX, centerY) => {
    // Check for triangle-like distribution
    const topPixels = pixels.filter(p => p.y < centerY - 20).length;
    const bottomPixels = pixels.filter(p => p.y > centerY + 20).length;
    const middlePixels = pixels.filter(p => Math.abs(p.y - centerY) <= 20).length;
    
    return (topPixels < bottomPixels * 0.3 && middlePixels > topPixels) || 
           (bottomPixels < topPixels * 0.3 && middlePixels > bottomPixels);
  };

  const detectRectangular = (pixels, minX, maxX, minY, maxY) => {
    const edgeThreshold = 10;
    const edgePixels = pixels.filter(p => 
      p.x < minX + edgeThreshold || p.x > maxX - edgeThreshold ||
      p.y < minY + edgeThreshold || p.y > maxY - edgeThreshold
    ).length;
    
    return edgePixels > pixels.length * 0.6;
  };

  const detectLinear = (pixels, width, height) => {
    return (width > height * 3) || (height > width * 3);
  };

  const detectCross = (pixels, centerX, centerY) => {
    const threshold = 15;
    const horizontalPixels = pixels.filter(p => Math.abs(p.y - centerY) < threshold).length;
    const verticalPixels = pixels.filter(p => Math.abs(p.x - centerX) < threshold).length;
    
    return horizontalPixels > pixels.length * 0.3 && verticalPixels > pixels.length * 0.3;
  };

  const detectHeart = (pixels, centerX, centerY) => {
    const topPixels = pixels.filter(p => p.y < centerY - 10);
    const bottomPixels = pixels.filter(p => p.y > centerY + 10);
    
    // Heart has wider top, narrower bottom
    const topSpread = topPixels.length > 0 ? Math.max(...topPixels.map(p => Math.abs(p.x - centerX))) : 0;
    const bottomSpread = bottomPixels.length > 0 ? Math.max(...bottomPixels.map(p => Math.abs(p.x - centerX))) : 0;
    
    return topSpread > bottomSpread * 1.5 && bottomPixels.length > 0;
  };

  const detectStar = (pixels, centerX, centerY) => {
    // Detect points extending from center
    const radius = 50;
    let points = 0;
    
    for (let angle = 0; angle < 360; angle += 36) {
      const radians = (angle * Math.PI) / 180;
      const targetX = centerX + Math.cos(radians) * radius;
      const targetY = centerY + Math.sin(radians) * radius;
      
      const nearbyPixels = pixels.filter(p => 
        Math.abs(p.x - targetX) < 20 && Math.abs(p.y - targetY) < 20
      );
      
      if (nearbyPixels.length > 0) points++;
    }
    
    return points >= 4;
  };

  const detectArrow = (pixels, centerX, centerY) => {
    const rightPixels = pixels.filter(p => p.x > centerX + 20).length;
    const leftPixels = pixels.filter(p => p.x < centerX - 20).length;
    const topPixels = pixels.filter(p => p.y < centerY - 20).length;
    const bottomPixels = pixels.filter(p => p.y > centerY + 20).length;
    
    return (rightPixels > leftPixels * 2) || (leftPixels > rightPixels * 2) ||
           (topPixels > bottomPixels * 2) || (bottomPixels > topPixels * 2);
  };

  // Enhanced icon matching algorithm
  const findMatchingIcons = (analysis) => {
    if (!analysis) return [];
    
    let matches = [];
    
    iconDataset.forEach(iconData => {
      let score = 0;
      
      // Shape-based matching with higher weights
      if (analysis.isCircular) {
        if (iconData.shape === 'circular' || iconData.keywords.includes('circle') || 
            iconData.keywords.includes('round')) score += 15;
      }
      
      if (analysis.isTriangular) {
        if (iconData.shape === 'triangular' || iconData.keywords.includes('triangle') ||
            iconData.keywords.includes('arrow') || iconData.keywords.includes('peak')) score += 15;
      }
      
      if (analysis.isRectangular) {
        if (iconData.shape === 'rectangular' || iconData.keywords.includes('rectangle') ||
            iconData.keywords.includes('square') || iconData.keywords.includes('box')) score += 12;
      }
      
      if (analysis.isCross) {
        if (iconData.shape === 'cross' || iconData.name === 'Add' || iconData.name === 'Close' ||
            iconData.keywords.includes('cross') || iconData.keywords.includes('plus')) score += 20;
      }
      
      if (analysis.isHeart) {
        if (iconData.shape === 'heart' || iconData.name === 'Heart' ||
            iconData.keywords.includes('love') || iconData.keywords.includes('heart')) score += 25;
      }
      
      if (analysis.isStar) {
        if (iconData.shape === 'star' || iconData.name === 'Star' ||
            iconData.keywords.includes('star') || iconData.keywords.includes('favorite')) score += 25;
      }
      
      if (analysis.isArrow) {
        if (iconData.shape === 'arrow' || iconData.keywords.includes('arrow') ||
            iconData.name.includes('Chevron') || iconData.name === 'Play') score += 20;
      }
      
      // Aspect ratio matching
      if (analysis.aspectRatio > 0.8 && analysis.aspectRatio < 1.2) {
        if (iconData.shape === 'square' || iconData.keywords.includes('square')) score += 8;
      }
      
      if (analysis.aspectRatio > 2) {
        if (iconData.keywords.includes('horizontal') || iconData.keywords.includes('wide')) score += 8;
      }
      
      if (analysis.aspectRatio < 0.5) {
        if (iconData.keywords.includes('vertical') || iconData.keywords.includes('tall')) score += 8;
      }
      
      // Position-based matching
      if (analysis.topHeavy && (iconData.name === 'Mountain' || iconData.keywords.includes('peak'))) score += 10;
      if (analysis.bottomHeavy && (iconData.name === 'Download' || iconData.keywords.includes('down'))) score += 10;
      
      // Special pattern bonuses
      if (analysis.isLinear) {
        if (iconData.shape === 'linear' || iconData.keywords.includes('line') ||
            iconData.name === 'Menu' || iconData.name === 'List') score += 12;
      }
      
      // Size-based matching
      if (analysis.pixelCount > 5000) {
        if (iconData.keywords.includes('large') || iconData.keywords.includes('filled')) score += 5;
      }
      
      matches.push({ ...iconData, score, confidence: Math.min(score / 25, 1) });
    });
    
    return matches
      .sort((a, b) => b.score - a.score)
      .slice(0, 12)
      .filter(match => match.score > 5); // Only show decent matches
  };

  const analyzeDrawing = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    
    const analysis = analyzePattern(imageData);
    setDebugInfo(analysis);
    
    if (analysis) {
      const matchedIcons = findMatchingIcons(analysis);
      setSuggestions(matchedIcons);
    } else {
      setSuggestions([]);
    }
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    setSuggestions([]);
    setSelectedIcon(null);
    setDebugInfo(null);
  };

  // Download functions
  const downloadIcon = (iconData) => {
    const svgContent = createSVG(iconData);
    const blob = new Blob([svgContent], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `${iconData.name.toLowerCase().replace(/\s+/g, '-')}-icon.svg`;
    link.click();
    
    URL.revokeObjectURL(url);
  };

  const downloadIconAsPNG = (iconData, size = 256) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = size;
    canvas.height = size;
    
    const svgContent = createSVG(iconData, size);
    const blob = new Blob([svgContent], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    
    const img = new Image();
    img.onload = () => {
      ctx.fillStyle = 'white';
      ctx.fillRect(0, 0, size, size);
      ctx.drawImage(img, 0, 0, size, size);
      
      canvas.toBlob((blob) => {
        const pngUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = pngUrl;
        link.download = `${iconData.name.toLowerCase().replace(/\s+/g, '-')}-icon.png`;
        link.click();
        
        URL.revokeObjectURL(pngUrl);
        URL.revokeObjectURL(url);
      });
    };
    img.src = url;
  };

  const createSVG = (iconData, size = 64) => {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" fill="none"/>
      <text x="12" y="16" text-anchor="middle" font-family="Arial, sans-serif" font-size="3" fill="black">${iconData.name}</text>
    </svg>`;
  };

  const filteredIcons = iconDataset.filter(icon =>
    icon.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    icon.keywords.some(keyword => keyword.toLowerCase().includes(searchQuery.toLowerCase())) ||
    icon.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl mb-6">
            <Paintbrush size={32} className="text-white" />
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Icon Pattern Recognizer
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Draw any shape or pattern and our AI will suggest matching icons instantly
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {/* Drawing Canvas Section */}
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">Draw Your Pattern</h2>
                  <p className="text-gray-600">Use your mouse to draw any shape</p>
                </div>
                <button
                  onClick={clearCanvas}
                  className="flex items-center gap-2 px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
                >
                  <Trash2 size={18} />
                  Clear
                </button>
              </div>
            </div>
            
            <div className="p-8">
              <div className="relative bg-gray-50 rounded-2xl p-6 border-2 border-dashed border-gray-300 hover:border-blue-400 transition-colors">
                <canvas
                  ref={canvasRef}
                  className="border-2 border-gray-200 rounded-xl bg-white cursor-crosshair mx-auto block shadow-sm hover:shadow-md transition-shadow"
                  style={{ maxWidth: '100%', height: 'auto' }}
                  onMouseDown={startDrawing}
                  onMouseMove={draw}
                  onMouseUp={stopDrawing}
                  onMouseLeave={stopDrawing}
                />
                
                {isAnalyzing && (
                  <div className="absolute inset-0 bg-white bg-opacity-80 flex items-center justify-center rounded-xl">
                    <div className="flex flex-col items-center">
                      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
                      <p className="text-gray-600 font-medium">Analyzing pattern...</p>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="mt-6 text-center">
                <p className="text-sm text-gray-500 mb-2">
                  💡 Try drawing: circles, squares, triangles, hearts, stars, arrows, or any shape!
                </p>
                {debugInfo && (
                  <div className="text-xs text-gray-400 bg-gray-50 rounded-lg p-3 mt-4">
                    <div className="grid grid-cols-2 gap-2">
                      <span>Shape: {debugInfo.isCircular ? 'Circle' : debugInfo.isTriangular ? 'Triangle' : debugInfo.isRectangular ? 'Rectangle' : debugInfo.isCross ? 'Cross' : debugInfo.isHeart ? 'Heart' : debugInfo.isStar ? 'Star' : 'Unknown'}</span>
                      <span>Pixels: {debugInfo.pixelCount}</span>
                      <span>Ratio: {debugInfo.aspectRatio?.toFixed(2)}</span>
                      <span>Size: {debugInfo.drawingWidth?.toFixed(0)}×{debugInfo.drawingHeight?.toFixed(0)}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 border-b border-gray-100">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Suggested Icons</h2>
              <p className="text-gray-600">
                {suggestions.length > 0 ? `Found ${suggestions.length} matching icons` : 'Draw something to see suggestions'}
              </p>
            </div>
            
            <div className="p-6">
              {suggestions.length > 0 ? (
                <div className="grid grid-cols-3 gap-4">
                  {suggestions.map((suggestion, index) => {
                    const IconComponent = suggestion.icon;
                    const confidenceColor = suggestion.confidence > 0.8 ? 'bg-green-100 text-green-800' :
                                           suggestion.confidence > 0.5 ? 'bg-yellow-100 text-yellow-800' :
                                           'bg-gray-100 text-gray-600';
                    
                    return (
                      <div
                        key={index}
                        className="group relative bg-gray-50 hover:bg-blue-50 border border-gray-200 hover:border-blue-300 rounded-2xl p-4 cursor-pointer transition-all duration-200 transform hover:scale-105 hover:shadow-lg"
                      >
                        <div onClick={() => setSelectedIcon(suggestion)} className="flex flex-col items-center">
                          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-3 group-hover:bg-blue-100 transition-colors shadow-sm">
                            <IconComponent size={28} className="text-gray-700 group-hover:text-blue-600" />
                          </div>
                          <span className="text-sm font-medium text-center text-gray-700 group-hover:text-blue-700">
                            {suggestion.name}
                          </span>
                          <div className={`text-xs px-2 py-1 rounded-full mt-2 ${confidenceColor}`}>
                            {Math.round(suggestion.confidence * 100)}% match
                          </div>
                        </div>
                        
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            downloadIcon(suggestion);
                          }}
                          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 w-8 h-8 bg-blue-500 hover:bg-blue-600 text-white rounded-lg flex items-center justify-center transition-all duration-200"
                        >
                          <Download size={14} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Search size={40} className="text-gray-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-700 mb-2">Ready to recognize</h3>
                  <p className="text-gray-500 mb-6">Draw any shape on the canvas to get instant icon suggestions</p>
                  <div className="flex justify-center gap-4">
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <div className="w-3 h-3 rounded-full bg-blue-400"></div>
                      Circles
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <div className="w-3 h-3 bg-green-400 transform rotate-45"></div>
                      Squares
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <div className="w-0 h-0 border-l-2 border-r-2 border-b-3 border-l-transparent border-r-transparent border-b-purple-400"></div>
                      Triangles
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Search Section */}
        <div className="mt-12 bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden max-w-7xl mx-auto">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 border-b border-gray-100">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Browse All Icons</h2>
            <div className="relative max-w-md">
              <Search className="absolute left-4 h-1/2 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search by name, keyword, or category..."
                className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-12 xl:grid-cols-16 gap-3">
              {(searchQuery ? filteredIcons : iconDataset).slice(0, 64).map((iconData, index) => {
                const IconComponent = iconData.icon;
                return (
                  <div
                    key={index}
                    className="group relative bg-gray-50 hover:bg-blue-50 border border-gray-200 hover:border-blue-300 rounded-xl p-3 cursor-pointer transition-all duration-200 transform hover:scale-105"
                    title={`${iconData.name} - ${iconData.category}`}
                  >
                    <div onClick={() => setSelectedIcon(iconData)} className="flex flex-col items-center">
                      <div className="w-8 h-8 flex items-center justify-center mb-2">
                        <IconComponent size={20} className="text-gray-600 group-hover:text-blue-600" />
                      </div>
                      <span className="text-xs text-center text-gray-500 group-hover:text-blue-600 font-medium">
                        {iconData.name}
                      </span>
                    </div>
                    
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        downloadIcon(iconData);
                      }}
                      className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 w-6 h-6 bg-blue-500 hover:bg-blue-600 text-white rounded-full flex items-center justify-center transition-all duration-200 shadow-lg"
                    >
                      <Download size={12} />
                    </button>
                  </div>
                );
              })}
            </div>
            
            {searchQuery && filteredIcons.length === 0 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search size={24} className="text-gray-400" />
                </div>
                <p className="text-gray-500">No icons found for "{searchQuery}"</p>
              </div>
            )}
          </div>
        </div>

        {/* Selected Icon Details */}
        {selectedIcon && (
          <div className="mt-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl shadow-xl overflow-hidden max-w-4xl mx-auto">
            <div className="p-8 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center">
                    <selectedIcon.icon size={40} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold mb-2">{selectedIcon.name}</h3>
                    <p className="text-blue-100 mb-2">Category: {selectedIcon.category}</p>
                    <p className="text-blue-100 text-sm">Keywords: {selectedIcon.keywords.join(', ')}</p>
                    {selectedIcon.confidence && (
                      <div className="mt-3">
                        <div className="flex items-center gap-2">
                          <span className="text-sm">Match confidence:</span>
                          <div className="flex-1 bg-white bg-opacity-20 rounded-full h-2 max-w-32">
                            <div 
                              className="bg-white rounded-full h-2 transition-all duration-500"
                              style={{ width: `${selectedIcon.confidence * 100}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium">{Math.round(selectedIcon.confidence * 100)}%</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex flex-col gap-3">
                  <button
                    onClick={() => downloadIcon(selectedIcon)}
                    className="flex items-center gap-2 px-6 py-3 bg-white text-blue-600 rounded-xl hover:bg-gray-50 transition-all duration-200 transform hover:scale-105 font-medium shadow-lg"
                  >
                    <Download size={18} />
                    SVG
                  </button>
                  <button
                    onClick={() => downloadIconAsPNG(selectedIcon)}
                    className="flex items-center gap-2 px-6 py-3 bg-white bg-opacity-20 text-white border border-white border-opacity-30 rounded-xl hover:bg-white hover:bg-opacity-30 transition-all duration-200 transform hover:scale-105 font-medium"
                  >
                    <Download size={18} />
                    PNG
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 text-gray-500 text-sm">
            <Zap size={16} className="text-yellow-500" />
            <span>Powered by advanced pattern recognition</span>
          </div>
        </div>
      </div>
    </div>
    
  );
};

export default IconPatternRecognizer;
